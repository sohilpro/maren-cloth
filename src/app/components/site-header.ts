import { Component, inject, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { StoreService } from '../services/store.service';

@Component({
  selector: 'app-site-header',
  imports: [RouterLink, RouterLinkActive],
  template: `
    <header class="sticky top-0 z-40 border-b border-ink/10 bg-studio/85 backdrop-blur-md">
      <div class="flex items-center justify-between gap-3 px-4 py-3.5 sm:px-6 md:px-12 md:py-4">
        <!-- Brand -->
        <a routerLink="/" class="group flex shrink-0 items-baseline gap-2.5 whitespace-nowrap">
          <span class="text-lg font-extrabold tracking-tight [font-stretch:75%] sm:text-xl md:text-2xl">MAREN VALE</span>
          <span class="hidden font-mono text-[10px] uppercase tracking-[0.22em] text-ink/55 sm:inline">AW26</span>
        </a>

        <!-- Desktop Navigation -->
        <nav aria-label="Primary" class="hidden items-center gap-8 md:flex">
          <a
            routerLink="/collection"
            routerLinkActive="text-ink underline underline-offset-8"
            class="font-mono text-[11px] uppercase tracking-[0.2em] text-ink/70 transition-colors hover:text-ink"
          >
            Collection
          </a>
          <a
            routerLink="/lookbook"
            routerLinkActive="text-ink underline underline-offset-8"
            class="font-mono text-[11px] uppercase tracking-[0.2em] text-ink/70 transition-colors hover:text-ink"
          >
            Lookbook
          </a>
          <a
            routerLink="/about"
            routerLinkActive="text-ink underline underline-offset-8"
            class="font-mono text-[11px] uppercase tracking-[0.2em] text-ink/70 transition-colors hover:text-ink"
          >
            Atelier & Credits
          </a>
        </nav>

        <!-- Utility Actions -->
        <div class="flex shrink-0 items-center gap-2.5 sm:gap-4 md:gap-6">
          <button
            type="button"
            (click)="store.searchOpen.set(true)"
            class="cursor-pointer whitespace-nowrap font-mono text-[10px] uppercase tracking-[0.14em] text-ink/80 transition-colors hover:text-ink sm:text-[11px] sm:tracking-[0.18em]"
            aria-label="Open search"
          >
            Search
          </button>

          <button
            type="button"
            (click)="store.wishlistOpen.set(true)"
            class="cursor-pointer whitespace-nowrap font-mono text-[10px] uppercase tracking-[0.14em] text-ink/80 transition-colors hover:text-ink sm:text-[11px] sm:tracking-[0.18em]"
            aria-label="Open saved items"
          >
            <span class="hidden sm:inline">Saved </span><span class="sm:hidden">♥ </span>({{ store.wishlistCount() }})
          </button>

          <button
            type="button"
            (click)="store.cartOpen.set(true)"
            class="cursor-pointer whitespace-nowrap bg-ink px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-chalk transition-colors hover:bg-cobalt sm:px-3.5 sm:py-2 sm:text-[11px] sm:tracking-[0.18em]"
            aria-label="Open shopping bag"
          >
            Bag ({{ store.cartCount() }})
          </button>

          <!-- Mobile menu trigger -->
          <button
            type="button"
            (click)="mobileOpen.set(!mobileOpen())"
            class="cursor-pointer whitespace-nowrap font-mono text-[10px] uppercase tracking-[0.14em] md:hidden"
            [attr.aria-expanded]="mobileOpen()"
            aria-label="Toggle navigation menu"
          >
            {{ mobileOpen() ? 'Close' : 'Menu' }}
          </button>
        </div>
      </div>

      <!-- Mobile Drawer -->
      @if (mobileOpen()) {
        <nav aria-label="Mobile" class="border-t border-ink/10 bg-chalk px-6 py-6 md:hidden">
          <ul class="flex flex-col gap-4">
            <li>
              <a
                routerLink="/"
                (click)="mobileOpen.set(false)"
                class="block text-2xl font-extrabold [font-stretch:75%]"
              >
                The 3D Rail
              </a>
            </li>
            <li>
              <a
                routerLink="/collection"
                (click)="mobileOpen.set(false)"
                class="block text-2xl font-extrabold [font-stretch:75%]"
              >
                Full Collection
              </a>
            </li>
            <li>
              <a
                routerLink="/lookbook"
                (click)="mobileOpen.set(false)"
                class="block text-2xl font-extrabold [font-stretch:75%]"
              >
                Editorial Lookbook
              </a>
            </li>
            <li>
              <a
                routerLink="/about"
                (click)="mobileOpen.set(false)"
                class="block text-2xl font-extrabold [font-stretch:75%]"
              >
                Atelier & Behind the Experience
              </a>
            </li>
          </ul>
        </nav>
      }
    </header>
  `,
})
export class SiteHeader {
  readonly store = inject(StoreService);
  readonly mobileOpen = signal(false);
}
