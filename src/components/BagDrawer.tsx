import { useRef } from 'react';
import {
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import { BRAND_CONFIG } from '../config/brand';
import { useDialogA11y } from '../hooks/useDialogA11y';
import type { BagItem } from '../types/bag';
import {
  buildBagWhatsAppMessage,
  buildWhatsAppUrl,
  formatNaira,
} from '../utils/commerce';

interface BagDrawerProps {
  isOpen: boolean;
  items: BagItem[];
  onClose: () => void;
  onUpdateQuantity: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
}

export function BagDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
}: BagDrawerProps) {
  const drawerRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useDialogA11y(isOpen, drawerRef, onClose, closeBtnRef);

  if (!isOpen) return null;

  const subtotal = items.reduce(
    (sum, item) => sum + item.unitPrice * item.quantity,
    0
  );

  const whatsAppBagMessage = buildBagWhatsAppMessage(BRAND_CONFIG.name, items);

  return (
    <div
      className="animate-backdrop-in fixed inset-0 z-50 flex justify-end bg-[#1C1917]/50"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Bag"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={drawerRef}
        className="animate-drawer-in flex h-full w-full max-w-md flex-col bg-[#F7F4EE] shadow-2xl"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#1C1917]/10 px-6 py-5">
          <div>
            <p className="text-[10px] uppercase tracking-[0.25em] text-[#8C6D46]">
              Your Selection
            </p>
            <h2 className="mt-0.5 font-editorial text-2xl font-normal text-[#1C1917]">
              Shopping Bag
            </h2>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close shopping bag"
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center text-[#1C1917] transition-opacity hover:opacity-70 focus-visible:outline-2 focus-visible:outline-[#8C6D46]"
          >
            <X className="h-5 w-5 stroke-[1.25]" />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-6 py-6">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <ShoppingBag className="h-8 w-8 stroke-[1] text-[#8C6D46]" />
              <p className="mt-4 font-editorial text-2xl text-[#1C1917]">
                Your bag is currently empty
              </p>
              <p className="mt-2 max-w-xs text-xs leading-relaxed text-[#6B635B]">
                Explore the collection to select handcrafted pieces for your home
                or wardrobe.
              </p>
              <a
                href="#collection"
                onClick={onClose}
                className="mt-8 inline-flex min-h-[44px] items-center border border-[#1C1917] px-6 py-3 text-xs uppercase tracking-[0.22em] text-[#1C1917] transition-colors hover:bg-[#1C1917] hover:text-[#F7F4EE] focus-visible:outline-2 focus-visible:outline-[#8C6D46]"
              >
                Explore Collection
              </a>
            </div>
          ) : (
            <ul className="divide-y divide-[#1C1917]/10">
              {items.map((item) => (
                <li key={item.key} className="flex gap-4 py-6 first:pt-0">
                  <img
                    src={item.product.images[0].src}
                    alt={item.product.name}
                    className="h-24 w-20 shrink-0 bg-[#EFEAE0] object-cover"
                  />
                  <div className="flex flex-1 flex-col justify-between">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h3 className="font-editorial text-lg font-normal text-[#1C1917]">
                          {item.product.name}
                        </h3>
                        <p className="text-xs text-[#6B635B]">
                          {item.variant.label}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.key)}
                        aria-label={`Remove ${item.product.name}`}
                        className="inline-flex h-8 w-8 items-center justify-center text-[#6B635B] transition-colors hover:text-[#1C1917] focus-visible:outline-2 focus-visible:outline-[#8C6D46]"
                      >
                        <Trash2 className="h-4 w-4 stroke-[1.25]" />
                      </button>
                    </div>

                    <div className="mt-3 flex items-center justify-between">
                      <div className="inline-flex items-center border border-[#1C1917]/20">
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(item.key, -1)}
                          aria-label={`Decrease quantity of ${item.product.name}`}
                          className="inline-flex h-9 w-9 items-center justify-center text-[#1C1917] hover:bg-[#EFEAE0] focus-visible:outline-2 focus-visible:outline-[#8C6D46]"
                        >
                          <Minus className="h-3 w-3 stroke-[1.5]" />
                        </button>
                        <span className="min-w-8 text-center text-xs text-[#1C1917]">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(item.key, 1)}
                          aria-label={`Increase quantity of ${item.product.name}`}
                          className="inline-flex h-9 w-9 items-center justify-center text-[#1C1917] hover:bg-[#EFEAE0] focus-visible:outline-2 focus-visible:outline-[#8C6D46]"
                        >
                          <Plus className="h-3 w-3 stroke-[1.5]" />
                        </button>
                      </div>

                      <span className="text-sm font-medium text-[#1C1917]">
                        {formatNaira(item.unitPrice * item.quantity)}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="border-t border-[#1C1917]/10 bg-[#EFEAE0]/60 px-6 py-6">
            <div className="flex items-baseline justify-between">
              <span className="text-xs uppercase tracking-[0.2em] text-[#6B635B]">
                Subtotal
              </span>
              <span className="font-editorial text-2xl font-normal text-[#1C1917]">
                {formatNaira(subtotal)}
              </span>
            </div>
            <p className="mt-1.5 text-[11px] text-[#6B635B]">
              Delivery and gift-wrapping preferences are confirmed directly via
              WhatsApp.
            </p>

            <a
              href={buildWhatsAppUrl(
                BRAND_CONFIG.whatsappNumber,
                whatsAppBagMessage
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 flex min-h-[48px] w-full items-center justify-center gap-2.5 bg-[#1C1917] px-6 py-4 text-xs uppercase tracking-[0.22em] text-[#F7F4EE] transition-colors duration-300 hover:bg-[#6E5233] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8C6D46]"
            >
              <MessageCircle className="h-4 w-4 stroke-[1.5]" />
              <span>Order Bag via WhatsApp</span>
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
