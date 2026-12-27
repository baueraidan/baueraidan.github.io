import * as THREE from 'three';
import { smooth } from './kit';

const MANY = 420;
const LONG = 26;

/** What a boost leaves behind it: glitter that swirls off the car and hangs, twinkling, and two ribbons of light. */
export class Magic {
  readonly root = new THREE.Group();
  readonly high = { value: 800 };
  private at = new Float32Array(MANY * 3);
  private go = new Float32Array(MANY * 3);
  private color = new Float32Array(MANY * 3);
  /** size, how bright, which way up, how it twinkles */
  private look = new Float32Array(MANY * 4);
  private life = new Float32Array(MANY);
  private long = new Float32Array(MANY).fill(1);
  private next = 0;
  private owed = 0;
  private stars: THREE.Points;
  private ribbon: THREE.Mesh;
  private trail: { a: THREE.Vector3; b: THREE.Vector3; age: number }[] = [];
  private tint = { value: new THREE.Color() };
  private bright = { value: 0 };
  private time = { value: 0 };

  constructor(private random: () => number) {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(this.at, 3));
    g.setAttribute('tone', new THREE.BufferAttribute(this.color, 3));
    g.setAttribute('look', new THREE.BufferAttribute(this.look, 4));
    for (const a of Object.values(g.attributes)) (a as THREE.BufferAttribute).setUsage(THREE.DynamicDrawUsage);
    const shared = { transparent: true, depthWrite: false, blending: THREE.AdditiveBlending };
    this.stars = new THREE.Points(g, new THREE.ShaderMaterial({
      ...shared,
      uniforms: { high: this.high, time: this.time },
      vertexShader: `attribute vec3 tone; attribute vec4 look; uniform float high, time; varying vec3 c; varying vec2 turn;
        void main(){
          float glint = .35 + .65 * pow(.5 + .5 * sin(time * (9. + look.w * 14.) + look.w * 40.), 2.);
          c = tone * look.y * glint;
          turn = vec2(cos(look.z), sin(look.z));
          vec4 p = modelViewMatrix * vec4(position, 1.);
          gl_Position = projectionMatrix * p;
          gl_PointSize = look.y > .01 ? min(look.x * (.7 + .5 * glint) * high * projectionMatrix[1][1] / max(-p.z, .5) * .5, high * .07) : 0.;
        }`,
      // A four-pointed star in a soft glow
      fragmentShader: `varying vec3 c; varying vec2 turn;
        void main(){
          vec2 q = gl_PointCoord * 2. - 1.; q = mat2(turn.x, turn.y, -turn.y, turn.x) * q;
          float d = length(q), edge = max(1. - d, 0.);
          float star = edge * edge * .055 / (.055 + abs(q.x * q.y) * 6.) , glow = edge * edge * edge * .38, core = smoothstep(.2, 0., d);
          gl_FragColor = vec4(c * (star + glow) + vec3(core) * dot(c, vec3(.33)), 1.);
          #include <colorspace_fragment>
        }`,
    }));
    const r = new THREE.BufferGeometry();
    r.setAttribute('position', new THREE.BufferAttribute(new Float32Array(LONG * 4 * 3), 3));
    r.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(LONG * 4 * 2), 2));
    r.setIndex([0, 1].flatMap((k) => Array.from({ length: LONG - 1 }, (_, i) => { const o = k * LONG * 2 + i * 2; return [o, o + 1, o + 2, o + 1, o + 3, o + 2]; }).flat()));
    this.ribbon = new THREE.Mesh(r, new THREE.ShaderMaterial({
      ...shared,
      side: THREE.DoubleSide,
      uniforms: { tint: this.tint, bright: this.bright, time: this.time },
      vertexShader: 'varying vec2 v; void main(){ v=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
      fragmentShader: `uniform vec3 tint; uniform float bright, time; varying vec2 v;
        void main(){
          float x = 1. - abs(v.x * 2. - 1.), f = (1. - v.y) * (1. - v.y) * smoothstep(0., .06, v.y);
          float a = f * (x * x * .55 + smoothstep(.72, 1., x) * .7) * (.85 + .15 * sin(v.y * 30. + time * 40.));
          gl_FragColor = vec4(mix(tint, vec3(1.), smoothstep(.75, 1., x) * .6) * a * bright, 1.);
          #include <colorspace_fragment>
        }`,
    }));
    this.stars.frustumCulled = this.ribbon.frustumCulled = false;
    this.root.add(this.ribbon, this.stars);
  }

  private shown = false;

  /** One bit of glitter. */
  star(p: THREE.Vector3, v: THREE.Vector3, color: THREE.Color, size: number, life: number) {
    const i = (this.next = (this.next + 1) % MANY);
    p.toArray(this.at, i * 3);
    v.toArray(this.go, i * 3);
    color.toArray(this.color, i * 3);
    this.look.set([size, 1, this.random() * 0.6 - 0.3, this.random()], i * 4);
    this.life[i] = this.long[i] = life;
  }

  /** `level` is how strongly it's boosting, `big` whether it's the best kind; `forwards` is the car's way and speed. */
  step(dt: number, car: THREE.Object3D, forwards: THREE.Vector3, level: number, big: boolean, colors: readonly THREE.Color[], burst: number) {
    this.time.value += dt;
    const r = this.random;
    const [p, v] = [new THREE.Vector3(), new THREE.Vector3()];
    this.owed = level > 0.1 ? this.owed + dt * level * (big ? 330 : 190) : 0;
    let count = Math.floor(this.owed);
    this.owed -= count;
    count += burst;
    for (let i = 0; i < count; i++) {
      // Out of the back and off the flanks, turning about the car as it falls behind
      const a = this.time.value * 9 + r() * 1.6 + (i % 2) * Math.PI;
      const wide = 0.75 + r() * 0.55;
      p.set(Math.cos(a) * wide, 0.05 + Math.sin(a) * 0.6, 1.5 + r() * 0.7).applyMatrix4(car.matrixWorld);
      const away = i < burst ? 7 : 2.2;
      v.copy(forwards).multiplyScalar(0.74 + r() * 0.2).add(new THREE.Vector3((r() - 0.5) * away * 2 - Math.sin(a) * 1.5, r() * away * 0.8 + 0.3, (r() - 0.5) * away));
      this.star(p, v, colors[Math.floor(r() * colors.length)]!, r() < 0.16 ? 0.75 + r() * 0.5 : 0.18 + r() * 0.3, 0.45 + r() * 0.65);
    }
    let any = false;
    for (let i = 0; i < MANY; i++) {
      if (this.life[i]! <= 0) continue;
      any = true;
      this.life[i]! -= dt;
      const f = Math.max(this.life[i]! / this.long[i]!, 0);
      this.go[i * 3 + 1]! -= 1.6 * dt;
      for (let k = 0; k < 3; k++) this.at[i * 3 + k]! += this.go[i * 3 + k]! * dt;
      this.look[i * 4 + 1] = smooth(f, 0, 0.55) * smooth(1 - f, 0, 0.08);
    }
    // The first time is to get it ready
    this.stars.visible = any || !this.shown;
    this.shown = true;
    if (any) for (const name of ['position', 'tone', 'look']) this.stars.geometry.attributes[name]!.needsUpdate = true;

    this.bright.value = level * (big ? 1.25 : 0.85);
    this.ribbon.visible = level > 0.02;
    if (!this.ribbon.visible) return void (this.trail.length = 0);
    this.tint.value.copy(colors[0]!);
    if (dt) {
      for (const t of this.trail) t.age += dt;
      this.trail.unshift({ a: new THREE.Vector3(-0.66, -0.17, 1.98).applyMatrix4(car.matrixWorld), b: new THREE.Vector3(0.66, -0.17, 1.98).applyMatrix4(car.matrixWorld), age: 0 });
    }
    // They fall behind more slowly than the road does, so there's a length of them to see.
    const at = this.ribbon.geometry.attributes.position as THREE.BufferAttribute;
    const uv = this.ribbon.geometry.attributes.uv as THREE.BufferAttribute;
    const side = new THREE.Vector3(-forwards.z, 0, forwards.x).normalize();
    const last = this.trail.length - 1;
    for (let k = 0; k < 2; k++) for (let i = 0; i < LONG; i++) {
      const t = this.trail[Math.min(i, last)]!;
      const f = Math.min(i, last) / (LONG - 1);
      p.copy(k ? t.b : t.a).addScaledVector(forwards, t.age * 0.45);
      const half = 0.15 + f * 0.34;
      for (const s of [0, 1]) {
        const o = k * LONG * 2 + i * 2 + s;
        at.setXYZ(o, p.x + side.x * half * (s * 2 - 1), p.y + Math.sin(this.time.value * 14 - i * 0.5 + k * 3) * 0.07 * f * 4, p.z + side.z * half * (s * 2 - 1));
        uv.setXY(o, s, last < 1 ? 1 : f * ((LONG - 1) / Math.min(last, LONG - 1)));
      }
    }
    this.trail.length = Math.min(this.trail.length, LONG);
    at.needsUpdate = uv.needsUpdate = true;
  }

  clear() {
    this.life.fill(0);
    this.trail.length = 0;
    for (let i = 0; i < MANY; i++) this.look[i * 4 + 1] = 0;
  }
}
