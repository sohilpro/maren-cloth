import * as THREE from 'three';

interface Cut { buttons: number[]; collar: number; belt?: boolean; pockets?: boolean; seam?: boolean }

// buttons: depth down the body (0 to 1). collar: how far the points drop.
const CUTS: Record<string, Cut> = {
  'harbour-coat': { buttons: [0.2, 0.34, 0.48, 0.62], collar: 0.3, pockets: true, seam: true },
  'cellar-trench': { buttons: [0.2, 0.34], collar: 0.36, belt: true, seam: true },
  'chalk-shirt': { buttons: [0.16, 0.3, 0.44, 0.58, 0.72, 0.86], collar: 0.18, seam: true },
  'night-blazer': { buttons: [0.6], collar: 0.62, pockets: true, seam: true },
  'moss-overshirt': { buttons: [0.2, 0.37, 0.54, 0.71, 0.88], collar: 0.22, pockets: true, seam: true },
  'monolith-hoodie': { buttons: [], collar: 0, pockets: true, seam: false },
  'merino-knit': { buttons: [], collar: 0.08, seam: false },
  'atelier-tee': { buttons: [], collar: 0.06, seam: false },
};

/** Call before the group is moved or rotated: details are placed by casting rays at its front. */
export function dress(group: THREE.Group, slug: string, length: number) {
  const cut = CUTS[slug];
  if (!cut) return;
  group.updateMatrixWorld(true);
  const surfaces = [...group.children];
  const ray = new THREE.Raycaster();
  const front = (x: number, y: number, lift = 0.012) => {
    ray.set(new THREE.Vector3(x, y, 2), new THREE.Vector3(0, 0, -1));
    const hit = ray.intersectObjects(surfaces)[0];
    return new THREE.Vector3(x, y, (hit?.point.z ?? 0.12) + lift);
  };

  const cloth = surfaces
    .map((o) => (o as THREE.Mesh).material)
    .find((m) => m instanceof THREE.MeshPhysicalMaterial) as THREE.MeshPhysicalMaterial;
  const trim = new THREE.MeshStandardMaterial({ color: '#2a2724', roughness: 0.4, metalness: 0.3 });
  const add = (g: THREE.BufferGeometry, m: THREE.Material) => {
    const mesh = new THREE.Mesh(g, m);
    mesh.castShadow = true;
    group.add(mesh);
    return mesh;
  };
  const seam = (points: THREE.Vector3[], radius: number) =>
    add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points), 60, radius, 8), cloth);
  const down = (t: number) => -0.25 - length * t;

  if (cut.seam !== false) {
    seam(Array.from({ length: 16 }, (_, i) => front(0, down(0.1 + i * 0.058), 0.004)), 0.014);
  }
  for (const t of cut.buttons) {
    const button = add(new THREE.CylinderGeometry(0.03, 0.03, 0.016, 24), trim);
    button.position.copy(front(0.045, down(t), 0.02));
    button.rotation.x = Math.PI / 2;
  }

  for (const side of [-1, 1]) {
    if (cut.collar > 0) {
      const shape = new THREE.Shape()
        .moveTo(0, 0)
        .lineTo(side * 0.17, 0.03)
        .lineTo(side * 0.23, -cut.collar * 0.6)
        .lineTo(side * 0.02, -cut.collar);
      const flap = add(new THREE.ExtrudeGeometry(shape, { depth: 0.012, bevelSize: 0.008, bevelThickness: 0.008 }), cloth);
      flap.position.set(0, -0.28, front(side * 0.1, -0.4).z);
    }

    if (cut.pockets)
      seam([0.1, 0.18, 0.26, 0.34].map((x) => front(side * x, down(0.68))), 0.016);
  }

  if (cut.belt) {
    const y = down(0.52);
    const depth = front(0, y).z;
    const loop = Array.from({ length: 24 }, (_, i) => {
      const a = (i / 24) * Math.PI * 2;
      return new THREE.Vector3(Math.cos(a) * 0.455, y, Math.sin(a) * (depth + 0.015));
    });
    add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(loop, true), 90, 0.035, 10, true), cloth);
    add(new THREE.BoxGeometry(0.13, 0.1, 0.03), trim).position.set(0, y, depth + 0.05);
  }
}
