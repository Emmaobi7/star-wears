import type { Product, ProductVariant } from '../data/products';
import type { BagItem } from '../types/bag';

export function formatNaira(amount: number): string {
  const safeAmount = Number.isFinite(amount) ? Math.round(amount) : 0;
  return `₦${safeAmount.toLocaleString('en-NG')}`;
}

export function buildWhatsAppUrl(phoneNumber: string, message: string): string {
  const sanitizedPhone = phoneNumber.replace(/[^\d]/g, '');
  return `https://wa.me/${sanitizedPhone}?text=${encodeURIComponent(message)}`;
}

export function resolveVariant(
  product: Product,
  variantId: string
): ProductVariant | null {
  return product.variants.find((v) => v.id === variantId) ?? null;
}

export function calculateUnitPrice(
  product: Product,
  variant: ProductVariant
): number {
  return product.price + (variant.priceDelta ?? 0);
}

export function buildSingleProductWhatsAppMessage(
  brandName: string,
  product: Product,
  variant: ProductVariant,
  quantity: number
): string {
  const safeQty = Math.max(1, Math.floor(quantity));
  const unitPrice = calculateUnitPrice(product, variant);
  const totalPrice = unitPrice * safeQty;

  return [
    `Hello ${brandName}, I would like to place an order:`,
    ``,
    `• Piece: ${product.name}`,
    `• Option: ${variant.label}`,
    `• Quantity: ${safeQty}`,
    `• Unit Price: ${formatNaira(unitPrice)}`,
    `• Total: ${formatNaira(totalPrice)}`,
    ``,
    `Please confirm availability and next steps for delivery.`,
  ].join('\n');
}

export function buildBagWhatsAppMessage(
  brandName: string,
  items: BagItem[]
): string {
  const subtotal = items.reduce(
    (sum, item) => sum + item.unitPrice * item.quantity,
    0
  );

  return [
    `Hello ${brandName}, I would like to order the following curated pieces:`,
    ``,
    ...items.map(
      (item, idx) =>
        `${idx + 1}. ${item.product.name} (${item.variant.label}) × ${
          item.quantity
        } — ${formatNaira(item.unitPrice * item.quantity)}`
    ),
    ``,
    `Subtotal: ${formatNaira(subtotal)}`,
    ``,
    `Please confirm availability and delivery details.`,
  ].join('\n');
}

export function addItemToBag(
  items: BagItem[],
  product: Product,
  variant: ProductVariant,
  quantity: number
): BagItem[] {
  const validVariant = resolveVariant(product, variant.id);
  if (!validVariant) return items;

  const safeQty = Math.max(1, Math.floor(quantity));
  const key = `${product.id}__${validVariant.id}`;
  const unitPrice = calculateUnitPrice(product, validVariant);

  const existing = items.find((item) => item.key === key);
  if (existing) {
    return items.map((item) =>
      item.key === key
        ? { ...item, quantity: item.quantity + safeQty, unitPrice }
        : item
    );
  }

  return [
    ...items,
    { key, product, variant: validVariant, quantity: safeQty, unitPrice },
  ];
}

export function updateBagItemQuantity(
  items: BagItem[],
  key: string,
  delta: number
): BagItem[] {
  return items
    .map((item) =>
      item.key === key ? { ...item, quantity: item.quantity + delta } : item
    )
    .filter((item) => item.quantity > 0);
}

export function removeBagItem(items: BagItem[], key: string): BagItem[] {
  return items.filter((item) => item.key !== key);
}

/**
 * Re-validates persisted bag entries against the current catalogue so stale
 * prices, deleted products, or invalid variants never corrupt totals.
 */
export function sanitizeBagItems(
  rawItems: unknown,
  catalogue: Product[]
): BagItem[] {
  if (!Array.isArray(rawItems)) return [];

  const sanitized: BagItem[] = [];

  for (const entry of rawItems) {
    if (!entry || typeof entry !== 'object') continue;
    const candidate = entry as Partial<BagItem>;
    const productId = candidate.product?.id;
    const variantId = candidate.variant?.id;
    const quantity = candidate.quantity;

    if (
      typeof productId !== 'string' ||
      typeof variantId !== 'string' ||
      typeof quantity !== 'number' ||
      !Number.isFinite(quantity) ||
      quantity < 1
    ) {
      continue;
    }

    const liveProduct = catalogue.find((p) => p.id === productId);
    if (!liveProduct) continue;

    const liveVariant = resolveVariant(liveProduct, variantId);
    if (!liveVariant) continue;

    const key = `${liveProduct.id}__${liveVariant.id}`;
    const unitPrice = calculateUnitPrice(liveProduct, liveVariant);

    sanitized.push({
      key,
      product: liveProduct,
      variant: liveVariant,
      quantity: Math.floor(quantity),
      unitPrice,
    });
  }

  return sanitized;
}
