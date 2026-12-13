import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Rack } from '../components/rack';
import { PRODUCTS } from '../data/products';
import { RouteMeta } from '@analogjs/router';

export const routeMeta: RouteMeta = {
  title: 'Maren Vale | Winter collection in 3D',
  meta: [{ name: 'description', content: 'Browse the Maren Vale winter rail in 3D. Scroll to take each piece off and turn it.' }],
};
@Component({
  imports: [RouterLink, Rack],
  template: `
    <app-rack />
    <ul class="px-6 py-24 md:px-12">
      @for (p of products; track p.slug) {
        <li>
          <a [routerLink]="['/products', p.slug]" class="flex items-center gap-4 py-4 text-2xl">
            <span class="h-10 w-6" [style.background]="p.color"></span>
            <span class="flex-1">{{ p.name }}</span>
            <span>£{{ p.price }}</span>
          </a>
        </li>
      }
    </ul>
  `,
})
export default class HomePage {
  readonly products = PRODUCTS;
}