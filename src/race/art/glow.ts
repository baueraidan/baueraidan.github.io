import * as THREE from 'three';
import { air } from './air';
import { FADE, share } from './kit';

/** Light in the air and pools of it on the ground: soft discs, added to what's behind them. */
export const glows = () => share(Object.assign(new THREE.ShaderMaterial({
  transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
  polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3,
  uniforms: { lamps: air.lamps },
  // `corner` is where on the disc, and whether it's only lit when the lanterns are. With a size it turns to face the eye.
  vertexShader: `attribute vec3 corner; attribute vec4 color; attribute vec2 look; uniform float lamps; varying vec2 q; varying vec3 c; varying float k;
    void main(){ q=corner.xy; vec4 p=viewMatrix*vec4(position,1.); float far=length(p.xyz); p.xy+=corner.xy*look.x*.5;
      c=color.rgb; k=look.y*mix(1.,min(lamps,1.2),corner.z)*(1.-smoothstep(${FADE[0]}.,${FADE[1]}.,far)); gl_Position=k>.004?projectionMatrix*p:vec4(0.,0.,2.,1.); }`,
  fragmentShader: `varying vec2 q; varying vec3 c; varying float k;
    void main(){ float r=length(q); float a=r<.18?mix(1.,.56,r/.18):r<.45?mix(.56,.19,(r-.18)/.27):mix(.19,0.,min((r-.45)/.55,1.)); gl_FragColor=vec4(c,a*k);
    #include <colorspace_fragment>
    }`,
}), { userData: { order: 1 } }));

const CORNERS = [[-1, -1], [1, -1], [1, 1], [-1, -1], [1, 1], [-1, 1]] as const;
const tint = new THREE.Color();
export class Glows {
  private at: number[] = [];
  private corner: number[] = [];
  private color: number[] = [];
  private look: number[] = [];

  /** A disc that faces the eye. */
  disc(v: THREE.Vector3, size: number, color: string, k: number, lamp = false) {
    tint.set(color);
    for (const [x, y] of CORNERS) this.push(v, x, y, size, k, lamp);
  }
  /** A pool on the ground, its corners where `place` puts them. */
  pool(place: (x: number, y: number) => THREE.Vector3, color: string, k: number, lamp = false) {
    tint.set(color);
    for (const [x, y] of CORNERS) this.push(place(x, y), x, y, 0, k, lamp);
  }
  private push(v: THREE.Vector3, x: number, y: number, size: number, k: number, lamp: boolean) {
    this.at.push(v.x, v.y, v.z);
    this.corner.push(x, y, lamp ? 1 : 0);
    this.color.push(tint.r, tint.g, tint.b);
    this.look.push(size, k);
  }
  get any() {
    return this.at.length > 0;
  }
  /** Writes them over the last ones, for what moves. `most` is how many there could ever be. */
  fill(g: THREE.BufferGeometry, most: number) {
    for (const [name, list, size] of [['position', this.at, 3], ['corner', this.corner, 3], ['color', this.color, 3], ['look', this.look, 2]] as const) {
      if (!g.attributes[name]) g.setAttribute(name, new THREE.BufferAttribute(new Float32Array(most * 6 * size), size).setUsage(THREE.DynamicDrawUsage));
      const a = g.attributes[name] as THREE.BufferAttribute;
      if (list.length > a.array.length) list.length = a.array.length;
      a.array.set(list);
      a.needsUpdate = true;
      g.setDrawRange(0, list.length / size);
      list.length = 0;
    }
  }
  shape(g = new THREE.BufferGeometry()) {
    g.setAttribute('position', new THREE.Float32BufferAttribute(this.at, 3));
    g.setAttribute('corner', new THREE.Float32BufferAttribute(this.corner, 3));
    g.setAttribute('color', new THREE.Float32BufferAttribute(this.color, 3));
    g.setAttribute('look', new THREE.Float32BufferAttribute(this.look, 2));
    return g;
  }
}
