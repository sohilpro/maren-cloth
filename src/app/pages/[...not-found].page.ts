import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { RouteMeta } from '@analogjs/router';

export const routeMeta: RouteMeta = {
  title: 'Page Not Found | Maren Vale',
};

@Component({
  imports: [RouterLink],
  template: `
    <section class="flex min-h-[60svh] flex-col items-center justify-center px-6 text-center">
      <p class="font-mono text-xs uppercase tracking-[0.22em] text-ink/55">404 — Archive Missing</p>
      <h1 class="mt-3 text-6xl font-extrabold [font-stretch:75%] md:text-8xl">Not on the rail</h1>
      <p class="mt-4 max-w-md font-serif text-xl italic text-ink/75">
        The piece or editorial plate you are looking for could not be found.
      </p>
      <a
        routerLink="/"
        class="mt-8 bg-ink px-6 py-3.5 font-mono text-xs uppercase tracking-[0.2em] text-chalk hover:bg-cobalt"
      >
        Return to 3D Rail
      </a>
    </section>
  `,
})
export default class NotFoundPage {}
