import {
  ArrowUpRight,
  Mail,
  MapPin,
  MessageCircle,
  PackageCheck,
  Phone,
  RotateCcw,
  Truck,
} from 'lucide-react';
import { BRAND_CONFIG } from '../config/brand';
import { buildWhatsAppUrl } from '../utils/commerce';

export function CustomerConfidence() {
  const { policies, testimonials } = BRAND_CONFIG;

  const conciergeUrl = buildWhatsAppUrl(
    BRAND_CONFIG.whatsappNumber,
    `Hello ${BRAND_CONFIG.name}, I have a question about an order or bespoke request.`
  );

  return (
    <section
      id="contact"
      className="border-t border-[#1C1917]/10 bg-[#EFEAE0]/45 py-20 md:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-6 md:px-12">
        {/* Illustrative Showcase Perspectives */}
        <div>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="mb-3 text-xs uppercase tracking-[0.26em] text-[#8C6D46]">
                Showcase Perspectives &bull; Illustrative Demo
              </p>
              <h2 className="font-editorial text-4xl font-light text-[#1C1917] sm:text-5xl">
                Designed for effortless client trust
              </h2>
            </div>
            <span className="inline-block border border-[#1C1917]/15 bg-[#F7F4EE] px-3 py-1.5 text-[10px] uppercase tracking-[0.2em] text-[#6B635B]">
              Sample Editorial Copy
            </span>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-10 border-t border-[#1C1917]/10 pt-10 md:mt-12 md:grid-cols-3">
            {testimonials.map((item) => (
              <blockquote
                key={item.id}
                className="flex flex-col justify-between"
              >
                <p className="font-editorial text-xl leading-relaxed font-normal italic text-[#1C1917] sm:text-[22px]">
                  “{item.quote}”
                </p>
                <footer className="mt-6 border-t border-[#1C1917]/10 pt-4">
                  <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#1C1917]">
                    {item.author}
                  </p>
                  <p className="mt-1 text-xs text-[#6B635B]">
                    {item.location} &bull; {item.piece}
                  </p>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>

        {/* Ordering, Delivery, Returns & Studio Contact */}
        <div className="mt-20 border-t border-[#1C1917]/10 pt-14 md:mt-24 md:pt-16">
          <p className="mb-8 border-l-2 border-[#8C6D46] pl-4 text-xs leading-relaxed text-[#6B635B]">
            {policies.demoNotice}
          </p>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Ordering, Delivery & Return Policy */}
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-7">
              <div className="border border-[#1C1917]/10 bg-[#F7F4EE] p-6 sm:p-7">
                <PackageCheck className="h-5 w-5 stroke-[1.25] text-[#8C6D46]" />
                <h3 className="mt-4 font-editorial text-2xl font-normal text-[#1C1917]">
                  How Ordering Works
                </h3>
                <ol className="mt-4 space-y-2.5 text-xs leading-relaxed text-[#44403C] sm:text-sm">
                  {policies.orderingSteps.map((item) => (
                    <li key={item.step}>
                      <span className="font-medium text-[#1C1917]">
                        {item.step}:
                      </span>{' '}
                      {item.detail}
                    </li>
                  ))}
                </ol>
              </div>

              <div className="border border-[#1C1917]/10 bg-[#F7F4EE] p-6 sm:p-7">
                <Truck className="h-5 w-5 stroke-[1.25] text-[#8C6D46]" />
                <h3 className="mt-4 font-editorial text-2xl font-normal text-[#1C1917]">
                  Delivery Policy
                </h3>
                <ul className="mt-4 space-y-2.5 text-xs leading-relaxed text-[#44403C] sm:text-sm">
                  {policies.deliveryPolicy.map((item) => (
                    <li key={item.label}>
                      <span className="font-medium text-[#1C1917]">
                        {item.label}:
                      </span>{' '}
                      {item.detail}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border border-[#1C1917]/10 bg-[#F7F4EE] p-6 sm:col-span-2 sm:p-7">
                <div className="flex items-start gap-3">
                  <RotateCcw className="mt-0.5 h-5 w-5 shrink-0 stroke-[1.25] text-[#8C6D46]" />
                  <div>
                    <h3 className="font-editorial text-2xl font-normal text-[#1C1917]">
                      Returns &amp; Exchanges
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#44403C] sm:text-sm">
                      {policies.returnPolicy}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact & Concierge */}
            <div className="flex flex-col justify-between border border-[#1C1917]/10 bg-[#F7F4EE] p-6 sm:p-7 lg:col-span-5">
              <div>
                <p className="text-[11px] uppercase tracking-[0.24em] text-[#8C6D46]">
                  Atelier &amp; Concierge
                </p>
                <h3 className="mt-2 font-editorial text-3xl font-normal text-[#1C1917]">
                  Visit or write to us
                </h3>

                <div className="mt-6 space-y-4 text-xs text-[#44403C] sm:text-sm">
                  <p className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 stroke-[1.25] text-[#8C6D46]" />
                    <span>
                      {BRAND_CONFIG.location}
                      <span className="mt-0.5 block text-xs text-[#6B635B]">
                        {BRAND_CONFIG.hours}
                      </span>
                    </span>
                  </p>
                  <p className="flex items-center gap-3">
                    <Phone className="h-4 w-4 shrink-0 stroke-[1.25] text-[#8C6D46]" />
                    <span>{BRAND_CONFIG.phoneDisplay}</span>
                  </p>
                  <p className="flex items-center gap-3">
                    <Mail className="h-4 w-4 shrink-0 stroke-[1.25] text-[#8C6D46]" />
                    <a
                      href={`mailto:${BRAND_CONFIG.email}`}
                      className="underline-offset-4 hover:underline"
                    >
                      {BRAND_CONFIG.email}
                    </a>
                  </p>
                  <p className="flex items-center gap-3">
                    <ArrowUpRight className="h-4 w-4 shrink-0 stroke-[1.25] text-[#8C6D46]" />
                    <a
                      href={BRAND_CONFIG.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline-offset-4 hover:underline"
                    >
                      {BRAND_CONFIG.instagramHandle}
                    </a>
                  </p>
                </div>
              </div>

              <a
                href={conciergeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex min-h-[48px] items-center justify-center gap-2.5 bg-[#1C1917] px-6 py-4 text-xs uppercase tracking-[0.22em] text-[#F7F4EE] transition-colors hover:bg-[#6E5233] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8C6D46]"
              >
                <MessageCircle className="h-4 w-4 stroke-[1.5]" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
