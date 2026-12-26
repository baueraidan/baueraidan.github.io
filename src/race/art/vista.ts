import * as THREE from 'three';
import type { Road } from '../game';
import { air } from './air';
import { grain, seeded, smooth } from './kit';

/** What there is past the edge of the land: open sea, or a sea of cloud. And snow in the air. They go along with the
 * camera, and come in and go out a speck at a time. */
export const RIVER = -19;
const POINTS = 18;
const DITHER = 'if (k <= fract(52.98 * fract(dot(gl_FragCoord.xy, vec2(.0671, .00584)))) * .98 + .01) discard;';

export class Vista {
  readonly root = new THREE.Group();
  private sea: THREE.Mesh;
  private cloud: THREE.Mesh;
  private snow: THREE.Points;
  private much: [{ value: number }, { value: number }, { value: number }] = [{ value: 0 }, { value: 0 }, { value: 0 }];
  private eye = { value: new THREE.Vector3() };
  private top = { value: 0 };
  private road = { value: Array.from({ length: POINTS }, () => new THREE.Vector2()) };
  private high = { value: 800 };
  private time = { value: 0 };

  constructor() {
    const dust = { value: grain() };
    this.sea = new THREE.Mesh(new THREE.PlaneGeometry(4600, 4600).rotateX(-Math.PI / 2), new THREE.ShaderMaterial({
      uniforms: { grain: dust, much: this.much[0], deep: air.deep, shoal: air.shoal, shine: air.shine, time: this.time },
      vertexShader: 'varying vec3 p, eye; void main(){ vec4 w=modelMatrix*vec4(position,1.); p=w.xyz; vec4 q=viewMatrix*w; eye=q.xyz; gl_Position=projectionMatrix*q; }',
      fragmentShader: `uniform sampler2D grain; uniform vec3 deep,shoal,shine; uniform float much,time; varying vec3 p, eye;
        void main(){ float far=length(eye), k=much; ${DITHER}
          float r=texture2D(grain,p.xz*vec2(.006,.017)+time*.006).b*.6+texture2D(grain,p.xz*vec2(.021,.05)-time*.009).b*.4;
          vec3 c=mix(shoal,deep,smoothstep(40.,190.,far+(r-.5)*70.));
          c=mix(c,shine,smoothstep(.6,.76,r)*.55*smoothstep(1400.,60.,far));
          c=mix(c,shine,smoothstep(350.,1900.,far)*.72);
          gl_FragColor=vec4(c,1.);
          #include <colorspace_fragment>
        }`,
    }));

    // Rings of it, close together near by
    const [rings, spokes] = [84, 96];
    const position: number[] = [], index: number[] = [];
    for (let i = 0; i <= rings; i++) for (let j = 0; j <= spokes; j++) {
      const [r, a] = [6 + 2000 * (i / rings) ** 3.1, (j / spokes - 0.5) * 5];
      position.push(Math.sin(a) * r, 0, -Math.cos(a) * r);
      if (i && j) {
        const k = i * (spokes + 1) + j;
        index.push(k - spokes - 2, k - spokes - 1, k, k - spokes - 2, k, k - 1);
      }
    }
    const g = new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(position, 3));
    g.setIndex(index);
    const HEIGHT = `
      float ridge(float n){ return sqrt(1. - abs(n * 2. - 1.)); }
      float big(vec2 p){ return ridge(texture2D(grain, p * .0015).g) * 15. + ridge(texture2D(grain, p * .0019 + .3).b) * 8.; }`;
    this.cloud = new THREE.Mesh(g, new THREE.ShaderMaterial({
      side: THREE.DoubleSide,
      uniforms: { grain: dust, much: this.much[1], eye: this.eye, top: this.top, road: this.road, sun: air.sun, dark: air.fog[0]!, mild: air.fog[1]!, lit: air.fog[2]! },
      vertexShader: `uniform sampler2D grain; uniform vec3 eye; uniform float top; uniform vec2 road[${POINTS}]; varying vec3 p; varying float off;
        ${HEIGHT}
        void main(){ vec3 w=vec3(position.x+eye.x,0.,position.z+eye.z); float near=1e9;
          for(int i=0;i<${POINTS - 1};i++){ vec2 a=road[i],b=road[i+1]-a; vec2 d=w.xz-a-b*clamp(dot(w.xz-a,b)/dot(b,b),0.,1.); near=min(near,dot(d,d)); }
          off=sqrt(near)-6.; w.y=top+mix(-26.,(big(w.xz)-15.)*mix(.35,1.1,smoothstep(25.,120.,off)),smoothstep(5.,17.,off)); p=w;
          gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }`,
      fragmentShader: `uniform sampler2D grain; uniform vec3 sun,dark,mild,lit; uniform float top,much; varying vec3 p; varying float off;
        ${HEIGHT}
        float heap(vec2 p){ return big(p)+ridge(texture2D(grain,p*.0047+.6).b)*3.6+ridge(texture2D(grain,p*.0106).b)*1.5; }
        void main(){ float k=much*smoothstep(3.,14.,off); ${DITHER}
          const float e=2.2; float h=heap(p.xz); vec3 n=normalize(vec3(h-heap(p.xz+vec2(e,0.)),e*.9,h-heap(p.xz+vec2(0.,e))));
          float up=h-17., l=dot(n,sun)*.9+.1;
          vec3 c=mix(dark,mild,smoothstep(.1,.62,l+up*.02));
          c=mix(c,lit,smoothstep(.55,1.02,l+up*.025));
          gl_FragColor=vec4(c,1.);
          #include <colorspace_fragment>
        }`,
    }));

    const random = seeded(61);
    const flakes = new Float32Array(1000 * 3).map(() => random());
    this.snow = new THREE.Points(new THREE.BufferGeometry().setAttribute('position', new THREE.BufferAttribute(flakes, 3)), new THREE.ShaderMaterial({
      transparent: true, depthWrite: false,
      uniforms: { much: this.much[2], eye: this.eye, time: this.time, high: this.high },
      vertexShader: `uniform vec3 eye; uniform float time,high,much; varying float k;
        void main(){ vec3 box=vec3(70.,26.,96.); vec3 w=position*box+vec3(sin(time*.9+position.x*40.)*.8-time*1.6,-time*(2.4+position.x*1.6),time*.8);
          w=mod(w-eye+box*.5,box)-box*.5+eye+vec3(0.,4.,0.); w.xz+=vec2(0.); vec4 q=viewMatrix*vec4(w,1.); k=much*smoothstep(2.,7.,-q.z)*smoothstep(48.,30.,-q.z)*.95;
          gl_Position=projectionMatrix*q; gl_PointSize=k>0.?(.16+position.y*.16)*high*projectionMatrix[1][1]/max(-q.z,.5)*.5:0.; }`,
      fragmentShader: 'varying float k; void main(){ gl_FragColor=vec4(vec3(1.),k*smoothstep(1.,.2,length(gl_PointCoord*2.-1.)));\n#include <colorspace_fragment>\n}',
    }));
    for (const o of [this.sea, this.cloud, this.snow]) o.frustumCulled = false;
    this.root.add(this.sea, this.cloud, this.snow);
  }

  resize(high: number) {
    this.high.value = high;
  }

  update(eye: THREE.Vector3, road: Road, s: number, time: number, sea: number, cloud: number, snow: number) {
    this.time.value = time;
    this.eye.value.copy(eye);
    this.sea.position.set(eye.x, RIVER - 0.15, eye.z);
    [this.much[0].value, this.much[1].value, this.much[2].value] = [cloud > 0.97 ? 0 : smooth(sea, 0.05, 0.9), smooth(cloud, 0, 0.7), snow];
    air.open.value = this.much[0].value;
    this.sea.visible = air.open.value > 0;
    this.cloud.visible = cloud > 0;
    this.snow.visible = snow > 0;
    // It rises to fill the valley
    this.top.value = RIVER + 10 - 34 * (1 - smooth(cloud, 0, 1));
    this.road.value.forEach((v, i) => {
      const p = road.at(s - 30 + i * 26);
      v.set(p.x, -p.z);
    });
  }
}
