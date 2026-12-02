import { BRAND_CONFIG } from '../config/brand';

export function BrandStory() {
  const { story } = BRAND_CONFIG;

  return (
    <section
      id="story"
      className="border-t border-[#1C1917]/10 bg-[#EFEAE0]/55 py-20 md:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-6 md:px-12">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-16">
          {/* Photography */}
          <div className="lg:col-span-6">
            <div className="overflow-hidden bg-[#E5DDD0]">
              <img
                src={story.imageSrc}
                alt={story.imageAlt}
                loading="lazy"
                className="aspect-[3/4] w-full object-cover object-center"
              />
            </div>
            <p className="mt-4 text-[11px] uppercase tracking-[0.22em] text-[#6B635B]">
              {story.imageCaption}
            </p>
          </div>

          {/* Editorial Copy */}
          <div className="lg:col-span-6">
            <p className="mb-4 text-xs uppercase tracking-[0.26em] text-[#8C6D46]">
              {story.eyebrow}
            </p>
            <h2 className="font-editorial text-4xl leading-[1.08] font-light text-[#1C1917] sm:text-5xl">
              {story.headlinePrefix}{' '}
              <span className="italic text-[#6E5233]">
                {story.headlineAccent}
              </span>
            </h2>

            <div className="mt-8 space-y-5 text-sm leading-relaxed text-[#44403C] sm:text-base">
              {story.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-10 grid grid-cols-3 gap-4 border-t border-[#1C1917]/10 pt-8 sm:gap-6">
              {story.pillars.map((pillar) => (
                <div key={pillar.label}>
                  <p className="font-editorial text-2xl font-light text-[#1C1917] sm:text-3xl">
                    {pillar.value}
                  </p>
                  <p className="mt-1 text-[10px] uppercase tracking-[0.18em] text-[#6B635B] sm:text-[11px]">
                    {pillar.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
