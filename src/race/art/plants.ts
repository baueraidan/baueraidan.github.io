import * as THREE from 'three';
import { Kit, MELT, paint, seeded, share, surface, wind } from './kit';

/** Where the sun is: behind the left shoulder, high. */
export const SUN = new THREE.Vector3(0.42, 0.74, 0.52).normalize();
/** How much bigger each clump of leaves is, when there are fewer of them. */
export const fewer = { value: 1 };

export type Tones = readonly [dark: string, body: string, lit: string];
export const MAPLES: readonly Tones[] = [
  ['#8d2226', '#d8372c', '#f9693c'], ['#96301f', '#e65a2a', '#fb9147'], ['#a4481a', '#ee7f28', '#fdb352'], ['#a8690f', '#eda52a', '#fbd86a'], ['#7f2139', '#c43045', '#ee6a56'],
];
export const PINES: readonly Tones[] = [['#1b4a34', '#34714a', '#76a455'], ['#214a40', '#3a6b50', '#86a65c']];
export const BUSHES: readonly Tones[] = [['#3a5a2f', '#68893a', '#a9ac4c'], ['#5a5a2a', '#96933a', '#cfb755']];
export const LEAVES = ['#d8402f', '#e2602f', '#ec8a38', '#edb244', '#b8383f', '#a8532c'];

/** The round masses of leaves that make up a maple, about a unit-sized tree 7 m tall. */
const MASSES = [[0, 5.6, 0, 2.5], [1.9, 4.6, 0.6, 1.9], [-1.9, 4.7, -0.5, 2], [0.3, 4.5, 1.9, 1.8], [-0.4, 4.4, -1.9, 1.9], [0.9, 6.9, -0.4, 1.6], [-1.1, 6.5, 0.7, 1.5]] as const;

type Card = { p: THREE.Vector3; n: THREE.Vector3; size: number; shade: number; spin: number };

function maple(random: () => number, count: number, size: number): Card[] {
  return MASSES.flatMap(([x, y, z, r]) => Array.from({ length: Math.round(count * r * 0.5) }, () => {
    const n = new THREE.Vector3(random() * 2 - 1, random() * 2 - 0.75, random() * 2 - 1).normalize();
    // Thinning out past the edge, so the crown has no outline
    const reach = 0.62 + random() * 0.42 + random() ** 6 * 0.22;
    const p = new THREE.Vector3(x, y, z).addScaledVector(n, r * reach);
    const whole = new THREE.Vector3(p.x, p.y - 4.8, p.z).normalize();
    return { p, n: n.lerp(whole, 0.6).normalize(), size: size * (0.75 + random() * 0.5) * (reach > 1 ? 0.7 : 1), shade: (0.6 + 0.4 * THREE.MathUtils.smoothstep(p.y, 2.6, 7.4)) * (0.82 + 0.18 * THREE.MathUtils.smoothstep(reach, 0.65, 1)), spin: random() * 7 };
  }));
}
const pine = (random: () => number, count: number, size: number): Card[] => Array.from({ length: count }, (_, i) => {
  const v = (i + random()) / count;
  const [r, a] = [(1 - v) * 2.3 + 0.15, random() * 7];
  const n = new THREE.Vector3(Math.cos(a), 0.45, Math.sin(a)).normalize();
  return { p: new THREE.Vector3(n.x * r, 1.4 + v * 8.6, n.z * r), n, size: size * (1.5 - v * 0.8), shade: 0.6 + v * 0.4, spin: random() * 0.6 - 0.3 };
});
const bush = (random: () => number, count: number, size: number): Card[] => Array.from({ length: count }, () => {
  const n = new THREE.Vector3(random() * 2 - 1, random() * 1.6 - 0.6, random() * 2 - 1).normalize();
  return { p: new THREE.Vector3(n.x * 1.2, n.y * 0.75, n.z * 1.2).multiplyScalar(0.7 + random() * 0.45), n, size: size * (0.7 + random() * 0.5), shade: 0.68 + n.y * 0.3, spin: random() * 7 };
});

/** Many cards as one shape, each still turning to face the camera. */
function template(cards: Card[]) {
  // In no order, so that leaving off the last of them thins it evenly
  const random = seeded(3);
  for (let i = cards.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [cards[i], cards[j]] = [cards[j]!, cards[i]!];
  }
  const g = new THREE.BufferGeometry();
  const [corner, middle, facing, info, index]: number[][] = [[], [], [], [], []];
  cards.forEach(({ p, n, size, shade, spin }, i) => {
    for (const [x, y] of [[-1, -1], [1, -1], [1, 1], [-1, 1]] as const) {
      corner!.push(x, y, 0);
      middle!.push(p.x, p.y, p.z);
      facing!.push(n.x, n.y, n.z);
      info!.push(size, shade, spin);
    }
    index!.push(i * 4, i * 4 + 1, i * 4 + 2, i * 4, i * 4 + 2, i * 4 + 3);
  });
  for (const [name, list] of [['position', corner], ['middle', middle], ['facing', facing], ['info', info]] as const) g.setAttribute(name, new THREE.Float32BufferAttribute(list!, 3));
  g.setIndex(index!);
  return share(g);
}

/** A maple leaf's outline, about 1 across, or just the half to the right of its spine. */
function leaf(g: { moveTo: (x: number, y: number) => void; lineTo: (x: number, y: number) => void }, x: number, y: number, r: number, a: number, half = false) {
  const n = 7;
  for (let i = half ? n : 0; i <= n * 2; i++) {
    const k = (i / (n * 2)) * Math.PI * 1.7 - Math.PI * 0.85;
    const reach = r * (i % 2 ? 1 - Math.abs(k) * 0.19 : 0.46);
    const [px, py] = [x + Math.sin(a + k) * reach, y - Math.cos(a + k) * reach];
    if (i > (half ? n : 0)) g.lineTo(px, py);
    else g.moveTo(px, py);
  }
}

/** A clump of leaves: how light each is in red, which way it's folded in green. Thinner towards the edge. */
function clump() {
  const random = seeded(21);
  const texture = paint(256, (g, w) => {
    for (let i = 0; i < 190; i++) {
      const [a, r] = [random() * 7, (0.1 + 0.9 * Math.sqrt(random())) * w * 0.41];
      const v = Math.round(90 + (i / 190) * 80 + random() * 60);
      const spot = [w / 2 + Math.cos(a) * r, w / 2 + Math.sin(a) * r, w * (0.05 + random() * 0.03) * (1.15 - r / w), random() * 7] as const;
      for (const half of [false, true]) {
        g.fillStyle = `rgb(${v},${half ? 170 : 90},0)`;
        g.beginPath();
        leaf(g, ...spot, half);
        g.closePath();
        g.fill();
      }
    }
  });
  texture.colorSpace = THREE.NoColorSpace;
  return texture;
}

/** A real leaf, about 1 across: folded along its spine, with its tips curling. */
function curled(fold: number, curl: number) {
  const outline: [number, number][] = [];
  const keep = (x: number, y: number) => void outline.push([x, y]);
  leaf({ moveTo: keep, lineTo: keep }, 0, 0, 1, 0);
  const position: number[] = [], index: number[] = [];
  const put = (x: number, y: number) => position.push(x, -y, Math.abs(x) * fold + (x * x + y * y) * curl);
  put(0, 0);
  for (const [x, y] of outline) put(x, y);
  for (let i = 1; i < outline.length; i++) index.push(0, i + 1, i);
  const s = position.length / 3;
  position.push(-0.03, -0.1, 0, 0.03, -0.1, 0, 0.06, -0.85, 0.16);
  index.push(s, s + 2, s + 1);
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(position, 3));
  g.setIndex(index);
  g.computeVertexNormals();
  return g;
}

/** A tuft of real blades, lit from the ground they stand on, and its colour at their feet. */
function tuft(random: () => number, blades: number, joints: number) {
  const position: number[] = [], normal: number[] = [], color: number[] = [], index: number[] = [];
  for (let b = 0; b < blades; b++) {
    const [a, out, lean, h, w] = [random() * 7, random() * 0.6, 0.15 + random() * 0.6, 0.45 + random() * 0.7, 0.045 + random() * 0.035];
    const [x, z] = [Math.cos(a), Math.sin(a)];
    const start = position.length / 3;
    for (let j = 0; j <= joints; j++) {
      const v = j / joints;
      const [r, y, half] = [out + lean * v * v * h, h * v * (1 - 0.22 * lean * v), w * (1 - v * v)];
      for (const s of j === joints ? [0] : [-1, 1]) {
        position.push(x * r - z * half * s, y - 0.06, z * r + x * half * s);
        normal.push(0, 1, 0);
        const k = 0.94 + 0.36 * v * v;
        color.push(k * (1 + v * 0.12), k * (1 + v * 0.05), k * (1 - v * 0.1));
      }
      if (!j) continue;
      const k = start + j * 2;
      if (j === joints) index.push(k - 2, k - 1, k);
      else index.push(k - 2, k - 1, k, k - 1, k + 1, k);
    }
  }
  const g = new THREE.BufferGeometry();
  for (const [name, list] of [['position', position], ['normal', normal], ['color', color]] as const) g.setAttribute(name, new THREE.Float32BufferAttribute(list, 3));
  g.setIndex(index);
  return g;
}

function trunk(sides: number, limbs: boolean) {
  const kit = new Kit();
  const up = new THREE.Vector3(0, 1, 0);
  const [bark, foot] = [new THREE.Color('#75523f'), new THREE.Color('#5f5a33')];
  const limb = (from: THREE.Vector3Tuple, to: THREE.Vector3Tuple, a: number, b: number) => {
    const [p, q] = [new THREE.Vector3(...from), new THREE.Vector3(...to)];
    // The ground's colour creeps up it
    const low = (y: number) => bark.clone().lerp(foot, from[1] < 0 ? THREE.MathUtils.smoothstep(-y, -0.4, 1.2) : 0);
    kit.add(new THREE.CylinderGeometry(b, a, p.distanceTo(q), sides, from[1] < 0 && limbs ? 3 : 1, true), (_, y) => low(y), new THREE.Matrix4().compose(p.clone().lerp(q, 0.5), new THREE.Quaternion().setFromUnitVectors(up, q.clone().sub(p).normalize()), new THREE.Vector3(1, 1, 1)));
  };
  limb([0, -1, 0], [0.15, limbs ? 2.4 : 4.4, 0], 0.42, limbs ? 0.24 : 0.16);
  if (limbs) {
    limb([0.15, 2.3, 0], [1.6, 4.6, 0.5], 0.2, 0.09);
    limb([0.15, 2.2, 0], [-1.6, 4.7, -0.4], 0.2, 0.09);
  }
  if (limbs) limb([0.15, 2.3, 0], [0.1, 5.4, -0.2], 0.22, 0.08);
  return kit.merge();
}

export type Plant = { x: number; y: number; z: number; size: number; turn: number; tones: Tones };

/** How many tufts, and leaves on the ground, there are of each kind to a stretch. */
export const TUFTS = 380;
export const LITTER = 160;

/** Everything that grows, made once and planted many times. */
export function nursery() {
  const random = seeded(5);
  const crowns = {
    near: template(maple(random, 30, 1.05)), mid: template(maple(random, 10, 1.6)), far: template(maple(random, 3.4, 2.5)),
    pine: template(pine(random, 22, 1.5)), bush: template(bush(random, 15, 0.62)),
  };
  const foliage = share(new THREE.ShaderMaterial({
    uniforms: { map: { value: clump() }, sun: { value: SUN }, wind, fewer },
    // Leaves are cut out by coverage, so their edges are soft
    alphaToCoverage: true,
    vertexShader: `
      attribute vec3 middle, facing, info; attribute vec4 plant; attribute float turn; attribute vec3 dark, body, lit;
      uniform float wind, fewer;
      varying vec2 vUv; varying vec3 vDark, vBody, vLit, vFacing; varying float vShade, vPlain, far;
      void main() {
        vUv = position.xy * .5 + .5;
        float st = sin(turn), ct = cos(turn);
        mat3 spin = mat3(ct, 0., -st, 0., 1., 0., st, 0., ct);
        vec3 at = spin * middle * plant.w + plant.xyz;
        at.xz += sin(wind * 1.4 + at.x * .3 + at.z * .2 + middle.y) * .05 * middle.y * .3;
        float a = info.z + sin(wind * 1.3 + middle.x * 3. + plant.x) * .07, s = sin(a), c = cos(a);
        vec4 p = viewMatrix * vec4(at, 1.);
        far = length(p.xyz);
        // Further off, single leaves count for less than the whole
        vPlain = smoothstep(25., 150., -p.z);
        vFacing = (viewMatrix * vec4(spin * facing, 0.)).xyz;
        // Leaves on the far side of the tree are behind the rest, and aren't drawn
        float seen = smoothstep(-.5, -.12, dot(normalize(vFacing), -normalize(p.xyz)));
        p.xy += mat2(c, s, -s, c) * position.xy * info.x * plant.w * seen * fewer;
        vDark = dark; vBody = body; vLit = lit; vShade = info.y;
        gl_Position = projectionMatrix * p;
      }`,
    fragmentShader: `
      uniform sampler2D map; uniform vec3 sun;
      varying vec2 vUv; varying vec3 vDark, vBody, vLit, vFacing; varying float vShade, vPlain, far;
      void main() {
        ${MELT}
        vec4 t = texture2D(map, vUv);
        float cover = clamp((t.a - .5) / max(fwidth(t.a), .001) * .7 + .5, 0., 1.);
        if (cover < .05) discard;
        vec2 q = vUv * 2. - 1.;
        float light = dot(normalize(vFacing + vec3(q * .2, .1)), normalize((viewMatrix * vec4(sun, 0.)).xyz));
        float leaves = ((t.r - .5) * .55 + (t.g - .5) * .55) * (1. - .75 * vPlain);
        float l = light * .8 + leaves + (vShade - .8) * 1.2;
        vec3 color = mix(vDark, vBody, smoothstep(-.8, .12, l));
        color = mix(color, vLit, smoothstep(.12, 1.05, l) * .9);
        color += vBody * vLit * .3 * smoothstep(.1, -.7, light);
        gl_FragColor = vec4(color, cover);
        #include <colorspace_fragment>
      }`,
  }));
  const c = new THREE.Color();
  const wood = surface({ brush: 0.2 });
  const m = new THREE.Matrix4(), q = new THREE.Quaternion(), up = new THREE.Vector3(0, 1, 0);
  const instanced = (shape: THREE.BufferGeometry, material: THREE.Material, list: Plant[]) => {
    const mesh = new THREE.InstancedMesh(shape, material, list.length);
    list.forEach((t, i) => mesh.setMatrixAt(i, m.compose(new THREE.Vector3(t.x, t.y, t.z), q.setFromAxisAngle(up, t.turn), new THREE.Vector3(t.size, t.size, t.size))));
    return mesh;
  };
  const trunks = { near: share(trunk(6, true)), far: share(trunk(3, false)) };

  return {
    crown(kind: keyof typeof crowns, list: Plant[]) {
      const shape = crowns[kind];
      const g = new THREE.InstancedBufferGeometry();
      for (const name of ['position', 'middle', 'facing', 'info']) g.setAttribute(name, shape.attributes[name]!);
      g.setIndex(shape.index);
      g.instanceCount = list.length;
      const fill = (name: string, size: number, get: (p: Plant) => number[]) => g.setAttribute(name, new THREE.InstancedBufferAttribute(new Float32Array(list.flatMap(get)), size));
      fill('plant', 4, (p) => [p.x, p.y, p.z, p.size]);
      fill('turn', 1, (p) => [-p.turn]);
      ['dark', 'body', 'lit'].forEach((name, k) => fill(name, 3, (p) => c.set(p.tones[k]!).toArray()));
      const box = new THREE.Box3();
      for (const p of list) box.expandByPoint(new THREE.Vector3(p.x, p.y, p.z));
      g.boundingSphere = box.getBoundingSphere(new THREE.Sphere());
      g.boundingSphere.radius += 12;
      const mesh = new THREE.Mesh(g, foliage);
      mesh.userData.template = shape;
      return mesh;
    },
    trunks: (kind: keyof typeof trunks, list: Plant[]) => instanced(trunks[kind], wood, list),
    /** Draws only this share of every tree's leaves. */
    thin(share: number) {
      for (const g of Object.values(crowns)) g.setDrawRange(0, Math.ceil((g.index!.count / 6) * share) * 6);
      fewer.value = share ** -0.4;
    },
    tufts: [tuft(random, 6, 2), tuft(random, 5, 2)].map(share),
    grass: surface({ soft: true, brush: 0.1, thin: TUFTS }),
    leaves: [curled(0.35, 0.12), curled(0.6, -0.15), curled(0.15, 0.3)].map(share),
    litter: surface({ vertex: false, double: true, brush: 0, thin: LITTER }),
  };
}
export type Nursery = ReturnType<typeof nursery>;
