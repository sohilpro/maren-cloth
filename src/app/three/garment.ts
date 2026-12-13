import * as THREE from 'three';

type Ring = [y: number, rx: number, rz: number];

// A soft tube built from elliptical rings; folds deepen toward the hem.
function loft(rings: Ring[], folds: number, seed: number) {
  const curve = new THREE.CatmullRomCurve3(rings.map(([y, rx, rz]) => new THREE.Vector3(rx, y, rz)));
  const rows = 48, cols = 96;
  const pos: number[] = [], uv: number[] = [], idx: number[] = [];
  for (let i = 0; i <= rows; i++) {
    const t = i / rows;
    const p = curve.getPoint(t);
    for (let j = 0; j <= cols; j++) {
      const a = (j / cols) * Math.PI * 2;
      const wave = 1 + folds * t * t * (Math.sin(a * 9 + seed) + 0.5 * Math.sin(a * 17 + t * 4));
      pos.push(Math.cos(a) * p.x, p.y, Math.sin(a) * p.z * wave);
      uv.push(j / cols, t);
    }
  }
  for (let i = 0; i < rows; i++)
    for (let j = 0; j < cols; j++) {
      const a = i * (cols + 1) + j, b = a + cols + 1;
      idx.push(a, a + 1, b, b, a + 1, b + 1);
    }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

function weave() {
  const c = document.createElement('canvas');
  c.width = c.height = 256;
  const ctx = c.getContext('2d')!;
  for (let x = 0; x < 256; x += 2)
    for (let y = 0; y < 256; y += 2) {
      const v = 100 + Math.random() * 110 + ((x + y) % 4 ? 25 : 0);
      ctx.fillStyle = `rgb(${v},${v},${v})`;
      ctx.fillRect(x, y, 2, 2);
    }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(5, 7);
  return t;
}

/** Origin sits on the rail, so rotating the group swings it like a real hanger. */
export function createGarment(color: string, length: number, seed: number) {
  const group = new THREE.Group();
  const cloth = new THREE.MeshPhysicalMaterial({
    color, roughness: 0.85, sheen: 1, sheenRoughness: 0.6,
    sheenColor: new THREE.Color(color).lerp(new THREE.Color('#ffffff'), 0.35),
    bumpMap: weave(), bumpScale: 1.5, side: THREE.DoubleSide,
  });
  const metal = new THREE.MeshStandardMaterial({ color: '#d8d8d4', metalness: 1, roughness: 0.25 });
  const add = (g: THREE.BufferGeometry, m: THREE.Material) => {
    const mesh = new THREE.Mesh(g, m);
    mesh.castShadow = mesh.receiveShadow = true;
    group.add(mesh);
    return mesh;
  };

  add(new THREE.TorusGeometry(0.09, 0.012, 12, 40, Math.PI * 1.5), metal);
  add(new THREE.CylinderGeometry(0.012, 0.012, 0.18), metal).position.y = -0.17;

  add(loft([
    [-0.24, 0.12, 0.07], [-0.34, 0.5, 0.1], [-0.55, 0.54, 0.13],
    [-0.25 - length * 0.55, 0.43, 0.11], [-0.25 - length, 0.55, 0.14],
  ], 0.45, seed), cloth);

  for (const side of [-1, 1]) {
    const sleeve = add(loft([
      [0, 0.04, 0.05], [-0.14, 0.13, 0.09], [-0.7, 0.11, 0.08], [-1.15, 0.085, 0.06],
    ], 0.25, seed + side), cloth);
    sleeve.position.set(side * 0.44, -0.34, 0);
    sleeve.rotation.z = side * 0.09;
  }
  return group;
}