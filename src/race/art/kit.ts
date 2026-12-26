import * as THREE from 'three';
import { seeded } from '../game';
import { mergeGeometries, mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js';

export { seeded };

const hash = (x: number, y: number) => {
  const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
  return s - Math.floor(s);
};
/** Smooth noise, 0 to 1. */
export function noise(x: number, y: number) {
  const [i, j] = [Math.floor(x), Math.floor(y)];
  const [f, g] = [x - i, y - j];
  const [u, v] = [f * f * (3 - 2 * f), g * g * (3 - 2 * g)];
  return (hash(i, j) * (1 - u) + hash(i + 1, j) * u) * (1 - v) + (hash(i, j + 1) * (1 - u) + hash(i + 1, j + 1) * u) * v;
}
export function fbm(x: number, y: number, octaves = 4) {
  let [sum, size, total] = [0, 1, 0];
  for (let i = 0; i < octaves; i++, size /= 2, x = x * 2 + 17.3, y = y * 2 + 9.1) {
    sum += noise(x, y) * size;
    total += size;
  }
  return sum / total;
}
export const clamp = THREE.MathUtils.clamp;
export const smooth = THREE.MathUtils.smoothstep;
export const lerp = THREE.MathUtils.lerp;

/** Gathers shapes of many colours into one mesh. */
export class Kit {
  private parts: THREE.BufferGeometry[] = [];

  add(shape: THREE.BufferGeometry, color: string | ((x: number, y: number, z: number, i: number) => THREE.Color), place?: THREE.Matrix4) {
    const g = shape.index ? shape.toNonIndexed() : shape.clone();
    for (const name of Object.keys(g.attributes)) if (!['position', 'normal'].includes(name)) g.deleteAttribute(name);
    if (!g.attributes.normal) g.computeVertexNormals();
    const p = g.attributes.position!;
    const colors = new Float32Array(p.count * 3);
    const flat = typeof color === 'string' ? new THREE.Color(color) : null;
    for (let i = 0; i < p.count; i++) (flat ?? (color as (x: number, y: number, z: number, i: number) => THREE.Color)(p.getX(i), p.getY(i), p.getZ(i), i)).toArray(colors, i * 3);
    g.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    if (place) g.applyMatrix4(place);
    this.parts.push(g);
    return this;
  }

  box(w: number, h: number, d: number, x: number, y: number, z: number, color: string, turn = 0) {
    return this.add(new THREE.BoxGeometry(w, h, d), color, at(x, y, z, turn));
  }

  get any() {
    return this.parts.length > 0;
  }

  merge() {
    return mergeGeometries(this.parts)!;
  }

  mesh(material: THREE.Material) {
    const mesh = new THREE.Mesh(this.merge(), material);
    return mesh;
  }
}

/** What's shared, by number: see pack.ts. */
export const things: object[] = [];
export const known = new Map<object, number>();
export function share<T extends object>(thing: T) {
  known.set(thing, things.length);
  things.push(thing);
  return thing;
}

/** Makes one mesh of all those straight inside a group that are made of the same thing: fewer to draw. */
export function fuse(group: THREE.Group) {
  const alike = new Map<THREE.Material, THREE.Mesh[]>();
  for (const o of group.children) if (o instanceof THREE.Mesh) alike.set(o.material as THREE.Material, [...(alike.get(o.material as THREE.Material) ?? []), o]);
  for (const [material, list] of alike) {
    const shapes = list.map((o) => {
      o.removeFromParent();
      o.updateMatrix();
      const g = (o.geometry.index ? o.geometry.toNonIndexed() : o.geometry.clone()).applyMatrix4(o.matrix);
      for (const name of Object.keys(g.attributes)) if (!['position', 'normal'].includes(name)) g.deleteAttribute(name);
      return g;
    });
    group.add(new THREE.Mesh(mergeVertices(mergeGeometries(shapes)!), material));
  }
}

export const at = (x: number, y: number, z: number, turn = 0, scale = 1) =>
  new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), turn), new THREE.Vector3(scale, scale, scale));

export function paint(size: number | [number, number], draw: (c: CanvasRenderingContext2D, w: number, h: number) => void) {
  // The thread that makes the land has nothing to draw on, and no need to.
  if (typeof document === 'undefined') return new THREE.Texture();
  const [w, h] = typeof size === 'number' ? [size, size] : size;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  draw(canvas.getContext('2d')!, w, h);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  return texture;
}

/** Soft noise that repeats, in a picture: far cheaper to look up for every pixel than to work out. */
let grainy: THREE.DataTexture | null = null;
export function grain() {
  if (grainy) return grainy;
  const n = 128;
  const random = seeded(8);
  const layer = (cells: number) => {
    const at = Array.from({ length: cells * cells }, random);
    return (x: number, y: number) => {
      const [i, j] = [Math.floor(x * cells), Math.floor(y * cells)];
      const [u, v] = [smooth(x * cells - i, 0, 1), smooth(y * cells - j, 0, 1)];
      const a = (p: number, q: number) => at[((q % cells) * cells) + (p % cells)]!;
      return (a(i, j) * (1 - u) + a(i + 1, j) * u) * (1 - v) + (a(i, j + 1) * (1 - u) + a(i + 1, j + 1) * u) * v;
    };
  };
  const [big, mid, small] = [layer(8), layer(16), layer(43)];
  const data = new Uint8Array(n * n * 4);
  for (let i = 0; i < n * n; i++) {
    const [x, y] = [(i % n) / n, Math.floor(i / n) / n];
    data.set([(mid(x, y) * 0.6 + small(x, y) * 0.4) * 255, big(x, y) * 255, mid(x, y) * 255, 255], i * 4);
  }
  grainy = new THREE.DataTexture(data, n, n);
  grainy.wrapS = grainy.wrapT = THREE.RepeatWrapping;
  grainy.magFilter = THREE.LinearFilter;
  grainy.minFilter = THREE.LinearMipmapLinearFilter;
  grainy.generateMipmaps = true;
  grainy.needsUpdate = true;
  return grainy;
}

/** Standing surfaces: a few soft steps of light, with brushwork in the colour. `soft` lights both faces alike, by
 * their given normals, so that grass takes the light of the ground it stands on. */
export function surface(options: Parameters<typeof make>[0] = {}) {
  const material = make(options, false);
  // The same, but melting into what's behind it far off. Only for what is: it costs more.
  // Small things have shrunk away long before that.
  if (!options.thin) material.userData.far = make(options, true);
  material.userData.thin = options.thin;
  material.userData.many = options.many;
  material.userData.single = options.single;
  const { map, soft, mixed, thin, brush = 0.22, double = false } = options;
  if (!map && !soft && !mixed && !thin) material.userData.paint = { brush, double };
  return share(material);
}

/** Two that stand in for all the plain ones, seen from one side or from both, so land in many paints is drawn as one. */
export const palette: THREE.Material[] = [];
export const mix = () => palette.push(surface({ mixed: true }), surface({ mixed: true, double: true }));

/** Metres from the eye at which small things have shrunk away, the last of them and the first. */
export const THIN = [35, 135] as const;
/** Metres from the eye over which the land melts away. */
export const FADE = [285, 365] as const;
export const MELT = `if (smoothstep(${FADE[0]}., ${FADE[1]}., far) > fract(52.98 * fract(dot(gl_FragCoord.xy, vec2(.0671, .00584)))) * .98 + .01) discard;`;

function make(options: { map?: THREE.Texture; brush?: number; double?: boolean; soft?: boolean; vertex?: boolean; color?: string; /** how many there are to a stretch: the later ones shrink away nearer */ thin?: number; /** some of it's scattered about, all of a shape */ many?: boolean; /** it's for one shape, that's made once and put down whole */ single?: boolean; /** each corner says how strong its brushwork is, in its colour's alpha */ mixed?: boolean }, melts: boolean) {
  const { map = null, brush = 0.22, double = false, soft = false, vertex = true, color = '#fff', thin = 0, mixed = false } = options;
  const shared = { map, vertexColors: vertex, color, side: double || soft ? THREE.DoubleSide : THREE.FrontSide };
  const material = new THREE.MeshToonMaterial({ ...shared, gradientMap: ramp() });
  material.onBeforeCompile = (s) => {
    s.uniforms.grain = { value: grain() };
    // Given, not written in: each version there is of this takes a phone time to get ready, so there should be few
    s.uniforms.brush = { value: brush };
    Object.assign(s.uniforms, beams);
    if (soft) {
      s.uniforms.wind = wind;
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nuniform float wind;').replace('#include <begin_vertex>', `#include <begin_vertex>
      transformed.xz += sin(wind * 2.2 + instanceMatrix[3].x * .4 + instanceMatrix[3].z * .3) * vec2(.1, .06) * max(position.y, 0.);`);
    }
    if (thin) s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute float rank;').replace('#include <begin_vertex>', `#include <begin_vertex>
      float lim = mix(${THIN[1]}., ${THIN[0]}., sqrt(rank / ${thin}.));
      transformed *= smoothstep(lim, lim * .72, -(modelViewMatrix * instanceMatrix * vec4(0., 0., 0., 1.)).z);`);
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vBrush;').replace(
      '#include <project_vertex>',
      `#include <project_vertex>
      vec4 brushAt = vec4(transformed, 1.0);
      #ifdef USE_INSTANCING
      brushAt = instanceMatrix * brushAt;
      #endif
      vBrush = (modelMatrix * brushAt).xyz;`,
    );
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vBrush; uniform sampler2D grain; uniform float brush;${BEAMS}`).replace(
      '#include <color_fragment>',
      `#include <color_fragment>
      vec2 flat2 = vec2(vBrush.x + vBrush.y * .8, vBrush.z - vBrush.y * 1.3);
      float strokes = texture2D(grain, flat2 * .085).r;
      float wash = texture2D(grain, flat2 * .017).g;
      diffuseColor.rgb *= 1.0 + ${mixed ? 'vColor.a' : 'brush'} * (strokes - .5) * 2.0;
      diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(1.1, 1.0, .84), wash * .6);`,
    );
    s.fragmentShader = s.fragmentShader.replace('#include <lights_fragment_end>', `#include <lights_fragment_end>
      if (lampAt.w > 0.) reflectedLight.directDiffuse += diffuseColor.rgb * beams(vBrush, inverseTransformDirection(normal, viewMatrix));`);
    if (melts) s.fragmentShader = s.fragmentShader.replace('#include <clipping_planes_fragment>', `float far = length(vViewPosition); ${MELT}`);
    if (soft) s.fragmentShader = s.fragmentShader.replace('#include <normal_fragment_begin>', '#include <normal_fragment_begin>\nnormal = normalize(vNormal);');
  };
  material.customProgramCacheKey = () => `${soft}${melts}${thin}${mixed}`;
  return material;
}

/** Flat colour that's lit by nothing, and melts away with the land. */
export function flat(options: { map?: THREE.Texture; clear?: boolean; bright?: number } = {}) {
  const { map = null, clear = false, bright = 1 } = options;
  const material = new THREE.MeshBasicMaterial({ map, vertexColors: true, side: THREE.DoubleSide, forceSinglePass: true, transparent: clear, depthWrite: !clear });
  material.color.setScalar(bright);
  material.onBeforeCompile = (s) => {
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying float far;').replace('#include <project_vertex>', '#include <project_vertex>\nfar = length(mvPosition.xyz);');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying float far;').replace('#include <clipping_planes_fragment>', MELT);
  };
  return share(material);
}

/** The car's headlights, for whatever stands in them: where they are and how bright, and which way they point. */
export const beams = { lampAt: { value: new THREE.Vector4() }, lampTo: { value: new THREE.Vector2(0, -1) } };
/** The light of them on a point facing `n`. A wall alongside takes it at a glance, so it's rounded out to more than it
 * should be, and it's cut off softly above, as headlights are. The road has its own: see beam() in view.ts. */
export const BEAMS = `
uniform vec4 lampAt; uniform vec2 lampTo;
vec3 beams(vec3 p, vec3 n) {
  if (lampAt.w <= 0.) return vec3(0.);
  vec3 r = p - lampAt.xyz;
  float on = dot(r.xz, lampTo);
  if (on < .5 || on > 75.) return vec3(0.);
  float far = length(r), aside = abs(dot(r.xz, vec2(-lampTo.y, lampTo.x)));
  float cone = smoothstep(1.5, .05, aside / on) * smoothstep(.42, .02, r.y / on);
  float face = max(-dot(n, r) / far, 0.);
  return vec3(1., .66, .27) * lampAt.w * cone * sqrt(face) * (1. - .55 * abs(n.y)) * smoothstep(.5, 12., on) * smoothstep(75., 30., on) / (1. + far * far / 700.);
}`;

/** Seconds, for whatever sways. */
export const wind = { value: 0 };

let steps: THREE.DataTexture | null = null;
function ramp() {
  if (steps) return steps;
  const n = 64;
  const data = new Uint8Array(n * 4);
  for (let i = 0; i < n; i++) {
    const t = i / (n - 1);
    // Dark side, a broad soft edge, then light with a slightly brighter top
    const v = 0.1 + 0.62 * smooth(t, 0.42, 0.68) + 0.28 * smooth(t, 0.66, 0.98);
    data.set([v * 255, v * 255, v * 255, 255], i * 4);
  }
  steps = new THREE.DataTexture(data, n, 1);
  steps.minFilter = steps.magFilter = THREE.LinearFilter;
  steps.needsUpdate = true;
  return steps;
}
