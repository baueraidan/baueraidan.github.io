import * as THREE from 'three';
import type { Region } from '../journey';
import { air } from './air';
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

/** What grows in each place, and what the ground is made of. `leaf` is the kind of leaf: maple, blossom or bamboo. */
export type Flora = {
  trees: readonly Tones[]; pines: readonly Tones[]; bushes: readonly Tones[]; leaves: readonly string[]; leaf: 0 | 1 | 2;
  /** More pines the lower it is. */
  pinewood: number;
  grass: readonly [string, string]; litter: readonly [string, string]; littered: number; rock: readonly [string, string]; dirt: string;
  /** How much of the wood there would be, if it isn't all of it, how much of the grass, and whether trees line the road. */
  wooded?: number; lush?: number; open?: boolean;
};
const maple: Flora = {
  trees: MAPLES, pines: PINES, bushes: [...BUSHES, ...MAPLES.slice(0, 4)], leaves: LEAVES, leaf: 0, pinewood: 0.62,
  grass: ['#66863a', '#a3a045'], litter: ['#a8602f', '#c98a3a'], littered: 1, rock: ['#7d6d63', '#b8a48a'], dirt: '#a9814f',
};
export const FLORA: Record<Region, Flora> = {
  maple, village: maple, clouds: maple,
  bamboo: {
    ...maple, leaf: 2, trees: [['#2c5a34', '#5f9a48', '#a9c866'], ['#2a5a3e', '#549455', '#9cc474'], ['#3a6432', '#76a648', '#c0d272'], ['#28543a', '#4e8c50', '#90bc6c'], ['#34602f', '#6a9f45', '#b4cc6a']],
    pines: [['#1f5038', '#3f8052', '#7fb060'], ['#245540', '#48885a', '#8cba68']], bushes: [['#2f5a34', '#5c8f45', '#a4c468'], ['#3b6438', '#77a550', '#bccf74']],
    leaves: ['#a9bf58', '#c8cc68', '#7fa648', '#dcd27c'], grass: ['#4c7f3c', '#87a848'], litter: ['#8a8a48', '#b9ac5c'], littered: 0.6, dirt: '#a39a62',
  },
  snow: {
    ...maple, pinewood: 0.3, trees: [['#3c5668', '#7d96a4', '#eef6fc'], ['#345160', '#6f8c98', '#eaf3fa'], ['#4a5c70', '#8c9fb0', '#f4f9fd'], ['#8d2a2e', '#c8453a', '#fbe4e0'], ['#3c5668', '#7d96a4', '#eef6fc']],
    pines: [['#1c4240', '#3a6a62', '#dcebf0'], ['#1f4648', '#40706c', '#e2eff4']], bushes: [['#4a6a78', '#93aab8', '#f2f8fc'], ['#566f70', '#9db0b4', '#f4f9fc']],
    leaves: ['#ffffff', '#f4faff', '#e6f1fb'], littered: 0.15, rock: ['#6b7484', '#9aa6b6'], dirt: '#ffffff',
  },
  cherry: {
    ...maple, leaf: 1, pinewood: 0.7, trees: [['#b8557c', '#f29abb', '#ffd9e6'], ['#c4688c', '#f7b0ca', '#ffe6ee'], ['#a84a74', '#ea88ae', '#ffc8dc'], ['#c27a94', '#f9c3d4', '#fff1f4'], ['#b8557c', '#f4a4c0', '#ffdfe9']],
    pines: [['#1f5a44', '#3f8a5c', '#8cc070'], ['#1f5a44', '#3f8a5c', '#8cc070']], bushes: [['#4a7a3c', '#7fae4c', '#c4d670'], ['#a84a74', '#ea88ae', '#ffc8dc']],
    leaves: ['#ffc8da', '#ffdbe6', '#f7a8c4', '#fff0f4'], grass: ['#5c9a40', '#a0c24e'], litter: ['#f0a8c0', '#ffd0de'], littered: 0.75, dirt: '#e8a4bc',
  },
  bigsur: {
    ...maple, pinewood: 0.5, trees: [['#24483a', '#487450', '#a0a860'], ['#2a4c38', '#527a4c', '#b0ac64'], ['#24483a', '#446e4e', '#98a45e'], ['#30503a', '#5c8050', '#b8b068'], ['#24483a', '#487450', '#a0a860']],
    pines: [['#1c4238', '#386650', '#8c9c5c'], ['#1c4238', '#386650', '#8c9c5c']], bushes: [['#6a7a40', '#a8a858', '#e4d084'], ['#9a5a3a', '#e0903c', '#ffc45c']],
    leaves: ['#e8d49a', '#d8b878', '#f0dcb0'], grass: ['#a89a4c', '#dcc070'], litter: ['#c09a50', '#e4c47c'], littered: 0.4, rock: ['#7c6a64', '#c4a68c'], dirt: '#a39a62',
  },
  torii: {
    ...maple, pinewood: 0.6, trees: [['#3f6a34', '#76a548', '#c4d86a'], MAPLES[1]!, ['#3a6432', '#76a648', '#c0d272'], MAPLES[3]!, ['#4a7038', '#88ad4c', '#d4dc78']],
    bushes: [['#2f5a34', '#5c8f45', '#a4c468'], ['#3b6438', '#77a550', '#bccf74'], ...MAPLES.slice(0, 4)], leaves: ['#ec8a38', '#edb244', '#a9bf58', '#d8402f'],
    grass: ['#558a3c', '#b8c45a'], litter: ['#b8803c', '#dca850'], littered: 0.7, dirt: '#b09058',
  },
  flowers: {
    ...maple, wooded: 0.13, open: true, lush: 0.5, pinewood: 1, trees: [['#3f7a3c', '#6fae48', '#b8dc6a'], ['#3a7440', '#66a64a', '#aed668'], ['#467f3a', '#7cb648', '#c6e06e'], ['#3f7a3c', '#6fae48', '#b8dc6a'], ['#a8558c', '#e08abc', '#ffd0e6']],
    bushes: [['#6a9a3c', '#a4cc5a', '#fff2b0'], ['#7a9a4c', '#e8a0c0', '#fff6fa']], leaves: ['#d8b0ff', '#ffc8e4', '#ffe48a', '#fff4fa'], grass: ['#74a848', '#b8d468'], litter: ['#9ac058', '#d0dc80'], littered: 0.4, dirt: '#c8bc78',
  },
  palm: {
    ...maple, wooded: 0.75, open: true, lush: 0.35, pinewood: 0.9, trees: [['#1f6a44', '#4ca04c', '#b4dc62'], ['#26704a', '#5cae4c', '#c8e068'], ['#2f7a4a', '#5cae4c', '#c0e068'], ['#1c6048', '#3f9454', '#98cc5c'], ['#3a7a3e', '#78b448', '#dce878']],
    bushes: [['#2f7a4a', '#5cae4c', '#c0e068'], ['#26704a', '#4f9f50', '#a8d860'], ['#b8385c', '#f0607c', '#ffb0a8']], leaves: ['#ffd9a0', '#fff0c8', '#ff9ab0', '#c0e068'], grass: ['#5f9c44', '#c0cc5c'], litter: ['#f0cc94', '#ffe4b4'], littered: 1, rock: ['#8a6a5c', '#c8a084'], dirt: '#f4d4a0',
  },
  desert: {
    ...maple, wooded: 0, open: true, lush: 0.12, bushes: [['#7a7a3c', '#b8a850', '#f4d880'], ['#8a5a4c', '#d88a5a', '#ffc890']], leaves: ['#ffc684', '#f0a060', '#ffe0a8'], grass: ['#ec8c4c', '#ffc47e'], litter: ['#f8b070', '#ffd49a'], littered: 0.6, rock: ['#b8482e', '#f0905a'], dirt: '#f0a868',
  },
  festival: { ...maple, open: true, dirt: '#8a7466' },
  neon: { ...maple, wooded: 0, open: true, lush: 0, bushes: [], leaves: ['#ff8ad8', '#6ae0ff', '#ffe08a'], grass: ['#1c1a4c', '#2c2868'], litter: ['#241f58', '#38307c'], rock: ['#5a5298', '#8880c8'], dirt: '#6a64a4' },
  ice: { ...maple, wooded: 0, open: true, lush: 0, bushes: [], leaves: ['#ffffff', '#e8f6ff'], grass: ['#dff2fc', '#ffffff'], litter: ['#cfeaf8', '#f4fbff'], littered: 0.3, rock: ['#3aa4e4', '#a8e4fa'], dirt: '#ffffff' },
  jungle: {
    ...maple, wooded: 0.75, open: true, lush: 1, pinewood: 1, trees: [['#0f5238', '#2f8f45', '#9fd84e'], ['#12583c', '#3a9c48', '#b4e052'], ['#0d4a3c', '#2a8450', '#86cc58'], ['#1a6034', '#4aa63e', '#cbe858'], ['#0f5238', '#268a4c', '#94d45a']],
    bushes: [['#12603a', '#36a04a', '#b0e45a'], ['#0f5440', '#2c9058', '#8ad868'], ['#1c6a34', '#5ab43e', '#d8f060'], ['#a01c4c', '#f0406c', '#ffa090']], leaves: ['#8acc48', '#c8e05a', '#5aa848', '#ff9ac0'],
    grass: ['#1f7038', '#5aa83e'], litter: ['#4a6a34', '#6f8a3c'], littered: 0.6, rock: ['#4c5f50', '#98a884'], dirt: '#6f7a40',
  },
  star: { ...maple, wooded: 0, open: true, lush: 0, bushes: [], leaves: ['#ffffff', '#bfe0ff', '#ffc8ee'], grass: ['#3a3490', '#7a62c8'], litter: ['#4a3fa4', '#9a80e0'], rock: ['#4a3fa4', '#a890f0'], dirt: '#8a78d8' },
  islands: {
    ...maple, wooded: 0, open: true, lush: 0.9, leaf: 1, trees: [['#b8557c', '#f29abb', '#ffd9e6'], ['#c4688c', '#f7b0ca', '#ffe6ee'], ['#a84a74', '#ea88ae', '#ffc8dc'], ['#4a8a44', '#7cbc50', '#c0e070'], ['#b8557c', '#f4a4c0', '#ffdfe9']],
    bushes: [['#4a8a44', '#7cbc50', '#c0e070'], ['#a84a74', '#ea88ae', '#ffc8dc']], leaves: ['#ffc8da', '#ffdbe6', '#f7a8c4', '#fff0f4'], grass: ['#6cb444', '#c4e064'], litter: ['#f0b8cc', '#ffdce6'], littered: 0.5, rock: ['#a07c78', '#d8b09c'], dirt: '#dcc49c',
  },
};

/** The round masses of leaves that make up a maple, about a unit-sized tree 7 m tall. */
const MASSES = [[0, 5.6, 0, 2.5], [1.9, 4.6, 0.6, 1.9], [-1.9, 4.7, -0.5, 2], [0.3, 4.5, 1.9, 1.8], [-0.4, 4.4, -1.9, 1.9], [0.9, 6.9, -0.4, 1.6], [-1.1, 6.5, 0.7, 1.5]] as const;

type Card = { p: THREE.Vector3; n: THREE.Vector3; size: number; shade: number; spin: number };

function crown(random: () => number, count: number, size: number): Card[] {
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

/** A clump of canes: bare below, feathery and bowing over above. */
const CANES = Array.from({ length: 6 }, (_, i) => {
  const [a, r] = [i * 2.4, 0.3 + (i % 3) * 0.55];
  return { x: Math.cos(a) * r, z: Math.sin(a) * r, high: 9.5 + (((i * 37) % 10) * 0.42), bow: 0.5 + ((i * 53) % 10) * 0.16, a: a + 0.6 };
});
const cane = (c: (typeof CANES)[number], v: number) => {
  const o = c.bow * v ** 2.6 * 1.5;
  return new THREE.Vector3(c.x + Math.cos(c.a) * o, v * c.high - 0.4 - v ** 5 * c.bow * 0.7, c.z + Math.sin(c.a) * o);
};
const bamboo = (random: () => number, each: number, size: number): Card[] => CANES.flatMap((c) => Array.from({ length: each }, () => {
  const v = 0.42 + 0.6 * random() ** 0.8;
  const [a, out] = [random() * 7, 0.25 + random() * 0.75 * (1.25 - v * 0.6)];
  const p = cane(c, v).add(new THREE.Vector3(Math.cos(a) * out, random() * 0.3, Math.sin(a) * out));
  return { p, n: new THREE.Vector3(p.x, (p.y - 7) * 0.5 + 0.9, p.z).normalize(), size: size * (0.7 + random() * 0.5), shade: 0.55 + v * 0.45, spin: random() * 1.2 - 0.6 };
}));
function canes() {
  const kit = new Kit(), up = new THREE.Vector3(0, 1, 0), joints = [0, 0.2, 0.4, 0.66, 1];
  CANES.forEach((c, i) => {
    const color = ['#7fae4e', '#9cbc58', '#6a9c4a'][i % 3]!;
    for (let j = 0; j < 4; j++) {
      const [p, q] = [cane(c, joints[j]!), cane(c, joints[j + 1]!)];
      kit.add(new THREE.CylinderGeometry(0.075 - j * 0.008, 0.085 - j * 0.008, p.distanceTo(q), 3, 1, true), (_x, y) => new THREE.Color(color).multiplyScalar(y > 0 ? 1.1 : 0.78), new THREE.Matrix4().compose(p.clone().lerp(q, 0.5), new THREE.Quaternion().setFromUnitVectors(up, q.clone().sub(p).normalize()), new THREE.Vector3(1, 1, 1)));
    }
  });
  return kit.merge();
}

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

/** A clump of each kind of leaf, side by side: how light each is in red, which way it's folded in green. Thinner towards the edge. */
function clump() {
  const random = seeded(21);
  const texture = paint([768, 256], (g, _w, w) => {
    for (let i = 0; i < 230; i++) {
      const [a, r] = [random() * 7, (0.1 + 0.9 * Math.sqrt(random())) * w * 0.41];
      const v = Math.round(100 + (i / 230) * 80 + random() * 60);
      const [x, y, s] = [w * 1.5 + Math.cos(a) * r, w / 2 + Math.sin(a) * r, 5 + random() * 3];
      for (let k = 0; k < 5; k++) {
        g.fillStyle = `rgb(${v},${110 + k * 14},0)`;
        g.beginPath();
        g.arc(x + Math.cos(k * 1.257 + a) * s * 0.75, y + Math.sin(k * 1.257 + a) * s * 0.75, s * 0.62, 0, 7);
        g.fill();
      }
    }
    for (let i = 0; i < 120; i++) {
      const [a, r] = [random() * 7, 0.95 * Math.sqrt(random()) * w * 0.36];
      const v = Math.round(90 + (i / 120) * 80 + random() * 60);
      g.save();
      g.translate(w * 2.5 + Math.cos(a) * r, w / 2 + Math.sin(a) * r);
      g.rotate((random() - 0.5) * 2.2);
      for (const half of [0, 1]) {
        g.fillStyle = `rgb(${v},${half ? 170 : 90},0)`;
        g.beginPath();
        g.ellipse(half * 1.2, 0, 4.2 - half * 2, 21, 0, 0, 7);
        g.fill();
      }
      g.restore();
    }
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

export type Plant = { x: number; y: number; z: number; size: number; turn: number; tones: Tones; /** which kind, if not a maple */ leaf?: number; /** how snowed on, 0 to 1 */ snow?: number; cane?: boolean; /** behind others, so only its top shows */ behind?: boolean };

/** How many tufts, and leaves on the ground, there are of each kind to a stretch. */
export const TUFTS = 380;
export const LITTER = 160;

/** Everything that grows, made once and planted many times. */
export function nursery() {
  const random = seeded(5);
  const crowns = {
    near: template(crown(random, 30, 1.05)), mid: template(crown(random, 10, 1.6)), far: template(crown(random, 3.4, 2.5)),
    pine: template(pine(random, 22, 1.5)), bush: template(bush(random, 15, 0.62)), cane: template(bamboo(random, 9, 1.12)), sprig: template(bush(random, 4, 1.15)),
  };
  /** The least of a pixel a leaf can cover and be drawn: half, where there's no telling how much of it. */
  const least = { value: 0.05 };
  const foliage = share(new THREE.ShaderMaterial({
    uniforms: { map: { value: clump() }, sun: air.sun, tint: air.leaf, wind, fewer, least },
    // Leaves are cut out by coverage, so their edges are soft
    alphaToCoverage: true,
    vertexShader: `
      attribute vec3 middle, facing, info; attribute vec4 plant; attribute vec3 turn; attribute vec3 dark, body, lit;
      uniform float wind, fewer;
      varying vec2 vUv; varying vec3 vDark, vBody, vLit, vFacing; varying float vShade, vPlain, vSnow, vKind, far;
      void main() {
        vUv = position.xy * .5 + .5;
        vKind = turn.y; vSnow = turn.z;
        float st = sin(turn.x), ct = cos(turn.x);
        mat3 spin = mat3(ct, 0., -st, 0., 1., 0., st, 0., ct);
        vec3 at = spin * middle * plant.w + plant.xyz;
        at.xz += sin(wind * 1.4 + at.x * .3 + at.z * .2 + middle.y) * .05 * middle.y * .3;
        vec4 p = viewMatrix * vec4(at, 1.);
        vFacing = (viewMatrix * vec4(spin * facing, 0.)).xyz;
        // Leaves on the far side of the tree are behind the rest, and aren't drawn
        float turned = dot(normalize(vFacing), -normalize(p.xyz));
        if (turned < -.5) { gl_Position = vec4(0., 0., 2., 1.); return; }
        far = length(p.xyz);
        // Further off, single leaves count for less than the whole
        vPlain = smoothstep(25., 150., -p.z);
        float a = info.z + sin(wind * 1.3 + middle.x * 3. + plant.x) * .07, s = sin(a), c = cos(a);
        float seen = smoothstep(-.5, -.12, turned);
        p.xy += mat2(c, s, -s, c) * position.xy * info.x * plant.w * seen * fewer;
        vDark = dark; vBody = body; vLit = lit; vShade = info.y;
        gl_Position = projectionMatrix * p;
      }`,
    fragmentShader: `
      uniform sampler2D map; uniform vec3 sun, tint; uniform float least;
      varying vec2 vUv; varying vec3 vDark, vBody, vLit, vFacing; varying float vShade, vPlain, vSnow, vKind, far;
      void main() {
        ${MELT}
        vec4 t = texture2D(map, vec2((vUv.x + floor(vKind + .5)) / 3., vUv.y));
        float cover = clamp((t.a - .5) / max(fwidth(t.a), .001) * .7 + .5, 0., 1.);
        if (cover < least) discard;
        vec2 q = vUv * 2. - 1.;
        float light = dot(normalize(vFacing + vec3(q * .2, .1)), normalize((viewMatrix * vec4(sun, 0.)).xyz));
        float leaves = ((t.r - .5) * .55 + (t.g - .5) * .55) * (1. - .75 * vPlain);
        float l = light * .8 + leaves + (vShade - .8) * 1.2;
        vec3 color = mix(vDark, vBody, smoothstep(-.8, .12, l));
        color = mix(color, vLit, smoothstep(.12, 1.05, l) * .9);
        color += vBody * vLit * .3 * smoothstep(.1, -.7, light);
        if (vSnow > 0.) {
          float up = (vec4(normalize(vFacing), 0.) * viewMatrix).y + (t.r - .5) * .7 + q.y * .25;
          color = mix(color, vec3(.83, .9, 1.) * (.86 + .2 * smoothstep(-.4, .8, light)), smoothstep(-.05, .5, up) * .95 * vSnow);
        }
        gl_FragColor = vec4(color * tint, cover);
        #include <colorspace_fragment>
      }`,
  }));
  const c = new THREE.Color();
  const wood = surface({ brush: 0.2, many: true });
  const m = new THREE.Matrix4(), q = new THREE.Quaternion(), up = new THREE.Vector3(0, 1, 0);
  const instanced = (shape: THREE.BufferGeometry, material: THREE.Material, list: Plant[]) => {
    const mesh = new THREE.InstancedMesh(shape, material, list.length);
    list.forEach((t, i) => mesh.setMatrixAt(i, m.compose(new THREE.Vector3(t.x, t.y, t.z), q.setFromAxisAngle(up, t.turn), new THREE.Vector3(t.size, t.size, t.size))));
    return mesh;
  };
  const trunks = { near: share(trunk(6, true)), far: share(trunk(3, false)), cane: share(canes()) };

  return {
    wood,
    crown(kind: keyof typeof crowns, list: Plant[]) {
      const shape = crowns[kind];
      const g = new THREE.InstancedBufferGeometry();
      for (const name of ['position', 'middle', 'facing', 'info']) g.setAttribute(name, shape.attributes[name]!);
      g.setIndex(shape.index);
      g.instanceCount = list.length;
      const fill = (name: string, size: number, get: (p: Plant) => number[]) => g.setAttribute(name, new THREE.InstancedBufferAttribute(new Float32Array(list.flatMap(get)), size));
      fill('plant', 4, (p) => [p.x, p.y, p.z, p.size]);
      fill('turn', 3, (p) => [-p.turn, p.leaf ?? 0, p.snow ?? 0]);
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
    least,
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
