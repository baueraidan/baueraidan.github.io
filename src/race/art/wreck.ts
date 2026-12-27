import * as THREE from 'three';
import { TUNING, type Game, type Vehicle } from '../game';
import { clamp, lerp, smooth } from './kit';
import { DEEP } from './pit';

const G = 17;
const up = new THREE.Vector3(0, 1, 0);

/** Something solid, thrown about. */
export class Body {
  readonly p = new THREE.Vector3();
  readonly v = new THREE.Vector3();
  readonly q = new THREE.Quaternion();
  readonly w = new THREE.Vector3();
  private slow: THREE.Vector3; // how easily it's turned, each way
  private r = new THREE.Vector3();
  private at = new THREE.Vector3();
  private go = new THREE.Vector3();
  private n = new THREE.Vector3();
  private j = new THREE.Vector3();
  private t = new THREE.Vector3();
  private back = new THREE.Quaternion();

  /** `top` is how high its roof is above its middle, as a share of half its height. */
  constructor(readonly half: THREE.Vector3, private top = 0.92) {
    const { x, y, z } = half;
    this.slow = new THREE.Vector3(3 / (y * y + z * z), 3 / (x * x + z * z), 3 / (x * x + y * y)).multiplyScalar(0.8);
  }

  private spin(j: THREE.Vector3, out: THREE.Vector3) {
    return out.copy(j).applyQuaternion(this.back.copy(this.q).invert()).multiply(this.slow).applyQuaternion(this.q);
  }

  /** A blow at a point, `r` from its middle. */
  hit(r: THREE.Vector3, j: THREE.Vector3) {
    this.v.add(j);
    this.w.add(this.spin(this.t.crossVectors(r, j), this.t));
  }

  step(dt: number, floor: (p: THREE.Vector3, n: THREE.Vector3, k: number) => number, struck: (at: THREE.Vector3, how: number) => void) {
    this.v.y -= G * dt;
    this.p.addScaledVector(this.v, dt);
    const w = this.w.length();
    if (w > 1e-4) this.q.premultiply(this.back.setFromAxisAngle(this.t.copy(this.w).divideScalar(w), w * dt)).normalize();
    this.w.multiplyScalar(1 - 0.25 * dt);
    const { r, at, go, n, j } = this;
    for (let i = 0; i < 8; i++) {
      r.set(i & 1 ? 1 : -1, i & 2 ? this.top : -1, i & 4 ? 1 : -1).multiply(this.half).applyQuaternion(this.q);
      at.copy(this.p).add(r);
      // The ground, then whatever's at the sides
      for (let k = 0; k < 2; k++) {
        const deep = floor(at, n, k);
        if (deep <= 0) continue;
        this.p.addScaledVector(n, deep * 0.35);
        go.crossVectors(this.w, r).add(this.v);
        const into = -go.dot(n);
        if (into <= 0) continue;
        const give = 1 + this.t.copy(this.spin(this.t.crossVectors(r, n), this.t)).cross(r).dot(n);
        const push = ((1 + (into > 2.5 ? 0.34 : 0)) * into) / give;
        // And it scrapes along it
        go.addScaledVector(n, into);
        const along = go.length();
        j.copy(n).multiplyScalar(push);
        if (along > 0.01) j.addScaledVector(go, -Math.min(0.72 * push, (along * 0.6) / give) / along);
        this.hit(r, j);
        if (into > 1.2 || along > 5) struck(at, into + along * 0.12);
      }
    }
  }
}

/** The end of a run: the car thrown over and over, and whatever it hit thrown too. */
export class Wreck {
  readonly mine = new Body(new THREE.Vector3(1.0, 0.94, 2.05), 0.68);
  other: { v: Vehicle; body: Body } | null = null;
  t = 0;
  /** Seconds as they're felt: slow at the blow. */
  pace = 1;
  private pit: { from: number; to: number; lo: number; hi: number } | null = null;

  constructor(private game: Game, private place: (s: number, d: number, y: number) => THREE.Vector3, from: THREE.Object3D, private calm: boolean, random: () => number) {
    const { road, s, x, speed } = game;
    const h = road.at(s).h;
    const ahead = new THREE.Vector3(Math.sin(h), 0, -Math.cos(h)), right = new THREE.Vector3(Math.cos(h), 0, Math.sin(h));
    const { mine } = this;
    mine.p.copy(from.position);
    mine.q.copy(from.quaternion);
    const push = (b: Body, along: number, across: number, rise: number) => b.v.copy(ahead).multiplyScalar(along).addScaledVector(right, across).addScaledVector(up, rise);
    // Nose down and over is a turn about the right, forwards; a roll is about the way it's going
    const turn = (b: Body, tip: number, spin: number, roll: number) => b.w.copy(right).multiplyScalar(-tip).addScaledVector(up, -spin).addScaledVector(ahead, roll);
    const some = (a: number, b: number) => a + random() * (b - a);
    const v = game.struck;
    if (game.fell) {
      const b = road.blocks.find((b) => b.kind === 'hole' && Math.abs(b.s - s) <= b.length / 2 + 1);
      if (b) this.pit = { from: b.s - b.length / 2, to: b.s + b.length / 2, lo: b.from, hi: b.to };
      push(mine, Math.min(speed * 0.3, 17), game.vx * 0.3, -2.5);
      turn(mine, some(1.3, 1.9), some(-0.4, 0.4), some(-0.8, 0.8));
    } else if (v) {
      // Off to the side it was already on, and over the top
      const side = Math.sign(x - v.x) || (x > 0 ? -1 : 1);
      const heavy = v.height > 2;
      push(mine, speed * (heavy ? 0.34 : 0.5) * (v.oncoming ? 0.6 : 1), side * some(2, 4.5) - Math.sign(x) * 1.2, some(7, 8.6));
      turn(mine, some(3.4, 5), side * some(1, 2.6), side * some(1.5, 3.4));
      const body = new Body(new THREE.Vector3(v.width / 2, v.height / 2, v.length / 2));
      body.p.copy(place(v.s, v.x, v.y + v.height / 2 + 0.03));
      body.q.setFromEuler(new THREE.Euler(0, -road.at(v.s).h + (v.oncoming ? Math.PI : 0), 0));
      push(body, speed * (heavy ? 0.55 : 0.8) * (v.oncoming ? -0.35 : 1), -side * some(1.5, 3.5), heavy ? 2.4 : some(4, 5.5));
      turn(body, heavy ? -0.5 : some(-2.6, -1.4), -side * some(0.8, 2), -side * (heavy ? 0.9 : some(1, 2.4)));
      this.other = { v, body };
    } else if (game.why !== 'Ran wide') {
      push(mine, speed * 0.48, game.vx * 0.3 - Math.sign(x) * 1, some(7.6, 9));
      turn(mine, some(4.6, 5.8), some(-0.9, 0.9), some(-1.4, 1.4));
    } else {
      // Along the wall and over
      const side = x > 0 ? 1 : -1;
      push(mine, speed * 0.62, -side * some(3.5, 5), some(5.5, 7));
      turn(mine, some(0.4, 1.4), side * some(1.2, 2.4), -side * some(5, 6.5));
    }
  }

  /** How far into something a point is, and which way is out. */
  private floor = (p: THREE.Vector3, n: THREE.Vector3, k: number) => {
    const { road } = this.game;
    const { s, d } = road.near(p.x, -p.z);
    const { pit } = this;
    const y = road.y(s);
    const over = pit && s > pit.from && s < pit.to && d > pit.lo - 0.5 && d < pit.hi + 0.5;
    if (!k) {
      n.copy(up);
      // By the drop it goes on down
      if (over || (pit && p.y < y - 1)) return y - DEEP + 0.35 - p.y;
      return y + 0.02 - p.y;
    }
    const { h } = road.at(s);
    if (pit) {
      if (p.y > y - 0.25) return 0;
      if (s > pit.to - 0.9) return n.set(-Math.sin(h), 0.25, Math.cos(h)).normalize(), Math.min(s - pit.to + 0.9, 1);
      if (s < pit.from + 0.5) return n.set(Math.sin(h), 0.1, -Math.cos(h)).normalize(), Math.min(pit.from + 0.5 - s, 1);
    }
    const [lo, hi] = road.edges(s);
    const side = d < lo - 0.9 ? 1 : d > hi + 0.5 ? -1 : 0;
    if (!side) return 0;
    n.set(Math.cos(h) * side, 0, Math.sin(h) * side);
    return Math.min(side > 0 ? lo - 0.9 - d : d - hi - 0.5, 1);
  };

  step(dt: number, struck: (at: THREE.Vector3, how: number, mine: boolean) => void, loose: Iterable<Body>) {
    // The blow is seen slowly, then it all goes at once
    this.pace = this.calm ? 1 : lerp(0.2, 1, smooth(this.t, 0.16, 0.75));
    this.t += dt;
    const go = dt * this.pace;
    const wheels = [...loose];
    const n = Math.max(Math.ceil(go * 220), 1);
    for (let i = 0; i < n && go; i++) {
      this.mine.step(go / n, this.floor, (at, how) => struck(at, how, true));
      this.other?.body.step(go / n, this.floor, (at, how) => struck(at, how, false));
      for (const w of wheels) w.step(go / n, this.floor, () => {});
    }
    // The rest drive on
    for (const v of this.game.road.traffic) if (v !== this.other?.v && !v.oncoming) v.s += (v.s > this.game.s ? TUNING.speed.start * 0.55 : 0) * go * clamp(1.4 - this.t * 0.3, 0, 1);
    return go;
  }
}
