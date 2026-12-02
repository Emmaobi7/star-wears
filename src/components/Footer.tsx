import { ArrowUpRight, MessageCircle } from 'lucide-react';
import { BRAND_CONFIG } from '../config/brand';
import { buildWhatsAppUrl } from '../utils/commerce';

export function Footer() {
  const whatsAppUrl = buildWhatsAppUrl(
    BRAND_CONFIG.whatsappNumber,
    `Hello ${BRAND_CONFIG.name}, I would like to connect with the studio.`
  );

  return (
    <footer className="border-t border-[#1C1917]/15 bg-[#1C1917] py-16 text-[#F7F4EE]">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 md:px-12">
        <div className="grid grid-cols-1 gap-12 pb-12 md:grid-cols-12">
          {/* Brand */}
          <div className="md:col-span-5">
            <a
              href="#home"
              className="font-editorial text-2xl font-normal tracking-[0.22em] text-[#F7F4EE]"
            >
              {BRAND_CONFIG.name}
            </a>
            <p className="mt-3 font-editorial text-lg italic text-[#D6CEC0]">
              {BRAND_CONFIG.tagline}
            </p>
            <p className="mt-4 max-w-xs text-xs leading-relaxed text-[#A8A095]">
              {BRAND_CONFIG.shortDescription}
            </p>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3">
            <p className="text-[11px] uppercase tracking-[0.24em] text-[#A3845C]">
              Navigation
            </p>
            <ul className="mt-4 space-y-2.5 text-xs tracking-wider text-[#D6CEC0]">
              <li>
                <a href="#home" className="transition-colors hover:text-white">
                  Home
                </a>
              </li>
              <li>
                <a href="#collection" className="transition-colors hover:text-white">
                  Collection
                </a>
              </li>
              <li>
                <a href="#story" className="transition-colors hover:text-white">
                  Our Story
                </a>
              </li>
              <li>
                <a href="#contact" className="transition-colors hover:text-white">
                  Contact &amp; Policies
                </a>
              </li>
            </ul>
          </div>

          {/* Contact & Social */}
          <div className="md:col-span-4">
            <p className="text-[11px] uppercase tracking-[0.24em] text-[#A3845C]">
              Connect
            </p>
            <div className="mt-4 space-y-2.5 text-xs text-[#D6CEC0]">
              <p>{BRAND_CONFIG.location}</p>
              <p>{BRAND_CONFIG.phoneDisplay}</p>
              <p>
                <a
                  href={`mailto:${BRAND_CONFIG.email}`}
                  className="transition-colors hover:text-white"
                >
                  {BRAND_CONFIG.email}
                </a>
              </p>
              <div className="flex flex-wrap items-center gap-6 pt-2">
                <a
                  href={BRAND_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[36px] items-center gap-1.5 text-xs uppercase tracking-[0.18em] text-[#F7F4EE] transition-colors hover:text-[#A3845C]"
                >
                  <ArrowUpRight className="h-4 w-4 stroke-[1.25]" />
                  <span>Instagram</span>
                </a>
                <a
                  href={whatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[36px] items-center gap-1.5 text-xs uppercase tracking-[0.18em] text-[#F7F4EE] transition-colors hover:text-[#A3845C]"
                >
                  <MessageCircle className="h-4 w-4 stroke-[1.25]" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Legal & DCIAFRICA Credit */}
        <div className="flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-[11px] text-[#A8A095] sm:flex-row sm:items-center">
          <p>
            &copy; {new Date().getFullYear()} {BRAND_CONFIG.name}. Showcase
            demonstration.
          </p>
          <p>
            Designed &amp; Developed by{' '}
            <a
              href={BRAND_CONFIG.creditUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium tracking-wider text-[#F7F4EE] underline decoration-[#A3845C]/60 underline-offset-4 transition-colors hover:text-[#A3845C]"
            >
              {BRAND_CONFIG.creditName}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
