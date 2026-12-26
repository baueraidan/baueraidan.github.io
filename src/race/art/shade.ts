import * as THREE from 'three';

const MANY = 32;

/** The shadows of cars: dark where they stand, under the body and round each tyre, and thrown the way the sun does,
 * in the shape of what throws it and softer the further it falls. Worked out by the pixel, so it's one draw for all. */
export class Shade {
  readonly mesh: THREE.InstancedMesh;
  private box = new THREE.InstancedBufferAttribute(new Float32Array(MANY * 4), 4).setUsage(THREE.DynamicDrawUsage);
  private cast = new THREE.InstancedBufferAttribute(new Float32Array(MANY * 4), 4).setUsage(THREE.DynamicDrawUsage);
  private n = 0;
  private m = new THREE.Matrix4();
  private q = new THREE.Quaternion();
  private e = new THREE.Euler();
  private one = new THREE.Vector3(1, 1, 1);

  constructor() {
    const g = new THREE.PlaneGeometry(2, 2).rotateX(-Math.PI / 2);
    g.setAttribute('box', this.box).setAttribute('fall', this.cast);
    this.mesh = new THREE.InstancedMesh(g, new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -2,
      polygonOffsetUnits: -2,
      vertexShader: `
        attribute vec4 box, fall; varying vec2 p; varying vec4 b, c;
        void main(){
          b = box; c = fall;
          // Big enough for the car and all of its shadow
          vec2 far = fall.xy * (fall.z + box.z), least = min(vec2(0.), far) - box.xy - 1.1, most = max(vec2(0.), far) + box.xy + 1.1;
          p = mix(least, most, position.xz * .5 + .5);
          gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(p.x, 0., p.y, 1.);
        }`,
      fragmentShader: `
        varying vec2 p; varying vec4 b, c;
        float block(vec2 q, vec2 half2, float r){ vec2 d = abs(q) - half2 + r; return length(max(d, 0.)) + min(max(d.x, d.y), 0.) - r; }
        // How much of the sun a block between two heights keeps off
        float thrown(vec2 q, vec2 half2, float low, float high){
          float most = 0.;
          for (int i = 0; i < 7; i++) {
            float h = c.z + mix(low, high, float(i) / 6.), soft = .07 + h * .13;
            most = max(most, 1. - smoothstep(-soft, soft, block(q - c.xy * h, half2, .22)));
          }
          return most;
        }
        void main(){
          bool tall = b.z > 2.;
          float sun = thrown(p, b.xy, .25, tall ? b.z : b.z * .58);
          // The cabin's narrower, and set back
          if (!tall) sun = max(sun, thrown(p - vec2(0., b.y * .16), b.xy * vec2(.86, .72), b.z * .55, b.z));
          float up = exp(-c.z * 2.4);
          float under = (1. - smoothstep(-.34, .42, block(p, b.xy, .3))) * .8;
          vec2 w = vec2(abs(p.x) - b.x + .14, abs(p.y) - b.y * .655);
          under = max(under, (1. - smoothstep(.08, .46, length(w * vec2(1., .62)))) * .92) * up;
          float a = 1. - (1. - sun * c.w) * (1. - under);
          gl_FragColor = vec4(mix(vec3(.011, .017, .08), vec3(.004, .005, .014), under / max(a, .001)), a * b.w);
        }`,
    }), MANY);
    this.mesh.frustumCulled = false;
  }

  begin() {
    this.n = 0;
  }

  /** One car: where it is on the road below it, how it's turned, its size, how high up it is, and how faded with distance.
   * `sun` is the way to the sun, and `strong` how much of the light is its. */
  add(at: THREE.Vector3, lean: number, turn: number, half: number, long: number, tall: number, up: number, seen: number, sun: THREE.Vector3, strong: number) {
    if (this.n >= MANY || seen <= 0) return;
    const i = this.n++;
    this.mesh.setMatrixAt(i, this.m.compose(at, this.q.setFromEuler(this.e.set(lean, turn, 0, 'YXZ')), this.one));
    // The way it falls, as the car sees it, for each metre up. A low sun's would go on for ever
    const [s, c] = [Math.sin(turn), Math.cos(turn)];
    const [x, z] = [-sun.x / Math.max(sun.y, 0.5), -sun.z / Math.max(sun.y, 0.5)];
    this.box.setXYZW(i, half, long, tall, seen);
    this.cast.setXYZW(i, x * c - z * s, x * s + z * c, up, strong);
  }

  end() {
    this.mesh.count = this.n;
    this.mesh.instanceMatrix.needsUpdate = this.box.needsUpdate = this.cast.needsUpdate = true;
  }
}
