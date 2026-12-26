import * as THREE from 'three';
import type { Blend, Light } from '../journey';

/** The light, by time of day and place. Everything here can be mixed, so one gives way smoothly to the next. */
type Mood = {
  sun: number[]; sunC: string; sunI: number; hemi: [string, string]; hemiI: number; env: number;
  high: string; mid: string; low: string;
  /** The sun or moon in the sky ahead: its glow, how bright and how tight that is, and how big the disc is. */
  glow: string; glowI: number; glowAt: number[]; glowWide: number; disc: number;
  range: string; rangeMix: number; cloud: string; cloudA: number; stars: number;
  haze: string; hazeFrom: number; hazeLong: number; hazeMax: number;
  leaf: number[]; water: number[]; sea: [string, string, string];
  /** Lanterns, and headlights. */
  lamps: number; heads: number;
};
const day: Mood = {
  sun: [0.42, 0.74, 0.52], sunC: '#fff1d2', sunI: 3.1, hemi: ['#a9c8ff', '#b98a92'], hemiI: 1.35, env: 0.8,
  high: '#1766d1', mid: '#4fa3ee', low: '#d3ecfa', glow: '#ffeebf', glowI: 0, glowAt: [0.2, 0.3, -1], glowWide: 20, disc: 0,
  range: '#ffffff', rangeMix: 0, cloud: '#ffffff', cloudA: 1, stars: 0,
  haze: '#aed0e9', hazeFrom: 110, hazeLong: 520, hazeMax: 0.75, leaf: [1, 1, 1], water: [1, 1, 1], sea: ['#1f74bc', '#4cc4cc', '#d6f0fb'], lamps: 0, heads: 0,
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
};

type Ready<T> = { [K in keyof T]: T[K] extends string ? THREE.Color : T[K] extends string[] ? THREE.Color[] : T[K] extends number[] ? THREE.Vector3 : T[K] };
const ready = (m: Mood) => Object.fromEntries(Object.entries(m).map(([k, v]) => [k, typeof v === 'string' ? new THREE.Color(v) : typeof v === 'number' ? v : typeof v[0] === 'string' ? (v as string[]).map((c) => new THREE.Color(c)) : new THREE.Vector3(...(v as [number, number, number]))])) as Ready<Mood>;
const all = Object.fromEntries(Object.entries(MOODS).map(([k, m]) => {
  const one = ready(m);
  one.sun.normalize();
  one.glowAt.normalize();
  return [k, one];
})) as Record<Light, Ready<Mood>>;

/** The light now. */
export const now = ready(day);
/** What the shaders share of it. */
export const air = {
  sun: { value: now.sun }, leaf: { value: now.leaf }, water: { value: now.water }, lamps: { value: 0 },
  sunlight: { value: new THREE.Color() }, skylight: { value: new THREE.Color() },
  haze: { value: now.haze }, hazing: { value: new THREE.Vector3() },
  high: { value: now.high }, mid: { value: now.mid }, low: { value: now.low }, stars: { value: 0 },
  range: { value: now.range }, rangeMix: { value: 0 },
  deep: { value: now.sea[0]! }, shoal: { value: now.sea[1]! }, shine: { value: now.sea[2]! },
  /** How much of the open sea shows. */
  open: { value: 0 },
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
  air.rangeMix.value = now.rangeMix;
  air.hazing.value.set(now.hazeFrom, now.hazeLong, now.hazeMax);
  air.sunlight.value.copy(now.sunC).lerp(new THREE.Color('#fff'), 0.28).multiplyScalar(now.sunI * 0.85);
  air.skylight.value.copy(now.hemi[0]!).lerp(new THREE.Color('#fff'), 0.2).multiplyScalar(now.hemiI * 0.5);
}
light({ a: 'day', b: 'day', t: 0 });
