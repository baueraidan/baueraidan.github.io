import * as THREE from 'three';
import { at, Kit, surface } from './kit';

type Tones = { tile: string; ridge: string; wood: string; under: string; wall: string; timber: string; gold: string; stone: string };
const STONE: Tones = { tile: '#4f6680', ridge: '#39495f', wood: '#d63c22', under: '#8f2c1c', wall: '#fff3dc', timber: '#8a5636', gold: '#f2c14e', stone: '#b9b0a6' };
const c = STONE;
/** The same, for plainer houses. */
export const NIGHT: Tones = { ...STONE, tile: '#454b5e', ridge: '#2c3040', gold: '#5a4438', under: '#5a3428' };

/** A tiled roof that sweeps up at the corners, from `a` by `b` at the eaves to `a2` by `b2` at the top (half sizes). */
function roof(a: number, b: number, a2: number, b2: number, h: number, lift: number, drop = 0, ribs = true, [n, m] = [24, 5]) {
  const position: number[] = [], index: number[] = [];
  for (let side = 0; side < 4; side++) {
    const start = position.length / 3;
    for (let j = 0; j <= m; j++) {
      const v = j / m;
      const [A, B] = [a + (a2 - a) * v, b + (b2 - b) * v];
      for (let i = 0; i <= n; i++) {
        const u = (i / n) * 2 - 1;
        const y = h * v ** 1.6 + lift * Math.abs(u) ** 3.2 * (1 - v) ** 2 + (ribs ? (i % 2) * 0.09 : 0) - drop;
        const flare = 1 + 0.045 * Math.abs(u) ** 4 * (1 - v);
        const [x, z] = side === 0 ? [u * A, B] : side === 1 ? [A, -u * B] : side === 2 ? [-u * A, -B] : [-A, u * B];
        position.push(x * flare, y, z * flare);
        if (i && j) {
          const k = start + j * (n + 1) + i;
          index.push(k - n - 2, k - n - 1, k, k - n - 2, k, k - 1);
        }
      }
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(position, 3));
  g.setIndex(index);
  g.computeVertexNormals();
  return g;
}

/** The roof, its thick eaves, the timbers under it and the ridges down its corners. */
export function cover(kit: Kit, y: number, a: number, b: number, a2: number, b2: number, h: number, lift: number, thick = 0.32, c = STONE, fine: [number, number] = [24, 5]) {
  const plain = fine[0] < 20;
  const bits = plain ? 6 : 12;
  kit.add(roof(a, b, a2, b2, h, lift, 0, true, fine), c.tile, at(0, y, 0));
  const under = roof(a * 0.985, b * 0.985, a2, b2, h * 0.55, lift, thick, false, plain ? [6, 1] : [10, 2]);
  under.index!.array.reverse();
  under.computeVertexNormals();
  kit.add(under, c.under, at(0, y, 0));
  // Edge of the eaves
  const edge: number[] = [];
  for (let side = 0; side < 4; side++) {
    for (let i = 0; i < bits; i++) {
      const point = (k: number, low: number) => {
        const u = (k / bits) * 2 - 1;
        const f = 1 + 0.045 * Math.abs(u) ** 4;
        const [x, z] = side === 0 ? [u * a, b] : side === 1 ? [a, -u * b] : side === 2 ? [-u * a, -b] : [-a, u * b];
        return [x * f, lift * Math.abs(u) ** 3.2 - low, z * f];
      };
      const [p, q, r, s] = [point(i, -0.1), point(i + 1, -0.1), point(i + 1, thick), point(i, thick)];
      edge.push(...s!, ...r!, ...q!, ...s!, ...q!, ...p!);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(edge, 3));
  g.computeVertexNormals();
  kit.add(g, c.gold, at(0, y, 0));
  // Ridges
  for (const [sx, sz] of [[1, 1], [1, -1], [-1, 1], [-1, -1]] as const) {
    const path = new THREE.CatmullRomCurve3([0, 0.2, 0.45, 0.7, 1].map((v) => {
      const f = 1 + 0.045 * (1 - v);
      return new THREE.Vector3(sx * (a + (a2 - a) * v) * f, h * v ** 1.6 + lift * (1 - v) ** 2 + 0.12, sz * (b + (b2 - b) * v) * f);
    }));
    kit.add(new THREE.TubeGeometry(path, plain ? 5 : 8, 0.17, plain ? 3 : 4), c.ridge, at(0, y, 0));
  }
}

/** Posts, rails and plaster of one storey. */
function storey(kit: Kit, y: number, a: number, b: number, h: number, bays: number) {
  kit.box(a * 2 - 0.3, h, b * 2 - 0.3, 0, y + h / 2, 0, c.wall);
  for (let i = 0; i <= bays; i++) {
    const u = (i / bays) * 2 - 1;
    for (const s of [-1, 1]) {
      kit.add(new THREE.CylinderGeometry(0.17, 0.17, h, 5, 1, true), c.wood, at(u * a, y + h / 2, s * b));
      kit.add(new THREE.CylinderGeometry(0.17, 0.17, h, 5, 1, true), c.wood, at(s * a, y + h / 2, u * b));
    }
  }
  for (const f of [0.06, 0.62, 0.94]) kit.box(a * 2 + 0.2, 0.18, b * 2 + 0.2, 0, y + h * f, 0, c.wood);
  // Doors in the middle bay
  const w = (a * 2) / bays;
  for (const s of [-1, 1]) {
    kit.box(w * 0.86, h * 0.54, 0.1, 0, y + h * 0.34, s * (b - 0.08), c.timber);
    kit.box(0.1, h * 0.54, w * 0.86, s * (a - 0.08), y + h * 0.34, 0, c.timber);
  }
  // Brackets stepping out to the eaves
  for (let i = 0; i <= bays * 2; i++) {
    const u = (i / (bays * 2)) * 2 - 1;
    for (const s of [-1, 1]) {
      kit.box(0.3, 0.3, 0.9, u * a, y + h + 0.12, s * (b + 0.3), c.wood);
      kit.box(0.9, 0.3, 0.3, s * (a + 0.3), y + h + 0.12, u * b, c.wood);
    }
  }
}

function balcony(kit: Kit, y: number, a: number, b: number) {
  kit.box(a * 2, 0.16, b * 2, 0, y, 0, c.under);
  for (const f of [0.35, 0.68]) for (const s of [-1, 1]) {
    kit.box(a * 2, 0.09, 0.09, 0, y + f, s * b, c.wood);
    kit.box(0.09, 0.09, b * 2, s * a, y + f, 0, c.wood);
  }
  for (let i = 0; i <= 8; i++) for (const s of [-1, 1]) {
    const u = (i / 8) * 2 - 1;
    kit.box(0.1, 0.75, 0.1, u * a, y + 0.38, s * b, c.wood);
    kit.box(0.1, 0.75, 0.1, s * a, y + 0.38, u * b, c.wood);
  }
}

/** Five storeys, each a little smaller, and a bronze spire. About 30 m. */
export function pagoda() {
  const kit = new Kit();
  kit.box(11, 1.6, 11, 0, 0, 0, c.stone).box(9.6, 0.5, 9.6, 0, 1, 0, c.stone);
  let y = 1.2;
  for (let i = 0; i < 5; i++) {
    const a = 3.5 - i * 0.36;
    const h = i ? 2.05 : 3;
    if (i) balcony(kit, y + 0.05, a + 0.75, a + 0.75);
    storey(kit, y, a, a, h, 3);
    const next = 3.5 - (i + 1) * 0.36;
    const eave = a + 2.9;
    const top = i === 4 ? 0.35 : next - 0.1;
    cover(kit, y + h + 0.35, eave, eave, top, top, i === 4 ? 2.7 : 1.75, 0.85);
    y += h + (i === 4 ? 3 : 1.95);
  }
  kit.box(0.9, 0.5, 0.9, 0, y + 0.2, 0, c.gold);
  kit.add(new THREE.CylinderGeometry(0.07, 0.12, 7.4, 8), c.gold, at(0, y + 3.6, 0));
  for (let i = 0; i < 9; i++) kit.add(new THREE.TorusGeometry(0.62 - i * 0.045, 0.075, 4, 12).rotateX(Math.PI / 2), c.gold, at(0, y + 1.4 + i * 0.48, 0));
  kit.add(new THREE.SphereGeometry(0.26, 12, 10), c.gold, at(0, y + 7.2, 0)).add(new THREE.SphereGeometry(0.18, 12, 10), c.gold, at(0, y + 6.6, 0));
  return kit.mesh(surface({ brush: 0.1, double: true, single: true }));
}

/** A great hall on a tall timber stage, after Kiyomizu-dera. `drop` is how far the legs go down. */
export function hall(drop = 15) {
  const kit = new Kit();
  const [a, b] = [8.4, 5.2];
  storey(kit, 0.6, a, b, 3.9, 7);
  balcony(kit, 0.45, a + 2.6, b + 2.8);
  cover(kit, 5, a + 3.7, b + 3.7, a - 1.6, 1.6, 3.5, 1);
  // The gable on top
  const g = new THREE.BufferGeometry();
  const [A, B, H] = [a - 1.2, 2.5, 2.9];
  const p: number[] = [];
  const side = (s: number) => {
    for (let i = 0; i < 36; i++) for (let j = 0; j < 6; j++) {
      const point = (i: number, j: number) => {
        const [u, v] = [(i / 36) * 2 - 1, j / 6];
        return [u * (A + 0.7), H * v ** 1.45 + (i % 2) * 0.08 + 0.35 * Math.abs(u) ** 4, s * B * (1 - v)];
      };
      const q = [point(i, j), point(i + 1, j), point(i + 1, j + 1), point(i, j + 1)] as number[][];
      for (const k of s > 0 ? [0, 1, 2, 0, 2, 3] : [0, 2, 1, 0, 3, 2]) p.push(...q[k]!);
    }
  };
  side(1);
  side(-1);
  g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3));
  g.computeVertexNormals();
  kit.add(g, c.tile, at(0, 7.9, 0));
  const end = new THREE.Shape([new THREE.Vector2(-B + 0.3, 0), new THREE.Vector2(B - 0.3, 0), new THREE.Vector2(0.9, 0.9), new THREE.Vector2(0, H - 0.2), new THREE.Vector2(-0.9, 0.9)]);
  for (const s of [-1, 1]) kit.add(new THREE.ExtrudeGeometry(end, { depth: 0.2, bevelEnabled: false }), c.wall, at(s * A - 0.1, 7.9, 0, Math.PI / 2));
  kit.box(A * 2 + 1.8, 0.55, 0.6, 0, 7.9 + H + 0.25, 0, c.ridge);
  for (const s of [-1, 1]) kit.box(0.4, 1, 0.75, s * (A + 0.95), 7.9 + H + 0.5, 0, c.gold);
  // The stage
  for (let i = 0; i <= 8; i++) for (const z of [b + 2.4, b - 0.4, 1.5, -2]) {
    const x = (i / 8) * 2 * (a + 2.2) - a - 2.2;
    kit.box(0.42, drop, 0.42, x, 0.4 - drop / 2, z, c.timber);
  }
  for (let y = -2.2; y > -drop; y -= 2.6) for (const z of [b + 2.4, b - 0.4, 1.5]) kit.box((a + 2.6) * 2, 0.3, 0.26, 0, y, z, c.timber);
  for (let y = -2.2; y > -drop; y -= 2.6) for (let i = 0; i <= 8; i += 2) kit.box(0.26, 0.3, b + 5.4, (i / 8) * 2 * (a + 2.2) - a - 2.2, y - 0.5, 2.7, c.timber);
  return kit.mesh(surface({ brush: 0.1, double: true, single: true }));
}

/** A stone lantern, 2 m. */
export function lantern() {
  const kit = new Kit();
  kit.box(0.8, 0.25, 0.8, 0, 0.12, 0, c.stone);
  kit.add(new THREE.CylinderGeometry(0.14, 0.18, 0.95, 6), c.stone, at(0, 0.7, 0));
  kit.box(0.6, 0.14, 0.6, 0, 1.22, 0, c.stone).box(0.42, 0.4, 0.42, 0, 1.46, 0, '#ffd98a');
  kit.add(roof(0.55, 0.55, 0.08, 0.08, 0.35, 0.12, 0, false, [4, 2]), c.stone, at(0, 1.66, 0));
  kit.add(new THREE.SphereGeometry(0.1, 6, 4), c.stone, at(0, 2.08, 0));
  return kit.mesh(surface({ brush: 0.15, double: true }));
}
