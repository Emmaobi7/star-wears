export interface ProductVariant {
  id: string;
  label: string;
  priceDelta?: number;
  swatch?: string;
}

export interface ProductImage {
  src: string;
  alt: string;
  caption: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  subtitle: string;
  category: 'Leather Goods' | 'Ceramics' | 'Apothecary' | 'Jewellery' | 'Textiles' | 'Homeware';
  price: number;
  description: string;
  editorialNote: string;
  craftDetails: string[];
  variants: ProductVariant[];
  images: ProductImage[];
  aspect: 'tall' | 'square' | 'wide';
}

export const PRODUCTS: Product[] = [
  {
    id: 'ikoyi-structured-tote',
    slug: 'ikoyi-structured-tote',
    name: 'The Ikoyi Structured Tote',
    subtitle: 'Full-grain vegetable-tanned leather',
    category: 'Leather Goods',
    price: 145000,
    description:
      'Cut from supple, vegetable-tanned Nigerian full-grain hide and saddle-stitched by hand with waxed linen thread. Designed to hold its architectural silhouette while softening gracefully with every journey.',
    editorialNote: 'Crafted over 14 hours in our Ikoyi leatherwork studio.',
    craftDetails: [
      'Vegetable-tanned full-grain local hide',
      'Hand-stitched waxed linen seams & raw-edge burnishing',
      'Custom solid brushed-brass clasp & interior slip pocket',
    ],
    variants: [
      { id: 'cognac', label: 'Cognac Saddle', swatch: '#8C5230' },
      { id: 'espresso', label: 'Espresso Bark', swatch: '#3D2B22' },
      { id: 'sienna', label: 'Raw Sienna', swatch: '#A66E4E' },
    ],
    images: [
      {
        src: '/images/product-tote.jpg',
        alt: 'The Ikoyi Structured Tote in Cognac Saddle leather on travertine stone',
        caption: 'Front profile — Cognac Saddle',
      },
      {
        src: '/images/story-atelier.jpg',
        alt: 'Artisan hands saddle-stitching full-grain cognac leather in the Lagos atelier',
        caption: 'Hand-stitching detail at the atelier',
      },
      {
        src: '/images/hero.jpg',
        alt: 'MAISON ÉLAN leather tote styled alongside ceramic vessel and bronze cuff',
        caption: 'Editorial campaign styling',
      },
    ],
    aspect: 'tall',
  },
  {
    id: 'ado-stoneware-vessel',
    slug: 'ado-stoneware-vessel',
    name: 'Ado Stoneware Vessel',
    subtitle: 'Hand-thrown unglazed clay',
    category: 'Ceramics',
    price: 58000,
    description:
      'Thrown on a slow wheel using mineral-rich clay and fired in small batches for a tactile, unglazed matte exterior. Each vessel carries subtle organic variations that celebrate the potter’s hand.',
    editorialNote: 'Watertight glazed interior for fresh stems or dried botanicals.',
    craftDetails: [
      'Wheel-thrown raw stoneware clay',
      'Matte sand-washed exterior with sealed interior',
      'Numbered and stamped at the base',
    ],
    variants: [
      { id: 'tall', label: 'Tall Sculpted (32cm)' },
      { id: 'low', label: 'Low Amphora (22cm)', priceDelta: -8000 },
    ],
    images: [
      {
        src: '/images/product-ceramic.jpg',
        alt: 'Ado Stoneware Vessel in unglazed sand-coloured clay on limestone',
        caption: 'Sculpted silhouette in warm daylight',
      },
      {
        src: '/images/lifestyle-campaign.jpg',
        alt: 'Ado Stoneware Vessel styled on a travertine coffee table in a sunlit Lagos living room',
        caption: 'Styled in situ — Lagos residence',
      },
    ],
    aspect: 'square',
  },
  {
    id: 'oud-amber-candle',
    slug: 'oud-amber-candle',
    name: 'Oud & Smoked Amber Candle',
    subtitle: 'Hand-poured beeswax & botanicals',
    category: 'Apothecary',
    price: 36500,
    description:
      'A quiet, enveloping scent blending West African frankincense, warm smoked amber, cedarwood, and a whisper of dry oud. Poured into a reusable heavy smoked-amber glass vessel topped with a solid brushed-bronze lid.',
    editorialNote: 'Approximately 60 hours of clean, slow burn.',
    craftDetails: [
      '100% natural beeswax & coconut-soy blend',
      'Unbleached braided cotton wick',
      'Solid spun brushed-bronze snuffer lid',
    ],
    variants: [
      { id: '280g', label: '280g Single Wick' },
      { id: '520g', label: '520g Atelier Edition', priceDelta: 18500 },
    ],
    images: [
      {
        src: '/images/product-candle.jpg',
        alt: 'Oud & Smoked Amber Candle in matte amber glass with brushed bronze lid',
        caption: 'Smoked amber vessel & bronze lid',
      },
      {
        src: '/images/lifestyle-campaign.jpg',
        alt: 'Sunlit interior space evoking the warmth of the Oud & Smoked Amber Candle',
        caption: 'Warmth for quiet evening rituals',
      },
    ],
    aspect: 'tall',
  },
  {
    id: 'ife-bronze-cuff',
    slug: 'ife-bronze-cuff',
    name: 'Ife Hammered Bronze Cuff',
    subtitle: 'Lost-wax cast satin bronze',
    category: 'Jewellery',
    price: 64000,
    description:
      'Inspired by centuries-old West African bronze casting traditions, this sculptural cuff is hand-forged and lightly hammered for a quiet, organic sheen that catches warm afternoon light.',
    editorialNote: 'Develops a deeper, personal patina with wear.',
    craftDetails: [
      'Solid artisanal bronze, nickel-free',
      'Hand-hammered texture with satin finish',
      'Delivered in a raw linen drawstring pouch',
    ],
    variants: [
      { id: 'sm', label: 'Small / Medium (58mm)' },
      { id: 'ml', label: 'Medium / Large (64mm)' },
    ],
    images: [
      {
        src: '/images/product-cuff.jpg',
        alt: 'Ife Hammered Bronze Cuff resting on raw cream travertine stone',
        caption: 'Hand-hammered satin bronze finish',
      },
      {
        src: '/images/hero.jpg',
        alt: 'Ife Bronze Cuff styled with leather and ceramic pieces',
        caption: 'Campaign still life',
      },
    ],
    aspect: 'square',
  },
  {
    id: 'aso-oke-loomed-throw',
    slug: 'aso-oke-loomed-throw',
    name: 'Aso-Oke Loomed Throw',
    subtitle: 'Handwoven organic cotton & raw silk',
    category: 'Textiles',
    price: 88000,
    description:
      'Woven on traditional narrow strip looms by master weavers in Oyo State and finished with hand-knotted fringe. Substantial yet breathable, it drapes effortlessly across a linen daybed or reading chair.',
    editorialNote: '150cm × 210cm — each piece takes six days on the loom.',
    craftDetails: [
      '80% unbleached Nigerian cotton, 20% raw silk',
      'Muted bronze selvedge stripe motif',
      'Hand-knotted organic fringe',
    ],
    variants: [
      { id: 'oatmeal-bronze', label: 'Oatmeal & Bronze', swatch: '#D6CBB8' },
      { id: 'warm-ivory', label: 'Warm Ivory', swatch: '#EFEAE0' },
    ],
    images: [
      {
        src: '/images/product-throw.jpg',
        alt: 'Folded Aso-Oke Loomed Throw in oatmeal ivory and bronze on an oak bench',
        caption: 'Oatmeal & Bronze weave detail',
      },
      {
        src: '/images/lifestyle-campaign.jpg',
        alt: 'Linen and woven textiles in a sunlit contemporary West African living space',
        caption: 'In the living space',
      },
    ],
    aspect: 'tall',
  },
  {
    id: 'baobab-neroli-elixir',
    slug: 'baobab-neroli-elixir',
    name: 'Baobab & Neroli Body Elixir',
    subtitle: 'Cold-pressed botanical body oil',
    category: 'Apothecary',
    price: 42000,
    description:
      'A weightless, fast-absorbing body and skin oil cold-pressed from wild-harvested baobab seed, marula, and sweet almond, delicately scented with Tunisian neroli and crushed vetiver root.',
    editorialNote: 'Formulated without synthetic fragrance or silicones.',
    craftDetails: [
      'Cold-pressed baobab, marula & sweet almond oils',
      'UV-protective frosted amber glass bottle',
      'Small-batch botanical maceration',
    ],
    variants: [
      { id: '100ml', label: '100ml Apothecary Dropper' },
      { id: '200ml', label: '200ml Refill Flask', priceDelta: 26000 },
    ],
    images: [
      {
        src: '/images/product-elixir.jpg',
        alt: 'Baobab & Neroli Body Elixir in frosted amber glass dropper bottle on travertine',
        caption: '100ml frosted amber glass bottle',
      },
      {
        src: '/images/product-candle.jpg',
        alt: 'Apothecary collection pairing',
        caption: 'Part of the Evening Ritual collection',
      },
    ],
    aspect: 'square',
  },
  {
    id: 'benin-walnut-tray',
    slug: 'benin-walnut-tray',
    name: 'Benin Walnut Valet Tray',
    subtitle: 'Hand-carved Nigerian hardwood',
    category: 'Homeware',
    price: 49500,
    description:
      'Carved from a single plank of sustainably sourced Nigerian walnut and finished with pure beeswax and cold-pressed tung oil. Ideal for keys, jewellery, or serving espresso on a travertine table.',
    editorialNote: 'Unique wood grain — no two trays are identical.',
    craftDetails: [
      'Solid sustainably harvested Nigerian walnut',
      'Food-safe beeswax & tung oil satin finish',
      'Gently tapered rim for effortless lifting',
    ],
    variants: [
      { id: 'medium', label: 'Medium Oval (28cm)' },
      { id: 'large', label: 'Long Serving (42cm)', priceDelta: 16500 },
    ],
    images: [
      {
        src: '/images/product-tray.jpg',
        alt: 'Hand-carved Benin Walnut Valet Tray resting on raw cream linen',
        caption: 'Natural walnut grain & satin oil finish',
      },
      {
        src: '/images/lifestyle-campaign.jpg',
        alt: 'Living space styling with natural wood and stone',
        caption: 'Architectural homeware pairing',
      },
    ],
    aspect: 'wide',
  },
];
