import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { Road, TUNING, type Game, type Vehicle } from '../game';
import { car } from './car';
import { clamp, lerp, paint, seeded, smooth, wind } from './kit';
import { lens } from './lens';
import { LEAVES, nursery } from './plants';
import { props } from './props';
import { sky } from './sky';
import { Magic } from './magic';
import { materials, World } from './world';

/** From everything to what an older phone can keep up with. */
const LEVELS = [
  { ratio: 1.75, samples: 4, shadow: 2048 },
  { ratio: 1.5, samples: 2, shadow: 2048 },
  { ratio: 1.25, samples: 2, shadow: 1024 },
  { ratio: 1, samples: 0, shadow: 1024 },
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
const COLORS = FEEL.map((f) => [f.color, f.color, f.and, '#fff6dc'].map((c) => new THREE.Color(c)));

const MANY = 220;
const LEAF_COUNT = 90;
const STREAKS = 54;
const BLOTS = 48;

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
      vertexShader: 'attribute vec4 look; attribute float size; uniform float high; varying vec4 c; void main(){ c=look; vec4 p=modelViewMatrix*vec4(position,1.); gl_Position=projectionMatrix*p; gl_PointSize=look.a>0. ? size*high*projectionMatrix[1][1]/max(-p.z,.5)*.5 : 0.; }',
      fragmentShader: 'varying vec4 c; void main(){ vec2 q=gl_PointCoord*2.-1.; float d=length(q); gl_FragColor=vec4(c.rgb*(1.+.12*-q.y), c.a*smoothstep(1.,.45,d));\n#include <colorspace_fragment>\n}',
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

  step(dt: number) {
    for (let i = 0; i < MANY; i++) {
      if (this.life[i]! <= 0) continue;
      this.life[i]! -= dt;
      this.go[i * 3 + 1]! -= this.fall[i]! * dt;
      for (let k = 0; k < 3; k++) this.at[i * 3 + k]! += this.go[i * 3 + k]! * dt;
      this.size[i]! += this.grow[i]! * dt;
      this.look[i * 4 + 3] = this.solid[i]! * smooth(this.life[i]! / this.long[i]!, 0, 0.7);
    }
    for (const a of Object.values(this.points.geometry.attributes)) (a as THREE.BufferAttribute).needsUpdate = true;
  }

  clear() {
    this.life.fill(0);
    for (let i = 0; i < MANY; i++) this.look[i * 4 + 3] = 0;
  }
}

export class View {
  readonly renderer: THREE.WebGLRenderer;
  private scene = new THREE.Scene();
  private camera = new THREE.PerspectiveCamera(60, 1, 0.3, 2400);
  private sun = new THREE.DirectionalLight('#fff1d2', 3.1);
  private direction = new THREE.Vector3(0.42, 0.74, 0.52).normalize();
  private heavens: THREE.Group;
  private lens: ReturnType<typeof lens>;
  private grow = nursery(this.direction);
  private stuff = materials();
  private props = props();
  private world: World | null = null;
  private spare: { game: Game; world: World } | null = null;
  private mine = car();
  /** The car turns over about its middle. */
  private pivot = new THREE.Group();
  private magic: Magic;
  /** Soft shadows under the cars, so the sun's needn't be cast again every frame. */
  private blots: THREE.InstancedMesh;
  private cast = -Infinity; // where they last were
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
  private slowFor = 0;
  private frames = 0;
  private typical = 1 / 60;

  constructor(private canvas: HTMLCanvasElement, private still: { matches: boolean }, options: { keep?: boolean; level?: number } = {}) {
    this.renderer = new THREE.WebGLRenderer({ canvas, powerPreference: 'high-performance', preserveDrawingBuffer: !!options.keep });
    this.level = options.level ?? 0;
    this.adapt = options.level === undefined;
    const { renderer, scene, sun } = this;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFShadowMap;
    renderer.shadowMap.autoUpdate = false;
    renderer.info.autoReset = false;
    scene.environment = new THREE.PMREMGenerator(renderer).fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environmentIntensity = 0.8;
    sun.castShadow = true;
    Object.assign(sun.shadow.camera, { left: -96, right: 96, top: 96, bottom: -96, near: 10, far: 420 });
    sun.shadow.bias = -0.0008;
    sun.shadow.normalBias = 0.14;
    sun.shadow.radius = 4;
    this.heavens = sky(this.direction);
    scene.add(sun, sun.target, new THREE.HemisphereLight('#a9c8ff', '#b98a92', 1.35), this.heavens, this.puffs.points);

    this.mine.root.position.y = -1;
    this.pivot.rotation.order = 'YXZ';
    this.pivot.add(this.mine.root);
    scene.add(this.pivot);
    this.mine.root.traverse((o) => (o.castShadow = false));
    this.magic = new Magic(this.random);
    scene.add(this.magic.root);
    const blot = paint(64, (g, w) => {
      const image = g.createImageData(w, w);
      for (let i = 0; i < w * w; i++) {
        const [x, y] = [i % w, Math.floor(i / w)].map((v) => Math.max(Math.abs((v + 0.5) / w - 0.5) - 0.17, 0) / 0.31) as [number, number];
        image.data.set([255, 255, 255, 255 * smooth(1 - Math.hypot(x, y), 0, 1)], i * 4);
      }
      g.putImageData(image, 0, 0);
    });
    this.blots = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: blot, color: '#1b2350', transparent: true, opacity: 0.7, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }), BLOTS);
    this.blots.frustumCulled = false;
    scene.add(this.blots);

    const c = new THREE.Color();
    for (const shape of this.grow.leaves) {
      const mesh = new THREE.InstancedMesh(shape, this.grow.litter, LEAF_COUNT / 3);
      for (let i = 0; i < mesh.count; i++) mesh.setColorAt(i, c.set(LEAVES[Math.floor(this.random() * LEAVES.length)]!));
      mesh.frustumCulled = false;
      this.leaves.push(mesh);
      scene.add(mesh);
    }
    const r = this.random;
    this.drift = Array.from({ length: LEAF_COUNT }, () => ({ p: new THREE.Vector3(r() * 40, r() * 16, r() * 70), spin: new THREE.Vector3(r() * 3, r() * 3, r() * 3), fall: 0.8 + r() * 1.2, size: 0.1 + r() * 0.1 }));
    this.lines = Array.from({ length: STREAKS }, () => ({ a: (r() < 0.5 ? 0 : Math.PI) + (r() - 0.4) * 1.5, r: 3.6 + r() * 5, z: r() * 70, long: 4 + r() * 9 }));
    this.streaks = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: paint([4, 128], (g, w, h) => { const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#fff0'); f.addColorStop(0.5, '#ffff'); f.addColorStop(1, '#fff0'); g.fillStyle = f; g.fillRect(0, 0, w, h); }), transparent: true, depthWrite: false, side: THREE.DoubleSide }), STREAKS);
    this.streaks.frustumCulled = false;
    scene.add(this.streaks);

    // One of everything, drawn once out of sight, so nothing has to be got ready mid-run
    const { crater, log, barrier, chevron, narrow, mirror, cone, ramp, vehicle } = this.props;
    const some: THREE.Object3D[] = [crater(4, 9, 1), log(5, 1, 1), barrier(), chevron(true, 1), chevron(false, 1), narrow(1), mirror(), cone(), ramp()];
    for (let i = 0; i < 60; i++) some.push(vehicle({ meet: i * 3.1, height: i % 4 ? 1.5 : 3.8, width: 1.7, length: 4 } as Vehicle).group);
    for (const o of [...some]) {
      const far = o.clone();
      far.traverse((m) => m instanceof THREE.Mesh && (m.material = (m.material as THREE.Material).userData.far ?? m.material));
      some.push(far);
    }
    this.warm.add(...some);
    this.warm.traverse((o) => ((o.frustumCulled = false), (o.visible = true)));
    this.warm.position.y = -500;
    scene.add(this.warm);

    this.lens = lens(renderer, scene, this.camera, { from: 75, to: 330 });
    this.resize();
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
    this.puffs.high.value = this.magic.high.value = h * ratio;
    const { shadow } = this.sun;
    if (shadow.mapSize.x !== l.shadow) {
      shadow.mapSize.set(l.shadow, l.shadow);
      shadow.map?.dispose();
      shadow.map = null;
      this.cast = -Infinity;
    }
  }

  jolt(by: number) {
    if (!this.still.matches) this.jolting = Math.max(this.jolting, by);
  }

  private lay(game: Game) {
    return new World(game.road, this.grow, this.stuff, this.props);
  }

  /** Starts on the land for a game that isn't being played yet. */
  prepare(game: Game) {
    if (this.spare?.game !== game) this.spare = { game, world: this.lay(game) };
    this.spare.world.update(game.s, 2);
  }

  show(game: Game) {
    this.world?.dispose();
    this.world = this.spare?.game === game ? this.spare.world : this.lay(game);
    this.spare = null;
    this.scene.add(this.world.root);
    for (const { group } of this.traffic.values()) group.removeFromParent();
    this.traffic.clear();
    this.puffs.clear();
    this.magic.clear();
    this.cast = -Infinity;
    this.ended = this.slide = this.lean = this.roll = this.pitch = this.wide = this.push = this.open = this.lift = this.side = this.sway = this.swing = this.gone = this.was = 0;
  }

  /** Whether everything in sight has been made. */
  draw(game: Game, dt: number, ms = 5) {
    this.watch(dt);
    this.time += dt;
    wind.value = this.time;
    if (game.over) this.ended += dt;
    const done = this.world!.update(game.s, game.s ? ms : Math.max(ms, 14));
    this.drive(game, dt);
    this.others(game);
    this.follow(game, dt);
    this.air(game, dt);
    this.puffs.step(dt);
    this.renderer.info.reset();
    this.pivot.updateMatrixWorld();
    // The shutter's open for so long whatever the frame rate.
    this.lens.draw(dt && !this.still.matches && !game.over ? this.open / Math.max(dt, 0.004) : 0, this.still.matches ? 0 : clamp(this.wide / 34, 0, 1) * 0.42, this.pivot.matrixWorld.clone().invert());
    this.warm.removeFromParent();
    return done;
  }

  /** Drops to a cheaper level when the frames come too slowly for a while. */
  private watch(dt: number) {
    if (!this.adapt || !dt || document.hidden) return;
    if (++this.frames < 90) return;
    this.typical = lerp(this.typical, dt, 0.05);
    this.slowFor = this.typical > 1 / 48 ? this.slowFor + dt : 0;
    if (this.slowFor < 1.2 || this.level === LEVELS.length - 1) return;
    this.level++;
    this.slowFor = this.frames = 0;
    this.typical = 1 / 60;
    this.resize();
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
    this.lean = clamp(this.sway * 0.0105, -0.2, 0.2) + this.slide * 0.17;

    // Its nose follows the ground, or its path through the air
    const slope = Math.atan((road.y(s + 2) - road.y(s - 2)) / 4);
    const { length, height } = TUNING.ramp;
    const up = game.ramp ? Math.atan(height / length) : game.y > 0 ? lerp(0.24, -0.16, game.flight) : 0;
    this.pitch = lerp(this.pitch, up, ease(game.ramp ? 18 : 9));
    // A kickflip: right over sideways, slow to start and to finish, so it lands flat
    const over = game.flip && game.y > 0 && !game.ramp ? smooth(game.flight, 0.05, 0.88) * Math.PI * 2 * this.rolls : 0;
    if (game.ramp) this.rolls = (Math.abs(game.vx) > 1 ? game.vx : -game.x) > 0 ? -1 : 1;

    let [sink, tumble, spin] = [0, 0, 0];
    if (game.over) {
      const t = this.ended;
      if (game.fell) [sink, tumble] = [Math.min(4.9 * t * t * 1.6, 14), -Math.min(t * 1.5, 1.4)];
      else spin = 0.5 * (1 - Math.exp(-t * 6)) * (x > 0 ? 1 : -1);
    }
    this.world!.place(s, x, 1.03 + game.y - sink, pivot.position);
    pivot.rotation.set(slope + this.pitch + tumble, -(road.at(s).h + turn + this.slide + spin), over);
    mine.body.rotation.z = this.lean;
    mine.wheels.forEach((w, i) => {
      if (i < 2) w.rotation.y = -(turn * 1.5 - this.slide * 0.9);
      if (!game.over) w.rotation.x -= (game.speed * dt) / 0.47;
    });

    const v0 = new THREE.Vector3(Math.sin(road.at(s).h), 0, -Math.cos(road.at(s).h)).multiplyScalar(game.speed);
    pivot.updateMatrixWorld();
    const burst = game.boost > this.was + 0.3 ? 46 : 0;
    this.was = game.boost;
    this.magic.step(dt, pivot, v0, game.over ? 0 : game.boostLevel, game.boostTier === 4, COLORS[game.boostTier + 1]!, burst);

    // Smoke off the back tyres, then sparks in the colour of the boost to come
    if (!dt || game.over && this.ended > 0.5) return;
    const [p, v, c] = [new THREE.Vector3(), new THREE.Vector3(), new THREE.Color()];
    const r = this.random;
    const forwards = new THREE.Vector3(0, 0, -1).applyAxisAngle(new THREE.Vector3(0, 1, 0), -road.at(s).h);
    // Leaves whipped up behind, more the faster it goes
    if (!game.over && game.y === 0 && r() < dt * (5 + game.speed * 0.12 + game.boostLevel * 16)) {
      mine.root.localToWorld(p.set((r() - 0.5) * 2.4, 0.15, 2));
      v.copy(forwards).multiplyScalar(game.speed * (0.45 + r() * 0.3)).add(new THREE.Vector3((r() - 0.5) * 7, 1.5 + r() * 3.5, (r() - 0.5) * 4));
      this.puffs.add(p, v, c.set(LEAVES[Math.floor(r() * LEAVES.length)]!), { size: 0.1 + r() * 0.1, life: 0.7, fall: 7 });
    }
    if ((drifting || game.over || game.scraping > 0) && game.y === 0) for (const side of [-0.88, 0.88]) {
      if (r() < dt * 38) {
        mine.root.localToWorld(p.set(side + (r() - 0.5) * 0.3, 0.16, 1.45));
        v.copy(forwards).multiplyScalar(game.over ? 2 : game.speed * 0.32).add(new THREE.Vector3((r() - 0.5) * 2, 0.7 + r() * 0.9, (r() - 0.5) * 2));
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
        one = this.props.vehicle(v);
        one.group.rotation.order = 'YXZ';
        this.traffic.set(v, one);
        this.scene.add(one.group);
      }
      this.world!.place(v.s, v.x, v.y + 0.03, one.group.position);
      const lean = Math.atan((road.y(v.s + 2) - road.y(v.s - 2)) / 4);
      one.group.rotation.set(lean, -road.at(v.s).h, 0);
      one.group.scale.setScalar(smooth(s + 330 - v.s, 0, 45) + 0.001);
      // Each glow keeps a size that can be seen from far off
      for (const g of one.signals) g.children[1]!.scale.setScalar(Math.max(2.3, (v.s - s + 13) * 0.075));
      one.signals[0].visible = v.signal < 0 && blink;
      one.signals[1].visible = v.signal > 0 && blink;
    }
  }

  private shade(game: Game) {
    const { road, s } = game;
    const m = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), p = new THREE.Vector3(), size = new THREE.Vector3();
    let n = 0;
    const put = (at: number, x: number, up: number, wide: number, long: number, tall: number, turn: number) => {
      if (n >= BLOTS || at < s - 15) return;
      // Cast down the sun's way: the higher it is, the further off
      const { direction: d } = this;
      const off = (up + tall * 0.42) / d.y;
      this.world!.place(at, x, 0.05, p);
      p.x -= d.x * off;
      p.z -= d.z * off * 0.6;
      const lean = Math.atan((road.y(at + 2) - road.y(at - 2)) / 4);
      const spread = 2 + up * 0.1;
      m.compose(p, q.setFromEuler(e.set(lean, -road.at(at).h - turn, 0, 'YXZ')), size.set((wide + tall * 0.25) * spread, 1, long * spread));
      this.blots.setMatrixAt(n++, m);
    };
    if (!game.fell) put(s, game.x, game.y, 1.9, 4.1, 1.8, this.slide);
    for (const v of road.traffic) if (v.s < s + 180) put(v.s, v.x, v.y, v.width, v.length, v.height, 0);
    this.blots.count = n;
    this.blots.instanceMatrix.needsUpdate = true;
  }

  private follow(game: Game, dt: number) {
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
    const [lo, hi] = road.edges(s - back);
    world!.place(s - back, clamp(this.side * (tall ? 0.92 : 0.8) - this.slide * (tall ? 0.7 : 1.5), lo + 0.6, hi - 0.6) + jx, 0, camera.position);
    camera.position.y = lerp(road.y(s - back), road.y(s), 0.6) + (tall ? 6 : 5) * lerp(1, near, 0.5) + this.lift * 0.72 + jy;
    const look = world!.place(s + 19, this.side * (tall ? 0.8 : 0.6) + this.slide * (tall ? 1 : 2.2), 0);
    look.y = lerp(road.y(s), road.y(s + 19), 0.8) + (tall ? 1.1 : 1.2) + this.lift * 0.5;
    camera.lookAt(look);
    this.roll = lerp(this.roll, -this.slide * 0.075 + clamp(-this.sway * 0.0026, -0.045, 0.045), ease(6));
    camera.rotateZ(this.roll * calm);
    camera.updateProjectionMatrix();
    camera.updateMatrixWorld();
    this.heavens.position.set(camera.position.x, 0, camera.position.z);

    // The sun's shadows come along in whole steps, so their edges don't crawl.
    // And only once there's enough new to cast: they lie still on the ground meanwhile.
    const { sun, direction } = this;
    if (Math.abs(s - this.cast) < 9) return;
    this.cast = s;
    this.renderer.shadowMap.needsUpdate = true;
    const middle = world!.place(s + 50, 0);
    const step = 192 / sun.shadow.mapSize.x;
    const [u, w] = [new THREE.Vector3(0, 1, 0).cross(direction).normalize(), new THREE.Vector3()];
    w.crossVectors(direction, u);
    const [a, b] = [middle.dot(u), middle.dot(w)];
    middle.addScaledVector(u, Math.round(a / step) * step - a).addScaledVector(w, Math.round(b / step) * step - b);
    sun.target.position.copy(middle);
    sun.position.copy(middle).addScaledVector(direction, 210);
  }

  /** Leaves on the wind, all about the camera, and streaks of air past it in a boost. */
  private air(game: Game, dt: number) {
    const m = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), size = new THREE.Vector3(), at = new THREE.Vector3();
    const eye = this.camera.position;
    const wrap = (v: number, n: number) => ((v % n) + n) % n;
    const ahead = new THREE.Vector3(0, 0, -1).applyQuaternion(this.camera.quaternion);
    const each = LEAF_COUNT / 3;
    this.drift.forEach((l, i) => {
      l.p.x -= dt * (1.4 + Math.sin(this.time * 1.5 + i) * 1.2);
      l.p.y -= dt * l.fall;
      // A box of them goes along with the camera, each leaf staying where it is till it's left behind
      const box = [44, 17, 74] as const;
      at.set(eye.x + ahead.x * 30 + wrap(l.p.x - eye.x, box[0]) - 22, eye.y - 5 + wrap(l.p.y - eye.y, box[1]), eye.z + ahead.z * 30 + wrap(l.p.z - eye.z, box[2]) - 37);
      const t = this.time * 2.4 + i;
      // Never so near as to be a smudge on the glass
      const s = l.size * smooth(at.distanceTo(eye), 3, 7) * 1.25;
      m.compose(at, q.setFromEuler(e.set(l.spin.x * t, l.spin.y * t, l.spin.z)), size.set(s, s, s));
      this.leaves[Math.floor(i / each)]!.setMatrixAt(i % each, m);
    });
    for (const mesh of this.leaves) mesh.instanceMatrix.needsUpdate = true;

    const show = this.still.matches || !game.s ? 0 : Math.max(game.boostLevel * (game.boostTier === 4 ? 1 : 0.7), 0.22 + clamp((game.speed - 52) / 40, 0, 1) * 0.2);
    this.streaks.visible = (show > 0.05 && !game.over) || !!this.warm.parent;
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
