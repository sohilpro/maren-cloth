import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { createGarment } from './garment';
import { dress } from './details';

const LENGTHS: Record<string, number> = {
  'harbour-coat': 2.2, 'cellar-trench': 2.0, 'chalk-shirt': 1.35, 'night-blazer': 1.45, 'moss-overshirt': 1.55,
};

export function createViewerScene(host: HTMLElement, slug: string) {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.shadowMap.enabled = true;
  renderer.toneMapping = THREE.NeutralToneMapping;
  host.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environmentIntensity = 0.55;
  const sun = new THREE.DirectionalLight('#fff4e6', 2.2);
  sun.position.set(-3, 4, 5);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  scene.add(sun);

  const length = LENGTHS[slug] ?? 1.6;
  const garment = createGarment('#888888', length, 1);
  dress(garment, slug, length);
  scene.add(garment);

  // Centre the piece and fit it to the frame, whatever its length.
  const middle = -(length + 0.15) / 2;
  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 50);
  const resize = new ResizeObserver(() => {
    const { clientWidth: w, clientHeight: h } = host;
    renderer.setSize(w, h);
    camera.aspect = w / h;
    const size = Math.max(length + 0.8, 1.7 / camera.aspect);
    camera.position.set(0, middle, size / (2 * Math.tan(THREE.MathUtils.degToRad(15))));
    camera.updateProjectionMatrix();
  });
  resize.observe(host);

  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let angle = -0.5, velocity = 0, lastX: number | null = null;
  const el = renderer.domElement;
  el.style.cssText += 'touch-action: pan-y; cursor: grab';
  el.onpointerdown = (e) => {
    lastX = e.clientX;
    el.setPointerCapture(e.pointerId);
  };
  el.onpointermove = (e) => {
    if (lastX === null) return;
    velocity = (e.clientX - lastX) * 0.01;
    angle += velocity;
    lastX = e.clientX;
  };
  el.onpointerup = el.onpointercancel = () => (lastX = null);

  renderer.setAnimationLoop(() => {
    if (lastX === null) {
      angle += velocity + (calm ? 0 : 0.002);
      velocity *= 0.93;
    }
    garment.rotation.y = angle;
    renderer.render(scene, camera);
  });

  return {
    turn: (by: number) => (angle += by),
    setColor(color: string) {
      garment.traverse((o) => {
        const m = (o as THREE.Mesh).material;
        if (!(m instanceof THREE.MeshPhysicalMaterial)) return;
        m.color.set(color);
        m.sheenColor.set(color).lerp(new THREE.Color('#ffffff'), 0.35);
      });
    },
    dispose() {
      renderer.setAnimationLoop(null);
      resize.disconnect();
      pmrem.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
      el.remove();
    },
  };
}