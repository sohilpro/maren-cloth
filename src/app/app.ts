import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink],
  template: `
    <header class="flex items-baseline justify-between px-6 py-5 md:px-12">
      <a routerLink="/" class="text-2xl font-extrabold [font-stretch:75%]">Maren Vale</a>
      <span class="text-sm">Winter collection</span>
    </header>
    <main><router-outlet /></main>
  `,
})
export class App {}
