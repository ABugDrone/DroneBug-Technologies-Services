import { salesGmailUrl, salesMessage, salesWhatsappUrl } from '../data/dronebugData';

function WhatsAppGlyph({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        fill="currentColor"
        d="M.057 24l1.687-6.163a11.867 11.867 0 0 1-1.587-5.946C.16 5.335 5.495 0 12.05 0a11.82 11.82 0 0 1 8.413 3.488 11.82 11.82 0 0 1 3.48 8.414c-.003 6.557-5.338 11.892-11.893 11.892a11.9 11.9 0 0 1-5.688-1.448L.057 24zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884a9.86 9.86 0 0 0 1.51 5.26l-.999 3.648 3.978-1.043zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.149-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"
      />
    </svg>
  );
}

function GmailGlyph({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <path fill="#4285F4" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.46 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
      <path fill="#34A853" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
      <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
      <path fill="#EA4335" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
    </svg>
  );
}

export default function SalesContactIcons({
  tierName,
  price,
  size = 'md',
  message: customMessage,
  subject: customSubject,
}: {
  tierName: string;
  price: string;
  size?: 'sm' | 'md';
  message?: string;
  subject?: string;
}) {
  const message = customMessage ?? salesMessage(tierName, price);
  const subject = customSubject ?? `${tierName} order enquiry`;
  const box = size === 'sm' ? 'h-9 w-9' : 'h-11 w-11';

  return (
    <div className="flex items-center gap-2">
      <a
        href={salesWhatsappUrl(message)}
        target="_blank"
        rel="noopener noreferrer"
        title="Ask about this plan on WhatsApp"
        aria-label={`Ask about ${tierName} on WhatsApp`}
        className={`${box} flex items-center justify-center rounded-full bg-white/80 dark:bg-white/10 border border-emerald-200/70 dark:border-emerald-500/30 text-[#25D366] shadow-sm hover:scale-105 hover:border-emerald-400 transition-all active:scale-95`}
      >
        <WhatsAppGlyph className="h-[55%] w-[55%]" />
      </a>
      <a
        href={salesGmailUrl(subject, `${message}\n\nThank you.`)}
        target="_blank"
        rel="noopener noreferrer"
        title="Ask about this plan by email"
        aria-label={`Ask about ${tierName} by email`}
        className={`${box} flex items-center justify-center rounded-full bg-white/80 dark:bg-white/10 border border-zinc-200/70 dark:border-white/10 shadow-sm hover:scale-105 hover:border-red-300 transition-all active:scale-95`}
      >
        <GmailGlyph className="h-[52%] w-[52%]" />
      </a>
    </div>
  );
}
