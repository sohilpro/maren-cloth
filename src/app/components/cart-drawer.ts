import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { StoreService } from '../services/store.service';

@Component({
  selector: 'app-cart-drawer',
  imports: [RouterLink],
  template: `
    @if (store.cartOpen()) {
      <div class="fixed inset-0 z-50 flex justify-end">
        <!-- Backdrop -->
        <div
          class="absolute inset-0 bg-obsidian/50 backdrop-blur-xs"
          (click)="store.cartOpen.set(false)"
        ></div>

        <!-- Drawer Panel -->
        <aside
          role="dialog"
          aria-modal="true"
          aria-label="Shopping Bag"
          class="relative z-10 flex h-full w-full max-w-md flex-col border-l border-ink/15 bg-chalk text-ink"
        >
          <div class="flex items-center justify-between border-b border-ink/10 px-6 py-5">
            <div>
              <h2 class="text-2xl font-extrabold [font-stretch:75%]">Shopping Bag</h2>
              <p class="font-mono text-[10px] uppercase tracking-[0.18em] text-ink/55">
                {{ store.cartCount() }} {{ store.cartCount() === 1 ? 'Piece' : 'Pieces' }}
              </p>
            </div>
            <button
              type="button"
              (click)="store.cartOpen.set(false)"
              class="cursor-pointer font-mono text-xs uppercase tracking-widest text-ink/70 hover:text-ink"
            >
              Close ✕
            </button>
          </div>

          <div class="flex-1 overflow-y-auto px-6 py-6">
            @if (store.cart().length === 0) {
              <div class="flex h-full flex-col items-center justify-center text-center">
                <p class="font-serif text-2xl italic text-ink/70">Your bag is currently empty.</p>
                <p class="mt-2 max-w-xs text-sm text-ink/60">
                  Explore the 3D rail or browse our tailored winter outerwear and essentials.
                </p>
                <a
                  routerLink="/collection"
                  (click)="store.cartOpen.set(false)"
                  class="mt-6 bg-ink px-6 py-3 font-mono text-xs uppercase tracking-[0.18em] text-chalk hover:bg-cobalt"
                >
                  Browse Collection
                </a>
              </div>
            } @else {
              <ul class="divide-y divide-ink/10">
                @for (item of store.cart(); track item.key) {
                  <li class="flex gap-4 py-5 first:pt-0">
                    <a
                      [routerLink]="['/products', item.product.slug]"
                      (click)="store.cartOpen.set(false)"
                      class="h-24 w-20 shrink-0 overflow-hidden border border-ink/10 bg-stone/30"
                    >
                      <img [src]="item.product.image" [alt]="item.product.name" class="h-full w-full object-cover" />
                    </a>
                    <div class="flex flex-1 flex-col justify-between">
                      <div class="flex items-start justify-between gap-2">
                        <div>
                          <a
                            [routerLink]="['/products', item.product.slug]"
                            (click)="store.cartOpen.set(false)"
                            class="font-bold hover:underline"
                          >
                            {{ item.product.name }}
                          </a>
                          <p class="mt-0.5 font-mono text-[10px] uppercase tracking-wider text-ink/60">
                            Size {{ item.size }} · {{ item.colorName }}
                          </p>
                        </div>
                        <span class="font-mono text-xs">
                          £{{ (item.product.salePrice ?? item.product.price) * item.quantity }}
                        </span>
                      </div>

                      <div class="mt-3 flex items-center justify-between">
                        <div class="inline-flex items-center border border-ink/20">
                          <button
                            type="button"
                            (click)="store.updateQuantity(item.key, -1)"
                            class="cursor-pointer px-2.5 py-1 text-xs hover:bg-ink/5"
                            aria-label="Decrease quantity"
                          >
                            −
                          </button>
                          <span class="px-2.5 font-mono text-xs">{{ item.quantity }}</span>
                          <button
                            type="button"
                            (click)="store.updateQuantity(item.key, 1)"
                            class="cursor-pointer px-2.5 py-1 text-xs hover:bg-ink/5"
                            aria-label="Increase quantity"
                          >
                            +
                          </button>
                        </div>
                        <button
                          type="button"
                          (click)="store.removeFromCart(item.key)"
                          class="cursor-pointer font-mono text-[10px] uppercase tracking-wider text-ink/55 underline hover:text-oxblood"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </li>
                }
              </ul>
            }
          </div>

          @if (store.cart().length > 0) {
            <div class="border-t border-ink/10 bg-studio/40 px-6 py-6">
              <div class="flex items-baseline justify-between">
                <span class="font-mono text-xs uppercase tracking-[0.18em] text-ink/70">Subtotal</span>
                <span class="text-2xl font-extrabold [font-stretch:75%]">£{{ store.cartSubtotal() }}</span>
              </div>
              <p class="mt-1 font-mono text-[10px] uppercase tracking-wider text-ink/55">
                Complimentary courier delivery · Demo checkout
              </p>
              <a
                routerLink="/checkout"
                (click)="store.cartOpen.set(false)"
                class="mt-4 block w-full bg-ink py-3.5 text-center font-mono text-xs uppercase tracking-[0.2em] text-chalk transition-colors hover:bg-cobalt"
              >
                Proceed to Checkout
              </a>
            </div>
          }
        </aside>
      </div>
    }
  `,
})
export class CartDrawer {
  readonly store = inject(StoreService);
}
