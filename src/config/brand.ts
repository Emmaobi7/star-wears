/**
 * MAISON ÉLAN — Storefront Configuration
 *
 * Replace the placeholder values below to adapt this storefront for any
 * independent brand (fashion, bakery, jewellery, skincare, or homeware)
 * without modifying presentation components.
 */

/**
 * WHATSAPP NUMBER
 * Active WhatsApp number in international format without '+' or spaces.
 */
export const WHATSAPP_PHONE_NUMBER = '2347042807707';

export interface DemoTestimonial {
  id: string;
  quote: string;
  author: string;
  location: string;
  piece: string;
}

export const BRAND_CONFIG = {
  // Core Identity (Replace for live business)
  name: 'MAISON ÉLAN',
  tagline: 'Made with intention. Chosen with love.',
  shortDescription:
    'A contemporary Nigerian lifestyle showcase celebrating slow craft, natural materials, and thoughtful everyday objects.',

  // Contact & Studio Placeholders (Replace before launch)
  location: '14 Ribadu Road, Ikoyi, Lagos (Placeholder Address)',
  hours: 'Tuesday – Saturday, 10:00 – 18:00 WAT (Placeholder Hours)',
  email: 'concierge@maisonelan.example',
  phoneDisplay: '07042807707',
  whatsappNumber: WHATSAPP_PHONE_NUMBER,
  instagramHandle: '@maisonelan.demo',
  instagramUrl: 'https://instagram.com',

  // Hero Editorial Copy
  hero: {
    eyebrow: 'Edition 01 — Quiet Luxury',
    headlinePrefix: 'The beauty is in the',
    headlineAccent: 'details.',
    description:
      'Handcrafted leather, sculptural stoneware, woven Aso-Oke textiles, and botanical apothecary—curated in small batches for considered living.',
    primaryCta: 'Explore the Collection',
    secondaryCta: 'Discover Our Story',
    imageSrc: '/images/hero.jpg',
    imageAlt:
      'MAISON ÉLAN curated objects on travertine and raw linen in golden sunlight',
    imageCaption: 'Ikoyi Tote • Ado Vessel • Ife Cuff',
    locationTag: 'Lagos, NG',
  },

  // Brand Story Copy (Qualitative — no unverified metrics)
  story: {
    eyebrow: 'Our Story',
    headlinePrefix: 'Crafted slowly, in dialogue with',
    headlineAccent: 'Nigerian heritage.',
    paragraphs: [
      'MAISON ÉLAN is a showcase concept built around a quiet conviction: the objects we live with every day should carry the warmth of the hands that shaped them. From leatherwork in Lagos to ceramics and strip-loom weaving, every piece honours regional craft traditions.',
      'Rather than chasing seasonal volume, each collection is conceived in measured batches—pairing vegetable-tanned hides, raw stoneware clay, and cold-pressed botanicals with enduring architectural restraint.',
    ],
    pillars: [
      { label: 'Approach', value: 'Slow Craft' },
      { label: 'Sourcing', value: 'Local Origins' },
      { label: 'Production', value: 'Small Runs' },
    ],
    imageSrc: '/images/story-atelier.jpg',
    imageAlt:
      'Artisan hands saddle-stitching cognac leather with waxed linen thread in warm sunlight',
    imageCaption: 'The Atelier — Hand-stitching & Material Archive',
  },

  // Lifestyle Experience Copy
  experience: {
    eyebrow: 'The Maison Élan Feeling',
    headline: 'Sunlit stillness, tactile warmth',
    description:
      'Whether it is the weight of a hand-carved walnut tray at morning coffee or the quiet scent of smoked amber at dusk, our pieces are made to anchor your daily rituals.',
    imageSrc: '/images/lifestyle-campaign.jpg',
    imageAlt:
      'Sun-drenched contemporary West African living space styled with MAISON ÉLAN objects',
    pillars: [
      {
        index: '01',
        tag: 'Provenance',
        title: 'Rooted in place',
        body: 'Materials selected for tactile honesty—vegetable-tanned hide, unglazed stoneware, hand-loomed cotton, and carved hardwood.',
      },
      {
        index: '02',
        tag: 'Presentation',
        title: 'Dressed for gifting',
        body: 'Designed to arrive in unbleached linen wrapping and wax-sealed stationery, ready for thoughtful gifting.',
      },
      {
        index: '03',
        tag: 'Concierge',
        title: 'Personal & direct',
        body: 'Direct WhatsApp ordering bridges curated editorial browsing with personal studio service.',
      },
    ],
  },

  // Policies & Ordering Information (Editable Placeholders)
  policies: {
    demoNotice:
      'Showcase Note: Contact details, delivery timelines, return terms, and client perspectives below are illustrative placeholders ready to be replaced with your business policies.',
    orderingSteps: [
      {
        step: '1. Curate',
        detail: 'Select your pieces, preferred finish or size, and quantity.',
      },
      {
        step: '2. Confirm',
        detail:
          'Send your prefilled selection directly to the studio via WhatsApp.',
      },
      {
        step: '3. Receive',
        detail:
          'Confirm payment and dispatch details directly with the concierge.',
      },
    ],
    deliveryPolicy: [
      {
        label: 'Local Dispatch',
        detail:
          'Customizable Lagos courier window (e.g., same-day or next-day within designated zones).',
      },
      {
        label: 'Nationwide',
        detail:
          'Insured interstate courier options configurable per city and weight.',
      },
      {
        label: 'Pickup',
        detail: 'Optional studio collection by appointment.',
      },
    ],
    returnPolicy:
      'Placeholder Return Policy: Exchanges or returns for unused items in original packaging can be configured for your store window (e.g., within 7 days of delivery).',
  },

  // Illustrative Showcase Quotes (Clearly labelled in UI as demonstration content)
  testimonials: [
    {
      id: 'demo-1',
      quote:
        'Seeing the leather texture, dimensions, and Naira pricing clearly before messaging on WhatsApp made ordering effortless.',
      author: 'Sample Client — Lagos',
      location: 'Illustrative Showcase Quote',
      piece: 'The Ikoyi Structured Tote',
    },
    {
      id: 'demo-2',
      quote:
        'The prefilled WhatsApp summary removed all back-and-forth. We confirmed our variant and delivery window in under two minutes.',
      author: 'Sample Client — Abuja',
      location: 'Illustrative Showcase Quote',
      piece: 'Ado Stoneware Vessel',
    },
    {
      id: 'demo-3',
      quote:
        'This is how an independent Nigerian brand should feel online—calm, tactile, and unmistakably premium.',
      author: 'Sample Client — Ikoyi',
      location: 'Illustrative Showcase Quote',
      piece: 'Aso-Oke Loomed Throw',
    },
  ] as DemoTestimonial[],

  // Understated Development Credit
  creditName: 'DCIAFRICA',
  creditUrl: 'https://www.dciafrica.com.ng',
} as const;
