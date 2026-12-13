import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { StoreService } from '../services/store.service';

@Component({
  selector: 'app-wishlist-drawer',
  imports: [RouterLink],
  template: `
    @if (store.wishlistOpen()) {
      <div class="fixed inset-0 z-50 flex justify-end">
        <div
          class="absolute inset-0 bg-obsidian/50 backdrop-blur-xs"
          (click)="store.wishlistOpen.set(false)"
        ></div>

        <aside
          role="dialog"
          aria-modal="true"
          aria-label="Saved Pieces"
          class="relative z-10 flex h-full w-full max-w-md flex-col border-l border-ink/15 bg-chalk text-ink"
        >
          <div class="flex items-center justify-between border-b border-ink/10 px-6 py-5">
            <div>
              <h2 class="text-2xl font-extrabold [font-stretch:75%]">Saved Pieces</h2>
              <p class="font-mono text-[10px] uppercase tracking-[0.18em] text-ink/55">
                {{ store.wishlistCount() }} Saved
              </p>
            </div>
            <button
              type="button"
              (click)="store.wishlistOpen.set(false)"
              class="cursor-pointer font-mono text-xs uppercase tracking-widest text-ink/70 hover:text-ink"
            >
              Close ✕
            </button>
          </div>

          <div class="flex-1 overflow-y-auto px-6 py-6">
            @if (store.wishlistProducts().length === 0) {
              <div class="flex h-full flex-col items-center justify-center text-center">
                <p class="font-serif text-2xl italic text-ink/70">No saved pieces yet.</p>
                <p class="mt-2 max-w-xs text-sm text-ink/60">
                  Tap the heart icon on any garment to curate your personal winter edit.
                </p>
              </div>
            } @else {
              <ul class="divide-y divide-ink/10">
                @for (p of store.wishlistProducts(); track p.slug) {
                  <li class="flex gap-4 py-5 first:pt-0">
                    <a
                      [routerLink]="['/products', p.slug]"
                      (click)="store.wishlistOpen.set(false)"
                      class="h-24 w-20 shrink-0 overflow-hidden border border-ink/10"
                    >
                      <img [src]="p.image" [alt]="p.name" class="h-full w-full object-cover" />
                    </a>
                    <div class="flex flex-1 flex-col justify-between">
                      <div class="flex items-start justify-between">
                        <div>
                          <a
                            [routerLink]="['/products', p.slug]"
                            (click)="store.wishlistOpen.set(false)"
                            class="font-bold hover:underline"
                          >
                            {{ p.name }}
                          </a>
                          <p class="font-serif text-sm italic text-ink/65">{{ p.fabric }}</p>
                        </div>
                        <span class="font-mono text-xs">£{{ p.salePrice ?? p.price }}</span>
                      </div>
                      <div class="mt-3 flex items-center gap-3">
                        <button
                          type="button"
                          (click)="store.addToCart(p); store.wishlistOpen.set(false)"
                          class="cursor-pointer bg-ink px-3.5 py-2 font-mono text-[10px] uppercase tracking-widest text-chalk hover:bg-cobalt"
                        >
                          Move to Bag
                        </button>
                        <button
                          type="button"
                          (click)="store.toggleWishlist(p.slug)"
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
        </aside>
      </div>
    }
  `,
})
export class WishlistDrawer {
  readonly store = inject(StoreService);
}
