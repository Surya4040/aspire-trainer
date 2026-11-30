import { AlertTriangle, Mail, MessageCircle } from 'lucide-react';
import { CONTACT_INFO, EnquiryChannel, getWhatsAppUrl } from '@/lib/constants';

export function FormErrorAlert({
  error,
  channel = 'general',
}: {
  error: string;
  channel?: EnquiryChannel;
}) {
  return (
    <div className="bg-rose-500/10 border border-rose-500/40 rounded-xl p-4 text-xs sm:text-sm text-rose-200 space-y-3">
      <div className="flex items-start gap-2.5">
        <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
        <div>
          <p className="font-semibold text-white">Email forwarding could not complete automatically.</p>
          <p className="text-xs text-rose-200/80 mt-0.5">{error}</p>
        </div>
      </div>
      <div className="flex flex-wrap gap-2 pt-1">
        <a
          href={getWhatsAppUrl(channel)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-teal-600 hover:bg-teal-500 text-white text-xs font-bold"
        >
          <MessageCircle className="w-3.5 h-3.5" />
          Send on WhatsApp
        </a>
        <a
          href={`mailto:${CONTACT_INFO.email},${CONTACT_INFO.secondaryEmail}`}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs font-bold"
        >
          <Mail className="w-3.5 h-3.5" />
          Email Directly
        </a>
      </div>
    </div>
  );
}
