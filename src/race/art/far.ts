import * as THREE from 'three';
import type { Road } from '../game';
import type { Journey } from '../journey';
import { air } from './air';
import { Glows } from './glow';
import { clamp, seeded, smooth } from './kit';

/** What's further off than the land goes: balloons over the fields, fire flowers over a festival, falling stars. */

const [BALLOONS, WIDE] = [110, 2400];
const CLOTHS = [
  ['#ff4a3a', '#fff2d8', '#ffb43a'], ['#2f7ae0', '#fff2d8', '#ffd24a'], ['#ff7ab0', '#fff2d8', '#c83a80'], ['#ffc22e', '#ff6a30', '#fff2d8'], ['#6a48d8', '#ffc8ec', '#fff2d8'], ['#2aa890', '#fff2d8', '#ffe06a'], ['#e8385a', '#ff9a3a', '#ffe48a'], ['#3ab0e8', '#2a58b8', '#fff2d8'], ['#ffffff', '#ff5a4a', '#2f6ac0'],
] as const;
function envelope() {
  // Which of its colours each part's in: two that take turns, a trim, and the basket's own
  const at: number[] = [], normal: number[] = [], part: number[] = [], index: number[] = [];
  const line = [[0.13, -1.27], [0.3, -1.06], [0.6, -0.72], [0.86, -0.3], [1, 0.14], [0.94, 0.5], [0.72, 0.8], [0.4, 0.97], [0, 1.03]] as const, GORES = 16;
  for (let i = 0; i < GORES; i++) for (let j = 0; j < line.length - 1; j++) {
    const k = at.length / 3;
    for (const [a, b] of [[i, j], [i + 1, j], [i, j + 1], [i + 1, j + 1]] as const) {
      const [r, y] = line[b]!, u = (a / GORES) * Math.PI * 2, [r0, y0] = line[Math.max(b - 1, 0)]!, [r1, y1] = line[Math.min(b + 1, line.length - 1)]!, l = Math.hypot(r1 - r0, y1 - y0);
      at.push(Math.sin(u) * r, y, Math.cos(u) * r);
      normal.push((Math.sin(u) * (y1 - y0)) / l, (r0 - r1) / l, (Math.cos(u) * (y1 - y0)) / l);
      part.push(j === 3 || j > 5 ? 2 : i % 2);
    }
    index.push(k, k + 1, k + 2, k + 1, k + 3, k + 2);
  }
  const basket = new THREE.CylinderGeometry(0.14, 0.11, 0.19, 8).translate(0, -1.68, 0), k = at.length / 3;
  at.push(...basket.attributes.position!.array);
  normal.push(...basket.attributes.normal!.array);
  for (let i = 0; i < basket.attributes.position!.count; i++) part.push(3);
  index.push(...[...basket.index!.array].map((i) => i + k));
  for (const [x, z] of [[-1, -1], [1, -1], [1, 1], [-1, 1]] as const) {
    const n = at.length / 3;
    at.push(x * 0.09, -1.24, z * 0.09, x * 0.1, -1.6, z * 0.1, x * 0.12, -1.6, z * 0.08);
    normal.push(0, 1, 0, 0, 1, 0, 0, 1, 0);
    part.push(3, 3, 3);
    index.push(n, n + 1, n + 2);
  }
  const g = new THREE.InstancedBufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(at, 3)).setAttribute('normal', new THREE.Float32BufferAttribute(normal, 3)).setAttribute('part', new THREE.Float32BufferAttribute(part, 1)).setIndex(index);
  return g;
}

type Burst = { at: THREE.Vector3; since: number; size: number; colors: readonly [string, string]; long: number };
const FIRES = [['#ff9a4a', '#ff3a5a'], ['#7ad8ff', '#7a4aff'], ['#ffe07a', '#ff8a3a'], ['#ff8ad0', '#c04aff'], ['#9affb0', '#3ac0a0'], ['#ffffff', '#ffd87a']] as const;
const EACH = 44;

export class Far {
  readonly root = new THREE.Group();
  readonly balloons: THREE.Mesh;
  private put: THREE.InstancedBufferAttribute;
  private way: THREE.InstancedBufferAttribute;
  private cloths: THREE.InstancedBufferAttribute[];
  private spots: { x: number; z: number; up: number; size: number; /** the height it's over, once it's here */ over: number | null; tones: THREE.Color[] }[];
  private haze = { value: new THREE.Color() };
  private last = new THREE.Vector3(1e9, 0, 0);
  private sparks: THREE.Mesh;
  private lights = new Glows();
  private ways: THREE.Vector3[];
  private bursts: (Burst | null)[] = [null, null, null];
  private next = 0;
  private count = 0;
  private was = 0;
  private random = seeded(77);

  constructor(glow: THREE.Material) {
    const r = seeded(41), g = envelope();
    this.put = new THREE.InstancedBufferAttribute(new Float32Array(BALLOONS * 4), 4).setUsage(THREE.DynamicDrawUsage);
    // How much of it there is to see, and which way it leans
    this.way = new THREE.InstancedBufferAttribute(new Float32Array(BALLOONS * 3), 3).setUsage(THREE.DynamicDrawUsage);
    g.setAttribute('put', this.put).setAttribute('way', this.way);
    this.cloths = (['one', 'two', 'trim'] as const).map((name) => {
      const a = new THREE.InstancedBufferAttribute(new Float32Array(BALLOONS * 3), 3).setUsage(THREE.DynamicDrawUsage);
      g.setAttribute(name, a);
      return a;
    });
    g.instanceCount = BALLOONS;
    // Spread evenly over the country, and from well over the road to far up
    this.spots = Array.from({ length: BALLOONS }, (_, i) => ({ x: ((i * 0.7548777 + r() * 0.06) % 1) * WIDE, z: ((i * 0.5698403 + r() * 0.06) % 1) * WIDE, up: 56 + ((i * 0.618034) % 1) ** 1.35 * 210, size: 9 + r() * 6, over: null, tones: CLOTHS[(i * 4 + Math.floor(i / 9)) % CLOTHS.length]!.map((c) => new THREE.Color(c)) }));
    this.balloons = new THREE.Mesh(g, new THREE.ShaderMaterial({
      transparent: true, uniforms: { sun: air.sun, haze: this.haze },
      vertexShader: `uniform vec3 haze; attribute float part; attribute vec4 put; attribute vec3 way; varying float seen; attribute vec3 one, two, trim; uniform vec3 sun; varying vec3 c;
        void main(){ vec3 tone=part<.5?one:part<1.5?two:part<2.5?trim:vec3(.36,.16,.05); float l=smoothstep(-.7,.9,dot(normal,normalize(sun)));
          c=tone*mix(vec3(.5,.42,.72),vec3(1.12,1.06,.96),l)+tone*vec3(.2,.1,.02)*smoothstep(.2,-1.2,position.y)*step(part,2.5);
          vec3 q=position; q.xz+=way.yz*(q.y-1.); q.y-=dot(way.yz,position.xz); seen=way.x; vec4 v=viewMatrix*vec4(q*put.w+put.xyz,1.); c=mix(c,haze,.62*smoothstep(150.,1200.,length(v.xyz))); gl_Position=projectionMatrix*v; }`,
      fragmentShader: `varying vec3 c; varying float seen; void main(){ if(seen<.004) discard; gl_FragColor=vec4(c,seen);
        #include <colorspace_fragment>
        }`,
    }));
    this.ways = Array.from({ length: EACH }, (_, i) => { const y = 1 - ((i + 0.5) / EACH) * 2, a = i * 2.39996, k = Math.sqrt(1 - y * y); return new THREE.Vector3(Math.cos(a) * k, y, Math.sin(a) * k); });
    this.sparks = new THREE.Mesh(new THREE.BufferGeometry(), glow);
    this.balloons.frustumCulled = this.sparks.frustumCulled = false;
    this.balloons.visible = this.sparks.visible = false;
    this.root.add(this.balloons, this.sparks);
  }

  /** `still` is for someone who'd rather little moved. */
  update(eye: THREE.Vector3, road: Road, trip: Journey, s: number, time: number, inside: number, still: boolean) {
    const dt = Math.min(Math.max(time - this.was, 0), 0.1);
    this.was = time;
    // They come out of the distance as specks and stay till they've gone by. Whether one's there is settled only where it
    // can't be seen: behind, or too far off to make out.
    const h0 = road.at(s).h, jumped = this.last.distanceTo(eye) > 120, t = still ? 0 : time;
    this.last.copy(eye);
    let n = 0;
    // A tunnel's own walls hide them, all but what's to be seen out of its end
    if (trip.roofed(s - 6) < 0.98) this.spots.forEach((b, i) => {
      const wrap = (v: number, by: number) => ((((v - by + WIDE / 2) % WIDE) + WIDE) % WIDE) - WIDE / 2;
      // Never quite a straight line, each in its own time
      const [p, q] = [i * 2.4, 1 + ((i * 0.37) % 1) * 0.6], sway = (k: number, o: number) => Math.sin(t * 0.21 * q * k + p + o) + 0.5 * Math.sin(t * 0.093 * k + p * 1.7 + o * 2);
      const [x, z] = [wrap(b.x + t * 0.9, eye.x), wrap(b.z + t * 0.4, eye.z)], ahead = x * Math.sin(h0) - z * Math.cos(h0);
      const seen = smooth(-Math.hypot(x, z), -WIDE / 2 + 20, -WIDE / 2 + 220);
      if (jumped || seen < 0.004 || ahead < -30) b.over = trip.much(s + clamp(ahead, 0, WIDE / 2), 'flowers') > 0.3 ? road.y(s + clamp(ahead, 0, 300)) : null;
      if (b.over === null || !seen || ahead < -60) return;
      this.put.setXYZW(n, eye.x + x + sway(1, 0) * 5, b.over + b.up + sway(1.3, 1) * 3.4, eye.z + z + sway(0.8, 2) * 5, b.size);
      this.way.setXYZ(n, seen, Math.cos(t * 0.21 * q + p) * 0.045, Math.cos(t * 0.17 * q + p + 2) * 0.045);
      this.cloths.forEach((a, k) => a.setXYZ(n, b.tones[k]!.r, b.tones[k]!.g, b.tones[k]!.b));
      n++;
    });
    this.balloons.visible = n > 0;
    (this.balloons.geometry as THREE.InstancedBufferGeometry).instanceCount = n;
    if (n) {
      for (const a of [this.put, this.way, ...this.cloths]) a.needsUpdate = true;
      this.haze.value.copy(air.haze.value);
    }

    const [party, night] = [inside > 0.5 ? 0 : trip.much(s + 160, 'festival'), inside > 0.5 ? 0 : trip.much(s + 60, 'star')];
    const { lights, random } = this;
    this.next -= dt;
    const h = road.at(s + 120).h, v = new THREE.Vector3();
    const free = this.bursts.findIndex((b) => !b);
    if (this.next < 0 && free >= 0 && (party > 0.4 || night > 0.4) && !still) {
      const fall = night > party, side = (this.count++ % 2 ? 1 : -1) * (fall ? 20 + random() * 60 : 14 + random() * 74), on = fall ? 240 : 275 + random() * 20;
      this.bursts[free] = { at: new THREE.Vector3(eye.x + Math.sin(h) * on + Math.cos(h) * side, eye.y + (fall ? 95 : 62) + random() * 48, eye.z - Math.cos(h) * on + Math.sin(h) * side), since: 0, size: fall ? 0 : 25 + random() * 19, colors: FIRES[Math.floor(random() * FIRES.length)]!, long: fall ? 0.9 : 2.3 };
      this.next = fall ? 1.6 + random() * 2.4 : 0.45 + random() * 0.6;
    }
    this.bursts.forEach((b, i) => {
      if (!b) return;
      b.since += dt;
      const t = b.since / b.long;
      if (t >= 1) return void (this.bursts[i] = null);
      if (!b.size) {
        for (let q = 0; q < 14; q++) lights.disc(v.set(b.at.x + (b.since * 95 - q * 2.1) * Math.cos(h) * (i % 2 ? 1 : -1), b.at.y - b.since * 52 + q * 1.15, b.at.z), 3.2 - q * 0.19, '#e8f0ff', 0.95 * (1 - q / 14) * Math.sin(t * Math.PI));
        return;
      }
      const out = 1 - Math.exp(-3.4 * b.since), fade = smooth(-t, -1, -0.45);
      lights.disc(b.at, b.size * 3.4, b.colors[1], 0.32 * (1 - t) ** 2);
      for (const [q, way] of this.ways.entries()) for (const [k, dim] of [[1, 1], [0.86, 0.5]] as const) lights.disc(v.copy(way).multiplyScalar(b.size * out * k * (q % 3 ? 1 : 0.62)).add(b.at).setY(b.at.y + way.y * b.size * out * k * (q % 3 ? 1 : 0.62) - 5 * b.since * b.since), clamp(b.size * 0.13, 3, 6) * (0.6 + 0.4 * fade), b.colors[q % 3 ? 1 : 0], 1.25 * dim * fade);
    });
    this.sparks.visible = lights.any;
    if (lights.any) lights.fill(this.sparks.geometry, 3 * (EACH * 2 + 1));
  }
}
