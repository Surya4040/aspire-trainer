import { CONTACT_INFO } from './constants';

export interface InquirySubmitResult {
  ok: boolean;
  error?: string;
}

async function postFormSubmitFromBrowser(
  recipient: string,
  payload: Record<string, unknown>,
  ccEmail?: string
): Promise<{ ok: boolean; message?: string }> {
  try {
    const email = typeof payload.email === 'string' ? payload.email : '';
    const fsPayload: Record<string, unknown> = {
      ...payload,
      _replyto: email,
      _template: 'table',
      _captcha: 'false',
    };
    if (ccEmail) {
      fsPayload._cc = ccEmail;
    }

    const res = await fetch(`https://formsubmit.co/ajax/${recipient}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(fsPayload),
    });

    const data = await res.json().catch(() => ({}));
    const ok = res.ok && (data.success === 'true' || data.success === true);
    return {
      ok,
      message: typeof data.message === 'string' ? data.message : undefined,
    };
  } catch (err) {
    return {
      ok: false,
      message: err instanceof Error ? err.message : 'Network error',
    };
  }
}

/**
 * Submits an enquiry via `/api/contact` (SMTP/Resend/server relay) with a browser FormSubmit fallback
 * targeting both `aspireinfo.edu@gmail.com` and `surya@aspireinfoedu.in`.
 */
export async function submitInquiry(payload: Record<string, unknown>): Promise<InquirySubmitResult> {
  try {
    const apiRes = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    const apiJson = await apiRes.json().catch(() => ({}));
    if (apiRes.ok && apiJson.delivered === true) {
      return { ok: true };
    }

    if (apiJson.needsClientFormSubmit) {
      const [primaryRes, secondaryRes] = await Promise.all([
        postFormSubmitFromBrowser(CONTACT_INFO.email, payload, CONTACT_INFO.secondaryEmail),
        postFormSubmitFromBrowser(CONTACT_INFO.secondaryEmail, payload),
      ]);

      if (primaryRes.ok || secondaryRes.ok) {
        return { ok: true };
      }

      return {
        ok: false,
        error:
          primaryRes.message ||
          secondaryRes.message ||
          'Direct email service requires activation or SMTP configuration.',
      };
    }

    return {
      ok: false,
      error: apiJson.error || apiJson.message || 'Unable to deliver enquiry email.',
    };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : 'Network error submitting enquiry.',
    };
  }
}
