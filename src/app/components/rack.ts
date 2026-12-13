import { Component, DestroyRef, ElementRef, afterNextRender, computed, inject, signal, viewChild } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { PRODUCTS } from '../data/products';
import { StoreService } from '../services/store.service';

@Component({
  selector: 'app-rack',
  imports: [RouterLink],
  host: { class: 'block' },
  template: `
    <section #track class="relative" [class]="state() === 'failed' ? 'h-[calc(100svh-4rem)]' : 'h-[620svh]'">
      <div class="sticky top-16 h-[calc(100svh-4rem)] overflow-hidden">
        <!-- Subtle architectural grid lines -->
        <div class="pointer-events-none absolute inset-x-6 top-6 bottom-8 hidden border-x border-ink/8 md:inset-x-12 md:block"></div>

        <!-- 3D WebGL Rail Canvas -->
        <div #host class="absolute inset-0" aria-hidden="true"></div>

        <!-- Hero Editorial Opening (visible when no single piece is pulled forward) -->
        <div
          class="pointer-events-none absolute inset-x-6 top-6 z-10 flex flex-col justify-between gap-4 transition-all duration-500 md:inset-x-12 md:top-8 md:flex-row md:items-end"
          [class.opacity-0]="piece()"
          [class.-translate-y-4]="piece()"
        >
          <div>
            <div class="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.22em] text-ink/70">
              <span class="inline-block h-px w-7 bg-ink/40"></span>
              <span>Autumn / Winter 2026 — Architectural Atelier</span>
            </div>
            <h1 class="mt-2 max-w-4xl text-4xl font-extrabold leading-[0.9] tracking-tight [font-stretch:75%] md:text-6xl lg:text-7xl">
              Take one off the rail
            </h1>
          </div>
          <div class="flex flex-wrap items-center gap-3">
            <a
              routerLink="/collection"
              class="pointer-events-auto inline-flex items-center gap-2.5 bg-ink px-5 py-3 text-[11px] font-medium uppercase tracking-[0.18em] text-chalk transition-transform duration-300 hover:-translate-y-0.5"
            >
              <span>Explore Collection</span>
              <span aria-hidden="true">→</span>
            </a>
            <a
              routerLink="/lookbook"
              class="pointer-events-auto inline-flex items-center gap-2 border border-ink/30 bg-studio/80 px-4 py-3 text-[11px] font-medium uppercase tracking-[0.18em] text-ink backdrop-blur-sm transition-colors hover:border-ink hover:bg-chalk/60"
            >
              <span>Lookbook</span>
            </a>
          </div>
        </div>

        <!-- Bottom Hero Caption & Scroll Prompt -->
        <div
          class="pointer-events-none absolute inset-x-6 bottom-6 z-10 flex items-end justify-between transition-opacity duration-500 md:inset-x-12 md:bottom-8"
          [class.opacity-0]="piece()"
        >
          <p class="max-w-sm font-serif text-sm italic text-ink/80 md:text-base">
            Scroll to draw each garment forward from the steel rail, or click any piece to inspect in 360°.
          </p>
          <div class="hidden items-center gap-3 font-mono text-[10px] uppercase tracking-[0.2em] text-ink/60 md:flex">
            <span>Scroll Rail</span>
            <span class="inline-block h-6 w-px bg-ink/35"></span>
          </div>
        </div>

        <!-- Status / WebGL Fallback -->
        @if (state() !== 'ready') {
          <p role="status" class="absolute inset-x-6 bottom-8 z-20 font-mono text-xs uppercase tracking-widest md:inset-x-12">
            {{
              state() === 'loading'
                ? 'Hanging the collection on the rail…'
                : '3D WebGL is unavailable on this device. Browse the full editorial collection below.'
            }}
          </p>
        }

        <!-- Active Garment Spotlight -->
        @if (piece(); as p) {
          @for (item of [p]; track item.slug) {
            <article class="piece pointer-events-none absolute inset-x-6 bottom-8 z-20 md:inset-x-auto md:left-12 md:top-1/3 md:bottom-auto md:max-w-md">
              <div class="mb-2 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.22em] text-ink/65">
                <span>0{{ activeIndex() + 1 }} / 0{{ railProducts.length }}</span>
                <span>—</span>
                <span>{{ item.category }}</span>
              </div>
              <h2 class="text-5xl font-extrabold leading-[0.9] [font-stretch:75%] md:text-7xl">{{ item.name }}</h2>
              <p class="mt-3 font-serif text-lg italic text-ink/80">{{ item.fabric }} · {{ item.fit }}</p>
              <p class="mt-2 max-w-sm text-sm leading-relaxed text-ink/75 hidden md:block">{{ item.description }}</p>

              <div class="pointer-events-auto mt-6 flex flex-wrap items-center gap-3">
                <a
                  [routerLink]="['/products', item.slug]"
                  class="inline-flex items-center gap-2 bg-ink px-6 py-3.5 text-xs font-medium uppercase tracking-[0.16em] text-chalk transition-colors hover:bg-cobalt"
                >
                  <span>Inspect 3D · £{{ item.salePrice ?? item.price }}</span>
                </a>
                <button
                  type="button"
                  (click)="store.addToCart(item)"
                  class="cursor-pointer border border-ink/35 bg-chalk/80 px-5 py-3.5 text-xs font-medium uppercase tracking-[0.16em] text-ink backdrop-blur-sm transition-colors hover:border-ink hover:bg-chalk"
                >
                  Add to Bag
                </button>
              </div>
            </article>
          }
        }

        <!-- Right-side Rail Index Indicator -->
        @if (state() === 'ready') {
          <div class="pointer-events-none absolute right-6 top-1/2 z-10 hidden -translate-y-1/2 flex-col items-end gap-3 md:right-12 md:flex">
            @for (item of railProducts; track item.slug; let idx = $index) {
              <div class="flex items-center gap-2.5">
                <span
                  class="font-mono text-[10px] uppercase tracking-widest transition-opacity duration-300"
                  [class]="activeIndex() === idx ? 'opacity-100 text-ink font-semibold' : 'opacity-40 text-ink'"
                >
                  0{{ idx + 1 }}
                </span>
                <span
                  class="block h-px transition-all duration-300"
                  [class]="activeIndex() === idx ? 'w-7 bg-ink' : 'w-3 bg-ink/30'"
                ></span>
              </div>
            }
          </div>
        }
      </div>
    </section>
  `,
  styles: `
    .piece { animation: arrive 0.55s cubic-bezier(0.2, 0.8, 0.2, 1) both; }
    @keyframes arrive { from { clip-path: inset(0 100% 0 0); opacity: 0; } to { clip-path: inset(0 0 0 0); opacity: 1; } }
    @media (prefers-reduced-motion: reduce) { .piece { animation: none; } }
  `,
})
export class Rack {
  readonly store = inject(StoreService);
  readonly railProducts = PRODUCTS.slice(0, 5);

  private track = viewChild.required<ElementRef<HTMLElement>>('track');
  private host = viewChild.required<ElementRef<HTMLElement>>('host');
  private active = signal(-1);
  readonly activeIndex = this.active.asReadonly();
  readonly state = signal<'loading' | 'ready' | 'failed'>('loading');
  readonly piece = computed(() => this.railProducts[this.active()]);

  constructor() {
    const router = inject(Router);
    const cleanups: (() => void)[] = [];
    let destroyed = false;
    inject(DestroyRef).onDestroy(() => {
      destroyed = true;
      cleanups.forEach((fn) => fn());
    });

    // Browser only: keeps Three.js and GSAP out of server rendering.
    const start = async () => {
      const [{ createRackScene }, { gsap }, { ScrollTrigger }, { default: Lenis }] = await Promise.all([
        import('../three/rack-scene'),
        import('gsap'),
        import('gsap/ScrollTrigger'),
        import('lenis'),
      ]);
      if (destroyed) return;
      gsap.registerPlugin(ScrollTrigger);

      const scene = createRackScene(
        this.host().nativeElement,
        this.railProducts,
        (slug) => router.navigate(['/products', slug]),
        (index) => this.active.set(index),
      );
      const trigger = ScrollTrigger.create({
        trigger: this.track().nativeElement,
        start: 'top top',
        end: 'bottom bottom',
        onUpdate: (self) => scene.setProgress(self.progress),
        onRefresh: (self) => scene.setProgress(self.progress),
      });
      cleanups.push(scene.dispose, () => trigger.kill());
      this.state.set('ready');

      if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      const lenis = new Lenis();
      lenis.on('scroll', ScrollTrigger.update);
      const tick = (seconds: number) => lenis.raf(seconds * 1000);
      gsap.ticker.add(tick);
      cleanups.push(() => {
        gsap.ticker.remove(tick);
        lenis.destroy();
      });
    };

    afterNextRender(() => {
      start().catch((error) => {
        console.error(error);
        this.state.set('failed');
      });
    });
  }
}
