import * as THREE from 'three';
import { known, palette, things } from './kit';

/** Land is made on another thread, and comes over as plain arrays. What every stretch shares, like the shape of a
 * leaf, is made on both sides in the same order and called by its number. */
type List = readonly [array: THREE.TypedArray, size: number, whole: boolean];
export type Role = 'fine' | 'plain' | 'always' | 'thin';
export type Piece = {
  material: number;
  shape: number | { lists: Record<string, List>; index: Uint16Array | Uint32Array | null };
  /** Its triangles by where they lie: the first, how many, and the ball that holds them. */
  cells?: Float32Array;
  /** For crowns: what differs from one to the next. */
  each?: Record<string, List>;
  matrix?: number[];
  matrices?: Float32Array;
  colors?: Float32Array;
  count: number;
  ball: [number, number, number, number];
  role?: Role;
};

const STILL = new THREE.Matrix4();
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
    let shape: Piece['shape'], cells: Float32Array | undefined, paints: number | undefined;
    if (id !== undefined) shape = id;
    else {
      const lists: Record<string, List> = {};
      for (const [name, a] of Object.entries(g.attributes)) {
        const list = a.array as THREE.TypedArray;
        // Directions and colours fit in a byte each
        lists[name] = name === 'normal' ? [move(bytes(list, 127, true)), 4, true] : name === 'color' ? [move(bytes(list, 255, false)), 4, true] : [move(list.slice()), a.itemSize, false];
      }
      const material = o.material as THREE.Material;
      const { paint, order } = material.userData as { paint?: { brush: number; double: boolean }; order?: number };
      const pooled = !many && (!material.transparent || order !== undefined) && role(o) !== 'always' && o.matrixWorld.equals(STILL);
      if (pooled && paint) {
        // Its colour and its brushwork go into its corners
        const tone = (material as THREE.MeshToonMaterial).color.toArray();
        const list = (lists.color?.[0] as Uint8Array) ?? move(new Uint8Array(g.attributes.position!.count * 4).fill(255));
        for (let i = 0; i < list.length; i += 4) {
          for (let k = 0; k < 3; k++) list[i + k] = Math.round(list[i + k]! * tone[k]!);
          list[i + 3] = Math.round(paint.brush * 255);
        }
        lists.color = [list, 4, true];
        delete lists.uv;
        paints = known.get(palette[paint.double ? 1 : 0]!)!;
      }
      const index = !g.index ? (pooled ? Uint32Array.from({ length: g.attributes.position!.count }, (_, i) => i) : null) : (g.attributes.position!.count < 65536 ? new Uint16Array(g.index.array) : new Uint32Array(g.index.array));
      // Lights reach out from where they are
      const size = g.attributes.look as THREE.BufferAttribute | undefined;
      let spare = 0;
      for (let i = 0; i < (size?.count ?? 0); i++) spare = Math.max(spare, size!.getX(i) * 0.71);
      if (index && pooled) cells = move(sorted(g.attributes.position!.array as THREE.TypedArray, index, spare));
      shape = { lists, index: index && move(index) };
    }
    const each = crown && Object.fromEntries(['plant', 'turn', 'dark', 'body', 'lit'].map((name) => [name, [move(g.attributes[name]!.array as THREE.TypedArray), g.attributes[name]!.itemSize, false] as const]));
    pieces.push({
      material: paints ?? known.get(o.material as THREE.Material)!, shape, cells, each,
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

const CELL = 16;

/** Puts the triangles of what's near together side by side, so what's out of view can be left out. */
function sorted(at: THREE.TypedArray, index: Uint16Array | Uint32Array, spare: number) {
  const cells = new Map<string, number[]>();
  for (let i = 0; i < index.length; i += 3) {
    const [a, b, c] = [index[i]! * 3, index[i + 1]! * 3, index[i + 2]! * 3];
    const key = `${Math.floor((at[a]! + at[b]! + at[c]!) / 3 / CELL)},${Math.floor((at[a + 2]! + at[b + 2]! + at[c + 2]!) / 3 / CELL)}`;
    const cell = cells.get(key);
    if (cell) cell.push(i);
    else cells.set(key, [i]);
  }
  const was = index.slice();
  const out: number[] = [];
  let to = 0;
  const [box, v, ball] = [new THREE.Box3(), new THREE.Vector3(), new THREE.Sphere()];
  for (const cell of cells.values()) {
    const start = to;
    box.makeEmpty();
    for (const i of cell) for (let k = 0; k < 3; k++) {
      const p = (index[to++] = was[i + k]!) * 3;
      box.expandByPoint(v.set(at[p]!, at[p + 1]!, at[p + 2]!));
    }
    box.getBoundingSphere(ball);
    out.push(start, to - start, ball.center.x, ball.center.y, ball.center.z, ball.radius + spare);
  }
  return new Float32Array(out);
}

const attribute = ([array, size, whole]: List) => new THREE.BufferAttribute(array, size, whole);

/** A mesh of its own, for whatever isn't drawn together with others: see crowd.ts and slab.ts. */
export function unpack(p: Piece) {
  const material = things[p.material] as THREE.Material;
  const ball = new THREE.Sphere(new THREE.Vector3(p.ball[0], p.ball[1], p.ball[2]), p.ball[3]);
  let g: THREE.BufferGeometry;
  let own = true;
  if (typeof p.shape === 'number') {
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
    if (own) g.dispose();
  };
  return mesh;
}
