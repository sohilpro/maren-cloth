export interface Product {
  slug: string;
  name: string;
  price: number;
  color: string;
  fabric: string;
  fit: string;
}

export const PRODUCTS: Product[] = [
  { slug: 'harbour-coat', name: 'Harbour Coat', price: 420, color: '#2338b8', fabric: 'Boiled wool', fit: 'Long, dropped shoulder' },
  { slug: 'cellar-trench', name: 'Cellar Trench', price: 380, color: '#5c1724', fabric: 'Waxed cotton', fit: 'Belted, mid-calf' },
  { slug: 'chalk-shirt', name: 'Chalk Shirt', price: 140, color: '#eef0ea', fabric: 'Washed poplin', fit: 'Boxy' },
  { slug: 'night-blazer', name: 'Night Blazer', price: 310, color: '#171a1c', fabric: 'Wool twill', fit: 'Sharp, single button' },
  { slug: 'moss-overshirt', name: 'Moss Overshirt', price: 190, color: '#4d5a3a', fabric: 'Brushed canvas', fit: 'Relaxed' },
];
