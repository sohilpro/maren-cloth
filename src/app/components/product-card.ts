import { Component, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Product } from '../data/products';
import { StoreService } from '../services/store.service';

@Component({
  selector: 'app-product-card',
  imports: [RouterLink],
  template: `
    <article class="group flex flex-col">
      <div class="relative aspect-[3/4] overflow-hidden bg-stone/35 border border-ink/10">
        <a [routerLink]="['/products', product().slug]" class="block h-full w-full">
          <img
            [src]="product().image"
            [alt]="product().name"
            loading="lazy"
            class="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
          />
        </a>

        <!-- Top Badges -->
        <div class="pointer-events-none absolute top-3 left-3 flex flex-wrap gap-1.5">
          @if (product().salePrice) {
            <span class="bg-oxblood px-2 py-1 font-mono text-[10px] uppercase tracking-widest text-chalk">Sale</span>
          }
          @if (product().limited) {
            <span class="bg-ink px-2 py-1 font-mono text-[10px] uppercase tracking-widest text-chalk">Limited</span>
          }
        </div>

        <!-- Wishlist Button -->
        <button
          type="button"
          (click)="store.toggleWishlist(product().slug, product().name)"
          [attr.aria-label]="store.isWishlisted(product().slug) ? 'Remove from saved' : 'Save piece'"
          [attr.aria-pressed]="store.isWishlisted(product().slug)"
          class="absolute top-3 right-3 flex h-9 w-9 cursor-pointer items-center justify-center border border-ink/15 bg-chalk/90 text-xs backdrop-blur-sm transition-colors hover:bg-ink hover:text-chalk"
        >
          {{ store.isWishlisted(product().slug) ? '♥' : '♡' }}
        </button>
      </div>

      <!-- Product Metadata -->
      <div class="mt-3.5 flex items-baseline justify-between gap-3">
        <div>
          <p class="font-mono text-[10px] uppercase tracking-[0.18em] text-ink/55">{{ product().category }}</p>
          <h3 class="mt-0.5 text-lg font-bold tracking-tight [font-stretch:85%]">
            <a [routerLink]="['/products', product().slug]" class="hover:underline">{{ product().name }}</a>
          </h3>
        </div>
        <div class="text-right font-mono text-xs">
          @if (product().salePrice; as sale) {
            <span class="text-oxblood font-medium">£{{ sale }}</span>
            <span class="ml-1.5 text-ink/45 line-through">£{{ product().price }}</span>
          } @else {
            <span>£{{ product().price }}</span>
          }
        </div>
      </div>

      <!-- Swatches -->
      <div class="mt-2.5 flex items-center gap-1.5">
        @for (s of product().swatches; track s.name) {
          <span
            class="h-3 w-3 border border-ink/20"
            [style.background]="s.hex"
            [title]="s.name"
          ></span>
        }
        <span class="ml-1 font-serif text-xs italic text-ink/60">{{ product().fabric }}</span>
      </div>

      <!-- Action Bar -->
      <div class="mt-3 flex gap-2 border-t border-ink/10 pt-3">
        <button
          type="button"
          (click)="store.openQuickView(product())"
          class="flex-1 cursor-pointer border border-ink/25 bg-transparent py-2 font-mono text-[10px] uppercase tracking-[0.16em] text-ink transition-colors hover:border-ink hover:bg-ink hover:text-chalk"
        >
          Quick View
        </button>
        <button
          type="button"
          (click)="store.addToCart(product())"
          class="cursor-pointer bg-ink px-4 py-2 font-mono text-[10px] uppercase tracking-[0.16em] text-chalk transition-colors hover:bg-cobalt"
        >
          + Bag
        </button>
      </div>
    </article>
  `,
})
export class ProductCard {
  readonly store = inject(StoreService);
  product = input.required<Product>();
}
