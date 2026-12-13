import { Component, DestroyRef, ElementRef, afterNextRender, computed, inject, signal, viewChild } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { PRODUCTS } from '../data/products';

@Component({
  selector: 'app-rack',
  imports: [RouterLink],
  host: { class: 'block' },
  template: `
    <section #track class="relative" [class]="state() === 'failed' ? 'h-svh' : 'h-[700svh]'">
      <div class="sticky top-0 h-svh overflow-hidden">
        <div #host class="absolute inset-0" aria-hidden="true"></div>

        <h1
          class="pointer-events-none absolute inset-x-6 top-4 max-w-4xl text-5xl font-extrabold leading-[0.9] transition-opacity duration-500 [font-stretch:75%] md:inset-x-12 md:text-8xl"
          [class.opacity-0]="piece()"
        >
          Take one off the rail
        </h1>

        @if (state() !== 'ready') {
          <p role="status" class="absolute inset-x-6 bottom-8 text-lg md:inset-x-12">
            {{ state() === 'loading' ? 'Hanging the collection…' : '3D view isn’t available on this device. The full collection is listed below.' }}
          </p>
        }

        @if (piece(); as p) {
          @for (item of [p]; track item.slug) {
            <article class="piece pointer-events-none absolute inset-x-6 bottom-8 md:inset-x-auto md:left-12 md:top-1/3 md:bottom-auto md:max-w-sm">
              <h2 class="text-5xl font-extrabold leading-none [font-stretch:75%] md:text-7xl">{{ item.name }}</h2>
              <p class="mt-4 text-lg">{{ item.fabric }}. {{ item.fit }}.</p>
              <a [routerLink]="['/products', item.slug]" class="pointer-events-auto mt-6 inline-block bg-ink px-6 py-3 text-chalk">
                View piece, £{{ item.price }}
              </a>
            </article>
          }
        }
      </div>
    </section>
  `,
  styles: `
    .piece { animation: arrive 0.6s cubic-bezier(0.2, 0.8, 0.2, 1) both; }
    @keyframes arrive { from { clip-path: inset(0 100% 0 0); } to { clip-path: inset(0 0 0 0); } }
    @media (prefers-reduced-motion: reduce) { .piece { animation: none; } }
  `,
})
export class Rack {
  private track = viewChild.required<ElementRef<HTMLElement>>('track');
  private host = viewChild.required<ElementRef<HTMLElement>>('host');
  private active = signal(-1);
  readonly state = signal<'loading' | 'ready' | 'failed'>('loading');
  readonly piece = computed(() => PRODUCTS[this.active()]);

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
        PRODUCTS,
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