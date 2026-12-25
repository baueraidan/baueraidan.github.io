import * as THREE from 'three';
import { clamp, fbm, noise, seeded, smooth } from './kit';

/** A stretch of stone wall laid flat: along it, up it and out of it. It repeats, so stretches join. */
export type Masonry = { place: Float32Array; normal: Float32Array; color: Float32Array; index: number[] };

/** Stones cut to fit each other: each takes the space nearest to it, less a gap, and swells out from there. */
export function masonry(long: number, high: number, fine: boolean): Masonry {
  const random = seeded(12);
  const columns = Math.round(long / 1.15);
  const [wide, tall] = [long / columns, 0.8];
  const rows = Math.ceil(high / tall);
  const seeds = Array.from({ length: columns }, (_, i) => Array.from({ length: rows + 2 }, (_, j) => ({ u: (i + 0.5 + (j % 2) * 0.5 + (random() - 0.5) * 0.7) * wide, v: (j - 0.5 + (random() - 0.5) * 0.6) * tall })));
  const place: number[] = [], color: number[] = [], index: number[] = [];
  const c = new THREE.Color();
  const [moss, dry, leaf] = [new THREE.Color('#66763a'), new THREE.Color('#939b52'), new THREE.Color('#a5633a')];
  for (let i = 0; i < columns; i++) for (let j = 1; j < rows + 1; j++) {
    const me = seeds[i]![j]!;
    if (me.v > high + (random() - 0.4) * 0.3) continue;
    let shape: [number, number][] = [[-2, -2], [2, -2], [2, 2], [-2, 2]];
    for (let a = i - 2; a <= i + 2; a++) for (let b = j - 2; b <= j + 2; b++) {
      const lap = Math.floor(a / columns);
      const it = seeds[a - lap * columns]![b];
      if (!it || it === me) continue;
      const [du, dv] = [it.u + lap * long - me.u, it.v - me.v];
      const far = Math.hypot(du, dv);
      const over = ([x, y]: [number, number]) => (x * du + y * dv) / far - far / 2 + 0.018;
      const next: [number, number][] = [];
      shape.forEach((p, k) => {
        const q = shape[(k + 1) % shape.length]!;
        const [o, w] = [over(p), over(q)];
        if (o <= 0) next.push(p);
        if (o <= 0 !== w <= 0) next.push([p[0] + ((q[0] - p[0]) * o) / (o - w), p[1] + ((q[1] - p[1]) * o) / (o - w)]);
      });
      shape = next;
    }
    if (shape.length < 3) continue;
    // Knock the corners off
    if (fine) shape = shape.flatMap((p, k) => {
      const q = shape[(k + 1) % shape.length]!;
      return [[p[0] * 0.84 + q[0] * 0.16, p[1] * 0.84 + q[1] * 0.16], [p[0] * 0.16 + q[0] * 0.84, p[1] * 0.16 + q[1] * 0.84]] as [number, number][];
    });
    const [bulge, tu, tv, hue, light] = [0.12 + random() * 0.12, (random() - 0.5) * 0.2, (random() - 0.5) * 0.2, random(), random()];
    const base = new THREE.Color().setHSL((24 + hue * 20) / 360, 0.08 + hue * 0.08, 0.4 + light * 0.11);
    const mossy = smooth(fbm(me.u * 0.13, me.v * 0.4 + 5, 3), 0.42, 0.68);
    const start = place.length / 3;
    const n = shape.length;
    const put = (x: number, y: number, out: number, shade: number) => {
      const [u, v] = [me.u + x, me.v + y];
      const rough = (noise(u * 4.2, v * 4.2) - 0.5) * 0.08;
      place.push(u, v, out * bulge + (out > 0.3 ? x * tu + y * tv + rough : 0));
      // Moss lies on top and thickens towards the grass; leaves and damp gather at the foot
      const green = mossy * smooth(y + out * 0.1, -0.2, 0.4) * 0.8 + smooth(v, high - 1.4, high) * 0.55;
      c.copy(base).lerp(noise(u * 3, v * 3) > 0.5 ? dry : moss, clamp(green, 0, 0.85)).lerp(leaf, (1 - smooth(v, 0, 0.9)) * 0.4).multiplyScalar(shade * (0.78 + 0.22 * smooth(v, 0, 1.6)));
      color.push(c.r, c.g, c.b);
    };
    const rings = fine ? ([[1, -0.6, 0.5], [0.97, 0.45, 0.78], [0.86, 0.95, 0.98], [0.5, 1.05, 1.04]] as const) : ([[1, -0.3, 0.6], [0.84, 0.95, 1]] as const);
    for (const [k, out, shade] of rings) for (const [x, y] of shape) put(x * k, y * k, out, shade);
    put(0, 0, 1.08, 1.04);
    for (let q = 0; q < rings.length; q++) for (let k = 0; k < n; k++) {
      const [a, b] = [start + q * n + k, start + q * n + ((k + 1) % n)];
      if (q === rings.length - 1) index.push(a, b, start + rings.length * n);
      else index.push(a, b, a + n, b, b + n, a + n);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(place, 3));
  g.setIndex(index);
  g.computeVertexNormals();
  return { place: new Float32Array(place), normal: g.attributes.normal!.array as Float32Array, color: new Float32Array(color), index };
}
