import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';
import { CONTACT_INFO } from '@/lib/constants';

function escapeHtml(value: unknown): string {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function formatFieldLabel(key: string): string {
  return key
    .replace(/^_/, '')
    .replace(/([A-Z])/g, ' $1')
    .replace(/^./, (str) => str.toUpperCase())
    .trim();
}

function buildEmailContent(body: Record<string, unknown>) {
  const entries = Object.entries(body).filter(
    ([key, val]) => !key.startsWith('_') && val !== null && val !== undefined && String(val).trim() !== ''
  );

  const plainText = entries
    .map(([k, v]) => `${formatFieldLabel(k)}: ${String(v)}`)
    .join('\n');

  const tableRows = entries
    .map(
      ([k, v]) => `
        <tr>
          <td style="padding:10px 14px;border:1px solid #e2e8f0;font-weight:600;background:#f8fafc;color:#0f172a;width:190px;vertical-align:top;">
            ${escapeHtml(formatFieldLabel(k))}
          </td>
          <td style="padding:10px 14px;border:1px solid #e2e8f0;color:#1e293b;white-space:pre-wrap;">
            ${escapeHtml(v)}
          </td>
        </tr>`
    )
    .join('');

  const html = `
    <div style="font-family:Arial,Helvetica,sans-serif;max-width:680px;margin:0 auto;padding:24px;color:#0f172a;">
      <div style="background:#020617;color:#ffffff;padding:20px 24px;border-radius:10px 10px 0 0;">
        <h2 style="margin:0;font-size:18px;letter-spacing:0.3px;">New Website Enquiry — Aspire Info</h2>
        <p style="margin:6px 0 0;font-size:12px;color:#94a3b8;">Received at ${escapeHtml(new Date().toISOString())}</p>
      </div>
      <div style="border:1px solid #e2e8f0;border-top:none;border-radius:0 0 10px 10px;padding:20px;background:#ffffff;">
        <table style="width:100%;border-collapse:collapse;font-size:14px;">
          ${tableRows}
        </table>
      </div>
    </div>
  `;

  return { plainText, html };
}

async function sendViaSmtp(
  body: Record<string, unknown>,
  subject: string,
  replyTo: string | undefined,
  recipients: string[]
): Promise<{ ok: boolean; error?: string }> {
  const user = process.env.SMTP_USER || process.env.GMAIL_USER;
  const pass = process.env.SMTP_PASS || process.env.GMAIL_APP_PASSWORD;

  if (!user || !pass) {
    return { ok: false, error: 'SMTP credentials not configured' };
  }

  const defaultHost = user.endsWith('@aspireinfoedu.in') ? 'smtp.hostinger.com' : 'smtp.gmail.com';
  const host = process.env.SMTP_HOST || defaultHost;
  const port = Number(process.env.SMTP_PORT || '465');
  const secure = process.env.SMTP_SECURE ? process.env.SMTP_SECURE === 'true' : port === 465;

  const transporter = nodemailer.createTransport({
    host,
    port,
    secure,
    auth: { user, pass },
  });

  const { plainText, html } = buildEmailContent(body);

  await transporter.sendMail({
    from: `"Aspire Info Website" <${user}>`,
    to: recipients.join(', '),
    replyTo,
    subject,
    text: plainText,
    html,
  });

  return { ok: true };
}

async function sendViaResend(
  body: Record<string, unknown>,
  subject: string,
  replyTo: string | undefined,
  recipients: string[]
): Promise<{ ok: boolean; error?: string }> {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return { ok: false, error: 'RESEND_API_KEY not configured' };
  }

  const from = process.env.RESEND_FROM || 'Aspire Info <no-reply@aspireinfoedu.in>';
  const { plainText, html } = buildEmailContent(body);

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from,
      to: recipients,
      reply_to: replyTo,
      subject,
      text: plainText,
      html,
    }),
  });

  if (!res.ok) {
    const errText = await res.text().catch(() => '');
    return { ok: false, error: `Resend failed (${res.status}): ${errText}` };
  }

  return { ok: true };
}

async function sendViaFormSubmitServer(
  body: Record<string, unknown>,
  subject: string,
  replyTo: string | undefined
): Promise<{ ok: boolean; message?: string }> {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 5000);

  try {
    const payload = {
      ...body,
      _subject: subject,
      _cc: CONTACT_INFO.secondaryEmail,
      _replyto: replyTo || '',
      _template: 'table',
      _captcha: 'false',
    };

    const res = await fetch(`https://formsubmit.co/ajax/${CONTACT_INFO.email}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        Origin: CONTACT_INFO.domain,
        Referer: `${CONTACT_INFO.domain}/`,
        'User-Agent': 'Mozilla/5.0 (compatible; AspireInfoMailer/1.0)',
      },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });

    const data = await res.json().catch(() => ({}));
    const isSuccess = res.ok && (data.success === 'true' || data.success === true);
    return {
      ok: isSuccess,
      message: typeof data.message === 'string' ? data.message : `Status ${res.status}`,
    };
  } catch (err) {
    return {
      ok: false,
      message: err instanceof Error ? err.message : 'FormSubmit network error',
    };
  } finally {
    clearTimeout(timeoutId);
  }
}

export async function POST(request: Request) {
  try {
    const rawBody = (await request.json()) as Record<string, unknown>;
    const recipients = [...CONTACT_INFO.notificationRecipients];
    const replyTo = typeof rawBody.email === 'string' && rawBody.email.includes('@') ? rawBody.email : undefined;
    const subject =
      typeof rawBody._subject === 'string' && rawBody._subject.trim()
        ? rawBody._subject
        : 'New Website Enquiry - Aspire Info';

    console.log('==========================================');
    console.log('NEW LEAD / INQUIRY RECEIVED at', new Date().toISOString());
    console.log('Recipients:', recipients.join(', '));
    console.log(JSON.stringify(rawBody, null, 2));
    console.log('==========================================');

    // 1. Try Authenticated SMTP (Hostinger / Gmail / Custom SMTP)
    try {
      const smtpResult = await sendViaSmtp(rawBody, subject, replyTo, recipients);
      if (smtpResult.ok) {
        return NextResponse.json({
          success: true,
          delivered: true,
          provider: 'smtp',
          recipients,
          message: 'Enquiry sent via SMTP',
        });
      }
      if (smtpResult.error !== 'SMTP credentials not configured') {
        console.error('SMTP delivery error:', smtpResult.error);
      }
    } catch (smtpErr) {
      console.error('SMTP exception:', smtpErr);
    }

    // 2. Try Resend Transactional API
    try {
      const resendResult = await sendViaResend(rawBody, subject, replyTo, recipients);
      if (resendResult.ok) {
        return NextResponse.json({
          success: true,
          delivered: true,
          provider: 'resend',
          recipients,
          message: 'Enquiry sent via Resend',
        });
      }
      if (resendResult.error !== 'RESEND_API_KEY not configured') {
        console.error('Resend delivery error:', resendResult.error);
      }
    } catch (resendErr) {
      console.error('Resend exception:', resendErr);
    }

    // 3. Attempt FormSubmit Server Relay
    const fsResult = await sendViaFormSubmitServer(rawBody, subject, replyTo);
    if (fsResult.ok) {
      return NextResponse.json({
        success: true,
        delivered: true,
        provider: 'formsubmit-server',
        recipients,
        message: 'Enquiry delivered cleanly',
      });
    }

    console.warn('FormSubmit server relay failed or requires client origin/activation:', fsResult.message);

    // Signal to the client form handler to attempt browser-origin FormSubmit or display fallback notice
    return NextResponse.json(
      {
        success: false,
        delivered: false,
        needsClientFormSubmit: true,
        message: fsResult.message || 'Email relay not activated or SMTP not configured',
      },
      { status: 202 }
    );
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Internal server error';
    console.error('API error:', err);
    return NextResponse.json({ success: false, delivered: false, error: message }, { status: 500 });
  }
}
