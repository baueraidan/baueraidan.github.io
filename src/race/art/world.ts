import * as THREE from 'three';
import { LANE, ROAD_HALF, type Block, type Road } from '../game';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { clamp, fbm, grain, lerp, MELT, noise, paint, seeded, share, smooth, surface, THIN, wind } from './kit';
import { masonry } from './masonry';
import type { Role } from './pack';
import { BUSHES, LEAVES, LITTER, MAPLES, PINES, SUN, TUFTS, type Nursery, type Plant } from './plants';
import type { Props } from './props';
import { hall, lantern, pagoda } from './temples';

/** The land along the road. The game says where the road goes; everything else follows from that, so the same
 * road always has the same land. It's made a slice at a time, just ahead of the car. */
const CHUNK = 48;
const TILE = 64;
const STEP = 4;
/** How near, straight across, a piece of land has to be before it's wanted. It has melted away well before that. */
const REACH = 425;
/** Nearer than this it's solid. */
export const SOLID = 225;
const BEHIND = 70;
const RIVER = -19;
/** How high the wall's stones are laid, before they're stretched to suit. */
const LAID = 5;

const shared = (mesh: THREE.Mesh) => (share(mesh.geometry), mesh);

/** What every stretch of road shares. */
export function materials() {
  const random = seeded(4);
  const asphalt = paint(512, (g, w, h) => {
    g.fillStyle = '#74788c';
    g.fillRect(0, 0, w, h);
    for (let i = 0; i < 800; i++) {
      g.globalAlpha = 0.06;
      g.fillStyle = random() < 0.5 ? '#50546c' : '#aeabb6';
      g.beginPath();
      g.ellipse(random() * w, random() * h, 1.5 + random() * 5, 10 + random() * 42, 0, 0, 7);
      g.fill();
    }
  });
  asphalt.wrapS = asphalt.wrapT = THREE.RepeatWrapping;
  const water = share(new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: { wind, grain: { value: grain() } },
    vertexShader: 'attribute float deep; varying float d, far; varying vec3 p; void main(){ d=deep; p=position; vec4 q=viewMatrix*vec4(position,1.); far=length(q.xyz); gl_Position=projectionMatrix*q; }',
    fragmentShader: `
      varying float d, far; varying vec3 p; uniform float wind;
      uniform sampler2D grain;
      void main(){
        ${MELT}
        float r = texture2D(grain, p.xz * vec2(.012, .0042) + wind * .017).b * .6 + texture2D(grain, p.xz * vec2(.034, .011) - wind * .02).b * .4;
        float deep = d + (r - .5) * 1.4;
        // Clear at the edge, then green, then blue with the sky and the trees in it
        vec3 c = mix(vec3(.42, .56, .38), vec3(.10, .42, .44), smoothstep(.2, 2.2, deep));
        c = mix(c, vec3(.05, .30, .44), smoothstep(1.8, 4.2, deep));
        c = mix(c, vec3(.62, .82, .92), smoothstep(.62, .8, r) * .5);
        c = mix(c, vec3(.75, .36, .16), smoothstep(.42, .22, r) * .22);
        float foam = smoothstep(.55, .0, abs(deep - .35)) * .3;
        gl_FragColor = vec4(c + foam, smoothstep(-.1, 1.7, deep) * .94);
        #include <colorspace_fragment>
      }`,
  }));
  return {
    earth: surface({ brush: 0.2 }),
    asphalt: surface({ map: asphalt, brush: 0.08 }),
    line: surface({ vertex: false, color: '#f7efdf', brush: 0.3 }),
    stone: surface({ brush: 0.14 }),
    joint: surface({ vertex: false, color: '#54503a', brush: 0.1, double: true }),
    rail: surface({ vertex: false, color: '#ece5da', brush: 0.08, double: true }),
    post: share(new THREE.CylinderGeometry(0.07, 0.07, 1.1, 5)),
    water,
    walls: { fine: masonry(CHUNK, LAID, true), plain: masonry(CHUNK, LAID, false) },
    pagoda: shared(pagoda()), hall: shared(hall(17)), lantern: lantern(),
  };
}
export type Materials = ReturnType<typeof materials>;

const tone = (a: string, b: string, f: number) => new THREE.Color(a).lerp(new THREE.Color(b), clamp(f, 0, 1));
/** Makes a slope into cliffs: most of each rise at once, then a ledge to stand on. */
const ledges = (h: number) => {
  const k = Math.floor(Math.max(h, 0) / 13);
  return h <= 0 ? h : lerp(h, (k + smooth(h / 13 - k, 0.3, 0.8)) * 13, 0.8);
};
/** A sum of smooth bumps along the road. */
const wave = (s: number, long: number, salt: number) => noise(s / long + salt, salt * 3.7);

type Landmark = { s: number; d: number; x: number; z: number; y: number; r: number; wide: number; far: boolean };
/** Where a piece of land is, and for a stretch of road, where along it. */
export type Spot = { x: number; z: number; from?: number };
type Wood = { mid: Plant[]; far: Plant[]; pines: Plant[]; all: Plant[] };
type Job = { at: Spot; group: THREE.Group; roles: Map<THREE.Object3D, Role>; make: () => void };

export class World {
  private jobs = new Map<string, Job | null>(); // null once it's made
  private spots = new Map<string, Spot>();
  private rows = new Map<number, Plant[]>();
  private woods = new Map<string, Wood>();
  private landmarks: Landmark[] = [];
  private sited = 150;
  private kinds = 0;
  private here = { x: 0, z: 0 };

  constructor(private road: Road, private grow: Nursery, private stuff: Materials, private props: Props) {}

  /** A place on the road: along it, across it, and above it. The road's right is x, and forwards is -z. */
  place(s: number, d: number, y = 0, out = new THREE.Vector3()) {
    const p = this.road.at(s);
    return out.set(p.x + Math.cos(p.h) * d, this.road.y(s) + y, -(p.z - Math.sin(p.h) * d));
  }

  /** What the bends ask of the land: a high wall or an open one on the left, a cutting on the right. */
  private lie(s: number) {
    let [open, shut, cut] = [0, 0, 0];
    for (const c of this.road.corners) {
      if (s < c.start - 60 || s > c.end + 60) continue;
      const f = smooth(Math.min(s - c.start + 60, c.end + 60 - s), 0, 55);
      if (c.dir > 0) cut = Math.max(cut, c.blind ? f : 0);
      else if (c.blind) shut = Math.max(shut, f);
      else open = Math.max(open, f);
    }
    return { open, cut, wall: lerp(lerp(3.2 + wave(s, 45, 1) * 2.2, 1.7, open), 6.6, shut) };
  }

  /** The height of the land at a point beside the road. */
  private height(s: number, d: number, x: number, z: number) {
    const base = this.road.y(s);
    const [lo, hi] = this.road.edges(s);
    const { open, cut, wall } = this.lie(s);
    const n = fbm(x * 0.022, z * 0.022, 4);
    const fine = fbm(x * 0.12 + 40, z * 0.12, 3) - 0.5;
    let h: number;
    if (d < (lo + hi) / 2) {
      const up = lo - d - 1.7;
      // A gentle shelf over the wall, then cliffs with ledges between
      const back = up * 0.4 + ledges(Math.max(up - 4.5, 0) * 1.45 * (0.5 + n * 0.9)) * (1 - 0.55 * open * (1 - smooth(up, 10, 40)));
      h = up < 0 ? base - 0.3 : base + wall + 0.6 * smooth(up, 0, 4) + back * smooth(up, 0, 6) + fine * Math.min(up, 7);
      h = Math.min(h, base + 56 + n * 30);
    } else {
      const out = d - hi - 1.3;
      if (out < 0) return base - 0.12;
      const bank = lerp(base - 0.12, RIVER - 4.5, smooth(out, 3, 21) * 0.95 + 0.05 * Math.min(out / 21, 1)) + fine * Math.min(out, 8) + (n - 0.5) * 6 * smooth(out, 5, 12) * (1 - smooth(out, 16, 24));
      const over = ledges((out - 58) * 1.05 * (0.5 + n)) + fine * 6;
      h = out < 56 ? bank : Math.max(RIVER - 4.5 + Math.max(over, 0), bank - 20);
      h = Math.min(h, 34 + n * 40);
      if (cut) h = lerp(h, base + 9 * smooth(out, 0.5, 9) + fine * Math.min(out, 7), cut * (1 - smooth(out, 22, 50)));
    }
    for (const c of this.landmarks) {
      const away = Math.hypot(x - c.x, z - c.z);
      if (away < c.r * c.wide) h = lerp(c.y, h, smooth(away, c.r * 0.6, c.r * c.wide));
    }
    return h;
  }

  /** Its colour. Litter gathers by the road and under the trees, so nothing grows out of a hard edge. */
  private soil(x: number, z: number, y: number, steep: number, out: number, color: THREE.Color) {
    const n = fbm(x * 0.05 + 7, z * 0.05, 3);
    const fine = fbm(x * 0.4, z * 0.4 + 9, 2);
    color.copy(tone('#66863a', '#a3a045', n * 1.5 - 0.1 + (fine - 0.5) * 0.5));
    const litter = smooth(n + (fine - 0.5) * 0.35, 0.5, 0.75) * 0.75 + (1 - smooth(out, 0.2, 3.4)) * 0.6 * (0.4 + fine);
    color.lerp(tone('#a8602f', '#c98a3a', fine * 1.2), clamp(litter, 0, 0.85));
    color.lerp(tone('#7d6d63', '#b8a48a', n * 0.9 + fine * 0.7 - 0.25), smooth(steep, 0.95, 1.7) * 0.92);
    // Damp, then sand, down to the water
    color.lerp(tone('#b9a87c', '#d8c79c', n), 1 - smooth(y, RIVER + 1.5, RIVER + 7));
    return color.multiplyScalar(lerp(0.62, 1, smooth(y, RIVER - 0.6, RIVER + 1.3)));
  }

  /** The shade of the trees by a point, soft at the edges. It's in the ground's colour, so it costs nothing to draw. */
  private shade(x: number, z: number, trees: Plant[], color: THREE.Color) {
    let light = 1;
    for (const p of trees) {
      const high = 4.6 * p.size;
      const [dx, dz] = [x - p.x + (SUN.x / SUN.y) * high, z + p.z - (SUN.z / SUN.y) * high];
      const r = 3.9 * p.size;
      const far = dx * dx + dz * dz;
      if (far < r * r * 1.5) light *= 1 - 0.72 * (1 - smooth(Math.sqrt(far) / r, 0.25, 1.2));
      // And darkest at the foot
      const [fx, fz] = [x - p.x, z + p.z];
      const foot = fx * fx + fz * fz;
      if (foot < 9) light *= 1 - 0.25 * (1 - smooth(foot, 0, 9));
    }
    const k = 1 - Math.max(light, 0.2);
    color.r *= 1 - k * 0.72;
    color.g *= 1 - k * 0.68;
    color.b *= 1 - k * 0.42;
    return color;
  }

  /** A sheet of ground, `at` giving each corner's place along and across the road. Its light joins up with its neighbours'. */
  private sheet(nu: number, nv: number, at: (i: number, j: number) => { x: number; z: number; s: number; d: number }, drop: (i: number, j: number, out: number) => number, keep: (out: number) => boolean, trees: Plant[]) {
    const wide = nv + 3;
    const px = new Float32Array((nu + 3) * wide), py = px.slice(), pz = px.slice(), po = px.slice();
    for (let i = 0; i < nu + 3; i++) for (let j = 0; j < wide; j++) {
      const k = i * wide + j;
      const { x, z, s, d } = at(i - 1, j - 1);
      const [lo, hi] = this.road.edges(s);
      const y = this.height(s, d, x, z);
      [px[k], py[k], pz[k], po[k]] = [x, y, -z, d < (lo + hi) / 2 ? lo - d : d - hi];
    }
    const position: number[] = [], normal: number[] = [], color: number[] = [], index: number[] = [], deep: number[] = [];
    const [a, b] = [new THREE.Vector3(), new THREE.Vector3()];
    const c = new THREE.Color();
    let wet = false;
    for (let i = 0; i <= nu; i++) for (let j = 0; j <= nv; j++) {
      const k = (i + 1) * wide + j + 1;
      a.set(px[k + wide]! - px[k - wide]!, py[k + wide]! - py[k - wide]!, pz[k + wide]! - pz[k - wide]!);
      b.set(px[k + 1]! - px[k - 1]!, py[k + 1]! - py[k - 1]!, pz[k + 1]! - pz[k - 1]!);
      a.cross(b).normalize();
      if (a.y < 0) a.negate();
      position.push(px[k]!, py[k]! - drop(i, j, po[k]!), pz[k]!);
      normal.push(a.x, a.y, a.z);
      this.soil(px[k]!, -pz[k]!, py[k]!, Math.sqrt(1 - a.y * a.y) / Math.max(a.y, 0.05), po[k]!, c);
      this.shade(px[k]!, -pz[k]!, trees, c);
      color.push(c.r, c.g, c.b);
      deep.push(RIVER - py[k]!);
      if (py[k]! < RIVER + 1) wet = true;
    }
    const outs = (i: number, j: number) => po[(i + 1) * wide + j + 1]!;
    for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) {
      if (![outs(i, j), outs(i + 1, j), outs(i, j + 1), outs(i + 1, j + 1)].some(keep)) continue;
      const k = i * (nv + 1) + j;
      index.push(k, k + 1, k + nv + 1, k + 1, k + nv + 2, k + nv + 1);
    }
    // Face it upwards
    if (index.length) {
      const [p, q, r] = [0, 1, 2].map((k) => new THREE.Vector3().fromArray(position, index[k]! * 3)) as [THREE.Vector3, THREE.Vector3, THREE.Vector3];
      if (q.sub(p).cross(r.sub(p)).y < 0) index.reverse();
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(position, 3));
    g.setAttribute('normal', new THREE.Float32BufferAttribute(normal, 3));
    g.setAttribute('color', new THREE.Float32BufferAttribute(color, 3));
    g.setIndex(index);
    const mesh = new THREE.Mesh(g, this.stuff.earth);
    let water: THREE.Mesh | null = null;
    if (wet) {
      const w = new THREE.BufferGeometry();
      w.setAttribute('position', new THREE.Float32BufferAttribute(position.map((v, i) => (i % 3 === 1 ? RIVER : v)), 3));
      w.setAttribute('deep', new THREE.Float32BufferAttribute(deep, 1));
      w.setIndex(index);
      water = new THREE.Mesh(w, this.stuff.water);
    }
    return { mesh, water };
  }

  /** Whether something this tall here would hide a building from the road before it. */
  private hides(s: number, d: number, top: number) {
    return this.landmarks.some((c) => {
      const f = (s - c.s + 100) / 100;
      if (c.far || f < 0 || f > 1.05) return Math.hypot(s - c.s, d - c.d) < c.r * 0.95;
      return Math.abs(d - lerp(-ROAD_HALF, c.d, f)) < 5 + 11 * f && top > this.road.y(c.s) + lerp(4, c.y - this.road.y(c.s) + 5, f);
    });
  }

  /** The trees of a square of land. */
  private wood(tx: number, tz: number): Wood {
    const key = `${tx},${tz}`;
    const had = this.woods.get(key);
    if (had) return had;
    const [x0, z0] = [tx * TILE, tz * TILE];
    const random = seeded(tx * 7919 + tz * 104729);
    const wood: Wood = { mid: [], far: [], pines: [], all: [] };
    const gap = 6;
    for (let i = 0; i < TILE / gap; i++) for (let j = 0; j < TILE / gap; j++) {
      const [x, z, r] = [x0 + (i + random()) * gap, z0 + (j + random()) * gap, random()];
      const { s, d } = this.road.near(x, z);
      const [lo, hi] = this.road.edges(s);
      const out = d < 0 ? lo - d : d - hi;
      if (out < (d < 0 ? 15 : 17)) continue;
      const y = this.height(s, d, x, z);
      // Few on the near bank, so the river shows
      if (y < RIVER + 2.5 || r > (d > 0 && out < 54 ? 0.16 : 0.86) || this.hides(s, d, y + 8)) continue;
      if (Math.abs(this.height(s, d, x + 1.5, z) - y) > 2.6 || Math.abs(this.height(s, d, x, z + 1.5) - y) > 2.6) continue;
      const pinewood = noise(x * 0.03 + 5, z * 0.03) > 0.62 && random() < 0.8;
      // Neighbours are nearly the same colour, and it drifts from one to the next
      const tones = pinewood ? PINES[Math.floor(random() * 2)]! : MAPLES[Math.floor((fbm(x * 0.014, z * 0.014, 2) * 1.6 + random() * 0.28) * 4) % 4]!;
      const tree = { x, y: y - 0.3, z: -z, size: 0.75 + random() * 0.6, turn: random() * 7, tones };
      (pinewood ? wood.pines : out < 34 ? wood.mid : wood.far).push(tree);
      wood.all.push(tree);
    }
    this.woods.set(key, wood);
    return wood;
  }

  private tile(tx: number, tz: number, group: THREE.Group) {
    const [x0, z0] = [tx * TILE, tz * TILE];
    const near = [-1, 0, 1].flatMap((i) => [-1, 0, 1].flatMap((j) => this.wood(tx + i, tz + j).all)).filter((p) => p.x > x0 - 9 && p.x < x0 + TILE + 9 && -p.z > z0 - 9 && -p.z < z0 + TILE + 9);
    const { mesh, water } = this.sheet(TILE / STEP, TILE / STEP, (i, j) => {
      const [x, z] = [x0 + i * STEP, z0 + j * STEP];
      return { x, z, ...this.road.near(x, z) };
    }, (_i, _j, out) => 1.6 * (1 - smooth(out, 9.5, 13)), (out) => out > 9.5, near);
    if (mesh.geometry.index!.count) group.add(mesh);
    if (water?.geometry.index!.count) group.add(water);
    const { mid, far, pines } = this.wood(tx, tz);
    if (mid.length) group.add(this.grow.crown('mid', mid), this.grow.trunks('far', mid));
    if (far.length) group.add(this.grow.crown('far', far), this.grow.trunks('far', far));
    if (pines.length) group.add(this.grow.crown('pine', pines));
  }

  /** The trees along a stretch of road: some lean over the wall, and a looser line follows the drop. */
  private row(k: number) {
    const had = this.rows.get(k);
    if (had) return had;
    const { road } = this;
    const [from, to] = [k * CHUNK, (k + 1) * CHUNK];
    const random = seeded(k * 9973 + 5);
    const row: Plant[] = [];
    const put = (s: number, d: number, size: number, tones: Plant['tones']) => {
      const v = this.place(s, d);
      const y = this.height(s, d, v.x, -v.z);
      if (!this.hides(s, d, y + size * 7.5)) row.push({ x: v.x, y: y - 0.3, z: v.z, size, turn: random() * 7, tones });
    };
    for (let s = from + random() * 5; s < to; s += 6.5 + random() * 4) put(s, road.edges(s)[0] - 5 - random() * 4 - this.lie(s).open * 5, 0.95 + random() * 0.45, MAPLES[Math.floor((wave(s, 60, 5) * 1.5 + random() * 0.45) * 5) % 5]!);
    for (let s = from + random() * 9; s < to; s += 9 + random() * 13) {
      if (this.lie(s).cut < 0.3 && random() < 0.62) continue;
      put(s, road.edges(s)[1] + 4.5 + random() * 3.5, 0.55 + random() * 0.4, MAPLES[Math.floor((wave(s, 60, 9) * 1.5 + random() * 0.4) * 5) % 5]!);
    }
    this.rows.set(k, row);
    return row;
  }

  /** A strip along the road, `line` giving its points across. Rows where `skip` says so are left out. */
  private strip(from: number, to: number, step: number, line: (s: number) => (readonly [d: number, y: number])[], material: THREE.Material, options: { skip?: (s: number, d: number) => boolean; tint?: (s: number, d: number, i: number) => THREE.Color; tile?: number } = {}) {
    const { skip, tint, tile = 9 } = options;
    const position: number[] = [], uv: number[] = [], color: number[] = [], index: number[] = [];
    const v = new THREE.Vector3();
    const rows = Math.round((to - from) / step);
    const lines = Array.from({ length: rows + 1 }, (_, r) => line(from + (r / rows) * (to - from)));
    const wide = lines[0]!.length;
    lines.forEach((points, r) => {
      const s = from + (r / rows) * (to - from);
      points.forEach(([d, y], i) => {
        this.place(s, d, y, v).toArray(position, position.length);
        uv.push(d / tile, s / tile);
        if (tint) tint(s, d, i).toArray(color, color.length);
        if (!r || !i) return;
        if (skip?.(s - step / 2, (d + points[i - 1]![0]) / 2)) return;
        const a = r * wide + i;
        index.push(a - wide - 1, a - wide, a - 1, a - wide, a, a - 1);
      });
    });
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(position, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
    if (tint) g.setAttribute('color', new THREE.Float32BufferAttribute(color, 3));
    g.setIndex(index);
    g.computeVertexNormals();
    const mesh = new THREE.Mesh(g, material);
    return mesh;
  }

  private wall(from: number, laid: Materials['walls']['fine']) {
    const n = laid.place.length / 3;
    const position = new Float32Array(n * 3), normal = new Float32Array(n * 3);
    // Looked up once a metre: there are a lot of stones.
    const steps = Array.from({ length: CHUNK + 4 }, (_, i) => {
      const s = from + i - 1.5;
      const p = this.road.at(s);
      return { x: p.x, z: p.z, sin: Math.sin(p.h), cos: Math.cos(p.h), y: this.road.y(s), lo: this.road.edges(s)[0], up: this.lie(s).wall / LAID };
    });
    for (let i = 0; i < n; i++) {
      const [u, v, out] = [laid.place[i * 3]!, laid.place[i * 3 + 1]!, laid.place[i * 3 + 2]!];
      const f = clamp(u + 1.5, 0, CHUNK + 2.999);
      const [a, b, t] = [steps[Math.floor(f)]!, steps[Math.floor(f) + 1]!, f % 1];
      const y = v * lerp(a.up, b.up, t);
      const d = lerp(a.lo, b.lo, t) - 1.05 - y * 0.055 + out;
      const [sin, cos] = [lerp(a.sin, b.sin, t), lerp(a.cos, b.cos, t)];
      position[i * 3] = lerp(a.x, b.x, t) + cos * d;
      position[i * 3 + 1] = lerp(a.y, b.y, t) + y - 0.12;
      position[i * 3 + 2] = -(lerp(a.z, b.z, t) - sin * d);
      const [nu, nv, no] = [laid.normal[i * 3]!, laid.normal[i * 3 + 1]!, laid.normal[i * 3 + 2]!];
      normal[i * 3] = sin * nu + cos * no;
      normal[i * 3 + 1] = nv;
      normal[i * 3 + 2] = -cos * nu + sin * no;
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(position, 3));
    g.setAttribute('normal', new THREE.BufferAttribute(normal, 3));
    g.setAttribute('color', new THREE.BufferAttribute(laid.color.slice(), 3));
    g.setIndex(laid.index);
    const mesh = new THREE.Mesh(g, this.stuff.stone);
    return mesh;
  }

  private chunk(k: number, { group, roles }: Job) {
    const { road, stuff, grow, props } = this;
    const [from, to] = [k * CHUNK, (k + 1) * CHUNK];
    const trees = [...this.row(k - 1), ...this.row(k), ...this.row(k + 1)];
    const spot = new THREE.Vector3();
    // Dark along the foot of the wall, and under what stands or lies on the road
    const covered = [...road.ramps.map((r) => ({ s: r.s + 5.5, x: r.x, long: 5, wide: 2 })), ...road.blocks.filter((b) => b.kind === 'tree').map((b) => ({ s: b.s, x: (b.from + b.to) / 2, long: 1, wide: (b.to - b.from) / 2 }))].filter((b) => Math.abs(b.s - from - CHUNK / 2) < CHUNK);
    const under = (s: number, d: number) => {
      let light = 1 - 0.42 * (1 - smooth(d - road.edges(s)[0], -1.1, 0.9));
      for (const b of covered) light *= 1 - 0.55 * (1 - smooth(Math.hypot(Math.max(Math.abs(s - b.s) - b.long, 0), Math.max(Math.abs(d - b.x) - b.wide, 0)), 0, 2.2));
      return light;
    };
    const random = seeded(k * 6151 + 17);
    const holes = road.blocks.filter((b) => b.kind === 'hole' && b.s + b.length / 2 > from - 3 && b.s - b.length / 2 < to + 3);
    const inHole = (s: number, d: number) => holes.some((b) => Math.abs(s - b.s) < b.length / 2 && d > b.from - 0.1 && d < b.to + (b.to > ROAD_HALF - 0.1 ? 2 : 0.1) - (b.from < -ROAD_HALF + 0.1 && d < b.from ? 9 : 0));
    const [white, dirt] = [new THREE.Color('#ffffff'), new THREE.Color('#a9814f')];
    const lines = [0, 0.05, 0.1, 0.16, 0.24, 0.33, 0.42, 0.5, 0.58, 0.67, 0.76, 0.84, 0.9, 0.95, 1];

    // The road, going to earth and leaves at its edges
    group.add(this.strip(from, to, holes.length ? 0.8 : 2, (s) => {
      const [lo, hi] = road.edges(s);
      return lines.map((f) => [lerp(lo - 1.15, hi + 1.35, f), 0.03 * Math.sin(f * Math.PI)] as const);
    }, stuff.asphalt, {
      skip: inHole,
      tint: (s, d, i) => this.shade(this.place(s, d, 0, spot).x, -spot.z, trees, white.clone().lerp(dirt, Math.max(1 - smooth(Math.min(i, lines.length - 1 - i) + noise(s * 0.5, i) * 2 - 1, 0, 1.6), 0) * 0.9).multiplyScalar((0.94 + 0.12 * noise(s * 0.12, d * 0.3)) * under(s, d))),
    }));
    const mark = (d: (s: number) => number, half: number, a = from, b = to) => {
      if (b > a) group.add(this.strip(a, b, Math.min(2, b - a), (s) => [[d(s) - half, 0.045], [d(s) + half, 0.045]], stuff.line, { skip: (s, d) => inHole(s, d) || noise(s * 1.7, d) > 0.93 }));
    };
    mark((s) => road.edges(s)[0] + 0.22, 0.09);
    mark((s) => road.edges(s)[1] - 0.22, 0.09);
    for (let s = Math.ceil(from / 8) * 8; s < to; s += 8) for (const side of [-1, 1]) {
      const [lo, hi] = road.edges(s);
      const d = (side * LANE) / 2;
      if (d - lo > 1.2 && hi - d > 1.2) mark(() => d, 0.07, s, Math.min(s + 3.2, to));
    }

    // Banks, finer than the hills they run into
    const banks = [[-1.5, -2, -2.7, -3.6, -4.8, -6.4, -8.4, -10.8, -13.4], [1.25, 1.7, 2.4, 3.4, 4.8, 6.4, 8.4, 10.8, 13.4]];
    for (const outs of banks) {
      const { mesh } = this.sheet(CHUNK / 2, outs.length - 1, (i, j) => {
        const s = from + i * 2;
        const out = outs[clamp(j, 0, outs.length - 1)]! + (j < 0 ? 0.3 : j >= outs.length ? 1 : 0) * -Math.sign(outs[0]!) * (j < 0 ? 1 : -1);
        const [lo, hi] = road.edges(s);
        const d = out < 0 ? lo + out : hi + out;
        const p = road.at(s);
        return { x: p.x + Math.cos(p.h) * d, z: p.z - Math.sin(p.h) * d, s, d };
      }, (_i, j) => (j === outs.length - 1 ? 0.5 : 0), () => true, trees);
      group.add(mesh);
    }

    group.add(this.strip(from, to, 3, (s) => {
      const [lo] = road.edges(s);
      const { wall } = this.lie(s);
      return [[lo - 1.1, -0.3], [lo - 1.15 - wall * 0.055, wall - 0.1]];
    }, stuff.joint));
    const [plain, fine] = [this.wall(from, stuff.walls.plain), this.wall(from, stuff.walls.fine)];
    roles.set(plain, 'plain').set(fine, 'fine');
    group.add(plain, fine);

    // The rail along the drop, gone where the road is
    const rail = (s: number) => road.edges(s)[1] + 0.75;
    const lost = (s: number) => inHole(s, ROAD_HALF + 0.75);
    const beam = this.strip(from, to, 2, (s) => [[0.05, 0.5], [-0.07, 0.56], [0.02, 0.69], [-0.07, 0.82], [0.05, 0.88]].map(([d, y]) => [rail(s) + d!, y!] as const), stuff.rail, { skip: lost });
    const posts = new THREE.InstancedMesh(stuff.post, stuff.rail, CHUNK / 4);
    for (let i = 0; i < CHUNK / 4; i++) posts.setMatrixAt(i, new THREE.Matrix4().setPosition(this.place(from + i * 4, rail(from + i * 4) + 0.12, lost(from + i * 4) ? -9 : 0.36)));
    group.add(beam, posts);

    this.lawn(from, group, roles, random, inHole, trees);

    const row = this.row(k), low: Plant[] = [];
    const put = (s: number, d: number, size: number, tones: Plant['tones']) => {
      const v = this.place(s, d);
      low.push({ x: v.x, y: this.height(s, d, v.x, -v.z) - 0.05, z: v.z, size, turn: random() * 7, tones });
    };
    for (let s = from; s < to; s += 2 + random() * 4) {
      const maple = random() < 0.4;
      const tones = maple ? MAPLES[Math.floor(random() * 4)]! : BUSHES[Math.floor(random() * 2)]!;
      if (random() < 0.7) put(s, road.edges(s)[0] - 1.65 - random() * 0.9, 0.4 + random() * 0.45, tones);
      if (random() < 0.5) put(s, road.edges(s)[1] + 2.2 + random() * 9, 0.4 + random() * 0.5, tones);
    }
    if (row.length) group.add(grow.crown('near', row), grow.trunks('near', row));
    if (low.length) group.add(grow.crown('bush', low));

    // What stands beside the road
    const stand = (thing: THREE.Object3D, s: number, d: number, y = 0, turn = 0) => {
      this.place(s, d, y, thing.position);
      const lean = Math.atan((road.y(s + 2) - road.y(s - 2)) / 4);
      thing.rotation.set(lean, -road.at(s).h + turn, 0, 'YXZ');
      group.add(thing);
      return thing;
    };
    // Signs stand on top of the wall, or behind the rail and clear above it.
    const post = (thing: THREE.Object3D, s: number, side: number, turn = 0) => stand(thing, s, side < 0 ? road.edges(s)[0] - 2 : road.edges(s)[1] + 1.55, side < 0 ? this.lie(s).wall - 0.1 : 0, turn);
    const mine = (s: number) => s >= from && s < to;
    for (let s = Math.ceil(from / 32) * 32; s < to; s += 32) stand(stuff.lantern.clone(), s, road.edges(s)[1] + 2.1, -0.15);
    for (const b of road.corners) {
      for (let i = 0, s = b.start + 4; s < b.end - 6; s += 11, i++) if (mine(s)) post(props.chevron(b.blind, b.dir), s, -b.dir, -b.dir * 0.35);
      const s = b.start + 16;
      if (b.blind && mine(s)) post(props.mirror(), s, -b.dir, -b.dir * 0.5);
    }
    for (const n of road.narrows) {
      const edge = (s: number) => (n.side < 0 ? road.edges(s)[0] : road.edges(s)[1]);
      if (mine(n.start - 8)) post(props.narrow(n.side), n.start - 8, n.side);
      for (let s = n.start + 5; s < n.start + 42; s += 6) if (mine(s)) stand(props.cone(), s, edge(s) + n.side * 0.35);
    }
    for (const r of road.ramps) if (mine(r.s)) stand(props.ramp(), r.s, r.x);
    for (const b of road.blocks) if (mine(b.s)) this.obstacle(b, stand, group, random);
    this.join(group, roles);
    for (const l of this.landmarks) if (mine(l.s)) this.build(l, group, roles);
  }

  /** Makes one mesh of everything in a stretch that's made of the same thing. */
  private join(group: THREE.Group, roles: Job['roles']) {
    group.updateMatrixWorld(true);
    const alike = new Map<string, THREE.Mesh[]>();
    group.traverse((o) => {
      if (!(o instanceof THREE.Mesh) || o instanceof THREE.InstancedMesh || o.userData.template || roles.has(o)) return;
      const key = [(o.material as THREE.Material).uuid, !!o.geometry.index, ...Object.keys(o.geometry.attributes).sort()].join();
      alike.set(key, [...(alike.get(key) ?? []), o]);
    });
    for (const list of alike.values()) {
      if (list.length < 2) continue;
      const shapes = list.map((o) => o.geometry.clone().applyMatrix4(o.matrixWorld));
      const whole = mergeGeometries(shapes);
      if (!whole) continue;
      const mesh = new THREE.Mesh(whole, list[0]!.material);
      for (const o of list) o.removeFromParent();
      group.add(mesh);
    }
  }


  private obstacle(b: Block, stand: (o: THREE.Object3D, s: number, d: number, y?: number, turn?: number) => void, group: THREE.Group, random: () => number) {
    const { props, road, grow } = this;
    const [lo, hi] = road.edges(b.s);
    const [from, to] = [Math.max(b.from, lo), Math.min(b.to, hi)];
    if (b.kind === 'hole') {
      const [a, z] = [from, to + (b.to > ROAD_HALF - 0.1 ? 1.6 : 0)];
      stand(props.crater(z - a, b.length, b.s), b.s, (a + z) / 2, 0.02);
      const n = Math.max(1, Math.round((to - from) / 2.6));
      if (!b.ramp) for (let i = 0; i < n; i++) stand(props.barrier(), b.s - b.length / 2 - 0.5, from + ((i + 0.5) / n) * (to - from), 0, (random() - 0.5) * 0.3);
      return;
    }
    const roots = b.from < -ROAD_HALF + 0.1 ? -1 : 1;
    // Its roots are still on the bank it came from
    const [a, z] = [from - (roots < 0 ? 0.8 : 0), to + (roots > 0 ? 1.4 : 0)];
    stand(props.log(z - a, roots, b.s), b.s, (a + z) / 2);
    const tones = MAPLES[Math.floor(random() * 4)]!;
    const leaves: Plant[] = Array.from({ length: Math.round((z - a) * 1.3) }, (_, i) => {
      const v = this.place(b.s + (random() - 0.5) * 1.3, clamp(roots < 0 ? z - i * 0.72 : a + i * 0.72, from + 0.4, to - 0.4), 0.45 + random() * 0.4);
      return { x: v.x, y: v.y, z: v.z, size: 0.5 + random() * 0.35, turn: random() * 7, tones };
    });
    group.add(grow.crown('bush', leaves));
  }

  private build(l: Landmark, group: THREE.Group, roles: Job['roles']) {
    const { stuff } = this;
    const h = this.road.at(l.s).h;
    const set = (mesh: THREE.Mesh, along: number, across: number, up: number, turn: number) => {
      const one = mesh.clone();
      one.position.set(l.x + Math.sin(h) * along + Math.cos(h) * across, l.y + up, -(l.z + Math.cos(h) * along - Math.sin(h) * across));
      one.rotation.y = -h + turn;
      roles.set(one, 'always');
      group.add(one);
    };
    const kind = l.far ? 0 : [2, 1, 0][Math.round(l.s / 7) % 3];
    if (kind !== 1) set(stuff.pagoda, kind === 2 ? 11 : 0, kind === 2 ? 7 : 0, 0.5, 0.35);
    if (kind) set(stuff.hall, kind === 2 ? -4 : 0, kind === 2 ? -9 : 0, 1.4, 0.4);
  }

  /** Grass and fallen leaves, thickest where one thing meets another. */
  private lawn(from: number, group: THREE.Group, roles: Job['roles'], random: () => number, inHole: (s: number, d: number) => boolean, trees: Plant[]) {
    const { road, grow } = this;
    const up = new THREE.Vector3(0, 1, 0), n = new THREE.Vector3(), v = new THREE.Vector3(), size = new THREE.Vector3();
    const [q, spin, m, color] = [new THREE.Quaternion(), new THREE.Quaternion(), new THREE.Matrix4(), new THREE.Color()];
    const make = (shape: THREE.BufferGeometry, material: THREE.Material, max: number) => {
      const mesh = new THREE.InstancedMesh(shape, material, max);
      mesh.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(max * 3), 3);
      return mesh;
    };
    const finish = (mesh: THREE.InstancedMesh, count: number) => {
      mesh.count = count;
      roles.set(mesh, 'thin');
      if (count) group.add(mesh);
    };
    for (const shape of grow.tufts) {
      const mesh = make(shape, grow.grass, TUFTS);
      let count = 0;
      for (let i = 0; i < TUFTS; i++) {
        const s = from + random() * CHUNK;
        const [lo, hi] = road.edges(s);
        const left = i % 2 === 0;
        const out = left ? 1.55 + random() ** 1.7 * 11 : 1.2 + random() ** 1.4 * 13;
        const d = left ? lo - out : hi + out;
        this.place(s, d, 0, v);
        const thick = fbm(v.x * 0.3, -v.z * 0.3, 2);
        // It thins to nothing instead of stopping
        const full = smooth(thick, 0.24, 0.6);
        if (full < 0.12) continue;
        const y = this.height(s, d, v.x, -v.z);
        const [a, b] = [this.height(s, d, v.x + 0.6, -v.z) - y, this.height(s, d, v.x, -v.z + 0.6) - y];
        n.set(-a / 0.6, 1, b / 0.6).normalize();
        if (n.y < 0.5) continue;
        v.y = y;
        const big = (0.36 + random() * 0.36) * (0.45 + 0.75 * full) * (left ? 1 : 0.6 + 0.4 * smooth(out, 1.2, 3));
        this.soil(v.x, -v.z, y, Math.sqrt(1 - n.y * n.y) / n.y, out, color);
        this.shade(v.x, -v.z, trees, color).multiplyScalar(0.96 + random() * 0.12);
        q.setFromUnitVectors(up, n).multiply(spin.setFromAxisAngle(up, random() * 7));
        mesh.setMatrixAt(count, m.compose(v, q, size.set(big * 1.25, big * 1.25, big * 1.25)));
        mesh.setColorAt(count++, color);
      }
      finish(mesh, count);
    }
    const euler = new THREE.Euler();
    for (const shape of grow.leaves) {
      const mesh = make(shape, grow.litter, LITTER);
      let count = 0;
      for (let i = 0; i < LITTER; i++) {
        const s = from + random() * CHUNK;
        const [lo, hi] = road.edges(s);
        const where = random();
        const deep = fbm(s * 0.16 + (where < 0.5 ? 0 : 40), 2, 3);
        const f = random() ** 1.8;
        // Heaped against the wall, blown along the kerb, scattered over the road and the grass
        const d = where < 0.5 ? lo - 0.85 + f * (0.4 + deep * 1.6) : where < 0.78 ? hi + 1.5 - f * (0.6 + deep * 1.7) : lo + random() * (hi - lo);
        if (inHole(s, d)) continue;
        const heap = where < 0.5 ? (1 - f) ** 2 * deep * 0.45 * random() : 0;
        this.place(s, d, 0.05 + heap, v);
        q.setFromEuler(euler.set(-Math.PI / 2 + (random() - 0.5) * 0.9, (random() - 0.5) * 0.9, random() * 7, 'YXZ'));
        const big = 0.11 + random() * 0.09;
        mesh.setMatrixAt(count, m.compose(v, q, size.set(big, big, big)));
        mesh.setColorAt(count++, color.set(LEAVES[Math.floor(random() * LEAVES.length)]!).multiplyScalar(0.8 + random() * 0.25));
      }
      finish(mesh, count);
    }
  }

  /** Buildings are sited well before the land under them is made. */
  private site(to: number) {
    while (this.sited < to) {
      const s = this.sited;
      const far = this.kinds++ % 2 === 1;
      const [lo, hi] = this.road.edges(s);
      const d = far ? hi + 122 : lo - 44;
      const p = this.road.at(s);
      const y = far ? 4 + wave(s, 90, 3) * 12 : this.road.y(s) + 25 + wave(s, 90, 3) * 6;
      this.landmarks.push({ s, d, x: p.x + Math.cos(p.h) * d, z: p.z - Math.sin(p.h) * d, y, r: far ? 24 : 17, wide: far ? 2.6 : 1.7, far });
      this.sited += 210 + wave(s, 50, 8) * 130;
    }
  }

  /** Works out what's wanted from here, and says what isn't any more. */
  plan(s: number) {
    const here = (this.here = this.road.at(s));
    const away = (x: number, z: number) => Math.hypot(x - here.x, z - here.z);
    this.site(s + 960);
    this.landmarks = this.landmarks.filter((l) => l.s > s - 250);
    const want = (key: string, at: Spot, make: (job: Job) => void) => {
      if (this.jobs.has(key)) return;
      const job: Job = { at, group: new THREE.Group(), roles: new Map(), make: () => make(job) };
      this.jobs.set(key, job);
      this.spots.set(key, at);
    };
    const first = Math.floor((s - BEHIND) / CHUNK);
    for (let k = first; k * CHUNK < s + 700; k++) {
      const { x, z } = this.road.at((k + 0.5) * CHUNK);
      if (away(x, z) < REACH) want(`c${k}`, { x, z, from: k * CHUNK }, (job) => this.chunk(k, job));
    }
    // By how far off it is, not how far along: a bend brings the land beside a later stretch into view.
    const wanted = new Set<string>();
    for (let a = s - 60; a < s + 1000; a += 24) {
      const p = this.road.at(a);
      for (let d = -140; d <= 230; d += 28) {
        const [tx, tz] = [Math.floor((p.x + Math.cos(p.h) * d) / TILE), Math.floor((p.z - Math.sin(p.h) * d) / TILE)];
        const at = { x: (tx + 0.5) * TILE, z: (tz + 0.5) * TILE };
        if (away(at.x, at.z) > REACH) continue;
        wanted.add(`t${tx},${tz}`);
        want(`t${tx},${tz}`, at, (job) => this.tile(tx, tz, job.group));
      }
    }
    const gone = [...this.spots].filter(([key, at]) => (at.from === undefined ? !wanted.has(key) && at.z + TILE < here.z - 90 : at.from < first * CHUNK)).map(([key]) => key);
    for (const key of gone) {
      this.jobs.delete(key);
      this.spots.delete(key);
    }
    for (const k of this.rows.keys()) if (k < first - 1) this.rows.delete(k);
    for (const key of this.woods.keys()) if ((Number(key.split(',')[1]) + 3) * TILE < here.z - 90) this.woods.delete(key);
    return gone;
  }

  /** Makes the nearest thing still wanted. */
  next() {
    let [best, key]: [Job | null, string] = [null, ''];
    let least = Infinity;
    for (const [k, job] of this.jobs) {
      if (!job) continue;
      const far = Math.hypot(job.at.x - this.here.x, job.at.z - this.here.z);
      if (far < least) [best, key, least] = [job, k, far];
    }
    if (!best) return null;
    best.make();
    this.jobs.set(key, null);
    const { at, group, roles } = best;
    return { key, at, group, role: (o: THREE.Object3D) => roles.get(o) };
  }
}
