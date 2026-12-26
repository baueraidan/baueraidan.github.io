import * as THREE from 'three';
import { seen, type Eye } from './crowd';
import { FADE, things } from './kit';
import type { Piece } from './pack';

/** Some land in a slab: where its corners and its triangles are kept, and the triangles by where they lie. */
export type Lump = { slab: Slab; corners: Gap; triangles: Gap; cells: Float32Array; ball: Piece['ball']; role?: Piece['role']; from: number };
type Gap = { at: number; size: number };

/** A length of memory, given out and taken back. */
class Store {
  gaps: Gap[];
  constructor(public size: number) {
    this.gaps = [{ at: 0, size }];
  }
  take(size: number): Gap | null {
    const i = this.gaps.findIndex((g) => g.size >= size);
    if (i < 0) return null;
    const gap = this.gaps[i]!;
    const got = { at: gap.at, size };
    gap.at += size;
    gap.size -= size;
    if (!gap.size) this.gaps.splice(i, 1);
    return got;
  }
  give({ at, size }: Gap) {
    if (!size) return;
    let i = this.gaps.findIndex((g) => g.at > at);
    if (i < 0) i = this.gaps.length;
    this.gaps.splice(i, 0, { at, size });
    for (const k of [i, i - 1]) {
      const [a, b] = [this.gaps[k], this.gaps[k + 1]];
      if (!a || !b || a.at + a.size !== b.at) continue;
      a.size += b.size;
      this.gaps.splice(k + 1, 1);
    }
  }
  grow(size: number) {
    this.give({ at: this.size, size: size - this.size });
    this.size = size;
  }
}

/** The runs of triangles one mesh draws. */
class Runs {
  starts = new Int32Array(64);
  counts = new Int32Array(64);
  n = 0;
  add(at: number, count: number) {
    const last = this.n - 1;
    if (last >= 0 && this.starts[last]! + this.counts[last]! * 4 === at * 4) return void (this.counts[last]! += count);
    if (this.n === this.starts.length) for (const k of ['starts', 'counts'] as const) {
      const more = new Int32Array(this.n * 2);
      more.set(this[k]);
      this[k] = more;
    }
    this.starts[this.n] = at * 4;
    this.counts[this.n++] = count;
  }
}

/** The most of either there is to a slab. The graphics look through the whole of a list whenever any of it changes,
 * so one for everything would hold up a frame each time there's new land. */
const MOST = { corners: 18000, triangles: 54000 };

/** Land that's made of one thing, kept together so it can be drawn in one go. */
class Slab {
  readonly lumps: Lump[] = [];
  private shape: THREE.BufferGeometry | null = null;
  private corners = new Store(0);
  private triangles = new Store(0);
  private meshes: { mesh: THREE.Mesh; runs: Runs }[] = [];

  /** `whole` if it's sure to fill up, so there's no growing it bit by bit. */
  constructor(root: THREE.Group, material: THREE.Material, private whole: boolean) {
    const { far } = material.userData as { far?: THREE.Material };
    for (const m of far ? [material, far] : [material]) {
      const mesh = new THREE.Mesh(new THREE.BufferGeometry(), m);
      const runs = new Runs();
      mesh.frustumCulled = mesh.matrixAutoUpdate = mesh.visible = false;
      // Of what can be seen through: water under everything, and light over it
      mesh.renderOrder = (material.userData.order as number | undefined) ?? 0;
      // The first of them is drawn the usual way. The rest follow while everything's still set up for it.
      mesh.onBeforeRender = () => this.shape!.setDrawRange(runs.starts[0]! / 4, runs.counts[0]!);
      mesh.onAfterRender = (renderer) => {
        if (runs.n < 2) return;
        const gl = renderer.getContext() as WebGL2RenderingContext;
        const many = renderer.extensions.get('WEBGL_multi_draw') as { multiDrawElementsWEBGL(...a: unknown[]): void } | null;
        let count = 0;
        for (let i = 1; i < runs.n; i++) count += runs.counts[i]!;
        if (many) many.multiDrawElementsWEBGL(gl.TRIANGLES, runs.counts, 1, gl.UNSIGNED_INT, runs.starts, 1, runs.n - 1);
        else for (let i = 1; i < runs.n; i++) gl.drawElements(gl.TRIANGLES, runs.counts[i]!, gl.UNSIGNED_INT, runs.starts[i]!);
        renderer.info.render.triangles += count / 3;
      };
      this.meshes.push({ mesh, runs });
      root.add(mesh);
    }
  }

  /** Makes room, keeping what's there. */
  private widen(lists: Record<string, readonly [THREE.TypedArray, number, boolean]>, corners: number, triangles: number) {
    const old = this.shape;
    const g = new THREE.BufferGeometry();
    for (const [name, [list, size, whole]] of Object.entries(lists)) {
      const more = new (list.constructor as Float32ArrayConstructor)(corners * size);
      const was = old?.attributes[name];
      if (was) more.set(was.array);
      g.setAttribute(name, new THREE.BufferAttribute(more, size, whole).setUsage(THREE.DynamicDrawUsage));
    }
    const index = new Uint32Array(triangles);
    if (old) index.set(old.index!.array);
    g.setIndex(new THREE.BufferAttribute(index, 1).setUsage(THREE.DynamicDrawUsage));
    g.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 1);
    old?.dispose();
    this.corners.grow(corners);
    this.triangles.grow(triangles);
    this.shape = g;
    for (const { mesh } of this.meshes) mesh.geometry = g;
  }

  /** Whether there's room for so many, or could be. */
  fits(corners: number, triangles: number) {
    const room = (store: Store, n: number, most: number) => store.gaps.some((g) => g.size >= n) || store.size + n <= most;
    return !this.shape || (room(this.corners, corners, MOST.corners) && room(this.triangles, triangles, MOST.triangles));
  }

  add(p: Piece, from: number): Lump {
    const { lists, index } = p.shape as Exclude<Piece['shape'], number>;
    const [position, size] = lists.position!;
    const [n, m] = [position.length / size, index!.length];
    let corners = this.corners.take(n);
    let triangles = corners && this.triangles.take(m);
    if (!corners || !triangles) {
      if (corners) this.corners.give(corners);
      const more = (size: number, n: number, most: number) => Math.max(size + n, this.whole ? most : Math.min(most, Math.max(size * 1.6, size + n * 12))) | 0;
      this.widen(lists, more(this.corners.size, n, MOST.corners), more(this.triangles.size, m, MOST.triangles));
      corners = this.corners.take(n)!;
      triangles = this.triangles.take(m)!;
    }
    const g = this.shape!;
    for (const [name, [list, size]] of Object.entries(lists)) {
      const a = g.attributes[name] as THREE.BufferAttribute;
      (a.array as Float32Array).set(list, corners.at * size);
      a.addUpdateRange(corners.at * size, list.length);
      a.needsUpdate = true;
    }
    const to = g.index!.array;
    for (let i = 0; i < m; i++) to[triangles.at + i] = index![i]! + corners.at;
    g.index!.addUpdateRange(triangles.at, m);
    g.index!.needsUpdate = true;
    const lump: Lump = { slab: this, corners, triangles, cells: p.cells!, ball: p.ball, role: p.role, from };
    this.lumps.push(lump);
    return lump;
  }

  remove(l: Lump) {
    const at = this.lumps.indexOf(l);
    if (at < 0) return;
    this.lumps.splice(at, 1);
    this.corners.give(l.corners);
    this.triangles.give(l.triangles);
  }

  look(eye: Eye, s: number) {
    const { at } = eye;
    for (const { runs } of this.meshes) runs.n = 0;
    const far = (b: Lump) => Math.hypot(b.ball[0] - at.x, b.ball[2] - at.z);
    this.lumps.sort((a, b) => far(a) - far(b));
    for (const { ball, cells, triangles, role, from } of this.lumps) {
      if (role && (role === 'fine') !== from - s < FINE) continue;
      if (!seen(eye, ball[0], ball[1], ball[2], ball[3])) continue;
      for (let i = 0; i < cells.length; i += 6) {
        const [x, y, z, r] = [cells[i + 2]!, cells[i + 3]!, cells[i + 4]!, cells[i + 5]!];
        if (!seen(eye, x, y, z, r)) continue;
        const away = Math.hypot(x - at.x, y - at.y, z - at.z);
        if (away - r > FADE[1] + 5) continue;
        this.meshes[this.meshes.length > 1 && away + r > FADE[0] - 5 ? 1 : 0]!.runs.add(triangles.at + cells[i]!, cells[i + 1]!);
      }
    }
    for (const { mesh, runs } of this.meshes) mesh.visible = runs.n > 0;
  }
}

/** Metres ahead at which a wall's stones become a picture of them. */
export const FINE = 42;

export class Slabs {
  readonly root = new THREE.Group();
  private all = new Map<string, Slab[]>();

  constructor() {
    this.root.matrixAutoUpdate = false;
  }

  add(p: Piece, from: number) {
    const key = [p.material, ...Object.keys((p.shape as { lists: object }).lists).sort()].join();
    const { lists, index } = p.shape as Exclude<Piece['shape'], number>;
    const [position, size] = lists.position!;
    let slabs = this.all.get(key);
    if (!slabs) this.all.set(key, (slabs = []));
    let slab = slabs.find((o) => o.fits(position.length / size, index!.length));
    if (!slab) slabs.push((slab = new Slab(this.root, things[p.material] as THREE.Material, slabs.length > 0)));
    return slab.add(p, from);
  }

  look(eye: Eye, s: number) {
    for (const slabs of this.all.values()) for (const slab of slabs) slab.look(eye, s);
  }
}
