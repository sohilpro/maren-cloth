import {
  Component,
  DestroyRef,
  ElementRef,
  afterNextRender,
  computed,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { RouteMeta } from '@analogjs/router';
import { ProductCard } from '../components/product-card';
import { Rack } from '../components/rack';
import { COLLECTIONS, LOOKBOOK_FRAMES, PRODUCTS } from '../data/products';
import { StoreService } from '../services/store.service';

export const routeMeta: RouteMeta = {
  title: 'Maren Vale — Contemporary 3D Fashion Atelier',
  meta: [
    {
      name: 'description',
      content:
        'Explore the Maren Vale Autumn/Winter 2026 collection on an interactive 3D rail. Architectural outerwear, fluid tailoring, and editorial lookbooks.',
    },
  ],
};

type EditorialTab = 'trending' | 'bestSeller' | 'newSeason' | 'limited';

@Component({
  imports: [RouterLink, FormsModule, Rack, ProductCard],
  template: `
    <!-- A. CINEMATIC HERO + 3D HANGING RAIL -->
    <app-rack />

    <div #pageBody>
      <!-- B. FEATURED COLLECTIONS (ASYMMETRICAL EDITORIAL GRID) -->
      <section class="border-t border-ink/15 px-6 py-20 md:px-12 md:py-28">
        <div class="reveal flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p class="font-mono text-[11px] uppercase tracking-[0.22em] text-ink/60">01 / Curated Capsules</p>
            <h2 class="mt-2 text-4xl font-extrabold leading-none [font-stretch:75%] md:text-6xl">
              Featured Collections
            </h2>
          </div>
          <a
            routerLink="/collection"
            class="font-mono text-xs uppercase tracking-[0.18em] underline underline-offset-8 hover:text-cobalt"
          >
            View All 12 Pieces →
          </a>
        </div>

        <div class="mt-12 grid gap-6 md:grid-cols-12">
          @for (col of featuredCollections; track col.id; let i = $index) {
            <a
              [routerLink]="['/collection']"
              [queryParams]="{ collection: col.name }"
              class="reveal group relative overflow-hidden border border-ink/15 bg-obsidian text-chalk"
              [class]="i === 0 ? 'md:col-span-7 aspect-[16/11]' : i === 1 ? 'md:col-span-5 aspect-[4/5] md:aspect-auto' : 'md:col-span-4 aspect-[4/5]'"
            >
              <img
                [src]="col.image"
                [alt]="col.name"
                loading="lazy"
                class="h-full w-full object-cover opacity-85 transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div class="absolute inset-0 bg-gradient-to-t from-obsidian/85 via-obsidian/20 to-transparent"></div>
              <div class="absolute inset-x-6 bottom-6 flex items-end justify-between gap-4">
                <div>
                  <p class="font-mono text-[10px] uppercase tracking-[0.22em] text-chalk/70">{{ col.subtitle }}</p>
                  <h3 class="mt-1 text-3xl font-extrabold leading-none [font-stretch:75%] md:text-4xl">
                    {{ col.name }}
                  </h3>
                  <p class="mt-2 max-w-xs text-xs text-chalk/75">{{ col.description }}</p>
                </div>
                <span class="font-mono text-xs uppercase tracking-widest transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </div>
            </a>
          }
        </div>
      </section>

      <!-- C. FEATURED PRODUCTS SHOWCASE -->
      <section class="border-t border-ink/15 bg-chalk px-6 py-20 md:px-12 md:py-28">
        <div class="reveal flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p class="font-mono text-[11px] uppercase tracking-[0.22em] text-ink/55">02 / Signature Rail</p>
            <h2 class="mt-2 text-4xl font-extrabold leading-none [font-stretch:75%] md:text-6xl">
              Featured Garments
            </h2>
          </div>
          <p class="max-w-sm font-serif text-lg italic text-ink/75">
            Every piece is sculpted in real-time 3D with tactile wool, waxed cotton, and washed poplin finishes.
          </p>
        </div>

        <div class="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          @for (p of featuredProducts; track p.slug) {
            <div class="reveal">
              <app-product-card [product]="p" />
            </div>
          }
        </div>
      </section>

      <!-- D. BRAND STORYTELLING ("THE ARCHITECTURE OF DRAPE") -->
      <section class="relative overflow-hidden border-t border-ink/15 bg-obsidian text-chalk">
        <div class="grid md:grid-cols-12">
          <div class="relative min-h-[420px] md:col-span-6 md:min-h-[640px]">
            <img
              src="/images/atelier-story.jpg"
              alt="Maren Vale Atelier"
              loading="lazy"
              class="h-full w-full object-cover opacity-85"
            />
          </div>
          <div class="reveal flex flex-col justify-between p-8 md:col-span-6 md:p-16">
            <div>
              <p class="font-mono text-[11px] uppercase tracking-[0.22em] text-chalk/55">03 / Brand Manifesto</p>
              <h2 class="mt-4 text-4xl font-extrabold leading-[0.92] [font-stretch:75%] md:text-6xl">
                Cut for quiet<br />permanence.
              </h2>
              <p class="mt-6 max-w-md font-serif text-xl italic leading-relaxed text-chalk/80">
                “We design garments like architectural planes — disciplined in shoulder, generous in volume, and honest in cloth.”
              </p>
              <p class="mt-6 max-w-md text-sm leading-relaxed text-chalk/65">
                Maren Vale strips away seasonal noise in favour of boiled virgin wool, Scottish dry-waxed cotton, and
                high-density Japanese selvedge. Each silhouette is engineered to move effortlessly from studio to street.
              </p>
            </div>

            <div class="mt-10 flex flex-wrap items-center gap-6 border-t border-chalk/15 pt-8">
              <a
                routerLink="/about"
                class="bg-chalk px-6 py-3.5 font-mono text-xs uppercase tracking-[0.18em] text-obsidian transition-colors hover:bg-studio"
              >
                Read the Atelier Story
              </a>
              <span class="font-mono text-[11px] uppercase tracking-[0.2em] text-chalk/50">
                Small-batch production · Natural fibres
              </span>
            </div>
          </div>
        </div>
      </section>

      <!-- E. TRENDING NOW / BEST SELLERS / NEW SEASON / LIMITED -->
      <section class="border-t border-ink/15 px-6 py-20 md:px-12 md:py-28">
        <div class="reveal flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p class="font-mono text-[11px] uppercase tracking-[0.22em] text-ink/60">04 / Curated Edit</p>
            <h2 class="mt-2 text-4xl font-extrabold leading-none [font-stretch:75%] md:text-6xl">
              Seasonal Highlights
            </h2>
          </div>

          <div class="flex flex-wrap gap-2" role="tablist" aria-label="Seasonal highlights">
            @for (tab of editorialTabs; track tab.id) {
              <button
                type="button"
                role="tab"
                [attr.aria-selected]="activeTab() === tab.id"
                (click)="activeTab.set(tab.id)"
                class="cursor-pointer border px-4 py-2 font-mono text-[11px] uppercase tracking-[0.16em] transition-colors"
                [class]="
                  activeTab() === tab.id
                    ? 'border-ink bg-ink text-chalk'
                    : 'border-ink/25 bg-transparent text-ink/75 hover:border-ink hover:text-ink'
                "
              >
                {{ tab.label }}
              </button>
            }
          </div>
        </div>

        <div class="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          @for (p of tabbedProducts(); track p.slug) {
            <app-product-card [product]="p" />
          }
        </div>
      </section>

      <!-- F. INTERACTIVE LOOKBOOK -->
      <section id="lookbook" class="border-t border-ink/15 bg-chalk px-6 py-20 md:px-12 md:py-28">
        <div class="reveal flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p class="font-mono text-[11px] uppercase tracking-[0.22em] text-ink/55">05 / Interactive Campaign</p>
            <h2 class="mt-2 text-4xl font-extrabold leading-none [font-stretch:75%] md:text-6xl">
              Autumn / Winter Lookbook
            </h2>
          </div>
          <a
            routerLink="/lookbook"
            class="font-mono text-xs uppercase tracking-[0.18em] underline underline-offset-8 hover:text-cobalt"
          >
            Open Full Lookbook →
          </a>
        </div>

        <div class="mt-12 grid gap-8 lg:grid-cols-12">
          <!-- Interactive Image with Hotspots -->
          <div class="relative aspect-[4/5] overflow-hidden border border-ink/15 bg-stone/30 lg:col-span-7 lg:aspect-[16/11]">
            <img
              [src]="currentFrame().image"
              [alt]="currentFrame().title"
              loading="lazy"
              class="h-full w-full object-cover"
            />

            @for (hs of currentFrame().hotspots; track hs.id; let idx = $index) {
              <button
                type="button"
                (click)="selectHotspot(hs.productSlug)"
                [style.left.%]="hs.x"
                [style.top.%]="hs.y"
                [attr.aria-label]="'Inspect ' + hs.note"
                class="absolute flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center border border-chalk bg-obsidian/90 font-mono text-[11px] text-chalk shadow-md transition-transform hover:scale-110"
                [class]="selectedHotspotSlug() === hs.productSlug ? 'ring-2 ring-cobalt scale-110' : ''"
              >
                0{{ idx + 1 }}
              </button>
            }
          </div>

          <!-- Lookbook Frame Controls & Active Hotspot Card -->
          <div class="flex flex-col justify-between lg:col-span-5">
            <div>
              <div class="flex gap-2">
                @for (frame of lookbookFrames; track frame.id; let idx = $index) {
                  <button
                    type="button"
                    (click)="selectFrame(idx)"
                    class="cursor-pointer border px-3.5 py-2 font-mono text-[11px] uppercase tracking-widest transition-colors"
                    [class]="
                      activeFrameIndex() === idx
                        ? 'border-ink bg-ink text-chalk'
                        : 'border-ink/20 text-ink/70 hover:border-ink'
                    "
                  >
                    0{{ idx + 1 }}
                  </button>
                }
              </div>

              <p class="mt-6 font-mono text-[11px] uppercase tracking-[0.2em] text-ink/55">
                {{ currentFrame().code }} · {{ currentFrame().season }}
              </p>
              <h3 class="mt-2 text-3xl font-extrabold leading-tight [font-stretch:75%]">
                {{ currentFrame().title }}
              </h3>
              <p class="mt-3 font-serif text-lg italic text-ink/75">{{ currentFrame().caption }}</p>
            </div>

            <!-- Selected Hotspot Garment -->
            @if (hotspotProduct(); as hp) {
              <div class="mt-8 border border-ink/15 bg-studio/45 p-5">
                <p class="font-mono text-[10px] uppercase tracking-[0.2em] text-ink/60">
                  Tagged Piece — Click hotspots on image
                </p>
                <div class="mt-4 flex items-center gap-4">
                  <img [src]="hp.image" [alt]="hp.name" class="h-24 w-20 shrink-0 border border-ink/10 object-cover" />
                  <div class="flex-1">
                    <p class="font-mono text-[10px] uppercase tracking-wider text-ink/55">{{ hp.category }}</p>
                    <h4 class="text-xl font-bold [font-stretch:85%]">{{ hp.name }}</h4>
                    <p class="mt-1 font-mono text-xs">£{{ hp.salePrice ?? hp.price }}</p>
                    <div class="mt-3 flex flex-wrap gap-2">
                      <button
                        type="button"
                        (click)="store.addToCart(hp)"
                        class="cursor-pointer bg-ink px-3.5 py-2 font-mono text-[10px] uppercase tracking-widest text-chalk hover:bg-cobalt"
                      >
                        + Add to Bag
                      </button>
                      <a
                        [routerLink]="['/products', hp.slug]"
                        class="border border-ink/30 px-3.5 py-2 font-mono text-[10px] uppercase tracking-widest hover:border-ink"
                      >
                        View 3D →
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            }
          </div>
        </div>
      </section>

      <!-- G. NEWSLETTER EXPERIENCE -->
      <section class="border-t border-ink/15 px-6 py-20 md:px-12 md:py-24">
        <div class="reveal mx-auto max-w-3xl text-center">
          <p class="font-mono text-[11px] uppercase tracking-[0.22em] text-ink/60">06 / Private Dispatch</p>
          <h2 class="mt-3 text-4xl font-extrabold leading-none [font-stretch:75%] md:text-5xl">
            Receive seasonal lookbooks &amp; archive releases.
          </h2>
          <p class="mt-4 font-serif text-lg italic text-ink/75">
            Quiet, infrequent dispatches from the Maren Vale studio.
          </p>

          @if (subscribed()) {
            <div class="mt-8 border border-ink/20 bg-chalk px-6 py-5 font-mono text-xs uppercase tracking-[0.18em] text-ink">
              Thank you — {{ newsletterEmail() }} is registered for the AW26 dispatch.
            </div>
          } @else {
            <form (ngSubmit)="submitNewsletter()" class="mt-8 flex flex-col gap-3 sm:flex-row">
              <input
                type="email"
                name="email"
                required
                [ngModel]="newsletterEmail()"
                (ngModelChange)="newsletterEmail.set($event); newsletterError.set('')"
                placeholder="your.name@studio.com"
                aria-label="Email address"
                class="flex-1 border border-ink/30 bg-chalk px-5 py-4 font-mono text-xs text-ink placeholder:text-ink/40 focus:border-ink focus:outline-none"
              />
              <button
                type="submit"
                class="cursor-pointer bg-ink px-8 py-4 font-mono text-xs uppercase tracking-[0.2em] text-chalk transition-colors hover:bg-cobalt"
              >
                Subscribe
              </button>
            </form>
            @if (newsletterError()) {
              <p role="alert" class="mt-2 font-mono text-xs text-oxblood">{{ newsletterError() }}</p>
            }
          }
        </div>
      </section>

      <!-- H. BEHIND THE EXPERIENCE (SOHIL / @SOHILPRO PORTFOLIO CREDITS) -->
      <section class="border-t border-ink/15 bg-chalk px-6 py-20 md:px-12 md:py-24">
        <div class="reveal grid gap-10 md:grid-cols-12">
          <div class="md:col-span-5">
            <p class="font-mono text-[11px] uppercase tracking-[0.22em] text-ink/55">07 / Project Credits</p>
            <h2 class="mt-2 text-4xl font-extrabold leading-none [font-stretch:75%] md:text-5xl">
              Behind the Experience
            </h2>
            <p class="mt-4 font-serif text-lg italic text-ink/75">
              Crafted as an editorial 3D fashion flagship demonstrating modern Angular architecture, procedural Three.js garment geometry, and GSAP scroll choreography.
            </p>
            <div class="mt-6 flex flex-wrap items-center gap-4">
              <a
                href="https://github.com/sohilpro"
                target="_blank"
                rel="noopener noreferrer"
                class="bg-ink px-5 py-3 font-mono text-xs uppercase tracking-[0.18em] text-chalk transition-colors hover:bg-cobalt"
              >
                GitHub · @sohilpro ↗
              </a>
              <a
                href="https://t.me/sohilpro"
                target="_blank"
                rel="noopener noreferrer"
                class="border border-ink/30 px-5 py-3 font-mono text-xs uppercase tracking-[0.18em] text-ink transition-colors hover:border-ink"
              >
                Telegram · @sohilpro ↗
              </a>
            </div>
          </div>

          <div class="md:col-span-7">
            <div class="border-t border-ink/15">
              @for (credit of credits; track credit.role) {
                <div class="flex items-baseline justify-between border-b border-ink/15 py-4">
                  <span class="font-mono text-xs uppercase tracking-[0.18em] text-ink/65">{{ credit.role }}</span>
                  <span class="font-medium">{{ credit.author }}</span>
                </div>
              }
            </div>
            <p class="mt-6 font-mono text-xs uppercase tracking-[0.18em] text-ink/60">
              Sohil — Frontend Developer
            </p>
          </div>
        </div>
      </section>
    </div>
  `,
})
export default class HomePage {
  readonly store = inject(StoreService);
  private readonly pageBody = viewChild<ElementRef<HTMLElement>>('pageBody');

  readonly featuredCollections = COLLECTIONS.slice(0, 5);
  readonly featuredProducts = PRODUCTS.filter((p) => p.featured).slice(0, 4);
  readonly lookbookFrames = LOOKBOOK_FRAMES;

  readonly editorialTabs: { id: EditorialTab; label: string }[] = [
    { id: 'trending', label: 'Trending Now' },
    { id: 'bestSeller', label: 'Best Sellers' },
    { id: 'newSeason', label: 'New Season' },
    { id: 'limited', label: 'Limited Edition' },
  ];
  readonly activeTab = signal<EditorialTab>('trending');

  readonly tabbedProducts = computed(() => {
    switch (this.activeTab()) {
      case 'trending':
        return PRODUCTS.filter((p) => p.trending).slice(0, 4);
      case 'bestSeller':
        return PRODUCTS.filter((p) => p.bestSeller).slice(0, 4);
      case 'newSeason':
        return PRODUCTS.filter((p) => p.collection === 'New Arrivals' || p.collection === 'Contemporary').slice(0, 4);
      case 'limited':
        return PRODUCTS.filter((p) => p.limited || Boolean(p.salePrice)).slice(0, 4);
    }
  });

  readonly activeFrameIndex = signal(0);
  readonly currentFrame = computed(() => this.lookbookFrames[this.activeFrameIndex()]);
  readonly selectedHotspotSlug = signal(LOOKBOOK_FRAMES[0].hotspots[0].productSlug);
  readonly hotspotProduct = computed(() => PRODUCTS.find((p) => p.slug === this.selectedHotspotSlug()));

  readonly newsletterEmail = signal('');
  readonly newsletterError = signal('');
  readonly subscribed = signal(false);

  readonly credits = [
    { role: 'Creative Direction', author: 'Sohil — Frontend Developer' },
    { role: 'UI/UX Design', author: 'Sohil — Frontend Developer' },
    { role: 'Frontend Development', author: 'Sohil — Frontend Developer' },
    { role: 'Angular Engineering', author: 'Sohil — Frontend Developer' },
    { role: 'GSAP Motion Design', author: 'Sohil — Frontend Developer' },
    { role: '3D Web Experience', author: 'Sohil — Frontend Developer' },
  ];

  constructor() {
    let cleanup = () => {};
    inject(DestroyRef).onDestroy(() => cleanup());

    afterNextRender(async () => {
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      const root = this.pageBody()?.nativeElement;
      if (!root) return;
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([import('gsap'), import('gsap/ScrollTrigger')]);
      gsap.registerPlugin(ScrollTrigger);

      const ctx = gsap.context(() => {
        gsap.utils.toArray<HTMLElement>('.reveal', root).forEach((el) => {
          gsap.from(el, {
            y: 26,
            opacity: 0,
            duration: 0.75,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 88%',
              once: true,
            },
          });
        });
      }, root);

      cleanup = () => ctx.revert();
    });
  }

  selectFrame(index: number) {
    this.activeFrameIndex.set(index);
    const first = this.lookbookFrames[index]?.hotspots[0];
    if (first) this.selectedHotspotSlug.set(first.productSlug);
  }

  selectHotspot(slug: string) {
    this.selectedHotspotSlug.set(slug);
  }

  submitNewsletter() {
    const email = this.newsletterEmail().trim();
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      this.newsletterError.set('Please enter a valid email address.');
      return;
    }
    this.newsletterError.set('');
    this.subscribed.set(true);
    this.store.notify('Subscribed to Maren Vale dispatch');
  }
}
