import { specks } from './ready';
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { baseSpeed, LIMIT, Road, tumble, TUNING, type Coin, type Game, type Vehicle } from '../game';
import { ALOFT, HALLS, type Region } from '../journey';
import { air, light, now } from './air';
import { CAR_LONG, train } from './built';
import { car } from './car';
import { Glows } from './glow';
import { beams, clamp, lerp, paint, seeded, smooth, wind } from './kit';
import { lens } from './lens';
import { FLORA, nursery } from './plants';
import { props } from './props';
import { DEEP } from './pit';
import { Bits } from './bits';
import { Coins } from './coins';
import { Rocks } from './rocks';
import { room } from './room';
import { Shade } from './shade';
import { sky } from './sky';
import { Magic } from './magic';
import { crowds, Land } from './land';
import { Vista } from './vista';
import { Far } from './far';
import { materials } from './world';
import { Body, Wreck } from './wreck';

/** From everything to what an older phone can keep up with. */
const LEVELS = [
  { ratio: 1.5, samples: 4, leaves: 1 },
  // From here down edges are smoothed afterwards: phones are slow to move several samples of everything about.
  { ratio: 1.35, samples: 0, leaves: 0.85 },
  { ratio: 1.2, samples: 0, leaves: 0.7 },
  { ratio: 1.05, samples: 0, leaves: 0.55 },
  { ratio: 0.85, samples: 0, leaves: 0.4 },
] as const;

/** How each boost looks and feels, from none to super: how much wider the view, how long the shutter's open. */
const FEEL = [
  { wide: 0, open: 0, color: '#ffffff', and: '#ffffff' },
  { wide: 11, open: 0.012, color: '#4cc3ff', and: '#b8a8ff' },
  { wide: 13, open: 0.015, color: '#ffa02e', and: '#ff7fae' },
  { wide: 15, open: 0.018, color: '#d765ff', and: '#6fd0ff' },
  { wide: 12, open: 0.014, color: '#6ff0c0', and: '#8fc8ff' },
  { wide: 23, open: 0.028, color: '#ffcf3a', and: '#ff7ad0' },
] as const;
/** The glints off a coin that's worth one, two and three. */
const GLINTS = [['#ffd24a', '#fff0a8', '#ffab2e'], ['#ff8a2a', '#ffe2c4', '#ff5a14'], ['#3fd0ff', '#d8fbff', '#2b8cff']].map((l) => l.map((c) => new THREE.Color(c)));
const COLORS = FEEL.map((f) => [f.color, f.color, f.and, '#fff6dc'].map((c) => new THREE.Color(c)));

const MANY = 520;
const LEAF_COUNT = 90;
const STREAKS = 54;

/** The fastest the wheels are seen to turn, in radians a second. */
const SPIN = 20;

/** Sparks, smoke and dust: soft discs. */
class Puffs {
  readonly points: THREE.Points;
  private at = new Float32Array(MANY * 3);
  private go = new Float32Array(MANY * 3);
  private look = new Float32Array(MANY * 4); // colour and how solid
  private size = new Float32Array(MANY);
  private life = new Float32Array(MANY);
  private long = new Float32Array(MANY).fill(1);
  private grow = new Float32Array(MANY);
  private fall = new Float32Array(MANY);
  private solid = new Float32Array(MANY);
  private next = 0;
  readonly high = { value: 800 };

  constructor() {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(this.at, 3));
    g.setAttribute('look', new THREE.BufferAttribute(this.look, 4));
    g.setAttribute('size', new THREE.BufferAttribute(this.size, 1));
    this.points = new THREE.Points(g, new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      uniforms: { high: this.high },
      vertexShader: 'attribute vec4 look; attribute float size; uniform float high; varying vec4 c; void main(){ c=look; vec4 p=modelViewMatrix*vec4(position,1.); gl_Position=projectionMatrix*p; float near=min(p.z+size*.7,-.4); gl_Position.z=(projectionMatrix[2][2]*near+projectionMatrix[3][2])/-near*gl_Position.w; gl_PointSize=look.a>0. ? size*high*projectionMatrix[1][1]/max(-p.z,.5)*.5 : 0.; }',
      fragmentShader: 'varying vec4 c; void main(){ vec2 q=gl_PointCoord*2.-1.; float d=length(q); gl_FragColor=vec4(c.rgb*(.98+.16*-q.y-.05*q.x), c.a*smoothstep(1.,.25,d));\n#include <colorspace_fragment>\n}',
    }));
    this.points.frustumCulled = false;
  }

  add(p: THREE.Vector3, v: THREE.Vector3, color: THREE.Color, options: { size: number; life: number; grow?: number; fall?: number; solid?: number }) {
    const i = (this.next = (this.next + 1) % MANY);
    p.toArray(this.at, i * 3);
    v.toArray(this.go, i * 3);
    color.toArray(this.look, i * 4);
    this.size[i] = options.size;
    this.life[i] = this.long[i] = options.life;
    this.grow[i] = options.grow ?? 0;
    this.fall[i] = options.fall ?? 0;
    this.solid[i] = options.solid ?? 1;
  }

  /** Drawn only while there are any, or to be got `ready`. */
  step(dt: number, ready: boolean) {
    let any = ready;
    for (let i = 0; i < MANY; i++) {
      if (this.life[i]! <= 0) continue;
      any = true;
      this.life[i]! -= dt;
      this.go[i * 3 + 1]! -= this.fall[i]! * dt;
      for (let k = 0; k < 3; k++) this.at[i * 3 + k]! += this.go[i * 3 + k]! * dt;
      this.size[i]! += this.grow[i]! * dt;
      this.look[i * 4 + 3] = this.solid[i]! * smooth(this.life[i]! / this.long[i]!, 0, 0.7);
    }
    this.points.visible = any;
    if (any) for (const a of Object.values(this.points.geometry.attributes)) (a as THREE.BufferAttribute).needsUpdate = true;
  }

  clear() {
    this.life.fill(0);
    for (let i = 0; i < MANY; i++) this.look[i * 4 + 3] = 0;
  }
}

/** Two beams falling on the road, wider and fainter further off. */
function beam() {
  const map = paint([128, 256], (g, w, h) => {
    const image = g.createImageData(w, h);
    for (let i = 0; i < w * h; i++) {
      const [x, t] = [(i % w) / w - 0.5, 1 - Math.floor(i / w) / h];
      let k = 0;
      for (const c of [-0.09, 0.09]) k += Math.exp(-(((x - c * (0.8 + t * 0.8)) / (0.035 + t * 0.2)) ** 2) * 1.3);
      image.data.set([255, 255, 255, 255 * clamp(k * 0.5 * smooth(t, 0, 0.16) * (1 - t) ** 1.5 * smooth(0.5 - Math.abs(x), 0, 0.1), 0, 1)], i * 4);
    }
    g.putImageData(image, 0, 0);
  });
  const rows = 14;
  const g = new THREE.PlaneGeometry(1, 1, 1, rows - 1);
  const uv = g.attributes.uv!;
  const index: number[] = [];
  for (let i = 0; i < rows; i++) {
    uv.setXY(i * 2, 0, i / (rows - 1)).setXY(i * 2 + 1, 1, i / (rows - 1));
    if (i) index.push(i * 2 - 2, i * 2 - 1, i * 2, i * 2 - 1, i * 2 + 1, i * 2);
  }
  g.setIndex(index);
  const mesh = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ map, color: '#ffe3b0', transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, forceSinglePass: true, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3 }));
  mesh.frustumCulled = false;
  return mesh;
}

export class View {
  readonly renderer: THREE.WebGLRenderer;
  private scene = new THREE.Scene();
  private camera = new THREE.PerspectiveCamera(60, 1, 0.3, 2400);
  private sun = new THREE.DirectionalLight();
  private hemi = new THREE.HemisphereLight();
  private direction = air.sun.value;
  private heavens = sky();
  private vista = new Vista();
  private lens: ReturnType<typeof lens>;
  private grow = nursery();
  private stuff = materials();
  private props = props();
  private world: Land | null = null;
  private spare: { game: Game; world: Land } | null = null;
  private train = train();
  private shine = new THREE.Mesh(new THREE.BufferGeometry(), this.stuff.glow);
  private gleams = new Glows();
  /** What the headlights fall on. */
  private beam: THREE.Mesh;
  private far = new Far(this.stuff.glow);
  private leaf = 0; // the last to change its colour
  private turned = 0; // how far the car's nose is from the road's way
  private mine = car();
  /** The car turns over about its middle. */
  private pivot = new THREE.Group();
  private magic: Magic;
  /** The cars' shadows. The trees' are in the ground's own colour. */
  private shadows = new Shade();
  private bits = new Bits();
  private coins = new Coins();
  private rocks = new Rocks();
  private stopped = 0; // seconds since the end, as they're felt
  private wreck: Wreck | null = null;
  private loose = new Map<number, Body>(); // wheels that have come off
  private stare = new THREE.Vector3(); // what the eye's on
  private was = 0; // the boost before
  private rolls = 1; // which way it turns over
  private sway = 0;
  private swing = 0; // how fast it's swaying
  private gone = 0;
  private traffic = new Map<Vehicle, ReturnType<ReturnType<typeof props>['vehicle']>>();
  private puffs = new Puffs();
  private leaves: THREE.InstancedMesh[] = [];
  private drift: { p: THREE.Vector3; spin: THREE.Vector3; fall: number; size: number }[] = [];
  private streaks: THREE.InstancedMesh;
  private lines: { a: number; r: number; z: number; long: number }[] = [];
  private random = seeded(77);
  private warm = new THREE.Group();
  private begun = false;
  private jolting = 0;
  private time = 0;
  private ended = 0;
  private slide = 0;
  private lean = 0;
  private roll = 0;
  private pitch = 0;
  private wide = 0;
  private push = 0; // how fast it's widening
  private open = 0;
  private lift = 0;
  private side = 0;
  private level = 0;
  private frames = 0;

  constructor(private canvas: HTMLCanvasElement, private still: { matches: boolean }, options: { keep?: boolean; level?: number } = {}) {
    this.renderer = new THREE.WebGLRenderer({ canvas, depth: false, powerPreference: 'high-performance', preserveDrawingBuffer: !!options.keep });
    // A phone's screen is small and sharp enough not to need the most.
    this.level = options.level ?? (matchMedia('(pointer: coarse)').matches ? 1 : 0);
    this.best = this.level;
    this.adapt = options.level === undefined;
    const { renderer, scene, sun } = this;
    renderer.info.autoReset = false;
    scene.environment = room();
    scene.add(crowds.root, sun, sun.target, this.hemi, this.heavens.group, this.vista.root, this.far.root, this.puffs.points, this.train.root);
    this.train.root.visible = false;
    this.shine.frustumCulled = false;
    this.beam = beam();
    scene.add(this.shine, this.beam);

    this.mine.root.position.y = -1;
    this.pivot.rotation.order = 'YXZ';
    this.pivot.add(this.mine.root);
    scene.add(this.pivot);
    this.magic = new Magic(this.random);
    scene.add(this.magic.root);
    scene.add(this.shadows.mesh, this.bits.root, this.coins.root, this.rocks.root);

    const c = new THREE.Color();
    for (const shape of this.grow.leaves) {
      const mesh = new THREE.InstancedMesh(shape, this.grow.litter, LEAF_COUNT / 3);
      for (let i = 0; i < mesh.count; i++) mesh.setColorAt(i, c.set(FLORA.maple.leaves[Math.floor(this.random() * 6)]!));
      // Each its own size, whichever it is
      mesh.geometry = shape.clone().setAttribute('rank', new THREE.InstancedBufferAttribute(Float32Array.from({ length: mesh.count }, (_, i) => i), 1));
      mesh.frustumCulled = false;
      this.leaves.push(mesh);
      scene.add(mesh);
    }
    const r = this.random;
    this.drift = Array.from({ length: LEAF_COUNT }, () => ({ p: new THREE.Vector3(r() * 40, r() * 16, r() * 70), spin: new THREE.Vector3(r() * 3, r() * 3, r() * 3), fall: 0.8 + r() * 1.2, size: 0.1 + r() * 0.1 }));
    this.lines = Array.from({ length: STREAKS }, () => ({ a: (r() < 0.5 ? 0 : Math.PI) + (r() - 0.4) * 1.5, r: 3.6 + r() * 5, z: r() * 70, long: 4 + r() * 9 }));
    this.streaks = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: paint([4, 128], (g, w, h) => { const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#fff0'); f.addColorStop(0.5, '#ffff'); f.addColorStop(1, '#fff0'); g.fillStyle = f; g.fillRect(0, 0, w, h); }), transparent: true, depthWrite: false, side: THREE.DoubleSide, forceSinglePass: true }), STREAKS);
    this.streaks.frustumCulled = false;
    scene.add(this.streaks);

    // One of everything, drawn once out of sight, so nothing has to be got ready mid-run
    const { log, barrier, chevron, narrow, mirror, cone, ramp, vehicle } = this.props;
    const some: THREE.Object3D[] = [log(5, 1, 1), barrier(), chevron(true, 1), chevron(false, 1), narrow(1), mirror(), cone(), ramp()];
    for (let i = 0; i < 60; i++) some.push(vehicle({ meet: i * 3.1, height: i % 4 ? 1.5 : 3.8, width: 1.7, length: 4, haul: i % 7 === 0 } as Vehicle).group);
    for (const o of [...some]) {
      const far = o.clone();
      far.traverse((m) => m instanceof THREE.Mesh && (m.material = (m.material as THREE.Material).userData.far ?? m.material));
      some.push(far);
    }
    this.warm.add(...some, ...specks().children, this.far.balloons.clone());
    this.warm.traverse((o) => ((o.frustumCulled = false), (o.visible = true), o.layers.disableAll()));
    this.warm.position.y = -500;

    this.lens = lens(renderer, scene, this.camera, { from: 75, to: 330 });
    this.resize();
    // All made at once, off to the side, and not each as it's first come across. Checking on them would mean waiting
    renderer.debug.checkShaderErrors = import.meta.env.DEV;
    renderer.setRenderTarget(this.lens.raw);
    renderer.compile(scene, this.camera);
    this.lens.prepare();
    renderer.setRenderTarget(this.lens.raw);
    renderer.compile(this.warm, this.camera, scene);
    renderer.setRenderTarget(null);
    scene.add(this.warm);
    for (const light of [sun, this.hemi]) light.layers.enable(1);
    scene.traverse((o) => 'material' in o && this.cold.push(o as THREE.Mesh));
  }
  /** Whether all there is to draw with has been made: null while it's waited for. */
  private able: boolean | null = false;
  /** Whether it's all been used once, too. Until then a run would falter. */
  ready = false;
  private made = 0;
  /** How much of it there is so far. */
  get progress() {
    return this.made / Math.max(this.renderer.info.programs!.length, 1);
  }

  /** Sees how far the phone's got. Asking can hold everything up, so it's only about the next it hasn't done. */
  private check() {
    const all = this.renderer.info.programs! as unknown as { isReady(): boolean }[];
    while (this.made < all.length && all[this.made]!.isReady()) this.made++;
    return this.made === all.length;
  }

  /** What's not been drawn yet. */
  private cold: THREE.Mesh[] = [];

  /** Has the first go at drawing whatever's been made, out of sight. That takes a phone as long as making it did, so
   * it's not left till the rest is. */
  private heat() {
    const { cold, camera, renderer } = this;
    const ready = ({ material }: THREE.Mesh) => [...((renderer.properties.get(material) as { programs?: Map<string, { isReady(): boolean }> }).programs?.values() ?? [])].every((p) => p.isReady());
    const some: THREE.Mesh[] = [];
    this.cold = cold.filter((o) => some.length > 30 || !ready(o) || !some.push(o));
    if (!some.length) return;
    for (const o of some) o.layers.enable(1);
    camera.layers.set(1);
    renderer.setRenderTarget(this.lens.raw);
    renderer.render(this.scene, camera);
    renderer.setRenderTarget(null);
    camera.layers.set(0);
    for (const o of some) o.layers.disable(1);
  }
  /** Whether the phone has taken the graphics away. */
  get blind() {
    return this.renderer.getContext().isContextLost();
  }
  private adapt: boolean;

  resize() {
    const l = LEVELS[this.level]!;
    const [w, h] = [this.canvas.clientWidth || 1, this.canvas.clientHeight || 1];
    const ratio = Math.min(devicePixelRatio, l.ratio);
    this.renderer.setPixelRatio(ratio);
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h;
    this.lens.resize(w * ratio, h * ratio, l.samples);
    this.vista.resize(h * ratio);
    this.puffs.high.value = this.magic.high.value = h * ratio;
    this.grow.thin(l.leaves);
    this.grow.least.value = l.samples ? 0.05 : 0.5;
    // A phone that's struggling draws fewer of them
    crowds.share.value = this.level < 2 ? 1 : l.leaves;
  }

  jolt(by: number) {
    if (!this.still.matches) this.jolting = Math.max(this.jolting, by);
  }

  /** A coin's been picked up: it's drawn into the car with a glint of its colour. */
  collect(coin: Coin, worth: number) {
    this.coins.take(coin, worth);
    const { random: r, pivot } = this;
    const [p, v] = [new THREE.Vector3(), new THREE.Vector3()];
    const ahead = new THREE.Vector3(0, 0, -1).applyQuaternion(pivot.quaternion).multiplyScalar(50);
    // Glints off either side
    for (let i = 0; i < 7; i++) {
      const side = i % 2 ? 1 : -1;
      p.set(side * (0.95 + r() * 0.2), -0.3 + r() * 0.9, -1.2 + r()).applyMatrix4(pivot.matrixWorld);
      v.set(side * (2.4 + r() * 3), 1 + r() * 2, 0).applyQuaternion(pivot.quaternion).add(ahead);
      this.magic.star(p, v, GLINTS[worth - 1]![i % 3]!, i > 1 ? 0.19 + r() * 0.17 : 0.5 + r() * 0.15, 0.26 + r() * 0.22);
    }
  }

  private scatter(game: Game, dt: number) {
    const { road, s, x, y, over } = game;
    const nose = new THREE.Vector3();
    this.world!.place(s + 0.8, x, y + 1.05, nose);
    this.coins.step(dt, this.time, s, road.coins, (s, d, y, out) => this.world!.place(s, d, y, out), (s) => road.at(s).h, (c) => {
      // Gone while another car's passing through, and back once it has
      let size = 1;
      if (!over) for (const v of road.traffic) if (!(v.haul && c.y > clamp((c.s - v.s + v.length / 2) / TUNING.haul.length, 0, 1) * TUNING.haul.height - 0.3) && Math.abs(v.x - c.x) < v.width / 2 + 0.9 && c.y < v.height + 0.3) size = Math.min(size, smooth(Math.abs(v.s - c.s) - v.length / 2, 1, 7));
      return size;
    }, nose, this.camera.quaternion, { worth: game.worth, left: game.boost }, this.still.matches);
    if (!this.ready) this.coins.warm();
  }

  /** Boulders on their way down, with dust off the hill and a burst of it where they land. */
  private topple({ road, s, speed }: Game) {
    const { world, random: r, rocks } = this;
    const [p, v, c] = [new THREE.Vector3(), new THREE.Vector3(), new THREE.Color()];
    const lit = new THREE.Color().setRGB(0.25, 0.25, 0.28).lerp(new THREE.Color(1, 1, 1), clamp(now.sunI / 3.1, 0, 1));
    rocks.step(road.rocks, s, this.stopped, (s, d, y, out) => world!.place(s, d, y, out), (s) => road.at(s).h, (from, x, size, landed) => {
      // Carried along with it a little way
      const { h } = road.at(from), on = new THREE.Vector3(Math.sin(h), 0, -Math.cos(h)).multiplyScalar(speed * (1 - TUNING.rocks.near));
      for (let i = 0; i < (landed ? 24 : 8); i++) {
        const a = r() * Math.PI * 2, out = landed ? size * (0.7 + r() * 0.5) : r() * 1.6;
        world!.place(from + Math.sin(a) * out, x + Math.cos(a) * out, landed ? 0.3 + r() * 0.5 : TUNING.rocks.high + r() * 2, p);
        v.set(Math.cos(a) * 5, 0.6 + r() * 2, Math.sin(a) * 5).multiplyScalar(landed ? 1 : 0.35).addScaledVector(on, landed ? 0.32 : 0.45);
        this.puffs.add(p, v, c.set('#e2d3bb').multiplyScalar(0.88 + r() * 0.16).multiply(lit), { size: 0.9 + r() * 0.9, grow: 2.6, life: 0.3 + r() * 0.2, solid: 0.5 });
      }
      if (landed) this.jolt(0.28);
    });
    if (!this.ready) rocks.warm();
  }

  private lay(game: Game) {
    return new Land(game.road, game.seed);
  }

  /** Starts on the land for a game that isn't being played yet. */
  prepare(game: Game) {
    if (this.spare?.game !== game) this.spare = { game, world: this.lay(game) };
  }

  show(game: Game) {
    this.world?.dispose();
    this.world = this.spare?.game === game ? this.spare.world : this.lay(game);
    this.spare = null;
    this.scene.add(this.world.root);
    this.begun = false;
    for (const { group } of this.traffic.values()) group.removeFromParent();
    this.traffic.clear();
    this.puffs.clear();
    this.magic.clear();
    this.bits.clear();
    this.coins.clear();
    this.rocks.clear();
    this.stopped = 0;
    this.wreck = null;
    this.loose.clear();
    this.mine.reset();
    // Where it settles, so that it starts there
    this.ended = this.slide = this.lean = this.roll = this.pitch = this.push = this.open = this.lift = this.side = this.sway = this.swing = this.gone = this.was = 0;
    this.wide = this.still.matches ? 0.5 : 2;
  }

  /** Whether everything in sight has been made. */
  draw(game: Game, dt: number) {
    this.watch(dt);
    this.time += dt;
    wind.value = this.time;
    const real = dt;
    if (game.over && this.begun) {
      this.ended += dt;
      dt = this.crash(game, dt);
      this.stopped += dt;
    }
    const done = this.world!.update(game.s, !this.begun);
    if (!this.able) {
      if (this.able === null) this.able = this.check() || null;
      else if (done) {
        this.able = null;
        this.renderer.setRenderTarget(this.lens.raw);
        this.renderer.compile(this.scene, this.camera);
        this.renderer.setRenderTarget(null);
      } else this.check();
      this.heat();
      return false;
    }
    this.travel(game);
    this.drive(game, dt);
    this.others(game);
    this.follow(game, real);
    crowds.update(this.camera, game.s);
    this.beyond(game);
    this.air(game, dt);
    this.puffs.step(dt, !this.begun);
    this.scatter(game, dt);
    this.topple(game);
    if (this.begun) this.bits.step(dt, this.camera.position, (p) => this.ground(game, p));
    this.renderer.info.reset();
    this.pivot.updateMatrixWorld();
    // Before the first run, whatever isn't about just now is drawn along with the rest
    const hidden: THREE.Object3D[] = [];
    if (done && !this.ready && !this.begun) this.scene.traverse((o) => void (o.visible || ((o.visible = true), hidden.push(o))));
    // The shutter's open for so long whatever the frame rate.
    this.lens.draw(dt && !this.still.matches && !game.over ? this.open / Math.max(dt, 0.004) : 0, this.still.matches ? 0 : clamp(this.wide / 34, 0, 1) * 0.42 + (this.wreck ? 0.3 * smooth(this.ended, 0, 1) : 0), this.pivot.matrixWorld.clone().invert(), this.wreck ? smooth(this.ended, 0.05, 1.2) * 0.86 : 0, this.wreck && !this.still.matches ? Math.exp(-this.ended * 11) * 0.45 : 0);
    for (const o of hidden) o.visible = false;
    if (done) this.begun = true;
    if (done && !this.ready) {
      // Whatever was left
      if (this.cold.length) this.heat();
      else {
        this.warm.removeFromParent();
        this.ready = true;
        this.frames = 0;
      }
    }
    return done;
  }

  /** Drops to a cheaper level when too many frames come late. It's the late ones that are felt: one in ten hardly
   * shows in the average. If that turns out to be no help, as when a phone is saving its battery and holds everything
   * to half speed, it goes back to looking its best. */
  private watch(dt: number) {
    if (!this.adapt || !dt || !this.begun || document.hidden) return;
    // The first few after a change are always slow
    if (++this.frames < 20) return;
    if (dt > 1 / 45) this.late++;
    const seen = this.frames - 20;
    if (seen < 40 || (this.late < 5 && seen < 150)) return;
    const share = this.late / seen;
    this.frames = 20;
    this.late = 0;
    if (share < 0.035) return;
    this.first ||= share;
    if (this.level < LEVELS.length - 1) this.level++;
    else {
      this.adapt = false;
      if (share > this.first * 0.88) this.level = this.best;
    }
    this.frames = 0;
    this.resize();
  }
  private late = 0;
  /** How many were late to begin with. */
  private first = 0;
  private best = 0;

  /** The light here, and where it falls. */
  private travel({ s, road }: Game) {
    const { trip } = this.world!;
    light(trip.light(s));
    const { sun, hemi } = this;
    sun.color.copy(now.sunC);
    sun.intensity = now.sunI;
    hemi.color.copy(now.hemi[0]!);
    hemi.groundColor.copy(now.hemi[1]!);
    hemi.intensity = now.hemiI;
    this.scene.environmentIntensity = now.env;
    air.inside.value = Math.max(trip.span('tunnel', s - 6, 14), trip.roofed(s - 6));
    // Foam takes on the light
    const { foam } = this.stuff.works;
    (foam as THREE.MeshBasicMaterial).color.setFromVector3(now.water);

    // A train keeping pace, on its way across the valley
    const m = trip.marks.find((m) => m.kind === 'train' && s > m.s - 520 && s < m.s + 260);
    this.train.root.visible = !!m;
    if (!m) return;
    const line = trip.line(m);
    this.train.at(line, clamp(line.leaves + 46 + (s - m.s + 60) * 0.62 + this.ended * 24, 0, line.long - CAR_LONG * 5));
    void road;
  }

  /** What there is past the land, by what's in view and not just what's here. */
  private beyond(game: Game) {
    const { s, road } = game;
    const { trip } = this.world!;
    const ahead = (f: (s: number) => number) => [0, 90, 180, 270].reduce((sum, d) => sum + f(s + d), 0) / 4;
    const sea = ahead((s) => trip.sea(s));
    const { camera } = this, e = camera.matrixWorld.elements;
    // The corners of the view see furthest round, further still as it tips
    const tall = Math.tan((camera.fov * Math.PI) / 360), level = Math.hypot(e[8]!, e[10]!);
    this.heavens.update(sea, this.renderer.getPixelRatio(), Math.atan2(-e[8]!, e[10]!), Math.atan((Math.hypot(tall * camera.aspect, tall * 0.3)) / Math.max(level - tall * Math.abs(e[9]!), 0.2)) + 0.12);
    this.vista.update(this.camera.position, road, trip, s, this.time, sea, ahead((s) => trip.much(s, ...ALOFT)), trip.much(s, 'snow') * (1 - air.inside.value));
    this.far.update(this.camera.position, road, trip, s, this.time, air.inside.value, this.still.matches);

    // Headlights, and everyone's tail lights
    const heads = Math.max(now.heads, air.inside.value * 0.35) * (game.fell ? 0 : 1);
    this.beam.visible = heads > 0.02 && !game.over;
    this.shine.visible = heads > 0.02;
    this.rocks.night = heads;
    const lamp = this.world!.place(s + 2.2, game.x, game.y + 0.8, new THREE.Vector3()), { h } = road.at(s + 2.2);
    beams.lampAt.value.set(lamp.x, lamp.y, lamp.z, this.beam.visible ? 2.3 * heads : 0);
    beams.lampTo.value.set(Math.sin(h), -Math.cos(h));
    if (!this.shine.visible) return;
    const p = this.beam.geometry.attributes.position as THREE.BufferAttribute;
    const v = new THREE.Vector3();
    for (let i = 0; i < p.count; i++) {
      const [x, z] = [(i % 2) - 0.5, Math.floor(i / 2) / (p.count / 2 - 1)];
      const [at, d] = [s + 2 + z * 45, game.x + x * 17];
      // Down into a hole, not across it
      const gone = road.blocks.some((b) => b.kind === 'hole' && Math.abs(b.s - at) < b.length / 2 && d > b.from && d < b.to);
      this.world!.place(at, d, gone ? -DEEP : 0.11, v);
      p.setXYZ(i, v.x, v.y, v.z);
    }
    p.needsUpdate = true;
    (this.beam.material as THREE.MeshBasicMaterial).opacity = 0.85 * heads * (1 - smooth(game.y, 0, 2.5));
    const { gleams, world } = this;
    if (!game.over) gleams.disc(this.mine.root.localToWorld(v.set(0, 0.83, 2.4)), 2.6, '#ff1e1e', 0.2 * heads);
    for (const c of road.traffic) {
      if (c.s < s - 10 || c.s > s + 300 || c === this.wreck?.other?.v) continue;
      const near = smooth(s + 330 - c.s, 0, 45);
      if (c.oncoming) {
        // Its lights, seen by day too, and what they fall on
        for (const x of [-1, 1]) gleams.disc(world!.place(c.s - c.length / 2 - 0.3, c.x + x * (c.width / 2 - 0.32), c.y + 0.8, v), lerp(1.5, 2.3, heads), '#ffeec8', lerp(0.55, 1, heads) * near);
        gleams.pool((x, y) => world!.place(c.s - 13 + y * 10, c.x + x * 2.4, c.y + 0.1), '#ffe9bd', 0.3 * heads * near);
        continue;
      }
      if (c.haul) {
        for (const x of [-1.38, 1.38]) gleams.disc(world!.place(c.s - 2.75, c.x + x, 0.92, v), 1.8, '#ff2020', lerp(0.35, 0.9, heads) * near);
        continue;
      }
      const back = c.s - c.length / 2 - 0.15, wide = c.width / 2 - 0.3;
      // Ice has them in it
      const wet = c.s < s + 170 ? world!.trip.much(c.s, 'ice') * smooth(s + 170 - c.s, 0, 60) * (1 - air.inside.value) : 0;
      if (wet > 0.02) {
        gleams.pool((x, y) => world!.place(back - 1.5 + y * 1.5, c.x + x * (wide + 0.9), 0.08), '#ff2a24', 0.75 * wet);
        gleams.pool((x, y) => world!.place(back - 1.2 + y * 2.6, c.x + x * (wide + 0.8), 0.08), '#bfe6ff', 0.3 * wet);
      }
      for (const x of [-wide, wide]) gleams.disc(world!.place(back, c.x + x, c.y + 0.82, v), 1.7, '#ff2020', 0.8 * heads * near);
      gleams.pool((x, y) => world!.place(c.s + 14 + y * 11, c.x + x * 3, 0.1), '#ffe9bd', 0.3 * heads * near);
    }
    // Lamps on whatever's in the way, and up the sides of the way over it, or nobody would see them in time
    const sides = (from: number, d: number, { length, width, height }: { length: number; width: number; height: number }) => {
      if (from < s - 14 || from > s + 320) return;
      const near = heads * smooth(s + 340 - from, 0, 60);
      for (const x of [-1, 1]) for (const k of [0.05, 0.5, 0.95]) gleams.disc(world!.place(from + k * length, d + (x * width) / 2, 0.25 + k * height, v), 1.5, '#ffb347', 0.95 * near);
    };
    for (const r of road.ramps) sides(r.s, r.x, TUNING.ramp);
    for (const { car } of road.hauls) sides(car.s - car.length / 2, car.x, TUNING.haul);
    for (const b of road.blocks) {
      if (b.s < s - 14 || b.s > s + 320) continue;
      const near = heads * smooth(s + 340 - b.s, 0, 60);
      const [lo, hi] = [Math.max(b.from, -LIMIT), Math.min(b.to, LIMIT)];
      const n = Math.max(Math.round((hi - lo) / 2.2), 1);
      for (let i = 0; i <= n; i++) gleams.disc(world!.place(b.s - b.length / 2 - 0.4, lo + ((hi - lo) * i) / n, 1, v), 1.6, '#ff7a2a', 0.9 * near);
    }
    // Where a boulder's coming down, brighter as it does
    for (const r of road.rocks) {
      if (r.flat) continue;
      const at = tumble(r, (r.s - s) / baseSpeed(r.s) - this.stopped);
      if (!at || at.s < s - 6 || at.s > s + 300) continue;
      const near = heads * (at.since < 0 ? smooth(at.since, -TUNING.rocks.fall, -0.3) : 1);
      gleams.pool((x, y) => world!.place(at.s + y * r.size * 3.4, (at.since < 0 ? r.land : at.x) + x * r.size * 1.8, 0.1), '#ff7a2a', 1.3 * near);
    }
    gleams.fill(this.shine.geometry, 320);
  }

  private region(s: number): Region {
    const { a, b, t } = this.world!.trip.region(s);
    return this.random() < t ? b : a;
  }

  private drive(game: Game, dt: number) {
    const { road, s, x } = game;
    const { pivot, mine } = this;
    const ease = (rate: number) => 1 - Math.exp(-rate * dt);
    const drifting = game.drifting;
    // It leans into the bend as the bend tightens, and straightens as it opens out
    const into = drifting ? drifting.dir * (0.1 + (0.2 + game.tier * 0.05) * Road.ease(drifting, s + 0.15 * game.speed)) : 0;
    this.slide = lerp(this.slide, into, ease(drifting ? 4.5 : 3.6));
    // It throws its weight about: the body swings after the wheels and past them, then settles
    this.gone = lerp(this.gone, game.vx, ease(16));
    this.swing += ((game.vx - this.sway) * 190 - this.swing * 13) * Math.min(dt, 1 / 40);
    this.sway += this.swing * Math.min(dt, 1 / 40);
    const turn = Math.atan2(this.gone, game.speed) * 1.35 + (this.sway - this.gone) * 0.006;
    this.turned = turn;
    this.lean = clamp(this.sway * 0.0105, -0.2, 0.2) + this.slide * 0.17;

    // Its nose follows the ground, or its path through the air
    const slope = Math.atan((road.y(s + 2) - road.y(s - 2)) / 4);
    const up = game.ramp ? game.climb : game.y > 0 ? lerp(0.24, -0.16, game.flight) : 0;
    this.pitch = lerp(this.pitch, up, ease(game.ramp ? 18 : 9));
    // A kickflip: right over sideways, slow to start and to finish, so it lands flat
    const over = game.flip && game.y > 0 && !game.ramp ? smooth(game.flight, 0.05, 0.88) * Math.PI * 2 * this.rolls : 0;
    if (game.roll) this.rolls = -game.roll;
    else if (game.ramp) this.rolls = (Math.abs(game.vx) > 1 ? game.vx : -game.x) > 0 ? -1 : 1;

    if (this.wreck) {
      pivot.position.copy(this.wreck.mine.p);
      pivot.quaternion.copy(this.wreck.mine.q);
      pivot.updateMatrixWorld();
      this.magic.step(dt, pivot, new THREE.Vector3(), 0, false, COLORS[0]!, 0);
      const [out, at, m] = [mine.root.matrixWorld.clone().invert(), new THREE.Vector3(1, 1, 1), new THREE.Matrix4()];
      for (const [i, wheel] of this.loose) m.compose(wheel.p, wheel.q, at.setScalar(1)).premultiply(out).decompose(mine.wheels[i]!.position, mine.wheels[i]!.quaternion, at);
      mine.turn();
      return;
    }
    this.world!.place(s, x, 1.03 + game.y, pivot.position);
    pivot.rotation.set(slope + this.pitch, -(road.at(s).h + turn + this.slide), over);
    mine.body.rotation.z = this.lean;
    mine.wheels.forEach((w, i) => {
      if (i < 2) w.rotation.y = -(turn * 1.5 - this.slide * 0.9);
      // Never so fast that the spokes land on one another from frame to frame, which looks like flicker, or going backwards
      w.rotation.x -= SPIN * Math.tanh(game.speed / 0.47 / SPIN) * dt;
    });
    mine.turn();

    const v0 = new THREE.Vector3(Math.sin(road.at(s).h), 0, -Math.cos(road.at(s).h)).multiplyScalar(game.speed);
    pivot.updateMatrixWorld();
    const burst = game.boost > this.was + 0.3 ? 46 : 0;
    this.was = game.boost;
    this.magic.step(dt, pivot, v0, game.boostLevel, game.boostTier === 4, COLORS[game.boostTier + 1]!, burst);

    // Smoke off the back tyres, then sparks in the colour of the boost to come
    if (!dt) return;
    const [p, v, c] = [new THREE.Vector3(), new THREE.Vector3(), new THREE.Color()];
    const r = this.random;
    const { leaves } = FLORA[this.region(s)];
    const tint = new THREE.Color().setFromVector3(now.leaf);
    const forwards = new THREE.Vector3(0, 0, -1).applyAxisAngle(new THREE.Vector3(0, 1, 0), -road.at(s).h);
    // Leaves whipped up behind, more the faster it goes
    if (this.region(s) !== 'ice' && game.y === 0 && r() < dt * (1 - air.inside.value) * (5 + game.speed * 0.12 + game.boostLevel * 16)) {
      mine.root.localToWorld(p.set((r() - 0.5) * 2.4, 0.15, 2));
      v.copy(forwards).multiplyScalar(game.speed * (0.45 + r() * 0.3)).add(new THREE.Vector3((r() - 0.5) * 7, 1.5 + r() * 3.5, (r() - 0.5) * 4));
      this.puffs.add(p, v, c.set(leaves[Math.floor(r() * leaves.length)]!).multiply(tint), { size: 0.1 + r() * 0.1, life: 0.7, fall: 7 });
    }
    if ((drifting || game.scraping > 0) && game.y === 0) for (const side of [-0.88, 0.88]) {
      if (r() < dt * 38) {
        mine.root.localToWorld(p.set(side + (r() - 0.5) * 0.3, 0.16, 1.45));
        v.copy(forwards).multiplyScalar(game.speed * 0.32).add(new THREE.Vector3((r() - 0.5) * 2, 0.7 + r() * 0.9, (r() - 0.5) * 2));
        this.puffs.add(p, v, c.set('#f7efe6').multiplyScalar(0.93 + r() * 0.12), { size: 0.5, grow: 2.4, life: 0.5, solid: 0.6 });
      }
      if (drifting && game.tier && r() < dt * (40 + game.tier * 22)) {
        mine.root.localToWorld(p.set(side, 0.1, 1.5));
        v.copy(forwards).multiplyScalar(game.speed * (0.55 + r() * 0.3)).add(new THREE.Vector3((r() - 0.5) * 5, 1.5 + r() * 4, (r() - 0.5) * 5));
        this.puffs.add(p, v, c.set(FEEL[game.tier]!.color).lerp(new THREE.Color('#fff'), r() * 0.5), { size: 0.13 + r() * 0.12, life: 0.35, fall: 16 });
      }
    }
  }

  private others(game: Game) {
    const { road, s } = game;
    const now = new Set(road.traffic);
    for (const [v, { group }] of this.traffic) if (!now.has(v)) {
      group.removeFromParent();
      this.traffic.delete(v);
    }
    const blink = this.time % 0.44 < 0.27;
    this.shade(game);
    for (const v of road.traffic) {
      if (v.s > s + 330) continue;
      let one = this.traffic.get(v);
      if (!one) {
        one = v.oncoming ? this.props.facing(v) : this.props.vehicle(v);
        one.group.rotation.order = 'YXZ';
        this.traffic.set(v, one);
        this.scene.add(one.group);
      }
      const thrown = this.wreck?.other;
      if (thrown?.v === v) {
        const { p, q, half } = thrown.body;
        one.group.quaternion.copy(q);
        one.group.position.set(0, -half.y, 0).applyQuaternion(q).add(p);
        for (const g of one.signals) g.visible = blink;
        continue;
      }
      this.world!.place(v.s, v.x, v.y + 0.03, one.group.position);
      const lean = Math.atan((road.y(v.s + 2) - road.y(v.s - 2)) / 4);
      // Its own road slants away from this one where they part
      const m = v.oncoming ? road.meet(v.s) : null;
      const slant = m ? Math.atan(road.gap(m, v.s + 1) - road.gap(m, v.s)) : 0;
      one.group.rotation.set(v.oncoming ? -lean : lean, -road.at(v.s).h + (v.oncoming ? Math.PI + slant : 0), 0);
      one.group.scale.setScalar(smooth(s + 330 - v.s, 0, 45) + 0.001);
      // Each glow keeps a size that can be seen from far off
      if (!v.haul) for (const g of one.signals) g.children[1]!.scale.setScalar(Math.max(2.3, (v.s - s + 13) * 0.075));
      // Down on its springs, for whoever's on their way over it. They're between it and the eye by then
      if (v.haul && 'cab' in one && one.cab) one.cab.scale.y = 1 - 0.5 * smooth(s, v.s - v.length / 2 + 2.5, v.s - v.length / 2 + 6.5) * (Math.abs(game.x - v.x) < 2.6 ? 1 : 0);
      one.signals[0].visible = v.signal < 0 && blink;
      one.signals[1].visible = v.signal > 0 && blink;
    }
  }

  private shade(game: Game) {
    const { road, s } = game;
    const { shadows, direction } = this;
    const at = new THREE.Vector3();
    // Out of the sun there's only what's under them
    const strong = clamp(now.sunI / 3.1, 0.3, 1) * 0.66 * (1 - air.inside.value);
    const lean = (s: number) => Math.atan((road.y(s + 2) - road.y(s - 2)) / 4);
    shadows.begin();
    if (!game.over) shadows.add(this.world!.place(s, game.x, 0.05, at), lean(s), -(road.at(s).h + this.turned + this.slide), 0.98, 2.04, 1.52, game.y, 1, direction, strong);
    if (this.wreck) for (const b of [this.wreck.mine, this.wreck.other?.body, ...this.loose.values()]) if (b) this.under(game, b, strong);
    for (const v of road.traffic) if (v.s > s - 15 && v.s < s + 230 && v !== this.wreck?.other?.v) shadows.add(this.world!.place(v.s, v.x, 0.05 + (v.oncoming ? v.y : 0), at), lean(v.s), -road.at(v.s).h, v.width / 2, v.length / 2, v.height, v.oncoming ? 0 : v.y, smooth(s + 230 - v.s, 0, 60), direction, strong);
    shadows.end();
  }

  /** The shadow of something thrown about: as long and as wide as it is from above. */
  private under(game: Game, { p, q, half }: Body, strong: number) {
    const { road } = game;
    const { s, d } = road.near(p.x, -p.z);
    const y = road.y(s);
    if (p.y < y) return;
    const axes = [new THREE.Vector3(1, 0, 0), new THREE.Vector3(0, 1, 0), new THREE.Vector3(0, 0, 1)].map((a) => a.applyQuaternion(q));
    const long = Math.abs(axes[2]!.y) < 0.8 ? axes[2]! : axes[1]!;
    const turn = Math.atan2(long.x, long.z);
    const [sin, cos] = [Math.sin(turn), Math.cos(turn)];
    const reach = (x: number, y: number, z: number) => axes.reduce((sum, a, i) => sum + Math.abs(a.x * x + a.y * y + a.z * z) * half.getComponent(i), 0);
    const tall = reach(0, 1, 0);
    this.shadows.add(this.world!.place(s, d, 0.05), Math.atan((road.y(s + 2) - road.y(s - 2)) / 4) * cos, turn, reach(cos, 0, -sin), reach(sin, 0, cos), Math.min(tall * 2, 1.9), Math.max(p.y - tall - y, 0), 1, this.direction, strong);
  }

  /** The height of what's underfoot: the road, or the bottom of the hole it fell in. */
  private ground({ road, s, fell }: Game, p: THREE.Vector3) {
    const at = road.near(p.x, -p.z).s;
    return road.y(at) - (fell && road.blocks.some((b) => b.kind === 'hole' && Math.abs(b.s - s) < 12 && Math.abs(b.s - at) < b.length / 2) ? DEEP - 0.4 : 0);
  }

  /** The end of a run, thrown about. Gives how much of the time was felt. */
  private crash(game: Game, dt: number) {
    const { bits, puffs, random: r, pivot } = this;
    const [v, c, at] = [new THREE.Vector3(), new THREE.Color(), new THREE.Vector3()];
    const heading = game.road.at(game.s).h;
    const ahead = new THREE.Vector3(Math.sin(heading), 0, -Math.cos(heading));
    const { dirt } = FLORA[this.region(game.s)];
    const lit = new THREE.Color().setRGB(0.25, 0.25, 0.28).lerp(new THREE.Color(1, 1, 1), clamp(now.sunI / 3.1, 0, 1));
    const any = (by: number) => v.set((r() - 0.5) * by, (r() - 0.35) * by, (r() - 0.5) * by);
    const smoke = (p: THREE.Vector3, by: number, size: number, tone: string, life: number, solid = 0.42) => puffs.add(at.copy(p).add(any(1.4)), any(by), c.set(tone).multiplyScalar(0.85 + r() * 0.25).multiply(lit), { size, grow: 2.6 + r() * 2, life: life * (0.7 + r() * 0.6), solid: solid * (0.6 + r() * 0.5) });
    const sparks = (p: THREE.Vector3, n: number, fast: number, along: THREE.Vector3) => {
      const low = this.ground(game, p) + 0.04;
      for (let i = 0; i < n; i++) bits.spark(p, any(fast).add(at.copy(along).multiplyScalar(0.3 + r() * 0.6)), c.set(r() < 0.3 ? '#fff1b8' : r() < 0.6 ? '#ffb13d' : '#ff6a1c'), 0.35 + r() * 0.8, low);
    };
    if (!this.wreck) {
      this.wreck = new Wreck(game, (s, d, y) => this.world!.place(s, d, y), pivot, this.still.matches, r);
      const { mine, other } = this.wreck;
      const front = new THREE.Vector3(0, -0.2, game.fell ? 0 : -2).applyMatrix4(pivot.matrixWorld);
      this.stare.copy(this.camera.position).addScaledVector(ahead, 33).setY(front.y);
      const way = mine.v.clone();
      if (!game.fell) sparks(front, 90, 26, way);
      const wood = game.why === 'Hit a tree', rocks = game.why === 'Hit rocks';
      const tones = game.fell ? [dirt, '#5b5c68', '#74788c'] : rocks ? ['#1c8f97', '#16707c', '#8d8378', '#b0a290', '#20242b'] : wood ? ['#6f4c38', '#a87a52', '#1c8f97', '#7f8a45'] : ['#1c8f97', '#16707c', '#20242b', '#9fc4d4', '#d9e6ea', other ? '#e9e6e2' : '#8d8f94'];
      for (let i = 0; i < 64; i++) bits.chunk(at.copy(front).add(any(1.6)), any(17).add(way.clone().multiplyScalar(0.35 + r() * 0.7)).setY(2 + r() * 10), c.set(tones[Math.floor(r() * tones.length)]!), 0.1 + r() ** 2 * 0.42, r);
      for (let i = 0; i < 22; i++) smoke(front, 9, 0.8, game.fell ? dirt : i % 3 ? '#d3cbc3' : '#8f8b8c', 1.1);
    }
    const { wreck } = this;
    let left = 14; // no more than so much for one frame
    const go = wreck.step(dt, (p, how, mine) => {
      if (left-- <= 0) return;
      const body = mine ? wreck.mine : wreck.other!.body;
      sparks(p, Math.min(Math.ceil(how * 0.45), 7), 6 + how * 0.5, body.v);
      if (how > 5 || r() < 0.12) smoke(p, 2.4, 0.6 + how * 0.04, game.fell ? dirt : '#c9c1b9', 0.9, 0.34);
      if (how < 7) return;
      this.jolt(clamp(how / 16, 0.3, 0.9));
      for (let i = 0; i < 6; i++) bits.chunk(p, any(9).add(at.copy(body.v).multiplyScalar(0.5)).setY(2 + r() * 5), c.set(game.fell ? dirt : r() < 0.5 ? '#1c8f97' : '#24272e'), 0.08 + r() * 0.2, r);
      // A wheel goes
      if (!mine || this.loose.size > 1 || wreck.t < 0.3) return;
      const i = this.mine.wheels.map((w, i) => [this.mine.root.localToWorld(at.copy(w.position)).distanceTo(p), i] as const).filter(([, i]) => !this.loose.has(i)).sort((a, b) => a[0] - b[0])[0]![1];
      const wheel = new Body(new THREE.Vector3(0.15, 0.47, 0.47));
      this.mine.root.localToWorld(wheel.p.copy(this.mine.wheels[i]!.position));
      wheel.q.copy(body.q);
      wheel.v.copy(body.v).multiplyScalar(1.25).add(any(5)).setY(4.5 + r() * 3);
      wheel.w.copy(body.w).multiplyScalar(1.5).add(any(9));
      this.loose.set(i, wheel);
    }, this.loose.values());
    // It smokes where it lies
    if (r() < go * 9 && this.ended < 9) {
      const p = new THREE.Vector3(0, 0.1, -1.7).applyMatrix4(pivot.matrixWorld);
      puffs.add(p.add(any(0.6)), v.set((r() - 0.5) * 0.8 - 0.5, 1.7 + r(), (r() - 0.5) * 0.8), c.set('#5a5a62').multiplyScalar(0.7 + r() * 0.5).multiply(lit), { size: 0.5, grow: 1.1, life: 2.4, solid: 0.42 });
    }
    return go;
  }

  /** The eye draws back and up, still on the wreck. */
  private withdraw(game: Game, dt: number) {
    const { camera, stare, wreck, world } = this;
    const { road } = game;
    const { p } = wreck!.mine;
    const at = road.near(p.x, -p.z);
    const t = this.ended;
    const far = smooth(t, 0.1, 2.6);
    const calm = this.still.matches ? 0.4 : 1;
    // Under a roof it stays low, and in the middle
    const { trip } = world!;
    const roof = Math.max(...[-30, -16, 0].flatMap((o) => [trip.span('tunnel', at.s + o, 10), trip.span('gallery', at.s + o, 10), ...HALLS.map((k) => trip.span(k, at.s + o, 10) * 0.45)]));
    const back = lerp(13, lerp(27, 17, roof), far * calm), high = lerp(5.2, lerp(14.5, 5.6, roof), far * calm);
    // Out over the drop a little, for a better view of it
    const [lo, hi] = road.bounds(at.s - back);
    const to = world!.place(at.s - back, clamp(at.d * 0.5 + (far * 3.4 * calm + Math.sin(t * 0.22) * 1.2 * far) * (1 - roof), lo + 1, hi + 1.5), high);
    camera.position.lerp(to, 1 - Math.exp(-dt * lerp(2, 4.5, smooth(t, 0, 1))));
    stare.lerp(to.copy(p).setY(Math.max(p.y, road.y(at.s) - 1) + 0.6), 1 - Math.exp(-dt * 7));
    this.jolting = Math.max(this.jolting - dt * 1.9, 0);
    const shake = this.still.matches ? 0 : this.jolting ** 2 * 0.5;
    const k = this.time * 40 + t * 30;
    camera.position.x += Math.sin(k * 1.1) * shake * 0.35;
    camera.position.y += Math.sin(k * 1.37 + 2) * shake * 0.35;
    this.wide = lerp(this.wide, 0, 1 - Math.exp(-dt * 2));
    camera.fov = (camera.aspect < 0.8 ? 60 : 50) + this.wide;
    camera.lookAt(stare);
    this.roll = lerp(this.roll, 0, 1 - Math.exp(-dt * 2));
    camera.rotateZ(this.roll + Math.sin(k * 0.9) * shake * 0.03);
    camera.updateProjectionMatrix();
    camera.updateMatrixWorld();
    this.heavens.group.position.set(camera.position.x, 0, camera.position.z);
  }

  private follow(game: Game, dt: number) {
    if (this.wreck) return this.withdraw(game, dt);
    const { camera, world } = this;
    const { road, s } = game;
    const ease = (rate: number) => (dt ? 1 - Math.exp(-rate * dt) : 0);
    const { start, top } = TUNING.speed;
    const pace = clamp((game.speed - start) / (top - start), 0, 1.5);
    const feel = FEEL[game.boost > 0 ? game.boostTier + 1 : 0]!;
    const calm = this.still.matches ? 0.25 : 1;

    // The view springs open with a boost, a little past where it settles, and eases back
    const want = (2 + pace * 9 + feel.wide) * calm;
    const stiff = want > this.wide ? 90 : 14;
    this.push += ((want - this.wide) * stiff - this.push * (want > this.wide ? 11 : 7.5)) * dt;
    this.wide += this.push * dt;
    this.open = lerp(this.open, 0.009 + pace * 0.005 + feel.open, ease(feel.open ? 9 : 3));

    const tall = camera.aspect < 0.8;
    const base = tall ? 60 : 50;
    camera.fov = base + this.wide;
    // Closer as it widens, so the car stays its size and only the world rushes
    const near = Math.tan((base * Math.PI) / 360) / Math.tan((camera.fov * Math.PI) / 360);
    const back = (tall ? 14.2 : 12.4) * lerp(1, near, 0.62);
    this.lift = lerp(this.lift, game.y, ease(7));
    this.side = lerp(this.side, game.x, ease(7.5) || (this.side ? 0 : 1));
    this.jolting = Math.max(this.jolting - dt * 2.6, 0);
    const shake = (this.jolting ** 2 * 0.35 + 0.006 + pace * 0.008 + (feel.open ? 0.014 + feel.open * 0.6 : 0)) * (this.still.matches ? 0 : 1);
    const t = this.time * 34;
    const [jx, jy] = [Math.sin(t * 1.1) * shake, Math.sin(t * 1.37 + 2) * shake];

    // Never in the wall, where a lane is closing or opening behind the car
    const [lo, hi] = road.bounds(s - back);
    world!.place(s - back, clamp(this.side * (tall ? 0.92 : 0.8) - this.slide * (tall ? 0.7 : 1.5), lo + 0.6, hi - 0.6) + jx, 0, camera.position);
    camera.position.y = lerp(road.y(s - back), road.y(s), 0.6) + (tall ? 6 : 5) * lerp(1, near, 0.5) + this.lift * 0.72 + jy;
    const look = world!.place(s + 19, this.side * (tall ? 0.8 : 0.6) + this.slide * (tall ? 1 : 2.2), 0);
    look.y = lerp(road.y(s), road.y(s + 19), 0.8) + (tall ? 1.1 : 1.2) + this.lift * 0.5;
    camera.lookAt(look);
    this.roll = lerp(this.roll, -this.slide * 0.075 + clamp(-this.sway * 0.0026, -0.045, 0.045), ease(6));
    camera.rotateZ(this.roll * calm);
    camera.updateProjectionMatrix();
    camera.updateMatrixWorld();
    this.heavens.group.position.set(camera.position.x, 0, camera.position.z);

    this.sun.target.position.copy(look);
    this.sun.position.copy(look).addScaledVector(this.direction, 100);
  }

  /** Leaves on the wind, all about the camera, and streaks of air past it in a boost. */
  private air(game: Game, dt: number) {
    const m = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), size = new THREE.Vector3(), at = new THREE.Vector3();
    const eye = this.camera.position;
    const wrap = (v: number, n: number) => ((v % n) + n) % n;
    const ahead = new THREE.Vector3(0, 0, -1).applyQuaternion(this.camera.quaternion);
    const each = LEAF_COUNT / 3;
    // There's nothing for them to fall from on the ice
    const some = 1 - smooth(this.world!.trip.much(game.s + 20, 'ice'), 0.1, 0.8);
    this.drift.forEach((l, i) => {
      l.p.x -= dt * (1.4 + Math.sin(this.time * 1.5 + i) * 1.2);
      l.p.y -= dt * l.fall;
      // A box of them goes along with the camera, each leaf staying where it is till it's left behind
      const box = [44, 17, 74] as const;
      at.set(eye.x + ahead.x * 30 + wrap(l.p.x - eye.x, box[0]) - 22, eye.y - 5 + wrap(l.p.y - eye.y, box[1]), eye.z + ahead.z * 30 + wrap(l.p.z - eye.z, box[2]) - 37);
      const t = this.time * 2.4 + i;
      // Never so near as to be a smudge on the glass
      const s = l.size * smooth(at.distanceTo(eye), 3, 7) * 1.25 * some;
      m.compose(at, q.setFromEuler(e.set(l.spin.x * t, l.spin.y * t, l.spin.z)), size.set(s, s, s));
      this.leaves[Math.floor(i / each)]!.setMatrixAt(i % each, m);
    });
    const dry = air.inside.value < 0.5 && some > 0;
    for (const mesh of this.leaves) {
      mesh.instanceMatrix.needsUpdate = true;
      mesh.visible = dry;
    }
    // They turn to what falls here, one at a time
    const { leaves } = FLORA[this.region(game.s + 40)];
    const i = (this.leaf = (this.leaf + 1) % LEAF_COUNT);
    const one = this.leaves[Math.floor(i / each)]!;
    one.setColorAt(i % each, new THREE.Color(leaves[Math.floor(this.random() * leaves.length)]!));
    one.instanceColor!.needsUpdate = true;

    const show = this.still.matches || !game.s ? 0 : Math.max(game.boostLevel * (game.boostTier === 4 ? 1 : 0.7), 0.22 + clamp((game.speed - 52) / 40, 0, 1) * 0.2);
    this.streaks.visible = (show > 0.05 && !game.over) || !this.begun;
    if (!this.streaks.visible) return;
    (this.streaks.material as THREE.MeshBasicMaterial).opacity = 0.5 * show;
    this.lines.forEach((l, i) => {
      l.z = wrap(l.z - dt * game.speed * 2.1, 70);
      at.set(Math.cos(l.a) * l.r, Math.max(Math.abs(Math.sin(l.a)) * l.r - 1.6, -1.6), -l.z + 2).applyMatrix4(this.camera.matrixWorld);
      m.compose(at, q.copy(this.camera.quaternion).multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 0, 1), l.a + Math.PI / 2)), size.set(0.035, 1, l.long * (1 + show)));
      this.streaks.setMatrixAt(i, m);
    });
    this.streaks.instanceMatrix.needsUpdate = true;
  }
}
