import { Component, computed, inject, linkedSignal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Viewer } from '../../components/viewer';
import { PRODUCTS } from '../../data/products';
import { ActivatedRouteSnapshot } from '@angular/router';
import { RouteMeta } from '@analogjs/router';

const find = (route: ActivatedRouteSnapshot) => PRODUCTS.find((p) => p.slug === route.params['slug']);

export const routeMeta: RouteMeta = {
  title: (route) => `${find(route)?.name ?? 'Not found'} | Maren Vale`,
  meta: (route) => {
    const p = find(route);
    return [{ name: 'description', content: p ? `${p.name}: ${p.fabric}, ${p.fit}. Turn it in 3D.` : 'Maren Vale' }];
  },
};

@Component({
  imports: [RouterLink, Viewer],
  template: `
    <section class="grid gap-10 px-6 pb-24 md:grid-cols-[3fr_2fr] md:px-12">
      @if (product(); as p) {
        <app-viewer [slug]="p.slug" [color]="color()" />
        <div class="self-end">
          <h1 class="text-6xl font-extrabold leading-none [font-stretch:75%] md:text-8xl">{{ p.name }}</h1>
          <p class="mt-4 text-2xl">£{{ p.price }}</p>
          <p class="mt-6">{{ p.fabric }}. {{ p.fit }}. Drag the piece to turn it.</p>

          <fieldset class="mt-8">
            <legend class="mb-3">Colour</legend>
            <div class="flex gap-3">
              @for (s of swatches(); track s.name) {
                <button
                  type="button"
                  class="h-14 w-10 cursor-pointer"
                  [class]="color() === s.hex ? 'outline-2 outline-offset-4 outline-ink' : ''"
                  [style.background]="s.hex"
                  [attr.aria-label]="s.name"
                  [attr.aria-pressed]="color() === s.hex"
                  (click)="color.set(s.hex)"
                ></button>
              }
            </div>
          </fieldset>
          <a routerLink="/" class="mt-10 inline-block underline">Back to the rail</a>
        </div>
      } @else {
        <p>This piece isn't in the collection. <a routerLink="/" class="underline">Back to the rail</a></p>
      }
    </section>
  `,
})
export default class ProductPage {
  private params = toSignal(inject(ActivatedRoute).paramMap);
  readonly product = computed(() => PRODUCTS.find((p) => p.slug === this.params()?.get('slug')));
  readonly swatches = computed(() => [
    { name: 'Original', hex: this.product()?.color ?? '#888888' },
    { name: 'Camel', hex: '#a27b47' },
    { name: 'Slate', hex: '#4a5560' },
  ]);
  readonly color = linkedSignal(() => this.swatches()[0].hex);
}