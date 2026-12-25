import * as THREE from 'three';
import { known, things } from './kit';

/** Land is made on another thread, and comes over as plain arrays. What every stretch shares, like the shape of a
 * leaf, is made on both sides in the same order and called by its number. */
type List = readonly [array: THREE.TypedArray, size: number, whole: boolean];
export type Role = 'fine' | 'plain' | 'always' | 'thin';
export type Piece = {
  material: number;
  shape: number | { lists: Record<string, List>; index: Uint16Array | Uint32Array | null };
  /** For crowns: what differs from one to the next. */
  each?: Record<string, List>;
  matrix?: number[];
  matrices?: Float32Array;
  colors?: Float32Array;
  count: number;
  ball: [number, number, number, number];
  role?: Role;
};

const bytes = (a: THREE.TypedArray, scale: number, signed: boolean) => {
  const n = a.length / 3;
  const out = signed ? new Int8Array(n * 4) : new Uint8Array(n * 4).fill(255);
  for (let i = 0; i < n; i++) for (let k = 0; k < 3; k++) out[i * 4 + k] = Math.round(Math.min(Math.max(a[i * 3 + k]!, signed ? -1 : 0), 1) * scale);
  return out;
};

export function pack(group: THREE.Group, role: (o: THREE.Object3D) => Role | undefined) {
  const pieces: Piece[] = [];
  const moved = new Set<ArrayBufferLike>();
  const move = <A extends THREE.TypedArray>(a: A) => (moved.add(a.buffer), a);
  group.updateMatrixWorld(true);
  group.traverse((o) => {
    if (!(o instanceof THREE.Mesh)) return;
    const g = o.geometry as THREE.BufferGeometry;
    const crown = o.userData.template as THREE.BufferGeometry | undefined;
    const id = known.get(crown ?? g);
    const many = o instanceof THREE.InstancedMesh;
    if (many) o.computeBoundingSphere();
    else if (!g.boundingSphere) g.computeBoundingSphere();
    const ball = many ? o.boundingSphere! : g.boundingSphere!;
    let shape: Piece['shape'];
    if (id !== undefined) shape = id;
    else {
      const lists: Record<string, List> = {};
      for (const [name, a] of Object.entries(g.attributes)) {
        const list = a.array as THREE.TypedArray;
        // Directions and colours fit in a byte each
        lists[name] = name === 'normal' ? [move(bytes(list, 127, true)), 4, true] : name === 'color' ? [move(bytes(list, 255, false)), 4, true] : [move(list.slice()), a.itemSize, false];
      }
      const index = g.index && (g.attributes.position!.count < 65536 ? new Uint16Array(g.index.array) : new Uint32Array(g.index.array));
      shape = { lists, index: index && move(index) };
    }
    const each = crown && Object.fromEntries(['plant', 'turn', 'dark', 'body', 'lit'].map((name) => [name, [move(g.attributes[name]!.array as THREE.TypedArray), g.attributes[name]!.itemSize, false] as const]));
    pieces.push({
      material: known.get(o.material as THREE.Material)!, shape, each,
      matrix: many || crown ? undefined : o.matrixWorld.toArray(),
      matrices: many ? move((o.instanceMatrix.array as Float32Array).slice(0, o.count * 16)) : undefined,
      colors: many && o.instanceColor ? move((o.instanceColor.array as Float32Array).slice(0, o.count * 3)) : undefined,
      count: many ? o.count : crown ? (g as THREE.InstancedBufferGeometry).instanceCount : 1,
      ball: [ball.center.x, ball.center.y, ball.center.z, ball.radius],
      role: role(o),
    });
  });
  return { pieces, moved: [...moved] as ArrayBuffer[] };
}

const attribute = ([array, size, whole]: List) => new THREE.BufferAttribute(array, size, whole);

export function unpack(p: Piece) {
  const material = things[p.material] as THREE.Material;
  const ball = new THREE.Sphere(new THREE.Vector3(p.ball[0], p.ball[1], p.ball[2]), p.ball[3]);
  let g: THREE.BufferGeometry;
  let own = true;
  if (p.each) {
    const crown = new THREE.InstancedBufferGeometry();
    const template = things[p.shape as number] as THREE.BufferGeometry;
    for (const [name, a] of Object.entries(template.attributes)) crown.setAttribute(name, a);
    crown.setIndex(template.index);
    crown.instanceCount = p.count;
    for (const [name, [array, size]] of Object.entries(p.each)) crown.setAttribute(name, new THREE.InstancedBufferAttribute(array, size));
    g = crown;
  } else if (typeof p.shape === 'number') {
    g = things[p.shape] as THREE.BufferGeometry;
    own = false;
  } else {
    g = new THREE.BufferGeometry();
    for (const [name, list] of Object.entries(p.shape.lists)) g.setAttribute(name, attribute(list));
    if (p.shape.index) g.setIndex(new THREE.BufferAttribute(p.shape.index, 1));
  }
  let mesh: THREE.Mesh;
  if (p.matrices) {
    const many = new THREE.InstancedMesh(g, material, 0);
    many.instanceMatrix = new THREE.InstancedBufferAttribute(p.matrices, 16);
    if (p.colors) many.instanceColor = new THREE.InstancedBufferAttribute(p.colors, 3);
    many.count = p.count;
    many.boundingSphere = ball;
    mesh = many;
  } else {
    mesh = new THREE.Mesh(g, material);
    if (own) g.boundingSphere = ball;
    if (p.matrix) mesh.matrix.fromArray(p.matrix);
  }
  mesh.matrixAutoUpdate = false;
  mesh.userData = { role: p.role, all: p.count, own: material };
  mesh.userData.free = () => {
    if (mesh instanceof THREE.InstancedMesh) mesh.dispose();
    if (!own) return;
    // The template's lists are everyone's, so they outlive this.
    if (p.each) {
      for (const name of Object.keys((things[p.shape as number] as THREE.BufferGeometry).attributes)) g.deleteAttribute(name);
      g.setIndex(null);
    }
    g.dispose();
  };
  return mesh;
}
