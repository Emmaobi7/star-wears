import type { Product, ProductVariant } from '../data/products';

export interface BagItem {
  key: string;
  product: Product;
  variant: ProductVariant;
  quantity: number;
  unitPrice: number;
}
