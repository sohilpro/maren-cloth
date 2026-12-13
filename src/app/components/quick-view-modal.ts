import { Component, inject, linkedSignal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { StoreService } from '../services/store.service';

@Component({
  selector: 'app-quick-view-modal',
  imports: [RouterLink],
  template: `
    @if (store.quickViewProduct(); as p) {
      <div class="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8">
        <div
          class="absolute inset-0 bg-obsidian/60 backdrop-blur-xs"
          (click)="store.closeQuickView()"
        ></div>

        <div
          role="dialog"
          aria-modal="true"
          [attr.aria-label]="p.name"
          class="relative z-10 grid max-h-[90svh] w-full max-w-4xl overflow-y-auto border border-ink/20 bg-chalk text-ink md:grid-cols-2"
        >
          <div class="relative aspect-[3/4] bg-stone/30 md:aspect-auto md:h-full">
            <img [src]="p.image" [alt]="p.name" class="h-full w-full object-cover" />
          </div>

          <div class="flex flex-col justify-between p-6 md:p-10">
            <div>
              <div class="flex items-start justify-between gap-4">
                <div>
                  <p class="font-mono text-[10px] uppercase tracking-[0.2em] text-ink/55">
                    {{ p.id }} · {{ p.category }}
                  </p>
                  <h2 class="mt-1 text-3xl font-extrabold leading-none [font-stretch:75%] md:text-4xl">
                    {{ p.name }}
                  </h2>
                </div>
                <button
                  type="button"
                  (click)="store.closeQuickView()"
                  class="cursor-pointer font-mono text-xs uppercase tracking-widest text-ink/60 hover:text-ink"
                >
                  ✕
                </button>
              </div>

              <div class="mt-4 flex items-baseline gap-3 font-mono text-lg">
                @if (p.salePrice; as sale) {
                  <span class="text-oxblood font-semibold">£{{ sale }}</span>
                  <span class="text-sm text-ink/45 line-through">£{{ p.price }}</span>
                } @else {
                  <span>£{{ p.price }}</span>
                }
              </div>

              <p class="mt-4 font-serif text-base italic text-ink/75">{{ p.fabric }} · {{ p.fit }}</p>
              <p class="mt-3 text-sm leading-relaxed text-ink/80">{{ p.description }}</p>

              <!-- Color Swatches -->
              <div class="mt-6">
                <p class="font-mono text-[10px] uppercase tracking-[0.2em] text-ink/60">Colour</p>
                <div class="mt-2 flex gap-2.5">
                  @for (s of p.swatches; track s.name) {
                    <button
                      type="button"
                      (click)="selectedColor.set(s.hex)"
                      [style.background]="s.hex"
                      [attr.aria-label]="s.name"
                      class="h-8 w-8 cursor-pointer border border-ink/20"
                      [class]="selectedColor() === s.hex ? 'outline-2 outline-offset-2 outline-ink' : ''"
                    ></button>
                  }
                </div>
              </div>

              <!-- Sizes -->
              <div class="mt-6">
                <div class="flex items-center justify-between">
                  <p class="font-mono text-[10px] uppercase tracking-[0.2em] text-ink/60">Size</p>
                  <button
                    type="button"
                    (click)="store.sizeGuideOpen.set(true)"
                    class="cursor-pointer font-mono text-[10px] uppercase tracking-wider underline text-ink/70 hover:text-ink"
                  >
                    Size Guide
                  </button>
                </div>
                <div class="mt-2 flex flex-wrap gap-2">
                  @for (size of p.sizes; track size) {
                    <button
                      type="button"
                      (click)="selectedSize.set(size)"
                      class="cursor-pointer border px-3.5 py-2 font-mono text-xs transition-colors"
                      [class]="
                        selectedSize() === size
                          ? 'border-ink bg-ink text-chalk'
                          : 'border-ink/25 bg-transparent text-ink hover:border-ink'
                      "
                    >
                      {{ size }}
                    </button>
                  }
                </div>
              </div>
            </div>

            <div class="mt-8 flex flex-col gap-3">
              <button
                type="button"
                (click)="addToBag()"
                class="w-full cursor-pointer bg-ink py-3.5 font-mono text-xs uppercase tracking-[0.2em] text-chalk transition-colors hover:bg-cobalt"
              >
                Add to Bag — £{{ p.salePrice ?? p.price }}
              </button>
              <a
                [routerLink]="['/products', p.slug]"
                (click)="store.closeQuickView()"
                class="w-full border border-ink/30 py-3 text-center font-mono text-xs uppercase tracking-[0.18em] text-ink transition-colors hover:border-ink"
              >
                Inspect 3D Model &amp; Full Details →
              </a>
            </div>
          </div>
        </div>
      </div>
    }
  `,
})
export class QuickViewModal {
  readonly store = inject(StoreService);

  readonly selectedColor = linkedSignal(() => this.store.quickViewProduct()?.swatches[0]?.hex ?? '#171a1c');
  readonly selectedSize = linkedSignal(() => {
    const sizes = this.store.quickViewProduct()?.sizes ?? ['M'];
    return sizes[Math.min(1, sizes.length - 1)] ?? 'M';
  });

  addToBag() {
    const p = this.store.quickViewProduct();
    if (!p) return;
    this.store.addToCart(p, this.selectedSize(), this.selectedColor(), true);
    this.store.closeQuickView();
  }
}
