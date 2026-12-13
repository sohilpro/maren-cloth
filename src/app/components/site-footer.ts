import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-site-footer',
  imports: [RouterLink],
  template: `
    <footer class="border-t border-ink/15 bg-obsidian text-chalk">
      <div class="grid gap-12 px-6 py-16 md:grid-cols-12 md:px-12 md:py-20">
        <!-- Brand Column -->
        <div class="md:col-span-5">
          <p class="text-3xl font-extrabold tracking-tight [font-stretch:75%] md:text-4xl">MAREN VALE</p>
          <p class="mt-4 max-w-sm font-serif text-lg italic text-chalk/70">
            Architectural outerwear, fluid tailoring, and tactile essentials presented in real-time 3D.
          </p>
          <p class="mt-6 font-mono text-[11px] uppercase tracking-[0.18em] text-chalk/45">
            Portfolio Demo Storefront — Simulated catalog &amp; checkout.
          </p>
        </div>

        <!-- Navigation -->
        <div class="md:col-span-3">
          <h3 class="font-mono text-[11px] uppercase tracking-[0.2em] text-chalk/50">Navigation</h3>
          <ul class="mt-4 space-y-2.5 text-sm text-chalk/85">
            <li><a routerLink="/" class="hover:text-chalk hover:underline">The 3D Rail</a></li>
            <li><a routerLink="/collection" class="hover:text-chalk hover:underline">All Garments</a></li>
            <li><a routerLink="/lookbook" class="hover:text-chalk hover:underline">Editorial Lookbook</a></li>
            <li><a routerLink="/about" class="hover:text-chalk hover:underline">Behind the Experience</a></li>
            <li><a routerLink="/checkout" class="hover:text-chalk hover:underline">Bag &amp; Checkout</a></li>
          </ul>
        </div>

        <!-- Collections -->
        <div class="md:col-span-2">
          <h3 class="font-mono text-[11px] uppercase tracking-[0.2em] text-chalk/50">Capsules</h3>
          <ul class="mt-4 space-y-2.5 text-sm text-chalk/85">
            <li><a [routerLink]="['/collection']" [queryParams]="{ collection: 'New Arrivals' }" class="hover:underline">New Arrivals</a></li>
            <li><a [routerLink]="['/collection']" [queryParams]="{ collection: 'Outerwear' }" class="hover:underline">Outerwear</a></li>
            <li><a [routerLink]="['/collection']" [queryParams]="{ collection: 'Contemporary' }" class="hover:underline">Tailoring</a></li>
            <li><a [routerLink]="['/collection']" [queryParams]="{ collection: 'Essentials' }" class="hover:underline">Essentials</a></li>
            <li><a [routerLink]="['/collection']" [queryParams]="{ collection: 'Accessories' }" class="hover:underline">Accessories</a></li>
          </ul>
        </div>

        <!-- Developer Credit -->
        <div class="md:col-span-2">
          <h3 class="font-mono text-[11px] uppercase tracking-[0.2em] text-chalk/50">Engineering</h3>
          <ul class="mt-4 space-y-2.5 text-sm text-chalk/85">
            <li>
              <a
                href="https://github.com/sohilpro"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center gap-2 hover:text-chalk hover:underline"
              >
                <span>GitHub</span>
                <span class="font-mono text-[10px] text-chalk/50">@sohilpro ↗</span>
              </a>
            </li>
            <li>
              <a
                href="https://t.me/sohilpro"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center gap-2 hover:text-chalk hover:underline"
              >
                <span>Telegram</span>
                <span class="font-mono text-[10px] text-chalk/50">@sohilpro ↗</span>
              </a>
            </li>
          </ul>
        </div>
      </div>

      <!-- Bottom Signature Bar -->
      <div class="flex flex-col items-start justify-between gap-4 border-t border-chalk/10 px-6 py-6 font-mono text-[11px] uppercase tracking-[0.18em] text-chalk/55 sm:flex-row sm:items-center md:px-12">
        <span>© 2026 Maren Vale — Winter Atelier</span>
        <div class="flex flex-wrap items-center gap-4">
          <span>Designed &amp; Developed by <strong class="font-medium text-chalk">Sohil</strong></span>
          <span aria-hidden="true">·</span>
          <a href="https://github.com/sohilpro" target="_blank" rel="noopener noreferrer" class="hover:text-chalk">GitHub</a>
          <a href="https://t.me/sohilpro" target="_blank" rel="noopener noreferrer" class="hover:text-chalk">Telegram</a>
        </div>
      </div>
    </footer>
  `,
})
export class SiteFooter {}
