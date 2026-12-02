import { BRAND_CONFIG } from '../config/brand';

export function LifestyleExperience() {
  const { experience } = BRAND_CONFIG;

  return (
    <section className="border-t border-[#1C1917]/10 py-20 md:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 md:px-12">
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-7">
            <p className="mb-3 text-xs uppercase tracking-[0.26em] text-[#8C6D46]">
              {experience.eyebrow}
            </p>
            <h2 className="font-editorial text-4xl font-light text-[#1C1917] sm:text-5xl md:text-6xl">
              {experience.headline}
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-sm leading-relaxed text-[#6B635B]">
              {experience.description}
            </p>
          </div>
        </div>

        {/* Wide Campaign Image */}
        <div className="mt-10 overflow-hidden bg-[#EFEAE0] md:mt-12">
          <img
            src={experience.imageSrc}
            alt={experience.imageAlt}
            loading="lazy"
            className="aspect-[16/9] w-full object-cover object-center"
          />
        </div>

        {/* Three Editorial Pillars */}
        <div className="mt-10 grid grid-cols-1 gap-8 border-t border-[#1C1917]/10 pt-10 md:mt-12 md:grid-cols-3">
          {experience.pillars.map((pillar) => (
            <div key={pillar.index}>
              <span className="text-[11px] uppercase tracking-[0.24em] text-[#8C6D46]">
                {pillar.index} &bull; {pillar.tag}
              </span>
              <h3 className="mt-2 font-editorial text-2xl font-normal text-[#1C1917]">
                {pillar.title}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[#6B635B] sm:text-sm">
                {pillar.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
