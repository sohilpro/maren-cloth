import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { RouteMeta } from '@analogjs/router';
import { ProductCard } from '../components/product-card';
import { COLLECTIONS, PRODUCTS, ProductCategory } from '../data/products';

export const routeMeta: RouteMeta = {
  title: 'Collection | Maren Vale',
  meta: [{ name: 'description', content: 'Browse the full Maren Vale Autumn/Winter 2026 collection.' }],
};

type SortOption = 'featured' | 'price-asc' | 'price-desc';

@Component({
  imports: [FormsModule, ProductCard],
  template: `
    <section class="px-6 py-12 md:px-12 md:py-16">
      <div class="border-b border-ink/15 pb-8">
        <p class="font-mono text-[11px] uppercase tracking-[0.22em] text-ink/60">Autumn / Winter 2026</p>
        <div class="mt-2 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <h1 class="text-5xl font-extrabold leading-none [font-stretch:75%] md:text-7xl">
            {{ selectedCollection() === 'All' ? 'Full Collection' : selectedCollection() }}
          </h1>
          <p class="font-mono text-xs uppercase tracking-widest text-ink/65">
            {{ filteredProducts().length }} {{ filteredProducts().length === 1 ? 'Piece' : 'Pieces' }}
          </p>
        </div>
      </div>

      <!-- Filter & Sort Bar -->
      <div class="mt-8 flex flex-col gap-6 border-b border-ink/10 pb-8 lg:flex-row lg:items-center lg:justify-between">
        <div class="flex flex-wrap gap-2">
          <button
            type="button"
            (click)="selectedCategory.set('All')"
            class="cursor-pointer border px-3.5 py-2 font-mono text-[11px] uppercase tracking-wider transition-colors"
            [class]="selectedCategory() === 'All' ? 'border-ink bg-ink text-chalk' : 'border-ink/20 hover:border-ink'"
          >
            All
          </button>
          @for (cat of categories; track cat) {
            <button
              type="button"
              (click)="selectedCategory.set(cat)"
              class="cursor-pointer border px-3.5 py-2 font-mono text-[11px] uppercase tracking-wider transition-colors"
              [class]="selectedCategory() === cat ? 'border-ink bg-ink text-chalk' : 'border-ink/20 hover:border-ink'"
            >
              {{ cat }}
            </button>
          }
        </div>

        <div class="flex flex-wrap items-center gap-3">
          <select
            [ngModel]="selectedCollection()"
            (ngModelChange)="selectedCollection.set($event)"
            aria-label="Filter by capsule"
            class="border border-ink/25 bg-chalk px-3.5 py-2 font-mono text-xs text-ink"
          >
            <option value="All">All Capsules</option>
            @for (col of collections; track col.id) {
              <option [value]="col.name">{{ col.name }}</option>
            }
          </select>

          <select
            [ngModel]="sortBy()"
            (ngModelChange)="sortBy.set($event)"
            aria-label="Sort garments"
            class="border border-ink/25 bg-chalk px-3.5 py-2 font-mono text-xs text-ink"
          >
            <option value="featured">Sort: Featured</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
          </select>
        </div>
      </div>

      <!-- Product Grid -->
      @if (filteredProducts().length === 0) {
        <div class="py-24 text-center">
          <p class="font-serif text-2xl italic text-ink/70">No pieces match the selected filters.</p>
          <button
            type="button"
            (click)="resetFilters()"
            class="mt-6 cursor-pointer bg-ink px-6 py-3 font-mono text-xs uppercase tracking-widest text-chalk hover:bg-cobalt"
          >
            Reset Filters
          </button>
        </div>
      } @else {
        <div class="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          @for (p of filteredProducts(); track p.slug) {
            <app-product-card [product]="p" />
          }
        </div>
      }
    </section>
  `,
})
export default class CollectionPage {
  private readonly queryParams = toSignal(inject(ActivatedRoute).queryParamMap);

  readonly collections = COLLECTIONS;
  readonly categories: ProductCategory[] = [
    'Outerwear',
    'Tailoring',
    'Shirting',
    'Hoodies',
    'T-Shirts',
    'Trousers',
    'Denim',
    'Footwear',
    'Accessories',
  ];

  readonly selectedCategory = signal<ProductCategory | 'All'>('All');
  readonly selectedCollection = signal<string>('All');
  readonly sortBy = signal<SortOption>('featured');

  constructor() {
    const col = this.queryParams()?.get('collection');
    if (col) this.selectedCollection.set(col);
  }

  readonly filteredProducts = computed(() => {
    const qCol = this.queryParams()?.get('collection');
    const col = this.selectedCollection() !== 'All' ? this.selectedCollection() : qCol ?? 'All';
    const cat = this.selectedCategory();

    const list = PRODUCTS.filter((p) => {
      const matchCat = cat === 'All' || p.category === cat;
      const matchCol = col === 'All' || p.collection === col;
      return matchCat && matchCol;
    });

    const sort = this.sortBy();
    if (sort === 'price-asc') {
      return [...list].sort((a, b) => (a.salePrice ?? a.price) - (b.salePrice ?? b.price));
    }
    if (sort === 'price-desc') {
      return [...list].sort((a, b) => (b.salePrice ?? b.price) - (a.salePrice ?? a.price));
    }
    return list;
  });

  resetFilters() {
    this.selectedCategory.set('All');
    this.selectedCollection.set('All');
    this.sortBy.set('featured');
  }
}
