import { Component, DestroyRef, ElementRef, afterNextRender, effect, inject, input, signal, viewChild } from '@angular/core';
import type { GarmentSilhouette } from '../three/garment';
import type { createViewerScene } from '../three/viewer-scene';

@Component({
  selector: 'app-viewer',
  host: { class: 'block relative' },
  template: `
    <div class="relative h-[68svh] min-h-[420px] w-full overflow-hidden border border-ink/15 bg-studio/40">
      <div
        #host
        class="h-full w-full"
        tabindex="0"
        role="img"
        aria-label="Interactive 3D garment viewer. Drag to rotate or use left and right arrow keys."
        (keydown.arrowleft)="scene()?.turn(-0.35)"
        (keydown.arrowright)="scene()?.turn(0.35)"
      ></div>

      @if (failed() && fallbackImage()) {
        <img
          [src]="fallbackImage()"
          [alt]="slug()"
          class="absolute inset-0 h-full w-full object-cover"
        />
      }

      @if (loading()) {
        <div class="pointer-events-none absolute inset-0 flex items-center justify-center">
          <span class="font-mono text-xs uppercase tracking-[0.2em] text-ink/70">Initializing 3D Atelier…</span>
        </div>
      }

      <!-- Studio Viewer Controls -->
      @if (!failed()) {
        <div class="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-2">
          <div class="flex items-center gap-1 bg-chalk/90 px-2 py-1.5 backdrop-blur-sm border border-ink/15">
            <button
              type="button"
              class="cursor-pointer px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider transition-colors"
              [class]="lighting() === 'daylight' ? 'bg-ink text-chalk' : 'text-ink/70 hover:text-ink'"
              (click)="setLighting('daylight')"
            >
              Daylight
            </button>
            <button
              type="button"
              class="cursor-pointer px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider transition-colors"
              [class]="lighting() === 'gallery' ? 'bg-ink text-chalk' : 'text-ink/70 hover:text-ink'"
              (click)="setLighting('gallery')"
            >
              Gallery
            </button>
          </div>

          <div class="flex items-center gap-1 bg-chalk/90 px-2 py-1.5 backdrop-blur-sm border border-ink/15">
            <button
              type="button"
              class="cursor-pointer px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider text-ink/80 hover:text-ink"
              (click)="zoomIn()"
              aria-label="Zoom in"
            >
              +
            </button>
            <button
              type="button"
              class="cursor-pointer px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider text-ink/80 hover:text-ink"
              (click)="zoomOut()"
              aria-label="Zoom out"
            >
              −
            </button>
            <button
              type="button"
              class="cursor-pointer px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider transition-colors"
              [class]="autoRotate() ? 'bg-ink text-chalk' : 'text-ink/70 hover:text-ink'"
              (click)="toggleAutoRotate()"
            >
              {{ autoRotate() ? 'Spin On' : 'Spin Off' }}
            </button>
            <button
              type="button"
              class="cursor-pointer px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider text-ink/70 hover:text-ink"
              (click)="reset()"
            >
              Reset
            </button>
          </div>
        </div>
      }
    </div>
  `,
})
export class Viewer {
  slug = input.required<string>();
  color = input.required<string>();
  silhouette = input<GarmentSilhouette>('coat');
  fallbackImage = input<string>('');

  private host = viewChild.required<ElementRef<HTMLElement>>('host');
  readonly scene = signal<ReturnType<typeof createViewerScene> | undefined>(undefined);
  readonly loading = signal(true);
  readonly failed = signal(false);
  readonly lighting = signal<'daylight' | 'gallery'>('daylight');
  readonly autoRotate = signal(true);
  private zoom = 1;

  constructor() {
    let destroyed = false;
    inject(DestroyRef).onDestroy(() => {
      destroyed = true;
      this.scene()?.dispose();
    });

    effect(() => {
      const s = this.scene();
      const c = this.color();
      if (s) s.setColor(c);
    });

    afterNextRender(async () => {
      try {
        const { createViewerScene } = await import('../three/viewer-scene');
        if (destroyed) return;
        const s = createViewerScene(this.host().nativeElement, this.slug(), this.silhouette());
        s.setColor(this.color());
        this.scene.set(s);
        this.loading.set(false);
      } catch {
        this.loading.set(false);
        this.failed.set(true);
      }
    });
  }

  setLighting(mode: 'daylight' | 'gallery') {
    this.lighting.set(mode);
    this.scene()?.setLighting(mode);
  }

  toggleAutoRotate() {
    const next = !this.autoRotate();
    this.autoRotate.set(next);
    this.scene()?.setAutoRotate(next);
  }

  zoomIn() {
    this.zoom = Math.max(0.68, this.zoom - 0.14);
    this.scene()?.setZoom(this.zoom);
  }

  zoomOut() {
    this.zoom = Math.min(1.3, this.zoom + 0.14);
    this.scene()?.setZoom(this.zoom);
  }

  reset() {
    this.zoom = 1;
    this.lighting.set('daylight');
    this.scene()?.setLighting('daylight');
    this.scene()?.resetView();
  }
}
