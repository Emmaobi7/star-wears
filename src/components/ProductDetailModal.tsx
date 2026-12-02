import { useEffect, useRef, useState } from 'react';
import {
  Check,
  ChevronLeft,
  ChevronRight,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  X,
} from 'lucide-react';
import { BRAND_CONFIG } from '../config/brand';
import type { Product, ProductVariant } from '../data/products';
import { useDialogA11y } from '../hooks/useDialogA11y';
import {
  buildSingleProductWhatsAppMessage,
  buildWhatsAppUrl,
  calculateUnitPrice,
  formatNaira,
} from '../utils/commerce';

interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToBag: (product: Product, variant: ProductVariant, quantity: number) => void;
  onOpenBag: () => void;
}

export function ProductDetailModal({
  product,
  onClose,
  onAddToBag,
  onOpenBag,
}: ProductDetailModalProps) {
  const [selectedImageIdx, setSelectedImageIdx] = useState(0);
  const [selectedVariantIdx, setSelectedVariantIdx] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [justAdded, setJustAdded] = useState(false);

  const modalRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setSelectedImageIdx(0);
    setSelectedVariantIdx(0);
    setQuantity(1);
    setJustAdded(false);
  }, [product]);

  useDialogA11y(Boolean(product), modalRef, onClose, closeBtnRef);

  if (!product) return null;

  const activeVariant =
    product.variants[selectedVariantIdx] ?? product.variants[0];
  const unitPrice = calculateUnitPrice(product, activeVariant);
  const totalPrice = unitPrice * quantity;
  const activeImage = product.images[selectedImageIdx] ?? product.images[0];
  const hasMultipleImages = product.images.length > 1;

  const handlePrevImage = () => {
    setSelectedImageIdx((prev) =>
      prev === 0 ? product.images.length - 1 : prev - 1
    );
  };

  const handleNextImage = () => {
    setSelectedImageIdx((prev) =>
      prev === product.images.length - 1 ? 0 : prev + 1
    );
  };

  const handleAddToBag = () => {
    onAddToBag(product, activeVariant, quantity);
    setJustAdded(true);
  };

  const whatsAppMessage = buildSingleProductWhatsAppMessage(
    BRAND_CONFIG.name,
    product,
    activeVariant,
    quantity
  );

  return (
    <div
      className="animate-backdrop-in fixed inset-0 z-50 flex items-end justify-center bg-[#1C1917]/55 p-0 sm:items-center sm:p-6 md:p-10"
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={modalRef}
        className="animate-modal-in relative flex max-h-[95dvh] w-full max-w-5xl flex-col overflow-y-auto bg-[#F7F4EE] shadow-2xl sm:max-h-[92vh] lg:grid lg:grid-cols-12 lg:overflow-hidden"
      >
        {/* Close Button */}
        <button
          ref={closeBtnRef}
          type="button"
          onClick={onClose}
          aria-label="Close product detail"
          className="absolute top-4 right-4 z-10 inline-flex h-11 w-11 items-center justify-center border border-[#1C1917]/15 bg-[#F7F4EE]/95 text-[#1C1917] transition-colors hover:border-[#1C1917] focus-visible:outline-2 focus-visible:outline-[#8C6D46] sm:top-5 sm:right-5"
        >
          <X className="h-4 w-4 stroke-[1.5]" />
        </button>

        {/* Left: Image Gallery */}
        <div className="bg-[#EFEAE0] p-5 sm:p-8 lg:col-span-7 lg:flex lg:flex-col lg:justify-between lg:overflow-y-auto">
          <div className="relative overflow-hidden bg-[#E5DDD0]">
            <img
              key={activeImage.src}
              src={activeImage.src}
              alt={activeImage.alt}
              className="animate-backdrop-in aspect-[4/4] w-full object-cover object-center sm:aspect-[4/3] lg:aspect-[4/4]"
            />

            {hasMultipleImages && (
              <div className="pointer-events-none absolute inset-x-3 top-1/2 flex -translate-y-1/2 justify-between">
                <button
                  type="button"
                  onClick={handlePrevImage}
                  aria-label="Previous product image"
                  className="pointer-events-auto inline-flex h-9 w-9 items-center justify-center border border-[#1C1917]/15 bg-[#F7F4EE]/90 text-[#1C1917] transition-colors hover:bg-[#F7F4EE] focus-visible:outline-2 focus-visible:outline-[#8C6D46]"
                >
                  <ChevronLeft className="h-4 w-4 stroke-[1.5]" />
                </button>
                <button
                  type="button"
                  onClick={handleNextImage}
                  aria-label="Next product image"
                  className="pointer-events-auto inline-flex h-9 w-9 items-center justify-center border border-[#1C1917]/15 bg-[#F7F4EE]/90 text-[#1C1917] transition-colors hover:bg-[#F7F4EE] focus-visible:outline-2 focus-visible:outline-[#8C6D46]"
                >
                  <ChevronRight className="h-4 w-4 stroke-[1.5]" />
                </button>
              </div>
            )}
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
            <p className="font-editorial text-sm italic text-[#6B635B]">
              {activeImage.caption}
            </p>

            {hasMultipleImages && (
              <div
                className="flex items-center gap-2.5"
                role="group"
                aria-label="Product gallery thumbnails"
              >
                {product.images.map((img, idx) => (
                  <button
                    key={img.src + idx}
                    type="button"
                    onClick={() => setSelectedImageIdx(idx)}
                    aria-label={`View image ${idx + 1}: ${img.caption}`}
                    aria-pressed={selectedImageIdx === idx}
                    className={`h-14 w-12 overflow-hidden border transition-all focus-visible:outline-2 focus-visible:outline-[#8C6D46] ${
                      selectedImageIdx === idx
                        ? 'border-[#1C1917] opacity-100'
                        : 'border-transparent opacity-55 hover:opacity-85'
                    }`}
                  >
                    <img
                      src={img.src}
                      alt=""
                      className="h-full w-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right: Product Details & Actions */}
        <div className="flex flex-col justify-between p-6 sm:p-10 lg:col-span-5 lg:overflow-y-auto">
          <div>
            <p className="text-[11px] uppercase tracking-[0.26em] text-[#8C6D46]">
              {product.category}
            </p>
            <h2
              id="product-modal-title"
              className="mt-2 font-editorial text-3xl font-light text-[#1C1917] sm:text-4xl"
            >
              {product.name}
            </h2>
            <p className="mt-1 text-xs text-[#6B635B]">{product.subtitle}</p>

            <p className="mt-5 text-xl font-medium tracking-wide text-[#1C1917]">
              {formatNaira(unitPrice)}
            </p>

            <p className="mt-5 text-sm leading-relaxed text-[#44403C]">
              {product.description}
            </p>

            <p className="mt-3 font-editorial text-base italic text-[#6E5233]">
              {product.editorialNote}
            </p>

            <ul className="mt-6 space-y-2 border-y border-[#1C1917]/10 py-4 text-xs text-[#44403C]">
              {product.craftDetails.map((detail) => (
                <li key={detail} className="flex items-start gap-2.5">
                  <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#8C6D46]" />
                  <span>{detail}</span>
                </li>
              ))}
            </ul>

            {/* Variant Selector */}
            <div className="mt-6">
              <p className="text-[11px] uppercase tracking-[0.22em] text-[#6B635B]">
                Select Option:{' '}
                <span className="font-medium text-[#1C1917]">
                  {activeVariant.label}
                </span>
              </p>
              <div className="mt-3 flex flex-wrap gap-2.5">
                {product.variants.map((variant, idx) => {
                  const isSelected = idx === selectedVariantIdx;
                  return (
                    <button
                      key={variant.id}
                      type="button"
                      onClick={() => {
                        setSelectedVariantIdx(idx);
                        setJustAdded(false);
                      }}
                      aria-pressed={isSelected}
                      className={`inline-flex min-h-[40px] items-center gap-2 border px-3.5 py-2 text-xs transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8C6D46] ${
                        isSelected
                          ? 'border-[#1C1917] bg-[#1C1917] text-[#F7F4EE]'
                          : 'border-[#1C1917]/20 bg-transparent text-[#1C1917] hover:border-[#1C1917]'
                      }`}
                    >
                      {variant.swatch && (
                        <span
                          className="h-3 w-3 rounded-full border border-white/30"
                          style={{ backgroundColor: variant.swatch }}
                        />
                      )}
                      <span>{variant.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Quantity Selector */}
            <div className="mt-6 flex items-center justify-between">
              <span className="text-[11px] uppercase tracking-[0.22em] text-[#6B635B]">
                Quantity
              </span>
              <div className="inline-flex items-center border border-[#1C1917]/25">
                <button
                  type="button"
                  disabled={quantity <= 1}
                  onClick={() => {
                    setQuantity((q) => Math.max(1, q - 1));
                    setJustAdded(false);
                  }}
                  aria-label="Decrease quantity"
                  className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center text-[#1C1917] transition-colors hover:bg-[#EFEAE0] disabled:cursor-not-allowed disabled:opacity-35 focus-visible:outline-2 focus-visible:outline-[#8C6D46]"
                >
                  <Minus className="h-3.5 w-3.5 stroke-[1.5]" />
                </button>
                <span
                  aria-live="polite"
                  className="min-w-10 text-center text-xs font-medium text-[#1C1917]"
                >
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setQuantity((q) => q + 1);
                    setJustAdded(false);
                  }}
                  aria-label="Increase quantity"
                  className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center text-[#1C1917] transition-colors hover:bg-[#EFEAE0] focus-visible:outline-2 focus-visible:outline-[#8C6D46]"
                >
                  <Plus className="h-3.5 w-3.5 stroke-[1.5]" />
                </button>
              </div>
            </div>
          </div>

          {/* CTAs */}
          <div className="mt-8 space-y-3 pt-4">
            <button
              type="button"
              onClick={handleAddToBag}
              className="flex min-h-[48px] w-full items-center justify-center gap-2.5 bg-[#1C1917] px-6 py-4 text-xs uppercase tracking-[0.22em] text-[#F7F4EE] transition-colors duration-300 hover:bg-[#6E5233] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8C6D46]"
            >
              {justAdded ? (
                <>
                  <Check className="h-4 w-4 stroke-[1.75]" />
                  <span>Added to Your Bag</span>
                </>
              ) : (
                <>
                  <ShoppingBag className="h-4 w-4 stroke-[1.5]" />
                  <span>Add to Bag &mdash; {formatNaira(totalPrice)}</span>
                </>
              )}
            </button>

            {justAdded && (
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenBag();
                }}
                className="flex min-h-[44px] w-full items-center justify-center border border-[#8C6D46] bg-[#EFEAE0]/60 px-6 py-3 text-xs uppercase tracking-[0.22em] text-[#6E5233] transition-colors hover:bg-[#EFEAE0] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8C6D46]"
              >
                View Shopping Bag
              </button>
            )}

            <a
              href={buildWhatsAppUrl(
                BRAND_CONFIG.whatsappNumber,
                whatsAppMessage
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-[48px] w-full items-center justify-center gap-2.5 border border-[#1C1917] bg-transparent px-6 py-3.5 text-xs uppercase tracking-[0.22em] text-[#1C1917] transition-colors duration-300 hover:bg-[#EFEAE0] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8C6D46]"
            >
              <MessageCircle className="h-4 w-4 stroke-[1.5]" />
              <span>Order via WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
