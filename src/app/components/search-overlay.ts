import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { PRODUCTS } from '../data/products';
import { StoreService } from '../services/store.service';

@Component({
  selector: 'app-search-overlay',
  imports: [FormsModule, RouterLink],
  template: `
    @if (store.searchOpen()) {
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Search Archive"
        class="fixed inset-0 z-50 flex flex-col bg-obsidian/95 text-chalk backdrop-blur-md"
      >
        <div class="flex items-center justify-between border-b border-chalk/15 px-6 py-5 md:px-12">
          <span class="font-mono text-[11px] uppercase tracking-[0.22em] text-chalk/55">Search Maren Vale</span>
          <button
            type="button"
            (click)="close()"
            class="cursor-pointer font-mono text-xs uppercase tracking-widest text-chalk/80 hover:text-chalk"
          >
            Close ✕
          </button>
        </div>

        <div class="mx-auto w-full max-w-4xl flex-1 overflow-y-auto px-6 py-10 md:py-16">
          <input
            type="search"
            [ngModel]="query()"
            (ngModelChange)="query.set($event)"
            placeholder="Search coats, wool, trench, blazer…"
            autofocus
            class="w-full border-b border-chalk/30 bg-transparent pb-4 text-3xl font-extrabold tracking-tight text-chalk placeholder:text-chalk/30 focus:border-chalk focus:outline-none [font-stretch:75%] md:text-5xl"
          />

          <div class="mt-4 flex flex-wrap gap-2">
            @for (tag of quickTags; track tag) {
              <button
                type="button"
                (click)="query.set(tag)"
                class="cursor-pointer border border-chalk/20 px-3 py-1.5 font-mono text-[10px] uppercase tracking-widest text-chalk/70 transition-colors hover:border-chalk hover:text-chalk"
              >
                {{ tag }}
              </button>
            }
          </div>

          <div class="mt-10 grid gap-6 sm:grid-cols-2 md:grid-cols-3">
            @for (p of results(); track p.slug) {
              <a
                [routerLink]="['/products', p.slug]"
                (click)="close()"
                class="group flex items-center gap-4 border border-chalk/10 bg-chalk/5 p-3 transition-colors hover:border-chalk/30"
              >
                <img [src]="p.image" [alt]="p.name" class="h-20 w-16 shrink-0 object-cover" />
                <div>
                  <p class="font-mono text-[10px] uppercase tracking-widest text-chalk/50">{{ p.category }}</p>
                  <p class="font-bold group-hover:underline">{{ p.name }}</p>
                  <p class="mt-1 font-mono text-xs text-chalk/80">£{{ p.salePrice ?? p.price }}</p>
                </div>
              </a>
            } @empty {
              <p class="col-span-full font-serif text-xl italic text-chalk/60">
                No garments matched “{{ query() }}”. Try Outerwear, Wool, or Blazer.
              </p>
            }
          </div>
        </div>
      </div>
    }
  `,
})
export class SearchOverlay {
  readonly store = inject(StoreService);
  readonly query = signal('');
  readonly quickTags = ['Outerwear', 'Tailoring', 'Wool', 'Cotton', 'Limited', 'Accessories'];

  readonly results = computed(() => {
    const q = this.query().trim().toLowerCase();
    if (!q) return PRODUCTS.slice(0, 6);
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.fabric.toLowerCase().includes(q) ||
        p.collection.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q)),
    );
  });

  close() {
    this.store.searchOpen.set(false);
    this.query.set('');
  }
}
