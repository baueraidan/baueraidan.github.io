import * as THREE from 'three';
import type { Blend, Light } from '../journey';

/** The light, by time of day and place. Everything here can be mixed, so one gives way smoothly to the next. */
type Mood = {
  aurora: number;
  sun: number[]; sunC: string; sunI: number; hemi: [string, string]; hemiI: number; env: number;
  high: string; mid: string; low: string;
  /** The sun or moon in the sky ahead: its glow, how bright and how tight that is, and how big the disc is. */
  glow: string; glowI: number; glowAt: number[]; glowWide: number; disc: number;
  range: string; rangeMix: number; cloud: string; cloudA: number; stars: number;
  haze: string; hazeFrom: number; hazeLong: number; hazeMax: number;
  leaf: number[]; water: number[]; sea: [string, string, string];
  /** A sea of cloud: in shade, in between and in the light. */
  fog: [string, string, string];
  /** Lanterns, and headlights. */
  lamps: number; heads: number;
};
const day: Mood = {
  aurora: 0,
  sun: [0.42, 0.74, 0.52], sunC: '#fff1d2', sunI: 3.1, hemi: ['#a9c8ff', '#b98a92'], hemiI: 1.35, env: 0.8,
  high: '#1766d1', mid: '#4fa3ee', low: '#d3ecfa', glow: '#ffeebf', glowI: 0, glowAt: [0.2, 0.3, -1], glowWide: 20, disc: 0,
  range: '#ffffff', rangeMix: 0, cloud: '#ffffff', cloudA: 1, stars: 0,
  haze: '#aed0e9', hazeFrom: 110, hazeLong: 520, hazeMax: 0.75, leaf: [1, 1, 1], water: [1, 1, 1], sea: ['#1f74bc', '#4cc4cc', '#d6f0fb'], fog: ['#8d7cc0', '#ee9fa8', '#ffe2bd'], lamps: 0, heads: 0,
};
const MOODS: Record<Light, Mood> = {
  day,
  golden: { ...day, sun: [0.72, 0.36, 0.45], sunC: '#ffb765', sunI: 3.6, hemi: ['#b7a4d8', '#c07a68'], hemiI: 1.25, high: '#3f6fc0', mid: '#f0a878', low: '#ffdf9c', glow: '#ffc25e', glowI: 0.7, glowAt: [0.16, 0.12, -1], glowWide: 9, disc: 1, range: '#b77f8e', rangeMix: 0.5, cloud: '#ffd3a8', haze: '#f3b27c', hazeLong: 430, leaf: [1.1, 0.92, 0.74], water: [1.35, 0.95, 0.72] },
  dusk: { ...day, sun: [0.3, 0.6, 0.6], sunC: '#a99cff', sunI: 1.35, hemi: ['#7d7fe0', '#a0607e'], hemiI: 1.2, env: 0.4, high: '#232a74', mid: '#8a5aa8', low: '#ff9d7c', glow: '#ff8a5c', glowI: 0.55, glowAt: [-0.1, 0.05, -1], glowWide: 7, range: '#5a4a8c', rangeMix: 0.72, cloud: '#c98ab8', haze: '#8a66a6', hazeLong: 400, leaf: [0.4, 0.27, 0.46], water: [0.75, 0.55, 0.85], stars: 0.5, sea: ['#3a3a78', '#6a5a98', '#ffb09a'], lamps: 1, heads: 0.6 },
  night: { ...day, sun: [-0.3, 0.7, 0.4], sunC: '#9db8ff', sunI: 0.95, hemi: ['#4a63b8', '#2c3260'], hemiI: 0.95, env: 0.22, high: '#070d2e', mid: '#142456', low: '#35508c', glow: '#cfe0ff', glowI: 0.5, glowAt: [0.2, 0.42, -1], glowWide: 60, disc: 2, range: '#1c2c5c', rangeMix: 0.86, cloud: '#3c5088', cloudA: 0.7, haze: '#1e3468', hazeLong: 380, leaf: [0.11, 0.13, 0.27], water: [0.4, 0.5, 0.8], stars: 1, sea: ['#142452', '#24406e', '#5a78b0'], lamps: 1.2, heads: 1 },
  dawn: { ...day, sun: [0.6, 0.42, 0.55], sunC: '#ffd0c0', sunI: 2.5, hemi: ['#b9b6f0', '#c890a0'], hemiI: 1.45, high: '#6d9ae0', mid: '#e8b8d4', low: '#ffe3cf', glow: '#ffd9b0', glowI: 0.6, glowAt: [-0.2, 0.08, -1], glowWide: 10, disc: 1, range: '#b7a3d0', rangeMix: 0.5, cloud: '#ffd8dc', haze: '#eec9d8', hazeFrom: 45, hazeLong: 230, hazeMax: 0.92, leaf: [1, 0.86, 0.9], water: [1.3, 1.05, 1.15] },
  bamboo: { ...day, haze: '#a9d0b0', hazeFrom: 60, hazeLong: 330, hazeMax: 0.8, sunC: '#f4ffd0', hemi: ['#c0e8c8', '#7c9460'], range: '#7fb09a', rangeMix: 0.35 },
  snow: { ...day, sunC: '#fff0e0', sunI: 2.5, hemi: ['#c4dcff', '#a9b8dc'], hemiI: 1.6, high: '#3f86d8', mid: '#8fc0ee', low: '#e8f4fc', range: '#d4e6fa', rangeMix: 0.72, haze: '#cfe2f4', hazeFrom: 70, hazeLong: 340, hazeMax: 0.85, water: [1.05, 1.12, 1.2] },
  cherry: { ...day, high: '#1f78dc', mid: '#6cb8f4', low: '#e4f4fc', haze: '#a4cdec' },
  bigsur: { ...day, sun: [0.62, 0.4, 0.5], sunC: '#ffd2a6', sunI: 2.9, hemi: ['#b4b8ec', '#c09484'], hemiI: 1.35, high: '#5f8fd6', mid: '#e4b4c4', low: '#ffe0bc', glow: '#ffcf9a', glowI: 0.55, glowAt: [-0.3, 0.1, -1], glowWide: 9, disc: 1, range: '#a890b8', rangeMix: 0.55, cloud: '#ffd6cc', haze: '#e6c0c4', hazeFrom: 80, hazeLong: 330, hazeMax: 0.85, water: [1, 0.9, 1], sea: ['#3a6a96', '#7fb4b8', '#ffd2b8'] },
  clouds: { ...day, sun: [0.62, 0.42, 0.42], sunC: '#ffd3a8', sunI: 3, hemi: ['#bdb8f4', '#d09aa0'], hemiI: 1.4, high: '#4a7fd6', mid: '#f0b8b4', low: '#ffe6bc', glow: '#ffd894', glowI: 0.75, glowAt: [0.22, 0.07, -1], glowWide: 12, disc: 1, range: '#a98fc0', rangeMix: 0.6, cloud: '#ffd9cc', cloudA: 0.8, haze: '#f6cfc4', hazeFrom: 90, hazeLong: 420, hazeMax: 0.8, leaf: [1.04, 0.9, 0.86], sea: ['#6a78b0', '#b0a0c0', '#ffe0cc'] },
  torii: { ...day, sun: [0.62, 0.52, -0.35], sunC: '#ffe0a0', sunI: 3, hemi: ['#a8c89a', '#a0603c'], hemiI: 1.15, env: 0.6, high: '#6fb0d8', mid: '#c8e4c0', low: '#fff2c0', glow: '#fff0b0', glowI: 0.8, glowAt: [0.05, 0.12, -1], glowWide: 5, cloudA: 0, range: '#8fbf8a', rangeMix: 0.8, haze: '#ffe49c', hazeFrom: 45, hazeLong: 230, hazeMax: 0.8, leaf: [1.05, 0.95, 0.8] },
  flowers: { ...day, sun: [0.55, 0.5, 0.45], sunC: '#ffdfae', sunI: 3.1, hemi: ['#b4c4ff', '#b88ab0'], hemiI: 1.35, high: '#2f7bd8', mid: '#86c0f4', low: '#ffe9d2', glow: '#fff0c8', glowI: 0.35, glowAt: [-0.3, 0.12, -1], glowWide: 7, range: '#9a94d6', rangeMix: 0.6, cloud: '#fff2ea', haze: '#d3c4ec', hazeFrom: 130, hazeLong: 620, hazeMax: 0.8 },
  palm: { ...day, sun: [0.75, 0.34, -0.28], sunC: '#ffb25c', sunI: 3.3, hemi: ['#b8b0ea', '#d08a68'], hemiI: 1.35, high: '#3e78cc', mid: '#f7a98c', low: '#ffe29a', glow: '#ffc860', glowI: 0.85, glowAt: [0.3, 0.085, -1], glowWide: 9, disc: 1, range: '#c08aa0', rangeMix: 0.7, cloud: '#ffc6a4', haze: '#ffc490', hazeFrom: 110, hazeLong: 520, hazeMax: 0.7, sea: ['#1f86a6', '#4fd0c4', '#ffd89a'], leaf: [1, 0.9, 0.7], water: [1.1, 1, 0.85] },
  desert: { ...day, sun: [0.86, 0.3, 0.2], sunC: '#ffb070', sunI: 3.5, hemi: ['#8f9cf0', '#c0684a'], hemiI: 1.3, high: '#2f66c4', mid: '#8fb4e4', low: '#ffd3a0', glow: '#ffd090', glowI: 0.3, glowAt: [0.4, 0.08, -1], glowWide: 6, range: '#c87a62', rangeMix: 1, cloud: '#ffd9c0', cloudA: 0.8, haze: '#f0a878', hazeFrom: 120, hazeLong: 560, hazeMax: 0.75 },
  festival: { ...day, sun: [-0.3, 0.6, 0.5], sunC: '#ffb27c', sunI: 1.15, hemi: ['#5a5cb8', '#b0563c'], hemiI: 1.15, env: 0.3, high: '#0b1040', mid: '#141c60', low: '#4a3a90', glow: '#ff9a6a', glowI: 0.08, glowAt: [0, 0.02, -1], glowWide: 6, range: '#2a2860', rangeMix: 0.9, cloudA: 0, haze: '#6a4080', hazeFrom: 70, hazeLong: 420, hazeMax: 0.6, leaf: [0.6, 0.35, 0.4], stars: 0.9, lamps: 1.2, heads: 0.5 },
  neon: { ...day, sun: [-0.4, 0.6, 0.4], sunC: '#ff8ad8', sunI: 1.3, hemi: ['#5a6cff', '#c03a9a'], hemiI: 1.1, env: 0.35, high: '#080a2c', mid: '#2a1a66', low: '#8a3aa8', fog: ['#241a6a', '#6a3aa8', '#c878d0'], glow: '#ff6ab0', glowI: 0.2, glowAt: [0.05, 0.03, -1], glowWide: 5, range: '#241a58', rangeMix: 1, cloud: '#8a4aa8', cloudA: 0.55, haze: '#7a3aa8', hazeFrom: 70, hazeLong: 360, hazeMax: 0.72, leaf: [0.5, 0.35, 0.7], stars: 0.5, lamps: 1.2, heads: 0.45 },
  star: { ...day, sun: [-0.2, 0.7, -0.5], sunC: '#c8c4ff', sunI: 1.5, hemi: ['#7a78f0', '#d070b0'], hemiI: 1.25, env: 0.35, high: '#070a38', mid: '#151468', low: '#c860b8', glow: '#ffd8f0', glowI: 0.5, disc: 2, glowAt: [-0.12, 0.3, -1], glowWide: 60, range: '#4a3a90', rangeMix: 1, cloud: '#b070c0', cloudA: 0, haze: '#8a62c4', hazeFrom: 130, hazeLong: 620, hazeMax: 0.35, leaf: [0.6, 0.5, 0.9], stars: 1, lamps: 1, heads: 0.2, fog: ['#4a4192', '#9a68b8', '#f7b9d6'] },
  islands: { ...day, sun: [0.5, 0.65, 0.5], sunC: '#fff0cc', sunI: 3.1, hemi: ['#a9ccff', '#c89ab0'], hemiI: 1.4, high: '#1a6ad8', mid: '#5fb2f4', low: '#ffe6dc', glow: '#fff0d0', glowI: 0.3, glowAt: [0.2, 0.1, -1], glowWide: 6, range: '#b8b4e8', rangeMix: 0.9, cloud: '#ffffff', haze: '#bcdcf6', hazeFrom: 130, hazeLong: 560, hazeMax: 0.8, fog: ['#8ea6de', '#e2e9ff', '#fffaf0'] },
  ice: { ...day, aurora: 1, sun: [-0.35, 0.6, 0.4], sunC: '#c4e6ff', sunI: 2.5, hemi: ['#6fa6f4', '#5a70cc'], hemiI: 1.35, env: 0.45, high: '#060c3c', mid: '#142f80', low: '#7fd8e8', glow: '#a8f0ff', glowI: 0.25, glowAt: [0.1, 0.02, -1], glowWide: 5, range: '#3a66b4', rangeMix: 1, cloudA: 0, haze: '#5fa8dc', hazeFrom: 90, hazeLong: 460, hazeMax: 0.75, leaf: [0.5, 0.7, 0.95], water: [0.35, 0.7, 1.05], stars: 1, sea: ['#123f8c', '#2a86c0', '#8fe0f0'], lamps: 0.6, heads: 0.35 },
  jungle: { ...day, sun: [0.45, 0.66, -0.3], sunC: '#ffe9a0', sunI: 2.9, hemi: ['#94d8c8', '#3c6a50'], hemiI: 1.05, env: 0.5, high: '#2c8cd0', mid: '#8fd4d8', low: '#fdf2bc', glow: '#fff4b0', glowI: 0.7, glowAt: [0.08, 0.16, -1], glowWide: 6, range: '#5fae9c', rangeMix: 0.85, cloudA: 0, haze: '#b4dca4', hazeFrom: 50, hazeLong: 270, hazeMax: 0.75, leaf: [0.86, 0.92, 0.82], water: [0.9, 1.15, 0.9] },
  lava: { ...day, sun: [0.5, 0.5, 0.3], sunC: '#ff8a4a', sunI: 1.7, hemi: ['#6a4a78', '#ff5a1e'], hemiI: 1.1, env: 0.25, high: '#1a0c1c', mid: '#5a1c1c', low: '#ff8a3c', glow: '#ffb050', glowI: 0.4, glowAt: [0, 0.1, -1], glowWide: 6, range: '#3a1418', rangeMix: 1, cloudA: 0, haze: '#c8441e', hazeFrom: 60, hazeLong: 300, hazeMax: 0.6, leaf: [1, 0.6, 0.4], lamps: 0.6, heads: 0.35 },
  temple: { ...day, sun: [-0.25, 0.8, -0.1], sunC: '#ffd9a0', sunI: 1.9, hemi: ['#ffdfae', '#a8653a'], hemiI: 1.25, env: 0.5, high: '#8ec6e8', mid: '#dff0e6', low: '#fff6dc', cloudA: 0, haze: '#ffdf9e', hazeFrom: 30, hazeLong: 260, hazeMax: 0.42, leaf: [1, 0.95, 0.9] },
  reef: { ...day, sun: [0.1, 0.95, 0.15], sunC: '#c8f6ff', sunI: 2, hemi: ['#6ad4ee', '#1a5a8a'], hemiI: 1.3, env: 0.4, high: '#7fe6f4', mid: '#1f9cc8', low: '#0b4f8e', glow: '#c8fbff', glowI: 0, cloudA: 0, range: '#0d4f86', rangeMix: 1, haze: '#1479b0', hazeFrom: 22, hazeLong: 125, hazeMax: 0.95, leaf: [0.6, 0.9, 1], lamps: 0.2, heads: 0.15 },
};

type Ready<T> = { [K in keyof T]: T[K] extends string ? THREE.Color : T[K] extends string[] ? THREE.Color[] : T[K] extends number[] ? THREE.Vector3 : T[K] };
const ready = (m: Mood) => Object.fromEntries(Object.entries(m).map(([k, v]) => [k, typeof v === 'string' ? new THREE.Color(v) : typeof v === 'number' ? v : typeof v[0] === 'string' ? (v as string[]).map((c) => new THREE.Color(c)) : new THREE.Vector3(...(v as [number, number, number]))])) as Ready<Mood>;
const all = Object.fromEntries(Object.entries(MOODS).map(([k, m]) => {
  const one = ready(m);
  one.sun.normalize();
  one.glowAt.normalize();
  return [k, one];
})) as Record<Light, Ready<Mood>>;

/** What the light somewhere makes of something white that faces `n`, for what's lit once and for all. */
export function daylight(k: Light) {
  const { sun, sunC, sunI, hemi, hemiI, env } = all[k], out = new THREE.Color();
  return (n: THREE.Vector3) => out.copy(hemi[1]!).lerp(hemi[0]!, n.y * 0.5 + 0.5).multiplyScalar(hemiI * 0.4 + env * 0.25).add(sunC.clone().multiplyScalar(sunI * 0.32 * Math.max(n.dot(sun), 0)));
}

/** The light now. */
export const now = ready(day);
/** What the shaders share of it. */
export const air = {
  sun: { value: now.sun }, leaf: { value: now.leaf }, water: { value: now.water }, lamps: { value: 0 },
  sunlight: { value: new THREE.Color() }, skylight: { value: new THREE.Color() },
  haze: { value: now.haze }, hazing: { value: new THREE.Vector3() },
  aurora: { value: 0 }, high: { value: now.high }, mid: { value: now.mid }, low: { value: now.low }, stars: { value: 0 },
  range: { value: now.range }, rangeMix: { value: 0 },
  deep: { value: now.sea[0]! }, shoal: { value: now.sea[1]! }, shine: { value: now.sea[2]! },
  fog: now.fog.map((value) => ({ value })),
  /** How much of the open sea shows. */
  open: { value: 0 },
  /** How far the river's lost in a sea of cloud. */
  misty: { value: 0 },
  /** How far into a tunnel the car is. */
  inside: { value: 0 },
  /** The suns of the light going and the light coming: where, how tight, what colour, how bright, how big. */
  suns: [0, 1].map(() => ({ at: { value: new THREE.Vector3(0, 0, -1) }, color: { value: new THREE.Color() }, look: { value: new THREE.Vector3() } })),
};

export function light({ a, b, t }: Blend<Light>) {
  const [p, q] = [all[a], all[b]];
  for (const k of Object.keys(now) as (keyof Mood)[]) {
    const [u, v] = [p[k], q[k]] as unknown[];
    const out = now[k] as unknown;
    if (typeof u === 'number') (now as unknown as Record<string, number>)[k] = u + ((v as number) - u) * t;
    else if (Array.isArray(u)) u.forEach((c: THREE.Color, i) => (out as THREE.Color[])[i]!.copy(c).lerp((v as THREE.Color[])[i]!, t));
    else (out as THREE.Color).copy(u as THREE.Color).lerp(v as THREE.Color, t);
  }
  now.sun.normalize();
  [p, q].forEach((m, i) => {
    const one = air.suns[i]!;
    const much = i ? t : 1 - t;
    one.at.value.copy(m.glowAt);
    one.color.value.copy(m.glow);
    one.look.value.set(m.glowWide, m.glowI * much, m.disc * much);
  });
  air.lamps.value = now.lamps;
  air.stars.value = now.stars;
  air.aurora.value = now.aurora;
  air.rangeMix.value = now.rangeMix;
  air.hazing.value.set(now.hazeFrom, now.hazeLong, now.hazeMax);
  air.sunlight.value.copy(now.sunC).lerp(new THREE.Color('#fff'), 0.28).multiplyScalar(now.sunI * 0.85);
  air.skylight.value.copy(now.hemi[0]!).lerp(new THREE.Color('#fff'), 0.2).multiplyScalar(now.hemiI * 0.5);
}
light({ a: 'day', b: 'day', t: 0 });
