import { BRAND_CONFIG } from '../config/brand';
import { buildWhatsAppUrl } from '../utils/commerce';

interface FloatingWhatsAppProps {
  /** Hide when a modal or drawer is open so it never obstructs interactions */
  isHidden?: boolean;
}

export function FloatingWhatsApp({ isHidden = false }: FloatingWhatsAppProps) {
  if (isHidden) return null;

  const enquiryMessage = `Hello ${BRAND_CONFIG.name}, I would like to make a general enquiry about your collection.`;
  const href = buildWhatsAppUrl(BRAND_CONFIG.whatsappNumber, enquiryMessage);

  return (
    <div className="animate-editorial-in fixed right-5 bottom-5 z-30 sm:right-8 sm:bottom-8">
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Chat with ${BRAND_CONFIG.name} on WhatsApp`}
        className="group relative flex h-12 w-12 items-center justify-center rounded-full border border-[#8C6D46]/45 bg-[#1C1917] text-[#F7F4EE] shadow-[0_8px_24px_rgba(28,25,23,0.18)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#8C6D46] hover:bg-[#6E5233] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8C6D46] sm:h-13 sm:w-13"
      >
        {/* Desktop-only subtle hover/focus tooltip */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-full mr-3.5 hidden whitespace-nowrap border border-[#1C1917]/15 bg-[#F7F4EE] px-3.5 py-2 text-[11px] uppercase tracking-[0.2em] text-[#1C1917] opacity-0 shadow-sm transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100 md:block md:translate-x-1"
        >
          Chat with us
        </span>

        {/* Refined WhatsApp Glyph */}
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-5 w-5 transition-transform duration-300 group-hover:scale-105"
          aria-hidden="true"
        >
          <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
          <path d="M9.5 9.5c.3 1.4 1.6 3.1 3.2 4 .5.3 1 .4 1.4.2l.8-.5c.3-.2.7-.1.9.2l.7 1.1c.2.3.1.7-.2.9-.7.5-1.6.7-2.6.4-2.5-.8-4.7-3-5.5-5.5-.3-1-.1-1.9.4-2.6.2-.3.6-.4.9-.2l1.1.7c.3.2.4.6.2.9l-.5.8c-.2.4-.1.9.2 1.4z" />
        </svg>
      </a>
    </div>
  );
}
