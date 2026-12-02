import { ArrowDownRight, ArrowRight } from 'lucide-react';
import { BRAND_CONFIG } from '../config/brand';

export function Hero() {
  const { hero } = BRAND_CONFIG;

  return (
    <section
      id="home"
      className="relative overflow-hidden pt-24 pb-16 sm:pt-28 sm:pb-20 md:pt-36 md:pb-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-6 md:px-12">
        {/* Top subtle campaign metadata */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-[#1C1917]/10 pb-4 text-[11px] uppercase tracking-[0.25em] text-[#6B635B] md:mb-10">
          <span>{BRAND_CONFIG.name} &bull; Curated Objects</span>
          <span className="hidden sm:inline">{BRAND_CONFIG.tagline}</span>
        </div>

        {/* Asymmetric Editorial Grid */}
        <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Typography Column */}
          <div className="animate-editorial-in lg:col-span-6 lg:pb-12">
            <p className="mb-4 text-xs uppercase tracking-[0.26em] text-[#8C6D46] md:mb-5">
              {hero.eyebrow}
            </p>

            <h1 className="font-editorial text-[44px] leading-[1.03] font-light tracking-[-0.01em] text-[#1C1917] sm:text-6xl md:text-7xl lg:text-[80px]">
              {hero.headlinePrefix}{' '}
              <span className="font-normal italic text-[#6E5233]">
                {hero.headlineAccent}
              </span>
            </h1>

            <p className="mt-6 max-w-md text-sm leading-relaxed text-[#44403C] sm:mt-8 sm:text-base">
              {hero.description}
            </p>

            <div className="mt-8 flex flex-col items-start gap-4 sm:mt-10 sm:flex-row sm:flex-wrap sm:items-center sm:gap-6">
              <a
                href="#collection"
                className="group inline-flex min-h-[48px] w-full items-center justify-center gap-3 bg-[#1C1917] px-7 py-4 text-xs uppercase tracking-[0.22em] text-[#F7F4EE] transition-colors duration-300 hover:bg-[#6E5233] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8C6D46] sm:w-auto"
              >
                <span>{hero.primaryCta}</span>
                <ArrowRight className="h-4 w-4 stroke-[1.5] transition-transform duration-300 group-hover:translate-x-1" />
              </a>

              <a
                href="#story"
                className="group inline-flex min-h-[44px] items-center gap-2 border-b border-[#1C1917]/40 pb-1 text-xs uppercase tracking-[0.22em] text-[#1C1917] transition-colors hover:border-[#8C6D46] hover:text-[#8C6D46] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8C6D46]"
              >
                <span>{hero.secondaryCta}</span>
                <ArrowDownRight className="h-3.5 w-3.5 stroke-[1.5] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </a>
            </div>
          </div>

          {/* Right Editorial Photography Column */}
          <div className="lg:col-span-6">
            <div className="relative">
              <div className="overflow-hidden bg-[#EFEAE0]">
                <img
                  src={hero.imageSrc}
                  alt={hero.imageAlt}
                  fetchPriority="high"
                  className="aspect-[3/4] w-full object-cover object-center transition-transform duration-1000 ease-out hover:scale-[1.02]"
                />
              </div>

              <div className="mt-4 flex items-center justify-between text-[11px] uppercase tracking-[0.2em] text-[#6B635B]">
                <span>{hero.imageCaption}</span>
                <span>{hero.locationTag}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
