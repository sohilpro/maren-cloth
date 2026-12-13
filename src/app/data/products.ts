export type ProductCategory =
  | 'Outerwear'
  | 'Tailoring'
  | 'Shirting'
  | 'Hoodies'
  | 'T-Shirts'
  | 'Trousers'
  | 'Denim'
  | 'Footwear'
  | 'Accessories';

export type CollectionName =
  | 'New Arrivals'
  | 'Essentials'
  | 'Contemporary'
  | 'Streetwear'
  | 'Outerwear'
  | 'Accessories';

export interface ColorSwatch {
  name: string;
  hex: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: ProductCategory;
  collection: CollectionName;
  price: number;
  salePrice?: number;
  color: string;
  colorName: string;
  swatches: ColorSwatch[];
  sizes: string[];
  fabric: string;
  composition: string;
  fit: string;
  description: string;
  editorialNote: string;
  image: string;
  tags: string[];
  featured?: boolean;
  trending?: boolean;
  bestSeller?: boolean;
  limited?: boolean;
  inStock: boolean;
  garmentType: 'coat' | 'trench' | 'shirt' | 'blazer' | 'overshirt' | 'hoodie' | 'tee' | 'trouser' | 'footwear' | 'tote';
}

export interface CollectionMeta {
  id: string;
  name: CollectionName;
  subtitle: string;
  description: string;
  image: string;
  accent: string;
}

export interface LookbookHotspot {
  id: string;
  x: number;
  y: number;
  productSlug: string;
  note: string;
}

export interface LookbookFrame {
  id: string;
  code: string;
  title: string;
  season: string;
  caption: string;
  image: string;
  hotspots: LookbookHotspot[];
}

export const PRODUCTS: Product[] = [
  {
    id: 'MV-01',
    slug: 'harbour-coat',
    name: 'Harbour Coat',
    category: 'Outerwear',
    collection: 'Outerwear',
    price: 420,
    color: '#2338b8',
    colorName: 'Cobalt',
    swatches: [
      { name: 'Cobalt', hex: '#2338b8' },
      { name: 'Charcoal', hex: '#1e2226' },
      { name: 'Camel', hex: '#a27b47' },
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    fabric: 'Boiled wool',
    composition: '100% Virgin Boiled Wool, Cupro half-lining',
    fit: 'Long, dropped shoulder',
    description:
      'Cut with an architectural dropped shoulder and deep storm welt pockets, the Harbour Coat drapes cleanly from collarbone to mid-calf in dense boiled wool.',
    editorialNote: 'Look 01 — Opening silhouette from the Autumn/Winter rail.',
    image: '/images/lookbook-coat.jpg',
    tags: ['Winter 26', 'Signature', '3D Rail'],
    featured: true,
    trending: true,
    bestSeller: true,
    inStock: true,
    garmentType: 'coat',
  },
  {
    id: 'MV-02',
    slug: 'cellar-trench',
    name: 'Cellar Trench',
    category: 'Outerwear',
    collection: 'New Arrivals',
    price: 380,
    color: '#5c1724',
    colorName: 'Oxblood',
    swatches: [
      { name: 'Oxblood', hex: '#5c1724' },
      { name: 'Slate', hex: '#4a5560' },
      { name: 'Obsidian', hex: '#171a1c' },
    ],
    sizes: ['XS', 'S', 'M', 'L'],
    fabric: 'Waxed cotton',
    composition: '100% Scottish Dry-Waxed Cotton, Horn hardware',
    fit: 'Belted, mid-calf',
    description:
      'Water-repellent dry-waxed cotton trench finished with a sculpted self-fabric waist belt, oversized storm lapel, and matte horn buckle.',
    editorialNote: 'Look 02 — Weather-treated tailoring with fluid movement.',
    image: '/images/lookbook-trench.jpg',
    tags: ['Limited', 'Weatherproof', '3D Rail'],
    featured: true,
    limited: true,
    inStock: true,
    garmentType: 'trench',
  },
  {
    id: 'MV-03',
    slug: 'chalk-shirt',
    name: 'Chalk Shirt',
    category: 'Shirting',
    collection: 'Essentials',
    price: 140,
    color: '#eef0ea',
    colorName: 'Chalk',
    swatches: [
      { name: 'Chalk', hex: '#eef0ea' },
      { name: 'Ink', hex: '#171a1c' },
      { name: 'Stone', hex: '#b6bbb0' },
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    fabric: 'Washed poplin',
    composition: '100% Organic Long-Staple Cotton Poplin',
    fit: 'Boxy, crisp collar',
    description:
      'Garment-washed high-density poplin shirt with concealed placket, mother-of-pearl buttons, and architectural side gussets.',
    editorialNote: 'Look 03 — The foundational studio shirt.',
    image: '/images/lookbook-tailoring.jpg',
    tags: ['Essential', 'Organic Cotton', '3D Rail'],
    featured: true,
    bestSeller: true,
    inStock: true,
    garmentType: 'shirt',
  },
  {
    id: 'MV-04',
    slug: 'night-blazer',
    name: 'Night Blazer',
    category: 'Tailoring',
    collection: 'Contemporary',
    price: 310,
    color: '#171a1c',
    colorName: 'Ink',
    swatches: [
      { name: 'Ink', hex: '#171a1c' },
      { name: 'Slate', hex: '#4a5560' },
      { name: 'Oxblood', hex: '#5c1724' },
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    fabric: 'Wool twill',
    composition: '96% Virgin Wool, 4% Elastane Barathea',
    fit: 'Sharp, single button',
    description:
      'Constructed with floating horsehair canvas and elongated peak lapels, the Night Blazer balances razor-sharp shoulder geometry with effortless drape.',
    editorialNote: 'Look 04 — Evening tailoring stripped to pure line.',
    image: '/images/lookbook-tailoring.jpg',
    tags: ['Tailoring', 'Atelier', '3D Rail'],
    featured: true,
    trending: true,
    bestSeller: true,
    inStock: true,
    garmentType: 'blazer',
  },
  {
    id: 'MV-05',
    slug: 'moss-overshirt',
    name: 'Moss Overshirt',
    category: 'Outerwear',
    collection: 'Essentials',
    price: 190,
    salePrice: 155,
    color: '#4d5a3a',
    colorName: 'Moss',
    swatches: [
      { name: 'Moss', hex: '#4d5a3a' },
      { name: 'Camel', hex: '#a27b47' },
      { name: 'Charcoal', hex: '#2a2d30' },
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    fabric: 'Brushed canvas',
    composition: '100% Heavyweight Brushed Cotton Canvas',
    fit: 'Relaxed, utility pockets',
    description:
      'A transitional studio overshirt cut from enzyme-washed cotton canvas with twin bellows pockets and tonal corozo nut buttons.',
    editorialNote: 'Look 05 — Modular layering piece from the core rail.',
    image: '/images/atelier-story.jpg',
    tags: ['Layering', 'Archive Sale', '3D Rail'],
    featured: true,
    trending: true,
    inStock: true,
    garmentType: 'overshirt',
  },
  {
    id: 'MV-06',
    slug: 'monolith-hoodie',
    name: 'Monolith Heavy Hoodie',
    category: 'Hoodies',
    collection: 'Streetwear',
    price: 185,
    color: '#2a2d30',
    colorName: 'Charcoal',
    swatches: [
      { name: 'Charcoal', hex: '#2a2d30' },
      { name: 'Chalk', hex: '#eef0ea' },
      { name: 'Moss', hex: '#4d5a3a' },
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    fabric: '520gsm loopback cotton',
    composition: '100% Combed Organic Cotton Terry',
    fit: 'Boxy, double-lined hood',
    description:
      'Engineered from 520gsm loopback jersey with zero-drawcord architectural hood, dropped shoulders, and wide ribbed hem.',
    editorialNote: 'Streetwear proportion meets couture fabric weight.',
    image: '/images/atelier-story.jpg',
    tags: ['Heavyweight', 'Streetwear', 'New Season'],
    trending: true,
    inStock: true,
    garmentType: 'hoodie',
  },
  {
    id: 'MV-07',
    slug: 'atelier-tee',
    name: 'Heavyweight Box Tee',
    category: 'T-Shirts',
    collection: 'Essentials',
    price: 85,
    color: '#e7e4dc',
    colorName: 'Warm Bone',
    swatches: [
      { name: 'Warm Bone', hex: '#e7e4dc' },
      { name: 'Ink', hex: '#171a1c' },
      { name: 'Slate', hex: '#4a5560' },
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    fabric: '310gsm Supima jersey',
    composition: '100% Organic Supima Cotton',
    fit: 'Relaxed, high rib collar',
    description:
      'Cut with a slightly cropped torso and substantial mock-neck rib binding that holds its shape wash after wash.',
    editorialNote: 'Daily studio uniform.',
    image: '/images/lookbook-tailoring.jpg',
    tags: ['Essential', 'Core'],
    bestSeller: true,
    inStock: true,
    garmentType: 'tee',
  },
  {
    id: 'MV-08',
    slug: 'pleat-trouser',
    name: 'Architectural Pleat Trouser',
    category: 'Trousers',
    collection: 'Contemporary',
    price: 240,
    color: '#3a4149',
    colorName: 'Slate',
    swatches: [
      { name: 'Slate', hex: '#3a4149' },
      { name: 'Ink', hex: '#171a1c' },
      { name: 'Camel', hex: '#a27b47' },
    ],
    sizes: ['28', '30', '32', '34', '36'],
    fabric: 'Barathea wool',
    composition: '100% Italian Virgin Wool',
    fit: 'Wide leg, double front pleat',
    description:
      'Full-length wide-leg trousers featuring deep twin pleats, extended waist tab, and crisp pressed creases.',
    editorialNote: 'Paired with the Harbour Coat in Look 01.',
    image: '/images/lookbook-coat.jpg',
    tags: ['Tailoring', 'New Arrivals'],
    featured: true,
    bestSeller: true,
    inStock: true,
    garmentType: 'trouser',
  },
  {
    id: 'MV-09',
    slug: 'selvedge-denim',
    name: 'Raw Selvedge Jean',
    category: 'Denim',
    collection: 'Streetwear',
    price: 215,
    salePrice: 175,
    color: '#1d263b',
    colorName: 'Raw Indigo',
    swatches: [
      { name: 'Raw Indigo', hex: '#1d263b' },
      { name: 'Washed Black', hex: '#222426' },
    ],
    sizes: ['28', '30', '32', '34', '36'],
    fabric: '14oz Japanese selvedge',
    composition: '100% Unsanforized Okayama Cotton Denim',
    fit: 'Straight architectural leg',
    description:
      'Loomed on vintage shuttle looms in Okayama, featuring tonal bartack reinforcement and custom matte-nickel hardware.',
    editorialNote: 'Designed to develop a bespoke patina over years of wear.',
    image: '/images/lookbook-trench.jpg',
    tags: ['Selvedge', 'Archive Sale'],
    trending: true,
    inStock: true,
    garmentType: 'trouser',
  },
  {
    id: 'MV-10',
    slug: 'monolith-derby',
    name: 'Monolith Leather Derby',
    category: 'Footwear',
    collection: 'New Arrivals',
    price: 340,
    color: '#131516',
    colorName: 'Obsidian',
    swatches: [
      { name: 'Obsidian', hex: '#131516' },
      { name: 'Oxblood', hex: '#5c1724' },
    ],
    sizes: ['39', '40', '41', '42', '43', '44'],
    fabric: 'Full-grain calfskin',
    composition: 'Vegetable-tanned Calfskin, Vibram commando sole',
    fit: 'True to size, rounded toe',
    description:
      'Goodyear-welted architectural derby crafted from supple Italian calfskin over a sculpted stacked Vibram outsole.',
    editorialNote: 'Grounds every winter silhouette.',
    image: '/images/accessories-still.jpg',
    tags: ['Footwear', 'Limited'],
    limited: true,
    inStock: true,
    garmentType: 'footwear',
  },
  {
    id: 'MV-11',
    slug: 'travertine-tote',
    name: 'Atelier Structured Tote',
    category: 'Accessories',
    collection: 'Accessories',
    price: 275,
    color: '#2c2521',
    colorName: 'Espresso',
    swatches: [
      { name: 'Espresso', hex: '#2c2521' },
      { name: 'Obsidian', hex: '#131516' },
    ],
    sizes: ['One Size'],
    fabric: 'Bridle leather',
    composition: '100% Full-Grain Bridle Leather, Suede interior',
    fit: 'Structured vertical profile',
    description:
      'Architectural day tote with hand-burnished edges, internal laptop sleeve, and solid brushed steel clasps.',
    editorialNote: 'Minimalist carry for studio and transit.',
    image: '/images/accessories-still.jpg',
    tags: ['Accessories', 'Leather'],
    bestSeller: true,
    inStock: true,
    garmentType: 'tote',
  },
  {
    id: 'MV-12',
    slug: 'merino-knit',
    name: 'Studio Ribbed Knit',
    category: 'Hoodies',
    collection: 'Contemporary',
    price: 210,
    color: '#8f887d',
    colorName: 'Warm Taupe',
    swatches: [
      { name: 'Warm Taupe', hex: '#8f887d' },
      { name: 'Ink', hex: '#171a1c' },
      { name: 'Chalk', hex: '#eef0ea' },
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    fabric: '5-gauge merino wool',
    composition: '100% Responsible Wool Standard Extra-Fine Merino',
    fit: 'Relaxed saddle shoulder',
    description:
      'Chunky 5-gauge fisherman rib knit with seamless saddle-shoulder construction and generous funnel collar.',
    editorialNote: 'Tactile warmth for winter layering.',
    image: '/images/lookbook-knit.jpg',
    tags: ['Knitwear', 'New Season'],
    limited: true,
    trending: true,
    inStock: true,
    garmentType: 'hoodie',
  },
];

export const COLLECTIONS: CollectionMeta[] = [
  {
    id: 'new-arrivals',
    name: 'New Arrivals',
    subtitle: 'Winter 2026 Capsule',
    description: 'Sculpted outerwear and dry-waxed silhouettes for cold transit.',
    image: '/images/lookbook-coat.jpg',
    accent: '#2338b8',
  },
  {
    id: 'essentials',
    name: 'Essentials',
    subtitle: 'Studio Uniform',
    description: 'Washed poplin, heavy Supima jersey, and modular overshirts.',
    image: '/images/atelier-story.jpg',
    accent: '#4d5a3a',
  },
  {
    id: 'contemporary',
    name: 'Contemporary',
    subtitle: 'Architectural Tailoring',
    description: 'Floating canvas blazers and wide-leg barathea wool trousers.',
    image: '/images/lookbook-tailoring.jpg',
    accent: '#171a1c',
  },
  {
    id: 'streetwear',
    name: 'Streetwear',
    subtitle: 'Heavyweight & Selvedge',
    description: '520gsm loopback fleece paired with 14oz Okayama selvedge denim.',
    image: '/images/lookbook-knit.jpg',
    accent: '#2a2d30',
  },
  {
    id: 'outerwear',
    name: 'Outerwear',
    subtitle: 'Protection & Drape',
    description: 'Boiled wool coats and weatherproof trenches built on the rail.',
    image: '/images/lookbook-trench.jpg',
    accent: '#5c1724',
  },
  {
    id: 'accessories',
    name: 'Accessories',
    subtitle: 'Objects & Footwear',
    description: 'Bridle leather totes and Goodyear-welted Vibram derbies.',
    image: '/images/accessories-still.jpg',
    accent: '#2c2521',
  },
];

export const LOOKBOOK_FRAMES: LookbookFrame[] = [
  {
    id: 'frame-01',
    code: 'LOOK 01 / 03',
    title: 'Cobalt Volume & Slate Tailoring',
    season: 'Autumn / Winter',
    caption: 'Oversized boiled wool layered over double-pleated barathea trousers.',
    image: '/images/lookbook-coat.jpg',
    hotspots: [
      { id: 'hs-1', x: 48, y: 34, productSlug: 'harbour-coat', note: 'Harbour Coat in Cobalt' },
      { id: 'hs-2', x: 51, y: 74, productSlug: 'pleat-trouser', note: 'Architectural Pleat Trouser' },
    ],
  },
  {
    id: 'frame-02',
    code: 'LOOK 02 / 03',
    title: 'Oxblood Weatherproof Silhouette',
    season: 'Autumn / Winter',
    caption: 'Dry-waxed Scottish cotton trench belted cleanly over Goodyear-welted leather.',
    image: '/images/lookbook-trench.jpg',
    hotspots: [
      { id: 'hs-3', x: 50, y: 42, productSlug: 'cellar-trench', note: 'Cellar Trench in Oxblood' },
      { id: 'hs-4', x: 49, y: 88, productSlug: 'monolith-derby', note: 'Monolith Leather Derby' },
    ],
  },
  {
    id: 'frame-03',
    code: 'LOOK 03 / 03',
    title: 'Monochrome Studio Tailoring',
    season: 'Atelier Study',
    caption: 'Sharp single-button wool twill over garment-washed chalk poplin.',
    image: '/images/lookbook-tailoring.jpg',
    hotspots: [
      { id: 'hs-5', x: 47, y: 38, productSlug: 'night-blazer', note: 'Night Blazer in Ink' },
      { id: 'hs-6', x: 52, y: 27, productSlug: 'chalk-shirt', note: 'Chalk Shirt in Washed Poplin' },
    ],
  },
];
