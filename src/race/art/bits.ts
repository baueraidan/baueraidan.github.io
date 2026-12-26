import * as THREE from 'three';
import { smooth } from './kit';

const CHUNKS = 110;
const SPARKS = 220;

type Chunk = { p: THREE.Vector3; v: THREE.Vector3; axis: THREE.Vector3; turn: number; spin: number; size: THREE.Vector3; life: number };
type Spark = { p: THREE.Vector3; v: THREE.Vector3; life: number; long: number; wide: number; ground: number };

/** What flies off in a crash: pieces that bounce and lie where they stop, and sparks drawn out by their speed. */
export class Bits {
  readonly root = new THREE.Group();
  private chunks: Chunk[] = [];
  private sparks: Spark[] = [];
  private solid: THREE.InstancedMesh;
  private hot: THREE.InstancedMesh;
  private m = new THREE.Matrix4();
  private q = new THREE.Quaternion();
  private nextChunk = 0;
  private nextSpark = 0;

  constructor() {
    // A shard with no two corners alike
    const shard = new THREE.TetrahedronGeometry(0.75, 1);
    shard.scale(1, 0.55, 0.8);
    shard.computeVertexNormals();
    this.solid = new THREE.InstancedMesh(shard, new THREE.MeshStandardMaterial({ roughness: 0.6, envMapIntensity: 0.5 }), CHUNKS);
    this.hot = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1), new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
      vertexShader: 'varying vec2 v; varying vec3 c; void main(){ v=uv; c=instanceColor; gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.); }',
      fragmentShader: 'varying vec2 v; varying vec3 c; void main(){ float x=1.-abs(v.x*2.-1.); gl_FragColor=vec4(mix(c,vec3(1.),x*x*.6)*smoothstep(0.,.5,x)*smoothstep(0.,.9,v.y)*smoothstep(1.,.93,v.y)*1.5,1.);\n#include <colorspace_fragment>\n}',
    }), SPARKS);
    const c = new THREE.Color('#fff');
    for (let i = 0; i < CHUNKS; i++) this.solid.setColorAt(i, c);
    for (let i = 0; i < SPARKS; i++) this.hot.setColorAt(i, c);
    for (const o of [this.solid, this.hot]) {
      o.frustumCulled = false;
      this.root.add(o);
    }
    this.clear();
  }

  chunk(p: THREE.Vector3, v: THREE.Vector3, color: THREE.Color, size: number, random: () => number) {
    const i = (this.nextChunk = (this.nextChunk + 1) % CHUNKS);
    this.chunks[i] = { p: p.clone(), v: v.clone(), axis: new THREE.Vector3(random() - 0.5, random() - 0.5, random() - 0.5).normalize(), turn: random() * 7, spin: (random() - 0.5) * 34, size: new THREE.Vector3(size * (0.6 + random() * 0.8), size * (0.3 + random() * 0.5), size * (0.6 + random() * 0.8)), life: 1 };
    this.solid.setColorAt(i, color);
    this.solid.instanceColor!.needsUpdate = true;
  }

  spark(p: THREE.Vector3, v: THREE.Vector3, color: THREE.Color, life: number, ground: number) {
    const i = (this.nextSpark = (this.nextSpark + 1) % SPARKS);
    this.sparks[i] = { p: p.clone(), v: v.clone(), life, long: life, wide: 0.05 + life * 0.05, ground };
    this.hot.setColorAt(i, color);
    this.hot.instanceColor!.needsUpdate = true;
  }

  get busy() {
    return this.chunks.length > 0 || this.sparks.length > 0;
  }

  step(dt: number, eye: THREE.Vector3, ground: (p: THREE.Vector3) => number) {
    this.solid.count = this.chunks.length;
    this.hot.count = this.sparks.length;
    if (!this.busy) return;
    const { m, q } = this;
    this.chunks.forEach((c, i) => {
      if (c.life && dt) {
        c.v.y -= 17 * dt;
        c.p.addScaledVector(c.v, dt);
        c.turn += c.spin * dt;
        const deep = ground(c.p) + c.size.y * 0.3 - c.p.y;
        if (deep > 0) {
          c.p.y += deep;
          c.v.y = Math.abs(c.v.y) * 0.36;
          c.v.x *= 0.68;
          c.v.z *= 0.68;
          c.spin *= 0.6;
          if (c.v.lengthSq() < 0.5) c.life = 0;
        }
      }
      this.solid.setMatrixAt(i, m.compose(c.p, q.setFromAxisAngle(c.axis, c.turn), c.size));
    });
    const [x, y, z] = [new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3()];
    this.sparks.forEach((s, i) => {
      s.life -= dt;
      const f = smooth(s.life / s.long, 0, 0.6);
      s.v.y -= 15 * dt;
      s.v.multiplyScalar(1 - 0.9 * dt);
      s.p.addScaledVector(s.v, dt);
      if (s.p.y < s.ground) {
        s.p.y = s.ground;
        s.v.y = Math.abs(s.v.y) * 0.5;
      }
      // Lying along its way, and turned to the eye
      y.copy(s.v);
      const fast = y.length() || 1;
      y.divideScalar(fast);
      x.crossVectors(y, z.copy(eye).sub(s.p)).normalize();
      z.crossVectors(x, y);
      m.makeBasis(x.multiplyScalar(s.wide * f), y.multiplyScalar(Math.min(0.12 + fast * 0.055, 1.7) * f), z).setPosition(s.p);
      this.hot.setMatrixAt(i, m);
    });
    this.solid.instanceMatrix.needsUpdate = this.hot.instanceMatrix.needsUpdate = true;
  }

  /** Nothing, but one of each out of sight, so they're ready. */
  clear() {
    this.chunks = [];
    this.sparks = [];
    this.nextChunk = this.nextSpark = -1;
    this.m.makeTranslation(0, -500, 0);
    this.solid.setMatrixAt(0, this.m);
    this.hot.setMatrixAt(0, this.m);
    this.solid.count = this.hot.count = 1;
  }
}
