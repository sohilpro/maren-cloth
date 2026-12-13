import { Component, computed, effect, inject, linkedSignal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, ActivatedRouteSnapshot, RouterLink } from '@angular/router';
import { RouteMeta } from '@analogjs/router';
import { ProductCard } from '../../components/product-card';
import { Viewer } from '../../components/viewer';
import { PRODUCTS } from '../../data/products';
import { StoreService } from '../../services/store.service';

const find = (route: ActivatedRouteSnapshot) => PRODUCTS.find((p) => p.slug === route.params['slug']);

export const routeMeta: RouteMeta = {
  title: (route) => `${find(route)?.name ?? 'Not found'} | Maren Vale`,
  meta: (route) => {
    const p = find(route);
    return [{ name: 'description', content: p ? `${p.name}: ${p.fabric}, ${p.fit}. Inspect in 3D.` : 'Maren Vale' }];
  },
};

@Component({
  imports: [RouterLink, Viewer, ProductCard],
  template: `
    <section class="px-6 py-8 pb-24 md:px-12 md:py-12">
      @if (product(); as p) {
        <!-- Breadcrumb -->
        <nav aria-label="Breadcrumb" class="mb-6 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-ink/60">
          <a routerLink="/" class="hover:text-ink">Rail</a>
          <span>/</span>
          <a routerLink="/collection" class="hover:text-ink">Collection</a>
          <span>/</span>
          <span class="text-ink">{{ p.name }}</span>
        </nav>

        <div class="grid gap-10 lg:grid-cols-12">
          <!-- Left: 3D Interactive Viewer -->
          <div class="lg:col-span-7">
            <app-viewer
              [slug]="p.slug"
              [color]="color()"
              [silhouette]="p.garmentType"
              [fallbackImage]="p.image"
            />
            <div class="mt-3 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em] text-ink/55">
              <span>Drag to turn 360° · Arrow keys supported</span>
              <span>{{ p.id }} · Real-time WebGL</span>
            </div>
          </div>

          <!-- Right: Editorial Product Dossier -->
          <div class="flex flex-col justify-between lg:col-span-5">
            <div>
              <div class="flex items-center justify-between">
                <span class="font-mono text-[11px] uppercase tracking-[0.2em] text-ink/60">
                  {{ p.collection === p.category ? p.id + ' · ' + p.category : p.collection + ' · ' + p.category }}
                </span>
                <button
                  type="button"
                  (click)="store.toggleWishlist(p.slug, p.name)"
                  class="cursor-pointer font-mono text-xs uppercase tracking-widest text-ink/75 hover:text-ink"
                >
                  {{ store.isWishlisted(p.slug) ? '♥ Saved' : '♡ Save' }}
                </button>
              </div>

              <h1 class="mt-3 text-5xl font-extrabold leading-[0.9] [font-stretch:75%] md:text-7xl">
                {{ p.name }}
              </h1>

              <div class="mt-4 flex items-baseline gap-3 font-mono text-2xl">
                @if (p.salePrice; as sale) {
                  <span class="text-oxblood font-semibold">£{{ sale }}</span>
                  <span class="text-base text-ink/45 line-through">£{{ p.price }}</span>
                } @else {
                  <span>£{{ p.price }}</span>
                }
              </div>

              <p class="mt-4 font-serif text-lg italic text-ink/75">{{ p.editorialNote }}</p>
              <p class="mt-4 text-sm leading-relaxed text-ink/80">{{ p.description }}</p>

              <!-- Colour Swatches -->
              <fieldset class="mt-8">
                <legend class="mb-3 font-mono text-[11px] uppercase tracking-[0.2em] text-ink/60">
                  Colour — {{ selectedSwatchName() }}
                </legend>
                <div class="flex gap-3">
                  @for (s of p.swatches; track s.name) {
                    <button
                      type="button"
                      class="h-12 w-10 cursor-pointer border border-ink/20 transition-transform hover:-translate-y-0.5"
                      [class]="color() === s.hex ? 'outline-2 outline-offset-4 outline-ink' : ''"
                      [style.background]="s.hex"
                      [attr.aria-label]="s.name"
                      [attr.aria-pressed]="color() === s.hex"
                      (click)="color.set(s.hex)"
                    ></button>
                  }
                </div>
              </fieldset>

              <!-- Size Selector -->
              <fieldset class="mt-8">
                <div class="mb-3 flex items-center justify-between">
                  <legend class="font-mono text-[11px] uppercase tracking-[0.2em] text-ink/60">
                    Size — {{ size() }}
                  </legend>
                  <button
                    type="button"
                    (click)="store.sizeGuideOpen.set(true)"
                    class="cursor-pointer font-mono text-[11px] uppercase tracking-wider underline text-ink/70 hover:text-ink"
                  >
                    Size Guide
                  </button>
                </div>
                <div class="flex flex-wrap gap-2.5">
                  @for (sz of p.sizes; track sz) {
                    <button
                      type="button"
                      (click)="size.set(sz)"
                      class="cursor-pointer border px-4 py-2.5 font-mono text-xs transition-colors"
                      [class]="
                        size() === sz
                          ? 'border-ink bg-ink text-chalk'
                          : 'border-ink/25 bg-transparent text-ink hover:border-ink'
                      "
                    >
                      {{ sz }}
                    </button>
                  }
                </div>
              </fieldset>

              <!-- Add to Bag -->
              <div class="mt-8 flex flex-col gap-3">
                <button
                  type="button"
                  (click)="store.addToCart(p, size(), color(), true)"
                  class="w-full cursor-pointer bg-ink py-4 font-mono text-xs uppercase tracking-[0.2em] text-chalk transition-colors hover:bg-cobalt"
                >
                  Add to Bag — £{{ p.salePrice ?? p.price }}
                </button>
              </div>

              <!-- Fabric & Fit Specs -->
              <dl class="mt-10 divide-y divide-ink/15 border-y border-ink/15 font-mono text-xs">
                <div class="flex justify-between gap-4 py-3">
                  <dt class="uppercase tracking-wider text-ink/55">Fabric</dt>
                  <dd class="text-right">{{ p.fabric }}</dd>
                </div>
                <div class="flex justify-between gap-4 py-3">
                  <dt class="uppercase tracking-wider text-ink/55">Composition</dt>
                  <dd class="text-right">{{ p.composition }}</dd>
                </div>
                <div class="flex justify-between gap-4 py-3">
                  <dt class="uppercase tracking-wider text-ink/55">Fit</dt>
                  <dd class="text-right">{{ p.fit }}</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>

        <!-- Related Pieces -->
        <section class="mt-24 border-t border-ink/15 pt-16">
          <div class="flex items-end justify-between">
            <h2 class="text-3xl font-extrabold [font-stretch:75%] md:text-4xl">Pair With</h2>
            <a routerLink="/collection" class="font-mono text-xs uppercase tracking-widest underline">All Pieces →</a>
          </div>
          <div class="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            @for (rel of relatedProducts(); track rel.slug) {
              <app-product-card [product]="rel" />
            }
          </div>
        </section>

        <!-- Recently Viewed -->
        @if (recentOtherProducts().length > 0) {
          <section class="mt-20 border-t border-ink/15 pt-16">
            <h2 class="text-2xl font-extrabold [font-stretch:75%] md:text-3xl">Recently Viewed</h2>
            <div class="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              @for (rec of recentOtherProducts(); track rec.slug) {
                <app-product-card [product]="rec" />
              }
            </div>
          </section>
        }
      } @else {
        <div class="py-24 text-center">
          <h1 class="text-4xl font-extrabold [font-stretch:75%]">Piece Not Found</h1>
          <p class="mt-3 font-serif text-lg italic text-ink/70">This garment isn't in the current collection.</p>
          <a routerLink="/collection" class="mt-6 inline-block bg-ink px-6 py-3 font-mono text-xs uppercase tracking-widest text-chalk">
            Browse Collection
          </a>
        </div>
      }
    </section>
  `,
})
export default class ProductPage {
  readonly store = inject(StoreService);
  private readonly params = toSignal(inject(ActivatedRoute).paramMap);

  readonly product = computed(() => PRODUCTS.find((p) => p.slug === this.params()?.get('slug')));
  readonly color = linkedSignal(() => this.product()?.swatches[0]?.hex ?? '#171a1c');
  readonly size = linkedSignal(() => {
    const sizes = this.product()?.sizes ?? ['M'];
    return sizes[Math.min(1, sizes.length - 1)] ?? 'M';
  });

  readonly selectedSwatchName = computed(
    () => this.product()?.swatches.find((s) => s.hex === this.color())?.name ?? this.product()?.colorName ?? '',
  );

  readonly relatedProducts = computed(() => {
    const current = this.product();
    if (!current) return [];
    return PRODUCTS.filter((p) => p.slug !== current.slug).slice(0, 4);
  });

  readonly recentOtherProducts = computed(() => {
    const slug = this.product()?.slug;
    return this.store.recentlyViewedProducts().filter((p) => p.slug !== slug).slice(0, 4);
  });

  constructor() {
    effect(() => {
      const p = this.product();
      if (p) this.store.recordView(p.slug);
    });
  }
}
