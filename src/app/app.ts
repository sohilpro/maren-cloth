import { Component, DestroyRef, HostListener, afterNextRender, inject, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CartDrawer } from './components/cart-drawer';
import { QuickViewModal } from './components/quick-view-modal';
import { SearchOverlay } from './components/search-overlay';
import { SiteFooter } from './components/site-footer';
import { SiteHeader } from './components/site-header';
import { SizeGuideModal } from './components/size-guide-modal';
import { WishlistDrawer } from './components/wishlist-drawer';
import { StoreService } from './services/store.service';

@Component({
  selector: 'app-root',
  imports: [
    RouterOutlet,
    SiteHeader,
    SiteFooter,
    CartDrawer,
    WishlistDrawer,
    SearchOverlay,
    QuickViewModal,
    SizeGuideModal,
  ],
  template: `
    <app-site-header />
    <main class="min-h-[70svh]">
      <router-outlet />
    </main>
    <app-site-footer />

    <!-- Global Overlays & Drawers -->
    <app-cart-drawer />
    <app-wishlist-drawer />
    <app-search-overlay />
    <app-quick-view-modal />
    <app-size-guide-modal />

    <!-- Toast Notification -->
    @if (store.toastMessage(); as msg) {
      <div
        role="status"
        aria-live="polite"
        class="fixed top-20 right-6 z-50 border border-chalk/20 bg-obsidian px-5 py-3 font-mono text-xs uppercase tracking-[0.16em] text-chalk shadow-lg"
      >
        {{ msg }}
      </div>
    }

    <!-- Floating Back-to-Top -->
    @if (showTop()) {
      <button
        type="button"
        (click)="scrollToTop()"
        aria-label="Back to top"
        class="fixed right-6 bottom-6 z-40 flex h-11 w-11 cursor-pointer items-center justify-center border border-ink/20 bg-chalk/90 font-mono text-sm text-ink backdrop-blur-sm transition-colors hover:bg-ink hover:text-chalk"
      >
        ↑
      </button>
    }
  `,
})
export class App {
  readonly store = inject(StoreService);
  readonly showTop = signal(false);

  constructor() {
    let cleanup = () => {};
    inject(DestroyRef).onDestroy(() => cleanup());

    afterNextRender(() => {
      const onScroll = () => this.showTop.set(window.scrollY > 600);
      window.addEventListener('scroll', onScroll, { passive: true });
      cleanup = () => window.removeEventListener('scroll', onScroll);
    });
  }

  @HostListener('document:keydown.escape')
  onEscape() {
    this.store.closeAllOverlays();
  }

  scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}
