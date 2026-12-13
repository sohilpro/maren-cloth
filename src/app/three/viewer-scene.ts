import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { GarmentSilhouette, createGarment } from './garment';
import { dress } from './details';

const LENGTHS: Record<string, number> = {
  'harbour-coat': 2.2,
  'cellar-trench': 2.0,
  'chalk-shirt': 1.35,
  'night-blazer': 1.45,
  'moss-overshirt': 1.55,
  'monolith-hoodie': 1.4,
  'merino-knit': 1.35,
  'atelier-tee': 1.25,
  'pleat-trouser': 1.75,
  'selvedge-denim': 1.75,
  'monolith-derby': 1.0,
  'travertine-tote': 1.15,
};

export function createViewerScene(
  host: HTMLElement,
  slug: string,
  silhouette: GarmentSilhouette = 'coat',
) {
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

  const rim = new THREE.DirectionalLight('#dfe6f2', 0.65);
  rim.position.set(3, 1.5, -4);
  scene.add(rim);

  const length = LENGTHS[slug] ?? 1.6;
  const garment = createGarment('#888888', length, 1, silhouette);
  dress(garment, slug, length);
  scene.add(garment);

  // Centre the piece and fit it to the frame, whatever its length.
  const middle = silhouette === 'footwear' ? -0.55 : silhouette === 'tote' ? -0.78 : -(length + 0.15) / 2;
  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 50);
  let baseZ = 4;
  let zoomFactor = 1;

  const updateCameraZ = () => {
    const { clientWidth: w, clientHeight: h } = host;
    if (!w || !h) return;
    renderer.setSize(w, h);
    camera.aspect = w / h;
    const size = Math.max(length + 0.8, 1.7 / camera.aspect);
    baseZ = size / (2 * Math.tan(THREE.MathUtils.degToRad(15)));
    camera.position.set(0, middle, baseZ * zoomFactor);
    camera.updateProjectionMatrix();
  };

  const resize = new ResizeObserver(updateCameraZ);
  resize.observe(host);

  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let autoRotate = !calm;
  let angle = -0.5, velocity = 0, lastX: number | null = null;
  let targetTiltX = 0;

  const el = renderer.domElement;
  el.style.cssText += 'touch-action: pan-y; cursor: grab';
  el.onpointerdown = (e) => {
    lastX = e.clientX;
    el.style.cursor = 'grabbing';
    el.setPointerCapture(e.pointerId);
  };
  el.onpointermove = (e) => {
    const r = el.getBoundingClientRect();
    const ny = ((e.clientY - r.top) / r.height) * 2 - 1;
    targetTiltX = calm ? 0 : ny * 0.08;
    if (lastX === null) return;
    velocity = (e.clientX - lastX) * 0.01;
    angle += velocity;
    lastX = e.clientX;
  };
  el.onpointerup = el.onpointercancel = () => {
    lastX = null;
    el.style.cursor = 'grab';
  };
  el.onpointerleave = () => {
    targetTiltX = 0;
  };

  renderer.setAnimationLoop(() => {
    if (lastX === null) {
      angle += velocity + (autoRotate ? 0.0028 : 0);
      velocity *= 0.93;
    }
    garment.rotation.y = angle;
    garment.rotation.x = THREE.MathUtils.lerp(garment.rotation.x, targetTiltX, 0.08);
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, baseZ * zoomFactor, 0.1);
    renderer.render(scene, camera);
  });

  return {
    turn: (by: number) => (angle += by),
    setZoom: (factor: number) => {
      zoomFactor = THREE.MathUtils.clamp(factor, 0.65, 1.35);
    },
    resetView: () => {
      angle = -0.5;
      velocity = 0;
      zoomFactor = 1;
    },
    setAutoRotate: (enabled: boolean) => {
      autoRotate = enabled;
    },
    setLighting: (mode: 'daylight' | 'gallery') => {
      if (mode === 'gallery') {
        sun.intensity = 3.1;
        sun.color.set('#ffe7cc');
        scene.environmentIntensity = 0.25;
        rim.intensity = 1.15;
      } else {
        sun.intensity = 2.2;
        sun.color.set('#fff4e6');
        scene.environmentIntensity = 0.55;
        rim.intensity = 0.65;
      }
    },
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
      scene.traverse((o) => {
        if (!(o instanceof THREE.Mesh)) return;
        o.geometry.dispose();
        const mat = o.material as THREE.MeshPhysicalMaterial;
        mat.bumpMap?.dispose();
        mat.dispose();
      });
      pmrem.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
      el.remove();
    },
  };
}
