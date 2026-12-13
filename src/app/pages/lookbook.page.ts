import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { RouteMeta } from '@analogjs/router';
import { LOOKBOOK_FRAMES, PRODUCTS } from '../data/products';
import { StoreService } from '../services/store.service';

export const routeMeta: RouteMeta = {
  title: 'Editorial Lookbook | Maren Vale',
  meta: [{ name: 'description', content: 'Interactive Autumn/Winter 2026 lookbook by Maren Vale.' }],
};

@Component({
  imports: [RouterLink],
  template: `
    <section class="px-6 py-12 md:px-12 md:py-16">
      <div class="border-b border-ink/15 pb-8">
        <p class="font-mono text-[11px] uppercase tracking-[0.22em] text-ink/60">Autumn / Winter 2026</p>
        <h1 class="mt-2 text-5xl font-extrabold leading-none [font-stretch:75%] md:text-7xl">
          Editorial Lookbook
        </h1>
        <p class="mt-4 max-w-xl font-serif text-xl italic text-ink/75">
          Select any numbered hotspot on the campaign plates below to inspect the garment or add it directly to your bag.
        </p>
      </div>

      <div class="mt-12 space-y-20">
        @for (frame of frames; track frame.id; let fIdx = $index) {
          <article class="grid gap-8 border-b border-ink/15 pb-16 lg:grid-cols-12">
            <div class="relative aspect-[4/5] overflow-hidden border border-ink/15 bg-stone/30 lg:col-span-7">
              <img [src]="frame.image" [alt]="frame.title" class="h-full w-full object-cover" />
              @for (hs of frame.hotspots; track hs.id; let idx = $index) {
                <button
                  type="button"
                  (click)="activeSlug.set(hs.productSlug)"
                  [style.left.%]="hs.x"
                  [style.top.%]="hs.y"
                  class="absolute flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center border border-chalk bg-obsidian/90 font-mono text-xs text-chalk shadow-md transition-transform hover:scale-110"
                >
                  0{{ idx + 1 }}
                </button>
              }
            </div>

            <div class="flex flex-col justify-between lg:col-span-5">
              <div>
                <p class="font-mono text-[11px] uppercase tracking-[0.2em] text-ink/55">
                  {{ frame.code }} · {{ frame.season }}
                </p>
                <h2 class="mt-2 text-3xl font-extrabold leading-tight [font-stretch:75%] md:text-4xl">
                  {{ frame.title }}
                </h2>
                <p class="mt-3 font-serif text-lg italic text-ink/75">{{ frame.caption }}</p>

                <div class="mt-8 space-y-4">
                  <p class="font-mono text-[10px] uppercase tracking-[0.2em] text-ink/55">Featured in this plate</p>
                  @for (hs of frame.hotspots; track hs.id; let idx = $index) {
                    @if (getProduct(hs.productSlug); as prod) {
                      <div
                        class="flex items-center justify-between gap-4 border p-4 transition-colors"
                        [class]="activeSlug() === prod.slug ? 'border-ink bg-chalk' : 'border-ink/15 bg-chalk/50'"
                      >
                        <div>
                          <p class="font-mono text-[10px] uppercase tracking-widest text-ink/55">
                            0{{ idx + 1 }} · {{ prod.category }}
                          </p>
                          <a [routerLink]="['/products', prod.slug]" class="text-lg font-bold hover:underline">
                            {{ prod.name }}
                          </a>
                          <p class="font-mono text-xs text-ink/75">£{{ prod.salePrice ?? prod.price }}</p>
                        </div>
                        <div class="flex gap-2">
                          <button
                            type="button"
                            (click)="store.addToCart(prod)"
                            class="cursor-pointer bg-ink px-3.5 py-2 font-mono text-[10px] uppercase tracking-widest text-chalk hover:bg-cobalt"
                          >
                            + Bag
                          </button>
                          <a
                            [routerLink]="['/products', prod.slug]"
                            class="border border-ink/25 px-3 py-2 font-mono text-[10px] uppercase tracking-widest hover:border-ink"
                          >
                            3D →
                          </a>
                        </div>
                      </div>
                    }
                  }
                </div>
              </div>
            </div>
          </article>
        }
      </div>
    </section>
  `,
})
export default class LookbookPage {
  readonly store = inject(StoreService);
  readonly frames = LOOKBOOK_FRAMES;
  readonly activeSlug = signal<string>('');

  getProduct(slug: string) {
    return PRODUCTS.find((p) => p.slug === slug);
  }
}
