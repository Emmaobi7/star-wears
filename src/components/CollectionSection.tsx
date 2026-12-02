import { useMemo, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import type { Product } from '../data/products';
import { formatNaira } from '../utils/commerce';

interface CollectionSectionProps {
  products: Product[];
  onSelectProduct: (product: Product) => void;
}

const CATEGORIES = [
  'All',
  'Leather Goods',
  'Ceramics',
  'Apothecary',
  'Jewellery',
  'Textiles',
  'Homeware',
] as const;

export function CollectionSection({
  products,
  onSelectProduct,
}: CollectionSectionProps) {
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const filteredProducts = useMemo(() => {
    if (activeCategory === 'All') return products;
    return products.filter((p) => p.category === activeCategory);
  }, [activeCategory, products]);

  return (
    <section
      id="collection"
      className="border-t border-[#1C1917]/10 py-20 md:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-6 md:px-12">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end md:gap-8">
          <div>
            <p className="mb-3 text-xs uppercase tracking-[0.26em] text-[#8C6D46]">
              The Curated Catalogue
            </p>
            <h2 className="font-editorial text-4xl font-light text-[#1C1917] sm:text-5xl md:text-6xl">
              Objects of quiet permanence
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-[#6B635B]">
            Each piece is produced in limited runs, pairing heritage Nigerian
            craftsmanship with contemporary architectural restraint.
          </p>
        </div>

        {/* Minimal Category Filter — single-row swipeable rail on mobile, calm editorial bar on desktop */}
        <div
          className="no-scrollbar -mx-5 mt-10 flex flex-nowrap items-center gap-6 overflow-x-auto border-b border-[#1C1917]/10 px-5 sm:-mx-6 sm:px-6 md:mx-0 md:mt-12 md:gap-8 md:overflow-visible md:px-0"
          role="tablist"
          aria-label="Filter collection by category"
        >
          {CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category)}
                className={`relative shrink-0 whitespace-nowrap py-3.5 text-[11px] uppercase tracking-[0.2em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8C6D46] sm:text-xs ${
                  isActive
                    ? 'font-medium text-[#1C1917] after:absolute after:inset-x-0 after:bottom-0 after:h-[1.5px] after:bg-[#1C1917]'
                    : 'text-[#6B635B] hover:text-[#1C1917]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Editorial Product Grid with Varied Proportions */}
        {filteredProducts.length === 0 ? (
          <div className="py-16 text-center">
            <p className="font-editorial text-2xl text-[#1C1917]">
              No pieces currently in this category.
            </p>
            <button
              type="button"
              onClick={() => setActiveCategory('All')}
              className="mt-4 border-b border-[#1C1917] pb-1 text-xs uppercase tracking-[0.2em] text-[#1C1917]"
            >
              View All Pieces
            </button>
          </div>
        ) : (
          <div className="mt-12 grid grid-cols-1 gap-x-8 gap-y-14 sm:grid-cols-2 lg:mt-14 lg:grid-cols-3 lg:gap-y-16">
            {filteredProducts.map((product, index) => {
              const aspectClass =
                product.aspect === 'wide'
                  ? 'aspect-[4/3] sm:col-span-2 lg:col-span-1'
                  : product.aspect === 'square'
                    ? 'aspect-[4/4]'
                    : 'aspect-[3/4]';

              const staggerClass = index % 3 === 1 ? 'lg:mt-10' : '';

              return (
                <article
                  key={product.id}
                  className={`group flex flex-col ${staggerClass}`}
                >
                  <button
                    type="button"
                    onClick={() => onSelectProduct(product)}
                    aria-label={`Inspect ${product.name} — ${formatNaira(product.price)}`}
                    className="w-full text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8C6D46]"
                  >
                    <div
                      className={`relative w-full overflow-hidden bg-[#EFEAE0] ${aspectClass}`}
                    >
                      <img
                        src={product.images[0].src}
                        alt={product.images[0].alt}
                        loading="lazy"
                        className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                      />
                      <div className="pointer-events-none absolute inset-0 bg-[#1C1917]/0 transition-colors duration-500 group-hover:bg-[#1C1917]/5" />
                      <span className="absolute right-4 bottom-4 inline-flex items-center gap-1.5 bg-[#F7F4EE]/95 px-3 py-1.5 text-[10px] uppercase tracking-[0.2em] text-[#1C1917] opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                        View Piece
                        <ArrowUpRight className="h-3 w-3 stroke-[1.5]" />
                      </span>
                    </div>

                    <div className="mt-4 flex items-baseline justify-between gap-4 border-b border-[#1C1917]/10 pb-4 sm:mt-5">
                      <div>
                        <p className="text-[10px] uppercase tracking-[0.24em] text-[#8C6D46]">
                          {product.category}
                        </p>
                        <h3 className="mt-1 font-editorial text-2xl font-normal text-[#1C1917] transition-colors group-hover:text-[#6E5233]">
                          {product.name}
                        </h3>
                        <p className="mt-0.5 text-xs text-[#6B635B]">
                          {product.subtitle}
                        </p>
                      </div>
                      <span className="shrink-0 text-sm font-medium tracking-wide text-[#1C1917]">
                        {formatNaira(product.price)}
                      </span>
                    </div>
                  </button>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
