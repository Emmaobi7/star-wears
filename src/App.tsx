import { useEffect, useState } from 'react';
import { BagDrawer } from './components/BagDrawer';
import { BrandStory } from './components/BrandStory';
import { CollectionSection } from './components/CollectionSection';
import { CustomerConfidence } from './components/CustomerConfidence';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { LifestyleExperience } from './components/LifestyleExperience';
import { Navbar } from './components/Navbar';
import { ProductDetailModal } from './components/ProductDetailModal';
import { PRODUCTS, type Product, type ProductVariant } from './data/products';
import type { BagItem } from './types/bag';
import {
  addItemToBag,
  removeBagItem,
  sanitizeBagItems,
  updateBagItemQuantity,
} from './utils/commerce';

const BAG_STORAGE_KEY = 'maison-elan-bag-v1';

export function App() {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isBagOpen, setIsBagOpen] = useState(false);
  const [bagItems, setBagItems] = useState<BagItem[]>(() => {
    try {
      const saved = localStorage.getItem(BAG_STORAGE_KEY);
      if (!saved) return [];
      return sanitizeBagItems(JSON.parse(saved), PRODUCTS);
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(BAG_STORAGE_KEY, JSON.stringify(bagItems));
    } catch {
      // Ignore storage quota errors
    }
  }, [bagItems]);

  const handleAddToBag = (
    product: Product,
    variant: ProductVariant,
    quantity: number
  ) => {
    setBagItems((prev) => addItemToBag(prev, product, variant, quantity));
  };

  const handleUpdateQuantity = (key: string, delta: number) => {
    setBagItems((prev) => updateBagItemQuantity(prev, key, delta));
  };

  const handleRemoveItem = (key: string) => {
    setBagItems((prev) => removeBagItem(prev, key));
  };

  const totalBagCount = bagItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen bg-[#F7F4EE] text-[#1C1917]">
      <Navbar bagCount={totalBagCount} onOpenBag={() => setIsBagOpen(true)} />

      <main>
        <Hero />
        <CollectionSection
          products={PRODUCTS}
          onSelectProduct={(product) => setSelectedProduct(product)}
        />
        <BrandStory />
        <LifestyleExperience />
        <CustomerConfidence />
      </main>

      <Footer />

      <ProductDetailModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToBag={handleAddToBag}
        onOpenBag={() => setIsBagOpen(true)}
      />

      <BagDrawer
        isOpen={isBagOpen}
        items={bagItems}
        onClose={() => setIsBagOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
      />

      <FloatingWhatsApp isHidden={Boolean(selectedProduct) || isBagOpen} />
    </div>
  );
}

export default App;
