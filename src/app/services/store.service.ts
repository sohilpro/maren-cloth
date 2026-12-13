import { Injectable, PLATFORM_ID, computed, effect, inject, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { PRODUCTS, Product } from '../data/products';

export interface CartItem {
  key: string;
  product: Product;
  size: string;
  colorName: string;
  colorHex: string;
  quantity: number;
}

const STORAGE_KEYS = {
  cart: 'maren_vale_cart_v1',
  wishlist: 'maren_vale_wishlist_v1',
  recent: 'maren_vale_recent_v1',
} as const;

@Injectable({ providedIn: 'root' })
export class StoreService {
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));

  readonly cart = signal<CartItem[]>(this.readStorage<CartItem[]>(STORAGE_KEYS.cart, []));
  readonly wishlistSlugs = signal<string[]>(this.readStorage<string[]>(STORAGE_KEYS.wishlist, []));
  readonly recentlyViewedSlugs = signal<string[]>(this.readStorage<string[]>(STORAGE_KEYS.recent, []));

  readonly cartOpen = signal(false);
  readonly wishlistOpen = signal(false);
  readonly searchOpen = signal(false);
  readonly quickViewProduct = signal<Product | null>(null);
  readonly sizeGuideOpen = signal(false);
  readonly toastMessage = signal<string | null>(null);

  private toastTimer: ReturnType<typeof setTimeout> | null = null;

  readonly cartCount = computed(() => this.cart().reduce((acc, item) => acc + item.quantity, 0));
  readonly cartSubtotal = computed(() =>
    this.cart().reduce((acc, item) => acc + (item.product.salePrice ?? item.product.price) * item.quantity, 0),
  );
  readonly wishlistCount = computed(() => this.wishlistSlugs().length);
  readonly wishlistProducts = computed(() =>
    this.wishlistSlugs()
      .map((slug) => PRODUCTS.find((p) => p.slug === slug))
      .filter((p): p is Product => Boolean(p)),
  );
  readonly recentlyViewedProducts = computed(() =>
    this.recentlyViewedSlugs()
      .map((slug) => PRODUCTS.find((p) => p.slug === slug))
      .filter((p): p is Product => Boolean(p)),
  );

  constructor() {
    if (this.isBrowser) {
      effect(() => localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(this.cart())));
      effect(() => localStorage.setItem(STORAGE_KEYS.wishlist, JSON.stringify(this.wishlistSlugs())));
      effect(() => localStorage.setItem(STORAGE_KEYS.recent, JSON.stringify(this.recentlyViewedSlugs())));
    }
  }

  private readStorage<T>(key: string, fallback: T): T {
    if (!this.isBrowser) return fallback;
    try {
      const raw = localStorage.getItem(key);
      return raw ? (JSON.parse(raw) as T) : fallback;
    } catch {
      return fallback;
    }
  }

  notify(message: string) {
    this.toastMessage.set(message);
    if (this.toastTimer) clearTimeout(this.toastTimer);
    this.toastTimer = setTimeout(() => this.toastMessage.set(null), 2800);
  }

  addToCart(product: Product, size?: string, colorHex?: string, openDrawer = true) {
    const chosenSize = size ?? product.sizes[Math.min(1, product.sizes.length - 1)] ?? 'M';
    const chosenSwatch =
      product.swatches.find((s) => s.hex.toLowerCase() === colorHex?.toLowerCase()) ??
      product.swatches[0] ?? { name: product.colorName, hex: product.color };

    const key = `${product.slug}__${chosenSize}__${chosenSwatch.hex}`;
    this.cart.update((items) => {
      const existing = items.find((i) => i.key === key);
      if (existing) {
        return items.map((i) => (i.key === key ? { ...i, quantity: i.quantity + 1 } : i));
      }
      return [
        ...items,
        {
          key,
          product,
          size: chosenSize,
          colorName: chosenSwatch.name,
          colorHex: chosenSwatch.hex,
          quantity: 1,
        },
      ];
    });

    if (openDrawer) this.cartOpen.set(true);
    this.notify(`${product.name} (${chosenSize}) added to bag`);
  }

  updateQuantity(key: string, delta: number) {
    this.cart.update((items) =>
      items
        .map((i) => (i.key === key ? { ...i, quantity: i.quantity + delta } : i))
        .filter((i) => i.quantity > 0),
    );
  }

  removeFromCart(key: string) {
    this.cart.update((items) => items.filter((i) => i.key !== key));
  }

  clearCart() {
    this.cart.set([]);
  }

  toggleWishlist(slug: string, name?: string) {
    const exists = this.wishlistSlugs().includes(slug);
    this.wishlistSlugs.update((slugs) => (exists ? slugs.filter((s) => s !== slug) : [slug, ...slugs]));
    if (name) {
      this.notify(exists ? `${name} removed from saved` : `${name} saved to wishlist`);
    }
  }

  isWishlisted(slug: string): boolean {
    return this.wishlistSlugs().includes(slug);
  }

  recordView(slug: string) {
    this.recentlyViewedSlugs.update((slugs) => [slug, ...slugs.filter((s) => s !== slug)].slice(0, 6));
  }

  openQuickView(product: Product) {
    this.quickViewProduct.set(product);
    this.recordView(product.slug);
  }

  closeQuickView() {
    this.quickViewProduct.set(null);
  }

  closeAllOverlays() {
    this.cartOpen.set(false);
    this.wishlistOpen.set(false);
    this.searchOpen.set(false);
    this.quickViewProduct.set(null);
    this.sizeGuideOpen.set(false);
  }
}
