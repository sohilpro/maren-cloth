import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { Product } from '../data/products';
import { createGarment } from './garment';
import { dress } from './details';

const LENGTHS = [2.2, 2.0, 1.35, 1.45, 1.55];
const GAP = 0.75;

export function createRackScene(
  host: HTMLElement,
  products: Product[],
  open: (slug: string) => void,
  onActive: (index: number) => void,
) {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  const small = matchMedia('(max-width: 768px)').matches;
  renderer.setPixelRatio(Math.min(devicePixelRatio, small ? 1.5 : 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.toneMapping = THREE.NeutralToneMapping;
  host.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environmentIntensity = 0.55;

  const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 50);
  const sun = new THREE.DirectionalLight('#fff4e6', 2.2);
  sun.position.set(-3, 4, 5);
  sun.castShadow = true;
  sun.shadow.mapSize.setScalar(small ? 1024 : 2048);
  sun.shadow.radius = 6;
  scene.add(sun);

  const wall = new THREE.Mesh(new THREE.PlaneGeometry(30, 20), new THREE.ShadowMaterial({ opacity: 0.16 }));
  wall.position.z = -1.1;
  wall.receiveShadow = true;
  scene.add(wall);

  const rail = new THREE.Mesh(
    new THREE.CylinderGeometry(0.03, 0.03, 12),
    new THREE.MeshStandardMaterial({ color: '#b9bab5', metalness: 1, roughness: 0.2 }),
  );
  rail.rotation.z = Math.PI / 2;
  rail.position.y = 1.39;
  scene.add(rail);

  const items = products.map((p, i) => {
    const group = createGarment(p.color, LENGTHS[i % LENGTHS.length], i * 2.3, p.garmentType);
    dress(group, p.slug, LENGTHS[i % LENGTHS.length]);
    group.userData['index'] = i;
    group.position.set((i - (products.length - 1) / 2) * GAP, 1.3, 0);
    group.rotation.y = 1.12;
    scene.add(group);
    return { group, slug: p.slug, x: (i - (products.length - 1) / 2) * GAP, swing: 0, speed: 0 };
  });

  const ray = new THREE.Raycaster();
  const pointer = new THREE.Vector2(9, 9);
  let hover = -1, push = 0, lastX = 0;
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const pick = () => {
    if (Math.abs(pointer.x) > 1) return -1;
    ray.setFromCamera(pointer, camera);
    let o: THREE.Object3D | null = ray.intersectObjects(items.map((i) => i.group))[0]?.object ?? null;
    while (o && o.userData['index'] === undefined) o = o.parent;
    return o ? (o.userData['index'] as number) : -1;
  };
  const aim = (e: PointerEvent) => {
    const r = renderer.domElement.getBoundingClientRect();
    pointer.set(((e.clientX - r.left) / r.width) * 2 - 1, 1 - ((e.clientY - r.top) / r.height) * 2);
  };
  renderer.domElement.addEventListener('pointermove', (e) => {
    aim(e);
    push = THREE.MathUtils.clamp((pointer.x - lastX) * 6, -1, 1);
    lastX = pointer.x;
  });
  renderer.domElement.addEventListener('pointerleave', () => pointer.set(9, 9));
  renderer.domElement.addEventListener('click', (e) => {
    aim(e);
    const i = pick();
    if (i >= 0 && (active < 0 || i === active)) open(items[i].slug);
  });

  const resize = new ResizeObserver(() => {
    const { clientWidth: w, clientHeight: h } = host;
    renderer.setSize(w, h);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  });
  resize.observe(host);

  let progress = 0, active = -1, visible = true;
  // Stop drawing once the rail has scrolled out of view.
  const watch = new IntersectionObserver(([entry]) => (visible = entry.isIntersecting));
  watch.observe(host);
  const look = new THREE.Vector3(0, 0.45, 7.2);
  const timer = new THREE.Timer();
  renderer.setAnimationLoop((time) => {
    if (!visible) return;
    timer.update(time);
    const dt = THREE.MathUtils.clamp(timer.getDelta(), 0, 0.033);
    const damp = THREE.MathUtils.damp;
    const narrow = camera.aspect < 0.9;

    // Scroll story: -1 is the full rail, 0..n-1 presents one piece, n is the full rail again.
    const t = progress * (items.length + 1) - 1;
    const near = Math.round(t);
    const current = near >= 0 && near < items.length ? near : -1;
    if (current !== active) {
      active = current;
      onActive(active);
    }

    const under = pick();
    hover = active < 0 ? under : -1;
    const clickable = under >= 0 && (active < 0 || under === active);
    renderer.domElement.style.cursor = clickable ? 'pointer' : 'default';
    const focus = active >= 0 ? active : hover;

    items.forEach((it, i) => {
      const star = i === active;
      const room = active < 0 ? 0.4 : i < active ? 4 : 2.2;
      const shift = focus < 0 || i === focus ? 0 : Math.sign(i - focus) * room;
      const g = it.group;
      g.position.x = damp(g.position.x, it.x + shift, 5, dt);
      g.position.z = damp(g.position.z, star ? 1.6 : i === hover ? 0.55 : 0, 5, dt);
      // The featured piece keeps turning while you scroll through its chapter.
      const turn = star ? (calm ? 0 : (t - i) * 2.4) : i === hover ? 0 : 1.12;
      g.rotation.y = damp(g.rotation.y, turn, 5, dt);
      if (!calm) it.speed += (-18 * it.swing - 1.8 * it.speed + (i === focus ? push * 3 : push * 0.4)) * dt;
      it.swing += it.speed * dt;
      g.rotation.z = it.swing * 0.25;
    });

    const x = active < 0 ? 0 : items[active].x - (narrow ? 0 : 0.8);
    const y = active < 0 ? 0.45 : narrow ? -0.35 : 0.12;
    const z = active < 0 ? Math.max(7.2, 8.6 / camera.aspect) : narrow ? 7.6 : 6.9;
    look.set(damp(look.x, x, 3.5, dt), damp(look.y, y, 3.5, dt), damp(look.z, z, 3.5, dt));
    camera.position.copy(look);

    push *= 0.9;
    renderer.render(scene, camera);
  });

  const dispose = () => {
    renderer.setAnimationLoop(null);
    resize.disconnect();
    watch.disconnect();
    scene.traverse((o) => {
      if (!(o instanceof THREE.Mesh)) return;
      o.geometry.dispose();
      (o.material as THREE.MeshStandardMaterial).bumpMap?.dispose();
      (o.material as THREE.Material).dispose();
    });
    pmrem.dispose();
    renderer.dispose();
    renderer.forceContextLoss();
    renderer.domElement.remove();
  };

  return { dispose, setProgress: (value: number) => (progress = value) };
}