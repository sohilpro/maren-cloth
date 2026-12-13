import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { RouteMeta } from '@analogjs/router';

export const routeMeta: RouteMeta = {
  title: 'Atelier & Behind the Experience | Maren Vale',
  meta: [
    {
      name: 'description',
      content: 'The Maren Vale brand philosophy and Behind the Experience credits for Sohil (@sohilpro).',
    },
  ],
};

@Component({
  imports: [RouterLink],
  template: `
    <section class="px-6 py-12 md:px-12 md:py-20">
      <!-- Brand Philosophy -->
      <div class="grid gap-12 border-b border-ink/15 pb-16 md:grid-cols-12">
        <div class="md:col-span-6">
          <p class="font-mono text-[11px] uppercase tracking-[0.22em] text-ink/60">The Atelier</p>
          <h1 class="mt-3 text-5xl font-extrabold leading-[0.9] [font-stretch:75%] md:text-7xl">
            Form, cloth,<br />and quiet volume.
          </h1>
          <p class="mt-6 max-w-lg font-serif text-xl italic leading-relaxed text-ink/80">
            Maren Vale is a contemporary fashion concept focused on architectural outerwear, structured shirting, and tactile natural textiles.
          </p>
          <p class="mt-4 max-w-lg text-sm leading-relaxed text-ink/75">
            Rather than static studio thumbnails, every garment is presented on an interactive 3D steel rail and 360° viewer so visitors can examine drape, silhouette, and colourways directly in the browser.
          </p>
          <a
            routerLink="/collection"
            class="mt-8 inline-block bg-ink px-6 py-3.5 font-mono text-xs uppercase tracking-[0.18em] text-chalk hover:bg-cobalt"
          >
            Explore the Collection →
          </a>
        </div>

        <div class="overflow-hidden border border-ink/15 md:col-span-6">
          <img src="/images/atelier-story.jpg" alt="Maren Vale Atelier" class="h-full w-full object-cover" />
        </div>
      </div>

      <!-- Behind the Experience -->
      <div class="mt-16 grid gap-12 md:grid-cols-12">
        <div class="md:col-span-5">
          <p class="font-mono text-[11px] uppercase tracking-[0.22em] text-ink/60">Project Credits</p>
          <h2 class="mt-2 text-4xl font-extrabold leading-none [font-stretch:75%] md:text-5xl">
            Behind the Experience
          </h2>
          <p class="mt-4 font-serif text-lg italic text-ink/75">
            Designed and engineered as a flagship portfolio showcase combining Angular 22, AnalogJS, Three.js procedural garment geometry, Lenis smooth scroll, and GSAP ScrollTrigger.
          </p>

          <div class="mt-8 flex flex-wrap gap-3">
            <a
              href="https://github.com/sohilpro"
              target="_blank"
              rel="noopener noreferrer"
              class="bg-ink px-5 py-3 font-mono text-xs uppercase tracking-[0.18em] text-chalk hover:bg-cobalt"
            >
              GitHub · @sohilpro ↗
            </a>
            <a
              href="https://t.me/sohilpro"
              target="_blank"
              rel="noopener noreferrer"
              class="border border-ink/30 px-5 py-3 font-mono text-xs uppercase tracking-[0.18em] hover:border-ink"
            >
              Telegram · @sohilpro ↗
            </a>
          </div>
        </div>

        <div class="md:col-span-7">
          <div class="border-t border-ink/15">
            @for (item of disciplines; track item.title) {
              <div class="flex flex-col justify-between gap-1 border-b border-ink/15 py-5 sm:flex-row sm:items-baseline">
                <span class="font-mono text-xs uppercase tracking-[0.18em] text-ink/60">{{ item.title }}</span>
                <span class="text-base font-semibold">Sohil — Frontend Developer</span>
              </div>
            }
          </div>
        </div>
      </div>
    </section>
  `,
})
export default class AboutPage {
  readonly disciplines = [
    { title: 'Creative Direction' },
    { title: 'UI/UX Design' },
    { title: 'Frontend Development' },
    { title: 'Angular Engineering' },
    { title: 'GSAP Motion Design' },
    { title: '3D Web Experience' },
  ];
}
