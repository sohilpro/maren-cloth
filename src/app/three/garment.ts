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

export type GarmentSilhouette = 'coat' | 'trench' | 'shirt' | 'blazer' | 'overshirt' | 'hoodie' | 'tee' | 'trouser' | 'footwear' | 'tote';

/** Origin sits on the rail, so rotating the group swings it like a real hanger. */
export function createGarment(
  color: string,
  length: number,
  seed: number,
  silhouette: GarmentSilhouette = 'coat',
) {
  const group = new THREE.Group();
  const isLeather = silhouette === 'footwear' || silhouette === 'tote';
  const cloth = new THREE.MeshPhysicalMaterial({
    color,
    roughness: isLeather ? 0.42 : 0.85,
    metalness: isLeather ? 0.08 : 0,
    sheen: isLeather ? 0.35 : 1,
    sheenRoughness: isLeather ? 0.4 : 0.6,
    sheenColor: new THREE.Color(color).lerp(new THREE.Color('#ffffff'), 0.35),
    bumpMap: weave(),
    bumpScale: isLeather ? 0.35 : 1.5,
    side: THREE.DoubleSide,
  });
  const metal = new THREE.MeshStandardMaterial({ color: '#d8d8d4', metalness: 1, roughness: 0.25 });
  const add = (g: THREE.BufferGeometry, m: THREE.Material) => {
    const mesh = new THREE.Mesh(g, m);
    mesh.castShadow = mesh.receiveShadow = true;
    group.add(mesh);
    return mesh;
  };

  if (silhouette === 'tote') {
    // Architectural structured leather tote suspended or presented cleanly
    add(new THREE.BoxGeometry(0.86, 0.96, 0.28), cloth).position.set(0, -0.82, 0);
    for (const side of [-1, 1]) {
      const handle = add(new THREE.TorusGeometry(0.18, 0.018, 12, 32, Math.PI), cloth);
      handle.position.set(0, -0.34, side * 0.1);
    }
    const clasp = add(new THREE.BoxGeometry(0.12, 0.04, 0.31), metal);
    clasp.position.set(0, -0.44, 0);
    return group;
  }

  if (silhouette === 'footwear') {
    // Minimalist sculptural derby shoe pair on an atelier plinth
    const soleMat = new THREE.MeshStandardMaterial({ color: '#101213', roughness: 0.9 });
    for (const side of [-1, 1]) {
      const shoe = new THREE.Group();
      const body = new THREE.Mesh(loft([[0, 0.14, 0.34], [-0.14, 0.15, 0.36], [-0.24, 0.16, 0.38]], 0.04, seed + side), cloth);
      body.castShadow = body.receiveShadow = true;
      shoe.add(body);
      const toe = new THREE.Mesh(new THREE.SphereGeometry(0.15, 24, 18), cloth);
      toe.scale.set(1, 0.68, 1.45);
      toe.position.set(0, -0.2, 0.24);
      toe.castShadow = true;
      shoe.add(toe);
      const sole = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.09, 0.86), soleMat);
      sole.position.set(0, -0.31, 0.06);
      sole.castShadow = true;
      shoe.add(sole);
      shoe.position.set(side * 0.24, -0.62, 0);
      shoe.rotation.y = side * -0.14;
      group.add(shoe);
    }
    return group;
  }

  // Hanger hook & stem
  add(new THREE.TorusGeometry(0.09, 0.012, 12, 40, Math.PI * 1.5), metal);
  add(new THREE.CylinderGeometry(0.012, 0.012, 0.18), metal).position.y = -0.17;

  if (silhouette === 'trouser') {
    // Clamp hanger bar + twin architectural wide-leg pleats
    add(new THREE.CylinderGeometry(0.016, 0.016, 0.92), metal).rotation.z = Math.PI / 2;
    group.children[group.children.length - 1].position.y = -0.26;
    const waistband = add(loft([[-0.28, 0.42, 0.11], [-0.46, 0.44, 0.12]], 0.08, seed), cloth);
    waistband.castShadow = true;
    for (const side of [-1, 1]) {
      const leg = add(
        loft(
          [
            [-0.45, 0.21, 0.11],
            [-0.45 - length * 0.45, 0.22, 0.12],
            [-0.45 - length, 0.24, 0.13],
          ],
          0.22,
          seed + side,
        ),
        cloth,
      );
      leg.position.x = side * 0.21;
    }
    return group;
  }

  // Upper-body garment torso
  add(
    loft(
      [
        [-0.24, 0.12, 0.07],
        [-0.34, 0.5, 0.1],
        [-0.55, 0.54, 0.13],
        [-0.25 - length * 0.55, 0.43, 0.11],
        [-0.25 - length, 0.55, 0.14],
      ],
      0.45,
      seed,
    ),
    cloth,
  );

  // Hood geometry for hoodies
  if (silhouette === 'hoodie') {
    const hood = add(
      loft(
        [
          [-0.02, 0.16, 0.11],
          [-0.14, 0.2, 0.14],
          [-0.26, 0.18, 0.1],
        ],
        0.15,
        seed + 4,
      ),
      cloth,
    );
    hood.position.set(0, -0.02, -0.04);
  }

  // Sleeves (short for tee, full for coats/shirts/hoodies)
  const isShortSleeve = silhouette === 'tee';
  for (const side of [-1, 1]) {
    const sleeve = add(
      loft(
        isShortSleeve
          ? [
              [0, 0.04, 0.05],
              [-0.14, 0.13, 0.09],
              [-0.42, 0.12, 0.085],
            ]
          : [
              [0, 0.04, 0.05],
              [-0.14, 0.13, 0.09],
              [-0.7, 0.11, 0.08],
              [-1.15, 0.085, 0.06],
            ],
        0.25,
        seed + side,
      ),
      cloth,
    );
    sleeve.position.set(side * 0.44, -0.34, 0);
    sleeve.rotation.z = side * (isShortSleeve ? 0.22 : 0.09);
  }
  return group;
}
