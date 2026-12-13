import { Component, DestroyRef, ElementRef, afterNextRender, effect, inject, input, signal, viewChild } from '@angular/core';
import type { createViewerScene } from '../three/viewer-scene';

@Component({
  selector: 'app-viewer',
  host: { class: 'block' },
  template: `
    <div
      #host
      class="h-[70svh] w-full overflow-hidden"
      tabindex="0"
      role="img"
      aria-label="3D view of the piece. Use left and right arrow keys to turn it."
      (keydown.arrowleft)="scene()?.turn(-0.3)"
      (keydown.arrowright)="scene()?.turn(0.3)"
    ></div>
  `,
})
export class Viewer {
  slug = input.required<string>();
  color = input.required<string>();
  private host = viewChild.required<ElementRef<HTMLElement>>('host');
  readonly scene = signal<ReturnType<typeof createViewerScene> | undefined>(undefined);

  constructor() {
    let destroyed = false;
    inject(DestroyRef).onDestroy(() => {
      destroyed = true;
      this.scene()?.dispose();
    });
    effect(() => this.scene()?.setColor(this.color()));
    afterNextRender(async () => {
      const { createViewerScene } = await import('../three/viewer-scene');
      if (!destroyed) this.scene.set(createViewerScene(this.host().nativeElement, this.slug()));
    });
  }
}