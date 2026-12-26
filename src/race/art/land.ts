import * as THREE from 'three';
import type { Road } from '../game';
import { Journey } from '../journey';
import type { Ask, Told } from './builder';
import { Crowds, type Bunch } from './crowd';
import { unpack, type Piece } from './pack';
import type { Lump } from './slab';
import { SOLID, type Spot } from './world';

type Part = { group: THREE.Group; at: Spot; solid?: boolean; shared: (Bunch | Lump)[] };

let worker: Worker | null = null;
let ids = 0;
const lands = new Map<number, Land>();
const ask = (a: Ask) => {
  if (!worker) {
    // The page may have started it already, on the first land
    const start = globalThis.headStart;
    worker = start?.builder ?? new Worker(new URL('./builder.ts', import.meta.url), { type: 'module' });
    worker.onmessage = ({ data }: MessageEvent<Told>) => lands.get(data.id)?.hear(data);
    if (start) {
      for (const told of start.told.splice(0)) lands.get(told.id)?.hear(told);
      if (a.id === 1 && a.seed === start.seed) return;
    }
  }
  worker.postMessage(a);
};

/** Whatever's drawn together, for whichever land is showing. */
export const crowds = new Crowds();

/** The land in sight, as it comes from the other thread. */
export class Land {
  readonly root = new THREE.Group();
  readonly trip: Journey;
  private id = ++ids;
  private parts = new Map<string, Part>();
  private waiting: { key: string; piece: Piece }[] = [];
  private asked = -Infinity;
  private all = false;

  constructor(private road: Road, seed: number) {
    this.trip = new Journey(road, seed);
    this.trip.extend(0);
    lands.set(this.id, this);
    this.root.matrixAutoUpdate = false;
    ask({ id: this.id, seed, s: 0 });
    this.asked = 0;
  }

  /** A place on the road: along it, across it, and above it. The road's right is x, and forwards is -z. */
  place(s: number, d: number, y = 0, out = new THREE.Vector3()) {
    const p = this.road.at(s);
    return out.set(p.x + Math.cos(p.h) * d, this.road.y(s) + y, -(p.z - Math.sin(p.h) * d));
  }

  hear({ gone, all, key, at, pieces }: Told) {
    for (const k of gone ?? []) {
      this.waiting = this.waiting.filter((w) => w.key !== k);
      const part = this.parts.get(k);
      if (part) this.free(part);
      this.parts.delete(k);
    }
    if (all !== undefined) this.all = true;
    if (!key || !at || !pieces) return;
    const group = new THREE.Group();
    group.matrixAutoUpdate = false;
    this.root.add(group);
    this.parts.set(key, { group, at, shared: [] });
    for (const piece of pieces) this.waiting.push({ key, piece });
  }

  /** Puts in a little of what's come, or with `hurry` everything. Says whether all that's in sight is there. The more
   * that's waiting the more goes in: a set number a frame can't keep up with a fast car on a phone that's saving its
   * battery and draws half as many frames, and then the road runs out. */
  update(s: number, hurry: boolean) {
    this.trip.extend(s);
    if (s - this.asked > 5) {
      this.asked = s;
      ask({ id: this.id, s });
      this.sort(s);
    }
    for (let n = hurry ? Infinity : Math.max(3, Math.ceil(this.waiting.length / 8)); n > 0 && this.waiting.length; n--) {
      const { key, piece } = this.waiting.shift()!;
      const part = this.parts.get(key);
      if (!part) continue;
      if (piece.each || (piece.matrices && typeof piece.shape === 'number')) {
        const bunch = crowds.bunch(piece);
        crowds.add(bunch);
        part.shared.push(bunch);
      } else if (piece.cells) {
        const lump = crowds.slabs.add(piece, part.at.from ?? 0);
        crowds.add(lump);
        part.shared.push(lump);
      } else {
        part.group.add(unpack(piece));
        part.solid = undefined;
      }
      if (this.waiting[0]?.key !== key) this.sort(s);
    }
    return this.all && !this.waiting.length;
  }

  /** What's far off melts away; what's near needn't be able to, and is cheaper for it. */
  private sort(s: number) {
    const here = this.road.at(s);
    for (const part of this.parts.values()) {
      const solid = Math.hypot(part.at.x - here.x, part.at.z - here.z) < SOLID;
      if (part.solid === solid) continue;
      part.solid = solid;
      for (const o of part.group.children as THREE.Mesh[]) {
        const own = o.userData.own as THREE.Material;
        o.material = solid && o.userData.role !== 'always' ? own : ((own.userData.far as THREE.Material) ?? own);
      }
    }
  }

  private free({ group, shared }: Part) {
    for (const b of shared) crowds.remove(b);
    group.removeFromParent();
    for (const o of group.children) (o.userData.free as () => void)();
  }

  dispose() {
    ask({ id: this.id, stop: true });
    lands.delete(this.id);
    for (const part of this.parts.values()) this.free(part);
    this.parts.clear();
    this.waiting = [];
    this.root.removeFromParent();
  }
}
