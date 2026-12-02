import assert from 'node:assert/strict';
import test from 'node:test';
import { PRODUCTS } from '../src/data/products';
import {
  addItemToBag,
  buildBagWhatsAppMessage,
  buildSingleProductWhatsAppMessage,
  buildWhatsAppUrl,
  calculateUnitPrice,
  formatNaira,
  removeBagItem,
  resolveVariant,
  sanitizeBagItems,
  updateBagItemQuantity,
} from '../src/utils/commerce';

test('formatNaira formats NGN amounts consistently', () => {
  assert.equal(formatNaira(145000), '₦145,000');
  assert.equal(formatNaira(36500), '₦36,500');
  assert.equal(formatNaira(0), '₦0');
  assert.equal(formatNaira(Number.NaN), '₦0');
});

test('resolveVariant validates variants against product', () => {
  const tote = PRODUCTS[0];
  assert.ok(resolveVariant(tote, 'cognac'));
  assert.equal(resolveVariant(tote, 'non-existent'), null);
});

test('calculateUnitPrice applies variant priceDelta accurately', () => {
  const candle = PRODUCTS.find((p) => p.id === 'oud-amber-candle');
  if (!candle) throw new Error('Expected candle product');
  const standard = candle.variants[0];
  const atelier = candle.variants[1];
  assert.equal(calculateUnitPrice(candle, standard), 36500);
  assert.equal(calculateUnitPrice(candle, atelier), 55000);
});

test('bag lifecycle: add, merge same variant, update quantity, remove', () => {
  const tote = PRODUCTS[0];
  const cognac = tote.variants[0];
  const espresso = tote.variants[1];

  let bag = addItemToBag([], tote, cognac, 1);
  assert.equal(bag.length, 1);
  assert.equal(bag[0].quantity, 1);

  // Adding same product + variant merges quantities
  bag = addItemToBag(bag, tote, cognac, 2);
  assert.equal(bag.length, 1);
  assert.equal(bag[0].quantity, 3);

  // Adding different variant creates distinct line item
  bag = addItemToBag(bag, tote, espresso, 1);
  assert.equal(bag.length, 2);

  // Decrementing to 0 removes the item
  bag = updateBagItemQuantity(bag, bag[1].key, -1);
  assert.equal(bag.length, 1);

  // Explicit removal
  bag = removeBagItem(bag, bag[0].key);
  assert.equal(bag.length, 0);
});

test('sanitizeBagItems discards invalid entries and refreshes unitPrice from catalogue', () => {
  const candle = PRODUCTS.find((p) => p.id === 'oud-amber-candle');
  if (!candle) throw new Error('Expected candle product');

  const staleOrCorrupted = [
    {
      key: 'oud-amber-candle__520g',
      product: { ...candle, price: 1 }, // tampered/stale price
      variant: candle.variants[1],
      quantity: 2,
      unitPrice: 1,
    },
    {
      key: 'deleted__v1',
      product: { id: 'deleted-product' },
      variant: { id: 'v1' },
      quantity: 1,
      unitPrice: 1000,
    },
    'invalid-entry',
  ];

  const clean = sanitizeBagItems(staleOrCorrupted, PRODUCTS);
  assert.equal(clean.length, 1);
  assert.equal(clean[0].unitPrice, 55000);
  assert.equal(clean[0].quantity, 2);
});

test('WhatsApp message and URL encoding for single product and bag', () => {
  const tote = PRODUCTS[0];
  const cognac = tote.variants[0];

  const singleMsg = buildSingleProductWhatsAppMessage(
    'MAISON ÉLAN',
    tote,
    cognac,
    2
  );
  assert.match(singleMsg, /The Ikoyi Structured Tote/);
  assert.match(singleMsg, /Cognac Saddle/);
  assert.match(singleMsg, /Quantity: 2/);
  assert.match(singleMsg, /₦290,000/);

  const url = buildWhatsAppUrl('+234 800 000 0000', singleMsg);
  assert.ok(url.startsWith('https://wa.me/2348000000000?text='));
  assert.equal(
    decodeURIComponent(url.split('?text=')[1]),
    singleMsg
  );

  const bag = addItemToBag([], tote, cognac, 2);
  const bagMsg = buildBagWhatsAppMessage('MAISON ÉLAN', bag);
  assert.match(bagMsg, /1\. The Ikoyi Structured Tote \(Cognac Saddle\) × 2 — ₦290,000/);
  assert.match(bagMsg, /Subtotal: ₦290,000/);
});
