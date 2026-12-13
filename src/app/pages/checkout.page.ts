import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { RouteMeta } from '@analogjs/router';
import { StoreService } from '../services/store.service';

export const routeMeta: RouteMeta = {
  title: 'Demo Checkout | Maren Vale',
};

@Component({
  imports: [FormsModule, RouterLink],
  template: `
    <section class="mx-auto max-w-5xl px-6 py-12 md:px-12 md:py-16">
      <div class="border-b border-ink/15 pb-6">
        <p class="font-mono text-[11px] uppercase tracking-[0.22em] text-ink/60">Simulated Portfolio Checkout</p>
        <h1 class="mt-2 text-4xl font-extrabold [font-stretch:75%] md:text-6xl">Checkout</h1>
      </div>

      @if (orderPlaced()) {
        <div class="mt-10 border border-ink/20 bg-chalk p-8 md:p-12">
          <p class="font-mono text-xs uppercase tracking-[0.2em] text-cobalt">Demo Order Confirmed</p>
          <h2 class="mt-2 text-3xl font-extrabold [font-stretch:75%]">Thank you, {{ fullName() }}.</h2>
          <p class="mt-3 font-serif text-lg italic text-ink/75">
            Reference #MV-{{ orderRef() }} has been simulated locally. No real payment or shipment was processed.
          </p>
          <a
            routerLink="/collection"
            class="mt-8 inline-block bg-ink px-6 py-3.5 font-mono text-xs uppercase tracking-widest text-chalk hover:bg-cobalt"
          >
            Return to Collection
          </a>
        </div>
      } @else if (store.cart().length === 0) {
        <div class="py-20 text-center">
          <p class="font-serif text-2xl italic text-ink/70">Your shopping bag is empty.</p>
          <a
            routerLink="/collection"
            class="mt-6 inline-block bg-ink px-6 py-3 font-mono text-xs uppercase tracking-widest text-chalk hover:bg-cobalt"
          >
            Browse Garments
          </a>
        </div>
      } @else {
        <div class="mt-10 grid gap-12 lg:grid-cols-12">
          <!-- Form -->
          <form (ngSubmit)="placeOrder()" class="space-y-6 lg:col-span-7">
            <div class="border border-ink/15 bg-chalk/60 p-4 font-mono text-[11px] uppercase tracking-wider text-ink/70">
              Demo notice: This is a portfolio simulation. Do not enter real payment card details.
            </div>

            <div>
              <label class="block font-mono text-[11px] uppercase tracking-widest text-ink/70">Full Name</label>
              <input
                type="text"
                name="fullName"
                required
                [ngModel]="fullName()"
                (ngModelChange)="fullName.set($event)"
                placeholder="Sohil"
                class="mt-2 w-full border border-ink/25 bg-chalk px-4 py-3 text-sm focus:border-ink focus:outline-none"
              />
            </div>

            <div>
              <label class="block font-mono text-[11px] uppercase tracking-widest text-ink/70">Email</label>
              <input
                type="email"
                name="email"
                required
                [ngModel]="email()"
                (ngModelChange)="email.set($event)"
                placeholder="client@marenvale.demo"
                class="mt-2 w-full border border-ink/25 bg-chalk px-4 py-3 text-sm focus:border-ink focus:outline-none"
              />
            </div>

            <div>
              <label class="block font-mono text-[11px] uppercase tracking-widest text-ink/70">Shipping Address</label>
              <input
                type="text"
                name="address"
                required
                [ngModel]="address()"
                (ngModelChange)="address.set($event)"
                placeholder="14 Savile Studio Row, London"
                class="mt-2 w-full border border-ink/25 bg-chalk px-4 py-3 text-sm focus:border-ink focus:outline-none"
              />
            </div>

            @if (formError()) {
              <p role="alert" class="font-mono text-xs text-oxblood">{{ formError() }}</p>
            }

            <button
              type="submit"
              class="w-full cursor-pointer bg-ink py-4 font-mono text-xs uppercase tracking-[0.2em] text-chalk transition-colors hover:bg-cobalt"
            >
              Place Demo Order — £{{ store.cartSubtotal() }}
            </button>
          </form>

          <!-- Summary -->
          <div class="border border-ink/15 bg-chalk p-6 lg:col-span-5">
            <h2 class="text-xl font-extrabold [font-stretch:75%]">Order Summary</h2>
            <ul class="mt-4 divide-y divide-ink/10">
              @for (item of store.cart(); track item.key) {
                <li class="flex justify-between gap-4 py-3 text-sm">
                  <div>
                    <p class="font-bold">{{ item.product.name }} × {{ item.quantity }}</p>
                    <p class="font-mono text-[10px] uppercase tracking-wider text-ink/55">
                      Size {{ item.size }} · {{ item.colorName }}
                    </p>
                  </div>
                  <span class="font-mono text-xs">
                    £{{ (item.product.salePrice ?? item.product.price) * item.quantity }}
                  </span>
                </li>
              }
            </ul>
            <div class="mt-6 flex items-baseline justify-between border-t border-ink/15 pt-4">
              <span class="font-mono text-xs uppercase tracking-widest text-ink/65">Total</span>
              <span class="text-2xl font-extrabold [font-stretch:75%]">£{{ store.cartSubtotal() }}</span>
            </div>
          </div>
        </div>
      }
    </section>
  `,
})
export default class CheckoutPage {
  readonly store = inject(StoreService);
  readonly fullName = signal('');
  readonly email = signal('');
  readonly address = signal('');
  readonly formError = signal('');
  readonly orderPlaced = signal(false);
  readonly orderRef = signal('2601');

  placeOrder() {
    if (!this.fullName().trim() || !this.email().includes('@') || !this.address().trim()) {
      this.formError.set('Please complete all required demo shipping fields.');
      return;
    }
    this.formError.set('');
    this.orderRef.set(String(Math.floor(1000 + Math.random() * 9000)));
    this.store.clearCart();
    this.orderPlaced.set(true);
  }
}
