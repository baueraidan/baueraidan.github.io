import * as THREE from 'three';
import { FADE, THIN, things } from './kit';
import type { Piece } from './pack';
import { FINE, Slabs, type Lump } from './slab';
import { CHUNK } from '../journey';

/** How far the eye can go before what's in view is looked at again, and how far it can turn. */
const ROAM = 5;
const TURN = 0.045;

/** Some of one kind of thing, planted together. */
type Bunch = {
  crowd: Crowd;
  count: number;
  /** Where each is and how far it reaches. */
  spots: Float32Array;
  ball: Piece['ball'];
  /** Sixteen numbers for each: where it stands, or for crowns what differs from one to the next. */
  each: Float32Array;
  colors?: Float32Array;
  far: number;
};
/** The eye's place and what it takes in, with some to spare. */
export type Eye = { x: Float32Array; at: THREE.Vector3; wide: number; tall: number; slantX: number; slantY: number };

/** Whether a ball could be in view before the eye's next looked through. */
export function seen({ x: m, wide, tall, slantX, slantY }: Eye, x: number, y: number, z: number, r: number) {
  r += ROAM;
  const deep = -(m[2]! * x + m[6]! * y + m[10]! * z + m[14]!);
  if (deep < -r || deep > FADE[1] + r) return false;
  return Math.abs(m[0]! * x + m[4]! * y + m[8]! * z + m[12]!) - deep * wide < r * slantX && Math.abs(m[1]! * x + m[5]! * y + m[9]! * z + m[13]!) - deep * tall < r * slantY;
}

/** Everything there is of one shape, made of one thing. */
class Crowd {
  readonly bunches: Bunch[] = [];
  /** What's near, and what's far enough off to be melting. */
  private meshes: THREE.Mesh[] = [];
  private room = 0;
  private ranks: THREE.InstancedBufferAttribute[] = [];
  readonly reach: number;
  readonly middle = new THREE.Vector3();

  constructor(private root: THREE.Group, private shape: THREE.BufferGeometry, private material: THREE.Material, private crown: boolean, private tinted: boolean, private share: { value: number }) {
    if (crown) {
      const { middle, info } = shape.attributes as Record<string, THREE.BufferAttribute>;
      let most = 0;
      for (let i = 0; i < middle!.count; i++) most = Math.max(most, Math.hypot(middle!.getX(i), middle!.getY(i), middle!.getZ(i)) + info!.getX(i) * 2.1);
      this.reach = most + 0.3;
    } else {
      if (!shape.boundingSphere) shape.computeBoundingSphere();
      this.middle.copy(shape.boundingSphere!.center);
      this.reach = shape.boundingSphere!.radius + (material.userData.thin ? 0.4 : 0);
    }
  }

  /** Room for so many. */
  private make(room: number) {
    this.drop();
    this.room = room;
    const { far } = this.material.userData as { far?: THREE.Material };
    for (const material of far ? [this.material, far] : [this.material]) {
      const g = this.crown ? new THREE.InstancedBufferGeometry() : new THREE.BufferGeometry();
      for (const [name, a] of Object.entries(this.shape.attributes)) g.setAttribute(name, a);
      g.setIndex(this.shape.index);
      let mesh: THREE.Mesh;
      if (this.crown) {
        const each = new THREE.InstancedInterleavedBuffer(new Float32Array(room * 16), 16).setUsage(THREE.DynamicDrawUsage) as THREE.InstancedInterleavedBuffer;
        let at = 0;
        for (const [name, size] of EACH) {
          g.setAttribute(name, new THREE.InterleavedBufferAttribute(each, size, at));
          at += size;
        }
        mesh = new THREE.Mesh(g, material);
      } else {
        const many = new THREE.InstancedMesh(g, material, 0);
        many.instanceMatrix = new THREE.InstancedBufferAttribute(new Float32Array(room * 16), 16).setUsage(THREE.DynamicDrawUsage) as THREE.InstancedBufferAttribute;
        if (this.tinted) many.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(room * 3), 3).setUsage(THREE.DynamicDrawUsage) as THREE.InstancedBufferAttribute;
        if (this.material.userData.thin) g.setAttribute('rank', new THREE.InstancedBufferAttribute(new Float32Array(room), 1).setUsage(THREE.DynamicDrawUsage));
        mesh = many;
      }
      mesh.frustumCulled = mesh.matrixAutoUpdate = false;
      this.meshes.push(mesh);
      this.root.add(mesh);
    }
  }

  private drop() {
    for (const mesh of this.meshes) {
      mesh.removeFromParent();
      if (mesh instanceof THREE.InstancedMesh) mesh.dispose();
      // The shape is everyone's, so it outlives this.
      for (const name of Object.keys(this.shape.attributes)) mesh.geometry.deleteAttribute(name);
      mesh.geometry.setIndex(null);
      mesh.geometry.dispose();
    }
    this.meshes = [];
  }

  /** Picks out what can be seen. */
  look(eye: Eye) {
    const { x: m, at } = eye;
    let most = 0;
    for (const b of this.bunches) most += b.count;
    if (most > this.room) this.make(Math.ceil(most * 1.4));
    const { meshes } = this;
    const melts = meshes.length > 1;
    const thin = (this.material.userData.thin as number | undefined) ?? 0;
    const lists = meshes.map((o) => (o instanceof THREE.InstancedMesh ? o.instanceMatrix.array : (o.geometry.attributes.plant as THREE.InterleavedBufferAttribute).data.array) as Float32Array);
    const tints = meshes.map((o) => (o as THREE.InstancedMesh).instanceColor?.array as Float32Array | undefined);
    const ranks = meshes.map((o) => o.geometry.attributes.rank?.array as Float32Array | undefined);
    const n = [0, 0];
    // Nearest first, so what's behind needn't be painted
    for (const b of this.bunches) b.far = Math.hypot(b.ball[0] - at.x, b.ball[2] - at.z);
    this.bunches.sort((a, b) => a.far - b.far);
    for (const { ball, spots, each, colors, count } of this.bunches) {
      if (!seen(eye, ball[0], ball[1], ball[2], ball[3])) continue;
      for (let i = 0; i < count; i++) {
        const [x, y, z] = [spots[i * 4]!, spots[i * 4 + 1]!, spots[i * 4 + 2]!];
        if (!seen(eye, x, y, z, spots[i * 4 + 3]!)) continue;
        const r = spots[i * 4 + 3]! + ROAM;
        const far = Math.hypot(x - at.x, y - at.y, z - at.z);
        if (far - r > FADE[1]) continue;
        // The later ones have shrunk away by here
        if (thin && -(m[2]! * x + m[6]! * y + m[10]! * z + m[14]!) - r > THIN[1] + (THIN[0] - THIN[1]) * Math.sqrt(i / thin)) continue;
        const k = melts && far + r > FADE[0] ? 1 : 0;
        const to = n[k]!++;
        const list = lists[k]!;
        for (let j = 0, a = to * 16, c = i * 16; j < 16; j++) list[a + j] = each[c + j]!;
        const tint = tints[k];
        if (tint && colors) for (let j = 0; j < 3; j++) tint[to * 3 + j] = colors[i * 3 + j]!;
        const rank = ranks[k];
        if (rank) rank[to] = i;
      }
    }
    meshes.forEach((mesh, k) => {
      const count = n[k]!;
      mesh.visible = count > 0;
      if (!count) return;
      const { geometry: g } = mesh;
      const send = (a: THREE.BufferAttribute | THREE.InterleavedBuffer, size: number) => {
        a.clearUpdateRanges();
        a.addUpdateRange(0, count * size);
        a.needsUpdate = true;
      };
      if (mesh instanceof THREE.InstancedMesh) {
        mesh.count = count;
        send(mesh.instanceMatrix, 16);
        if (mesh.instanceColor) send(mesh.instanceColor, 3);
        if (g.attributes.rank) send(g.attributes.rank as THREE.BufferAttribute, 1);
      } else {
        (g as THREE.InstancedBufferGeometry).instanceCount = count;
        send((g.attributes.plant as THREE.InterleavedBufferAttribute).data, 16);
        g.setDrawRange(0, Math.ceil((g.index!.count / 6) * this.share.value) * 6);
      }
    });
  }
}

const EACH = [['plant', 4], ['turn', 3], ['dark', 3], ['body', 3], ['lit', 3]] as const;

/** Whatever's planted many times over, all of a kind drawn at once, and only what's in view. */
export class Crowds {
  readonly root = new THREE.Group();
  readonly slabs = new Slabs();
  /** How many of every tree's leaves to draw. */
  readonly share = { value: 1 };
  private all = new Map<string, Crowd>();
  private from = new THREE.Matrix4();
  private open = 0;
  private stale = true;
  private step = 0;
  private eye: Eye = { x: new Float32Array(16), at: new THREE.Vector3(), wide: 1, tall: 1, slantX: 1, slantY: 1 };

  constructor() {
    this.root.matrixAutoUpdate = false;
    this.root.add(this.slabs.root);
  }

  /** Makes ready a bunch, to be shown later. */
  bunch(p: Piece): Bunch {
    const { count } = p;
    const key = [p.shape, p.material, !!p.colors].join();
    let crowd = this.all.get(key);
    if (!crowd) this.all.set(key, (crowd = new Crowd(this.root, things[p.shape as number] as THREE.BufferGeometry, things[p.material] as THREE.Material, !!p.each, !!p.colors, this.share)));
    const spots = new Float32Array(count * 4);
    let each = p.matrices!;
    if (p.each) {
      each = new Float32Array(count * 16);
      let at = 0;
      for (const [name, size] of EACH) {
        const [list] = p.each[name]!;
        for (let i = 0; i < count; i++) for (let k = 0; k < size; k++) each[i * 16 + at + k] = list[i * size + k]!;
        at += size;
      }
    }
    const { x, y, z } = crowd.middle;
    for (let i = 0, o = 0; i < count; i++, o += 16) {
      const m = each;
      if (p.each) spots.set([m[o]!, m[o + 1]!, m[o + 2]!, m[o + 3]! * crowd.reach], i * 4);
      else {
        const size = Math.sqrt(Math.max(m[o]! ** 2 + m[o + 1]! ** 2 + m[o + 2]! ** 2, m[o + 4]! ** 2 + m[o + 5]! ** 2 + m[o + 6]! ** 2, m[o + 8]! ** 2 + m[o + 9]! ** 2 + m[o + 10]! ** 2));
        spots.set([m[o]! * x + m[o + 4]! * y + m[o + 8]! * z + m[o + 12]!, m[o + 1]! * x + m[o + 5]! * y + m[o + 9]! * z + m[o + 13]!, m[o + 2]! * x + m[o + 6]! * y + m[o + 10]! * z + m[o + 14]!, size * crowd.reach], i * 4);
      }
    }
    return { crowd, count, spots, each, colors: p.colors, ball: p.ball, far: 0 };
  }

  add(b: Bunch | Lump) {
    if ('crowd' in b) b.crowd.bunches.push(b);
    this.stale = true;
  }

  remove(b: Bunch | Lump) {
    if ('slab' in b) b.slab.remove(b);
    else b.crowd.bunches.splice(b.crowd.bunches.indexOf(b), 1);
    this.stale = true;
  }

  /** Looks again at what's in view from `s`, if the eye has moved enough or there's something new. */
  update(camera: THREE.PerspectiveCamera, s: number) {
    const { from, eye } = this;
    const [a, b] = [from.elements, camera.matrixWorld.elements];
    const tall = Math.tan((camera.fov * Math.PI) / 360);
    const moved = Math.hypot(a[12]! - b[12]!, a[13]! - b[13]!, a[14]! - b[14]!);
    const turned = Math.max(Math.hypot(a[8]! - b[8]!, a[9]! - b[9]!, a[10]! - b[10]!), Math.hypot(a[4]! - b[4]!, a[5]! - b[5]!, a[6]! - b[6]!));
    if (!this.stale && moved < ROAM * 0.95 && turned < TURN && Math.abs(tall - this.open) * Math.max(camera.aspect, 1) < TURN * 0.5 && Math.floor((s + FINE) / CHUNK) === this.step) return;
    this.step = Math.floor((s + FINE) / CHUNK);
    this.stale = false;
    from.copy(camera.matrixWorld);
    this.open = tall;
    eye.x.set(camera.matrixWorldInverse.elements);
    eye.at.setFromMatrixPosition(camera.matrixWorld);
    eye.tall = tall + TURN * 2.2 * (1 + tall * tall);
    eye.wide = tall * camera.aspect + TURN * 2.2 * (1 + (tall * camera.aspect) ** 2);
    eye.slantX = Math.hypot(1, eye.wide);
    eye.slantY = Math.hypot(1, eye.tall);
    for (const crowd of this.all.values()) crowd.look(eye);
    this.slabs.look(eye, s);
  }
}
export type { Bunch };
