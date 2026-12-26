import * as THREE from 'three';
import type { Road } from '../game';
import type { Journey } from '../journey';
import { air } from './air';
import { grain, seeded, smooth } from './kit';

/** What there is past the edge of the land: open sea, or a sea of cloud. And snow in the air. Neither moves with the
 * camera: a cloud's hills stay where they are, however it's looked at. */
export const RIVER = -19;
const POINTS = 20;
/** The cloud's grid: squares across each ring of it, and how big the nearest are. Each ring's are twice the last's. */
const [ACROSS, CELL, RINGS] = [48, 5, 5];

export class Vista {
  readonly root = new THREE.Group();
  private sea: THREE.Mesh;
  private cloud: THREE.Mesh;
  private snow: THREE.Points;
  private much: [{ value: number }, { value: number }, { value: number }] = [{ value: 0 }, { value: 0 }, { value: 0 }];
  private eye = { value: new THREE.Vector3() };
  private top = { value: 0 };
  private road = { value: Array.from({ length: POINTS }, () => new THREE.Vector2()) };
  /** The same places, and whether the road's below the land there. */
  private cuts = { value: Array.from({ length: POINTS }, () => new THREE.Vector3()) };
  private cut = { value: 0 };
  private high = { value: 800 };
  private time = { value: 0 };

  constructor() {
    const dust = { value: grain() };
    this.sea = new THREE.Mesh(new THREE.PlaneGeometry(4600, 4600).rotateX(-Math.PI / 2), new THREE.ShaderMaterial({
      transparent: true,
      uniforms: { grain: dust, much: this.much[0], deep: air.deep, shoal: air.shoal, shine: air.shine, misty: air.misty, mist: air.fog[1]!, time: this.time, cuts: this.cuts, cut: this.cut },
      vertexShader: 'varying vec3 p, eye; void main(){ vec4 w=modelMatrix*vec4(position,1.); p=w.xyz; vec4 q=viewMatrix*w; eye=q.xyz; gl_Position=projectionMatrix*q; }',
      fragmentShader: `uniform sampler2D grain; uniform vec3 deep,shoal,shine,mist,cuts[${POINTS}]; uniform float much,time,cut,misty; varying vec3 p, eye;
        void main(){
          if(cut>0.) for(int i=0;i<${POINTS - 1};i++) if(cuts[i].z>.5){ vec2 a=cuts[i].xy,b=cuts[i+1].xy-a,d=p.xz-a-b*clamp(dot(p.xz-a,b)/dot(b,b),0.,1.); if(dot(d,d)<1300.) discard; }
          float far=length(eye);
          float r=texture2D(grain,p.xz*vec2(.006,.017)+time*.006).b*.6+texture2D(grain,p.xz*vec2(.021,.05)-time*.009).b*.4;
          vec3 c=mix(shoal,deep,smoothstep(40.,190.,far+(r-.5)*70.));
          c=mix(c,shine,smoothstep(.6,.76,r)*.55*smoothstep(1400.,60.,far));
          c=mix(c,shine,smoothstep(350.,1900.,far)*.72);
          // Lost in the mist where there's cloud over it
          gl_FragColor=vec4(mix(c,mist*(.92+.16*r),misty),much);
          #include <colorspace_fragment>
        }`,
    }));

    // Squares on the ground, finest near by. Each ring moves on only by whole squares, so its corners stay where they are
    // in the world, and turns smoothly into the next one's before it gets there: otherwise the hills would swim.
    const position: number[] = [], index: number[] = [], half = ACROSS / 2;
    for (let ring = 0; ring < RINGS; ring++) {
      const start = position.length / 3, hole = ring ? half / 2 - 1 : 0;
      for (let i = 0; i <= ACROSS; i++) for (let j = 0; j <= ACROSS; j++) {
        position.push(j - half, CELL * 2 ** ring, i - half);
        if (!i || !j || (Math.max(Math.abs(i - half - 0.5), Math.abs(j - half - 0.5)) < hole)) continue;
        const k = start + i * (ACROSS + 1) + j;
        index.push(k - ACROSS - 2, k - 1, k, k - ACROSS - 2, k, k - ACROSS - 1);
      }
    }
    const g = new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(position, 3));
    g.setIndex(index);
    const HEIGHT = `
      float ridge(float n){ return sqrt(1. - abs(n * 2. - 1.)); }
      float big(vec2 p){ return ridge(texture2D(grain, p * .0015).g) * 15. + ridge(texture2D(grain, p * .0019 + .3).b) * 8.; }`;
    this.cloud = new THREE.Mesh(g, new THREE.ShaderMaterial({
      side: THREE.DoubleSide, transparent: true, forceSinglePass: true,
      uniforms: { grain: dust, much: this.much[1], eye: this.eye, top: this.top, road: this.road, sun: air.sun, dark: air.fog[0]!, mild: air.fog[1]!, lit: air.fog[2]! },
      vertexShader: `uniform sampler2D grain; uniform vec3 eye; uniform float top; uniform vec2 road[${POINTS}]; varying vec3 p; varying float off;
        ${HEIGHT}
        void main(){ float cell=position.y; vec2 at=(floor(eye.xz/(cell*2.))*2.+position.xz)*cell;
          float out1=max(abs(at.x-eye.x),abs(at.y-eye.z))/cell; at-=fract(at/(cell*2.))*cell*2.*smoothstep(16.,21.,out1);
          vec3 w=vec3(at.x,0.,at.y); float near=1e9;
          for(int i=0;i<${POINTS - 1};i++){ vec2 a=road[i],b=road[i+1]-a; vec2 d=w.xz-a-b*clamp(dot(w.xz-a,b)/dot(b,b),0.,1.); near=min(near,dot(d,d)); }
          off=sqrt(near)-6.; w.y=top+mix(-26.,(big(w.xz)-15.)*mix(.35,1.1,smoothstep(25.,120.,off)),smoothstep(5.,17.,off)); p=w;
          gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }`,
      fragmentShader: `uniform sampler2D grain; uniform vec3 sun,dark,mild,lit; uniform float top,much; varying vec3 p; varying float off;
        ${HEIGHT}
        float heap(vec2 p){ return big(p)+ridge(texture2D(grain,p*.0047+.6).b)*3.6+ridge(texture2D(grain,p*.0106).b)*1.5; }
        void main(){
          const float e=2.2; float h=heap(p.xz); vec3 n=normalize(vec3(h-heap(p.xz+vec2(e,0.)),e*.9,h-heap(p.xz+vec2(0.,e))));
          float up=h-17., l=dot(n,sun)*.9+.1;
          vec3 c=mix(dark,mild,smoothstep(.1,.62,l+up*.02));
          c=mix(c,lit,smoothstep(.55,1.02,l+up*.025));
          // It thins to mist where it lies on the water or the ground, until there's nothing under it
          float thin=smoothstep(-1.,9.,p.y-(${RIVER.toFixed(1)})+(texture2D(grain,p.xz*.012).r-.5)*7.);
          gl_FragColor=vec4(c,mix(thin,1.,smoothstep(.7,1.,much))*smoothstep(0.,.2,much));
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
    // Over the land, and under whatever else can be seen through
    [this.sea.renderOrder, this.cloud.renderOrder] = [-3, -2];
    this.root.add(this.sea, this.cloud, this.snow);
  }

  resize(high: number) {
    this.high.value = high;
  }

  update(eye: THREE.Vector3, road: Road, trip: Journey, s: number, time: number, sea: number, cloud: number, snow: number) {
    this.time.value = time;
    this.eye.value.copy(eye);
    this.sea.position.set(eye.x, RIVER - 0.15, eye.z);
    [this.much[0].value, this.much[1].value, this.much[2].value] = [cloud > 0.995 ? 0 : smooth(sea, 0.05, 0.9), cloud, snow];
    air.open.value = this.much[0].value;
    air.misty.value = smooth(cloud, 0, 0.3);
    this.sea.visible = air.open.value > 0;
    this.cloud.visible = cloud > 0;
    this.snow.visible = snow > 0;
    // It rises to fill the valley
    this.top.value = RIVER + 10 - 34 * (1 - smooth(cloud, 0, 1));
    // Always the same places on the road, so that what's near it doesn't shift
    this.cut.value = 0;
    this.road.value.forEach((v, i) => {
      const at = (Math.floor(s / 26) - 2 + i) * 26, p = road.at(at), low = trip.dip(at) + trip.dip(at + 26) > 0;
      v.set(p.x, -p.z);
      this.cuts.value[i]!.set(p.x, -p.z, Number(low));
      if (low) this.cut.value = 1;
    });
  }
}
