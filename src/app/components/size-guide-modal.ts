import { Component, inject } from '@angular/core';
import { StoreService } from '../services/store.service';

@Component({
  selector: 'app-size-guide-modal',
  template: `
    @if (store.sizeGuideOpen()) {
      <div class="fixed inset-0 z-[60] flex items-center justify-center p-4">
        <div
          class="absolute inset-0 bg-obsidian/60 backdrop-blur-xs"
          (click)="store.sizeGuideOpen.set(false)"
        ></div>

        <div
          role="dialog"
          aria-modal="true"
          aria-label="Size Guide"
          class="relative z-10 w-full max-w-2xl border border-ink/20 bg-chalk p-6 text-ink md:p-10"
        >
          <div class="flex items-start justify-between border-b border-ink/10 pb-4">
            <div>
              <p class="font-mono text-[10px] uppercase tracking-[0.2em] text-ink/55">Atelier Measurements</p>
              <h2 class="mt-1 text-3xl font-extrabold [font-stretch:75%]">Size Guide</h2>
            </div>
            <button
              type="button"
              (click)="store.sizeGuideOpen.set(false)"
              class="cursor-pointer font-mono text-xs uppercase tracking-widest text-ink/60 hover:text-ink"
            >
              Close ✕
            </button>
          </div>

          <p class="mt-4 font-serif text-base italic text-ink/75">
            Maren Vale outerwear and shirting are cut with an architectural, slightly relaxed drape. Take your usual size for intended volume.
          </p>

          <div class="mt-6 overflow-x-auto">
            <table class="w-full border-collapse text-left font-mono text-xs">
              <thead>
                <tr class="border-b border-ink/20 text-ink/60">
                  <th class="py-2.5 pr-4">Size</th>
                  <th class="py-2.5 pr-4">Chest (cm)</th>
                  <th class="py-2.5 pr-4">Shoulder (cm)</th>
                  <th class="py-2.5">EU / UK</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-ink/10">
                <tr>
                  <td class="py-2.5 pr-4 font-bold">XS</td>
                  <td class="py-2.5 pr-4">86–91</td>
                  <td class="py-2.5 pr-4">44</td>
                  <td class="py-2.5">44 / 34</td>
                </tr>
                <tr>
                  <td class="py-2.5 pr-4 font-bold">S</td>
                  <td class="py-2.5 pr-4">92–97</td>
                  <td class="py-2.5 pr-4">46</td>
                  <td class="py-2.5">46 / 36</td>
                </tr>
                <tr>
                  <td class="py-2.5 pr-4 font-bold">M</td>
                  <td class="py-2.5 pr-4">98–103</td>
                  <td class="py-2.5 pr-4">48</td>
                  <td class="py-2.5">48–50 / 38–40</td>
                </tr>
                <tr>
                  <td class="py-2.5 pr-4 font-bold">L</td>
                  <td class="py-2.5 pr-4">104–109</td>
                  <td class="py-2.5 pr-4">50</td>
                  <td class="py-2.5">52 / 42</td>
                </tr>
                <tr>
                  <td class="py-2.5 pr-4 font-bold">XL</td>
                  <td class="py-2.5 pr-4">110–116</td>
                  <td class="py-2.5 pr-4">52</td>
                  <td class="py-2.5">54 / 44</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    }
  `,
})
export class SizeGuideModal {
  readonly store = inject(StoreService);
}
