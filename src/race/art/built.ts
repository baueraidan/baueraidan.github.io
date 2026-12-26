import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { LANE, ROAD_HALF, type Meet } from '../game';
import { CHUNK, type Line, type Mark } from '../journey';
import { air } from './air';
import { Glows } from './glow';
import { at, BEAMS, beams, clamp, fbm, flat, grain, Kit, lerp, MELT, noise, paint, seeded, share, smooth, surface, wind } from './kit';
import { MAPLES, BUSHES, type Nursery, type Plant } from './plants';
import { cover, NIGHT } from './temples';
import { RIVER } from './vista';

/** What's built along the way: a tunnel, a bridge, a timber gallery, a waterfall's cliff, a railway and a village. Each
 * comes a stretch at a time, like the land. */
type Lines = (s: number) => (readonly [d: number, y: number])[];
/** What the land lends whatever's built on it. */
export type Ground = {
  place(s: number, d: number, y?: number, out?: THREE.Vector3): THREE.Vector3;
  strip(from: number, to: number, step: number, line: Lines, material: THREE.Material, options?: { tint?: (s: number, d: number, i: number) => THREE.Color }): THREE.Mesh;
  height(s: number, d: number, x: number, z: number): number;
  soil(s: number, x: number, z: number, y: number, steep: number, out: number, color: THREE.Color): THREE.Color;
  road: { at(s: number): { x: number; z: number; h: number }; y(s: number): number; edges(s: number): [number, number]; apart(s: number, d: number, by?: number): boolean; other(m: Meet, s: number): number; rise(m: Meet, s: number): number; ramps: { s: number }[]; hauls: { s: number }[] };
  grow: Nursery;
};
export type Site = { from: number; to: number; group: THREE.Group; random: () => number; glow: Glows };

const [LO, HI] = [-ROAD_HALF, ROAD_HALF];
const ARCH: readonly (readonly [number, number])[] = (() => {
  const [l, r, n] = [LO - 1.15, HI + 1.4, 22];
  const [m, w] = [(l + r) / 2, (r - l) / 2];
  const up = [-0.4, 0.4, 1.2, 2, 2.8];
  return [...up.map((y) => [l, y] as const), ...Array.from({ length: n + 1 }, (_, i) => [m + Math.cos(Math.PI * (1 - i / n)) * w, 3.6 + Math.sin(Math.PI * (1 - i / n)) * 6.2] as const), ...up.reverse().map((y) => [r, y] as const)];
})();
/** The arch, this much bigger, as an outline. */
const outline = (grow: number) => Array.from({ length: 25 }, (_, i) => {
  const [l, r] = [LO - 1.15 - grow, HI + 1.4 + grow];
  if (i === 0 || i === 24) return [i ? r : l, -0.4] as const;
  const t = Math.PI * (1 - (i - 1) / 22);
  return [(l + r) / 2 + (Math.cos(t) * (r - l)) / 2, 3.6 + Math.sin(t) * (6.2 + grow)] as const;
});

/** Lit for every pixel, in the road's own terms: along it, across it, above it. */
function inside(what: 'lining' | 'road' | 'plain', gallery: boolean) {
  return share(new THREE.ShaderMaterial({
    side: THREE.DoubleSide, transparent: what === 'road' && !gallery,
    uniforms: { grain: { value: grain() }, sun: air.sun, sunlight: air.sunlight, skylight: air.skylight, ...beams },
    // `more` is how far it is to the end, and which way the road faces
    vertexShader: 'attribute vec3 loc; attribute vec4 color; attribute vec2 more; varying vec3 l, n, t, w, o; varying vec2 m; varying float far; void main(){ o=position; l=loc; n=normal; t=color.rgb; m=more; vec4 q=viewMatrix*vec4(position,1.); w=q.xyz; far=length(w); gl_Position=projectionMatrix*q; }',
    fragmentShader: `
      #define LINING ${what === 'lining' ? 1 : 0}
      #define ROAD ${what === 'road' ? 1 : 0}
      #define GALLERY ${gallery ? 1 : 0}
      const vec2 edge = vec2(${LO.toFixed(3)}, ${HI.toFixed(3)});
      uniform sampler2D grain; uniform vec3 sun, sunlight, skylight; varying vec3 l, n, t, w, o; varying vec2 m; varying float far;
      ${BEAMS}
      float line(float x, float at, float wide){ float f=fwidth(x)*.8; return 1.-smoothstep(wide-f, wide+f, abs(x-at)); }
      float every(float x, float gap, float wide){ return line(mod(x+gap*.5, gap), gap*.5, wide)*smoothstep(gap*.45, gap*.12, fwidth(x)); }
      // Long lamps along both haunches, every 10 m
      float lamps(vec3 p, vec3 nn, float side){
        float sum=0., k=floor(p.x/10.);
        for(int i=-1;i<=1;i++){ float s=(k+float(i))*10.+5.; vec3 v=vec3(clamp(p.x,s-1.5,s+1.5),side*4.35,7.75)-p; float r=dot(v,v); sum+=max(dot(nn,v)/sqrt(r),0.)/(r*.11+.75); }
        return sum;
      }
      void main(){
        ${MELT}
        vec3 nn=normalize(n), c=t;
        float g1=texture2D(grain, vec2(l.x*.05, (l.y+l.z)*.09)).r, g3=texture2D(grain, vec2(l.x*.31,(l.y+l.z)*.37)).r;
        #if LINING
        // Tiles to shoulder height under a red band, cast panels over them
        if (l.z < 3.05) {
          float row=floor(l.z/.3), off=mod(row,2.)*.3;
          float id=fract(sin(dot(vec2(floor((l.x+off)/.6),row),vec2(12.99,78.2)))*43758.5);
          c=mix(vec3(.83,.78,.68),vec3(.93,.90,.82),id)*(1.-.42*max(every(l.x+off,.6,.012),every(l.z,.3,.012)));
          c*=mix(.62,1.,smoothstep(.0,.9,l.z+(g1-.5)*.6));
          if (l.z>2.45) c=vec3(.86,.13,.06)*(1.-.35*max(every(l.x,.6,.012),line(l.z,2.75,.012)));
        } else {
          c=vec3(.52,.47,.52)*(.86+.28*g1)*(.9+.2*texture2D(grain, vec2(l.x*.014, (l.y-l.z)*.03)).g);
          c*=1.-.5*every(l.x,5.,.035);
          c*=1.-.28*smoothstep(.62,.8,texture2D(grain,vec2(l.x*.09,l.z*.008)).r);
        }
        #elif ROAD
        c=vec3(.19,.19,.27)*(.8+.4*g3)*(.9+.2*g1);
        float lane=${LANE.toFixed(2)};
        c*=mix(.84,1.,smoothstep(.0,.5,min(abs(abs(mod(l.y+lane*1.5,lane)-lane*.5)-.82),1.)));
        float mark=line(l.y,edge.x+.22,.09)+line(l.y,edge.y-.22,.09)+line(abs(l.y),lane*.5,.075)*(1.-smoothstep(3.1,3.2,mod(l.x,8.)));
        c=mix(c,vec3(.93,.90,.80),clamp(mark,0.,1.)*(.8+.2*g1));
        #else
        c*=.88+.24*g1;
        #endif
        vec3 lit;
        #if GALLERY
          // Sun through the open side and the creepers overhead, cut into bars by the posts, the beams and the parapet
          float sh=sin(m.y), ch=cos(m.y);
          vec3 sd=vec3(sh*sun.x-ch*sun.z, ch*sun.x+sh*sun.z, sun.y);
          float reach=(edge.y+1.45-l.y)/max(sd.y,.05), hs=l.x+sd.x*reach, hz=l.z+sd.z*reach, soft=.05+abs(reach)*.012;
          float post=abs(mod(hs+4.,8.)-4.);
          float bar=smoothstep(.36-soft,.36+soft,post)*smoothstep(.95-soft,.95+soft,hz)*(1.-.75*(smoothstep(6.45-soft*2.,6.45+soft*2.,hz)-smoothstep(6.95-soft*2.,6.95+soft*2.,hz)));
          float r2=(7.45-l.z)/max(sd.z,.05), s2=l.x+sd.x*r2, d2=l.y+sd.y*r2, so=.04+max(r2,0.)*.012;
          float roof=(1.-smoothstep(edge.y-1.6,edge.y+1.2,d2))*step(.3,r2), beam=abs(mod(s2+2.,4.)-2.);
          float leaf=smoothstep(.46,.54,texture2D(grain,vec2(s2,d2)*.034).r+smoothstep(edge.y-5.,edge.y+1.,d2)*.12-.03);
          bar*=1.-roof*(1.-smoothstep(.2-so,.2+so,beam)*(1.-.8*leaf));
          if (l.y>edge.y+.9) bar=l.y>edge.y+1.4?1.:0.;
          float day=max(dot(nn,sd),0.), open=1.-smoothstep(0.,15.,edge.y+2.-l.y);
          lit=sunlight*bar*(ROAD==1?max(day,.62):day)+skylight*(.5+.6*open)*(.72+.28*abs(nn.y))+sunlight*vec3(.2,.16,.17)*smoothstep(11.,1.,l.z)*(.55-.45*nn.z)*.8;
          lit+=skylight*(exp(-l.x/5.)+exp(-m.x/5.))*.4;
          if (ROAD==1) c*=1.25;
        #else
          lit=vec3(.085,.09,.21)+(lamps(l,nn,-1.)+lamps(l,nn,1.))*vec3(1.75,1.155,.525);
          lit+=vec3(.26,.15,.10)*(.55-.45*nn.z)*smoothstep(9.8,0.,l.z);
          float way=exp(-l.x/7.)+exp(-m.x/11.);
          lit+=skylight*way*(ROAD==1?1.5:1.);
          #if ROAD
            // The lamps, and the daylight ahead, again in the shine of the road
            float up=clamp(-normalize(w).y,.03,1.), sh=0., along=mod(l.x,10.)-5.;
            for(int i=0;i<2;i++){ float dy=(l.y-(i==0?-2.7:2.7))/(.75+.45*g1); sh+=exp(-dy*dy)*(.35+.65*exp(-along*along/9.)); }
            c+=vec3(1.,.66,.30)*sh*.13*(1.-up*.6)*(.55+.9*g3)+skylight*smoothstep(46.,4.,m.x)*.4*(1.-up)*(.6+.6*g3);
          #elif LINING
            if (l.z<3.05) { float along=mod(l.x,10.)-5.; c+=vec3(1.,.66,.30)*exp(-along*along/3.2)*exp(-pow((l.z-1.9)/1.1,2.))*.12; }
          #endif
        #endif
        lit*=mix(.45,1.,ROAD==1?smoothstep(edge.x-1.15,edge.x-.2,l.y)*(GALLERY==1?1.:smoothstep(edge.y+1.4,edge.y+.4,l.y)):smoothstep(-.3,.7,l.z));
        #if !ROAD
        lit+=beams(o,nn);
        #endif
        c*=lit;
        gl_FragColor=vec4(c/(1.+c*.18),1.);
        #if ROAD && !GALLERY
        // It gives way to the road outside
        gl_FragColor.a=smoothstep(2.,20.,min(l.x,m.x)+(g1-.5)*9.);
        #endif
        #include <colorspace_fragment>
      }`,
  }));
}

/** Gathers flat faces for one of those materials. `start` and `end` are the whole thing's. */
class Room {
  private lists = { position: [] as number[], normal: [] as number[], color: [] as number[], loc: [] as number[], more: [] as number[] };
  private v = new THREE.Vector3();
  constructor(private g: Ground, private start: number, private end: number) {}

  quad(q: (readonly [number, number, number])[], n: readonly [number, number, number], c: THREE.Color, m = n) {
    const { position, normal, color, loc, more } = this.lists;
    for (const i of [0, 1, 2, 0, 2, 3]) {
      const [s, d, y] = q[i]!;
      this.g.place(s, d, y, this.v).toArray(position, position.length);
      normal.push(...(i === 0 || i === 1 ? n : m));
      color.push(c.r, c.g, c.b);
      loc.push(s - this.start, d, y);
      more.push(this.end - s, this.g.road.at(s).h);
    }
  }
  /** Runs an outline along the road, facing whichever way `turn` says. */
  sweep(from: number, to: number, line: readonly (readonly [number, number])[], color = '#fff', turn = 1, step = 4) {
    const c = new THREE.Color(color);
    const face = line.slice(1).map(([d, y], i) => {
      const [p, q] = line[i]!;
      const l = Math.hypot(d - p, y - q);
      return [((y - q) / l) * turn, (-(d - p) / l) * turn] as const;
    });
    const round = line.length > 9;
    const at = (i: number): readonly [number, number, number] => {
      const [u, v] = [face[Math.max(i - 1, 0)]!, face[Math.min(i, face.length - 1)]!];
      const l = Math.hypot(u[0] + v[0], u[1] + v[1]);
      return [0, (u[0] + v[0]) / l, (u[1] + v[1]) / l];
    };
    const n = Math.max(1, Math.round((to - from) / step));
    for (let r = 0; r < n; r++) for (let i = 1; i < line.length; i++) {
      const [s0, s1] = [from + (r / n) * (to - from), from + ((r + 1) / n) * (to - from)];
      const [p, q] = [line[i - 1]!, line[i]!];
      const flat = [0, ...face[i - 1]!] as const;
      this.quad([[s0, ...p], [s1, ...p], [s1, ...q], [s0, ...q]], round ? at(i - 1) : flat, c, round ? at(i) : flat);
    }
    return this;
  }
  /** `l` along the road, `w` across it, `h` high. */
  box(s: number, d: number, y: number, l: number, w: number, h: number, color: string) {
    const c = new THREE.Color(color);
    const [a, b, e, f, u, v] = [s - l / 2, s + l / 2, d - w / 2, d + w / 2, y - h / 2, y + h / 2];
    this.quad([[a, e, u], [a, f, u], [a, f, v], [a, e, v]], [-1, 0, 0], c);
    this.quad([[a, e, u], [b, e, u], [b, e, v], [a, e, v]], [0, -1, 0], c);
    this.quad([[a, f, u], [b, f, u], [b, f, v], [a, f, v]], [0, 1, 0], c);
    this.quad([[a, e, u], [b, e, u], [b, f, u], [a, f, u]], [0, 0, -1], c);
    this.quad([[a, e, v], [b, e, v], [b, f, v], [a, f, v]], [0, 0, 1], c);
    return this;
  }
  mesh(material: THREE.Material) {
    const g = new THREE.BufferGeometry();
    for (const [name, list] of Object.entries(this.lists)) g.setAttribute(name, new THREE.Float32BufferAttribute(list, name === 'more' ? 2 : 3));
    return new THREE.Mesh(g, material);
  }
}

/** Everything `every` metres from `start` that falls in this stretch. */
function* along(start: number, every: number, { from, to }: { from: number; to: number }) {
  for (let i = Math.ceil((from - start) / every - 1e-6); start + i * every < to - 1e-6; i++) yield start + i * every;
}

/** Everything they're made of, made once on each thread. */
export function works() {
  const blocks = paint(512, (g, w, h) => {
    const r = seeded(5);
    g.fillStyle = '#6d675c';
    g.fillRect(0, 0, w, h);
    for (let j = 0; j < 16; j++) for (let x = -r() * 30; x < w; ) {
      const [k, l] = [30 + r() * 35, 128 + r() * 52];
      g.fillStyle = `rgb(${l},${l * 0.96},${l * 0.87})`;
      g.beginPath();
      g.rect(x + 1.5, (j * h) / 16 + 1.5, k - 3, h / 16 - 3);
      g.fill();
      if (r() < 0.35) {
        g.fillStyle = `rgba(110,130,60,${0.2 + r() * 0.4})`;
        g.beginPath();
        g.ellipse(x + k / 2, (j * h) / 16 + 6, k * 0.45, 8, 0, 0, 7);
        g.fill();
      }
      x += k;
    }
  });
  blocks.wrapS = blocks.wrapT = THREE.RepeatWrapping;
  blocks.repeat.set(1 / 13, 1 / 13);
  return {
    tunnel: { lining: inside('lining', false), road: inside('road', false), plain: inside('plain', false) },
    gallery: { road: inside('road', true), plain: inside('plain', true) },
    /** Painted steel, cut stone and timber. */
    solid: surface({ brush: 0.13, double: true }),
    face: surface({ map: blocks, brush: 0.16, double: true }),
    bright: flat({ bright: 1.2 }), plain: flat(),
    foam: flat({ clear: true }),
    water: torrent(), mist: mist(),
    houses: Array.from({ length: 6 }, (_, i) => house(i)),
  };
}
export type Works = ReturnType<typeof works>;

/** Falling water, in strands that part and break up on the way down. `flow` is how far across, 0 to 1, metres across,
 * metres down, and how far down, 0 to 1; whole numbers more of that for the loose spray in front. */
const torrent = () => share(new THREE.ShaderMaterial({
  transparent: true, depthWrite: false, side: THREE.DoubleSide,
  uniforms: { grain: { value: grain() }, tint: air.water, wind },
  vertexShader: 'attribute vec4 flow; varying vec4 f; varying float far; void main(){ f=flow; vec4 q=modelViewMatrix*vec4(position,1.); far=length(q.xyz); gl_Position=projectionMatrix*q; }',
  fragmentShader: `uniform sampler2D grain; uniform vec3 tint; uniform float wind; varying vec4 f; varying float far;
    void main(){ ${MELT}
      float loose=step(1.5,f.w), v=f.w-loose*2., x=f.y, m=f.z;
      // Strands: broad ones, fine ones, and clumps, each falling at its own pace
      float a=texture2D(grain,vec2(x*.052,m*.0065-wind*.1)).r, b=texture2D(grain,vec2(x*.11+.4,m*.012-wind*.21)).r, c=texture2D(grain,vec2(x*.03+.7,m*.009-wind*.075)).b;
      float n=a*.45+b*.3+c*.25, edge=min(f.x,1.-f.x)*2.;
      // White where it strikes a ledge
      float hit=exp(-pow((v-.36)*22.,2.))+exp(-pow((v-.68)*20.,2.))+smoothstep(.86,1.,v);
      float k=smoothstep(.1,.42,edge*1.25+(n-.5)*2.4)*mix(1.,smoothstep(.33,.47,n+hit*.12),smoothstep(.08,.7,v)*.75);
      k=mix(k,smoothstep(.52,.64,n+hit*.07)*smoothstep(0.,.5,edge+(c-.5))*.85,loose)*smoothstep(0.,.03,v);
      vec3 deep=mix(vec3(.12,.27,.38),vec3(.3,.52,.64),smoothstep(.3,.5,a));
      vec3 col=mix(deep,vec3(.93,.97,1.),smoothstep(.4,.6,n+hit*.16+loose*.1));
      gl_FragColor=vec4(col*tint,k);
      #include <colorspace_fragment>
    }`,
}));

/** Spray hanging in the air: soft puffs, always facing the eye, that swell, drift and thin. `puff` is each one's size,
 * where it is in its life, how thick, and how far it rises. */
const mist = () => share(new THREE.ShaderMaterial({
  transparent: true, depthWrite: false,
  uniforms: { grain: { value: grain() }, tint: air.water, wind },
  vertexShader: `attribute vec2 corner; attribute vec4 puff; uniform float wind; varying vec2 c; varying float k, seed, far;
    void main(){ float t=fract(puff.y+wind*(.07+puff.y*.05)); vec4 q=modelViewMatrix*vec4(position+vec3(sin(puff.y*40.)*t*3.,puff.w*t,cos(puff.y*40.)*t*3.),1.); far=length(q.xyz);
      q.xy+=corner*puff.x*(.55+t*.75); c=corner; k=puff.z*smoothstep(0.,.25,t)*smoothstep(1.,.45,t)*smoothstep(4.,16.,far); seed=puff.y; gl_Position=projectionMatrix*q; }`,
  fragmentShader: `uniform sampler2D grain; uniform vec3 tint; uniform float wind; varying vec2 c; varying float k, seed, far;
    void main(){ ${MELT}
      float n=texture2D(grain,c*.07+seed*7.+vec2(0.,-wind*.012)).b*.6+texture2D(grain,c*.16+seed*3.-vec2(0.,wind*.02)).b*.4;
      float a=smoothstep(1.,.1,length(c)+(.5-n)*.9)*smoothstep(1.,.65,length(c))*k;
      gl_FragColor=vec4(vec3(.8,.89,.95)*tint,a);
      #include <colorspace_fragment>
    }`,
}));

export function tunnel(m: Mark, g: Ground, site: Site, w: Works) {
  const { from, to, group, glow, random } = site;
  const [a, b] = [m.from, m.to];
  group.add(new Room(g, a, b).sweep(from, to, ARCH).mesh(w.tunnel.lining), new Room(g, a, b).sweep(from, to, [[LO - 1.15, 0.05], [HI + 1.4, 0.05]], '#fff', -1).mesh(w.tunnel.road));
  const room = new Room(g, a, b);
  // Raised walkways, with a yellow edge
  for (const [d, side] of [[LO - 0.65, -1], [HI + 0.85, 1]] as const) {
    const e = d - side * 0.5;
    room.sweep(from, to, [[d - 0.55, 0.42], [d + 0.55, 0.42]], '#8d8a88', -1).sweep(from, to, [[e, 0], [e, 0.42]], '#b9b2a4', side).sweep(from, to, side < 0 ? [[e - 0.1, 0.43], [e, 0.43]] : [[e, 0.43], [e + 0.1, 0.43]], '#e8b23a', -1);
  }
  const shine = new Kit(), dull = new Kit();
  const put = (kit: Kit, shape: THREE.BufferGeometry, color: string, s: number, d: number, y: number) => {
    const v = g.place(s, d, y);
    kit.add(shape, color, at(v.x, v.y, v.z, -g.road.at(s).h));
  };
  for (const s of along(a + 5, 10, site)) for (const d of [-4.35, 4.35]) {
    room.box(s, d, 8.02, 3.3, 0.62, 0.2, '#3b3e48');
    for (const u of [-1.2, 1.2]) room.box(s + u, d, 8.4, 0.08, 0.08, 0.7, '#3b3e48');
    put(shine, new THREE.BoxGeometry(0.46, 0.1, 3), '#fff2d0', s, d, 7.9);
    glow.disc(g.place(s, d, 7.7), 3.4, '#ffb45c', 0.42);
  }
  // Cable trays and pipes
  for (const x of [-1, 1]) for (const [d, y, wide, high, color] of [[5.95, 6.05, 0.5, 0.1, '#5a5f6c'], [6, 6.2, 0.12, 0.12, '#23252c'], [6.35, 3.32, 0.12, 0.12, '#9a3324']] as const) for (const s of along(a + 3, 6, site)) room.box(s, x * d, y, 6, wide, high, color);
  // Fans in pairs
  for (const s of along(a + 30, 40, site)) for (const d of [-1.25, 1.25]) {
    put(dull, new THREE.CylinderGeometry(0.62, 0.62, 3.4, 16, 1, true).rotateX(Math.PI / 2), '#4d525f', s, d, 8.75);
    for (const u of [-1.72, 1.72]) put(dull, new THREE.TorusGeometry(0.62, 0.07, 6, 20), '#8b8f9b', s + u, d, 8.75);
    put(dull, new THREE.CircleGeometry(0.6, 16), '#1b1d26', s - 1.2, d, 8.75);
    put(dull, new THREE.CircleGeometry(0.2, 12), '#6d7280', s - 1.3, d, 8.75);
  }
  // Ways out, under a green light
  for (const s of along(a + 24, 40, site)) {
    room.box(s, LO - 1.06, 1.65, 2.3, 0.16, 2.5, '#6b6f7a').box(s, LO - 0.97, 1.6, 1.9, 0.04, 2.3, '#1f8f5c');
    put(shine, new THREE.BoxGeometry(0.5, 0.42, 1.5), '#4dff9a', s, LO - 0.77, 3.45);
    glow.disc(g.place(s, LO - 0.42, 3.4), 3.2, '#2dff88', 0.5);
  }
  group.add(room.mesh(w.tunnel.plain), shine.mesh(w.bright));
  if (from <= a + 1e-6 || dull) if ([...along(a + 30, 40, site)].length) group.add(dull.mesh(w.plain));

  // The hill over it, and the woods on that
  const [L, R] = [-34, 40];
  const rise = (d: number) => 14.6 + 3 * Math.exp(-((d - 1) ** 2) / 90);
  const top = (s: number, d: number) => rise(d) + smooth(s - a, 0, 26) * (5 + fbm(s * 0.05, d * 0.05, 3) * 7) + (d < 0 ? Math.max(-d - 10, 0) * 0.7 * smooth(s - a, 0, 20) : 0);
  const c = new THREE.Color();
  group.add(g.strip(from, to, 4, (s) => Array.from({ length: 20 }, (_, i) => lerp(L, R, i / 19)).map((d) => [d, top(s, d) - 0.2] as const), w.solid, { tint: (s, d) => { const v = g.place(s, d); return g.soil(s, v.x, -v.z, 12, 0.3, 12, c); } }));
  const first = from < a + 1;
  const trees: Plant[] = [];
  for (let s = from + 2; s < to; s += first ? 3.6 : 6) for (let i = 0; i < 7; i++) {
    const d = lerp(L + 2, R - 3, (i + random()) / 7);
    if (random() < 0.26) continue;
    const v = g.place(s, d, top(s, d) - 0.5);
    trees.push({ x: v.x, y: v.y, z: v.z, size: 0.75 + random() * 0.5, turn: random() * 7, tones: MAPLES[0]! });
  }
  if (!first) return { near: [] as Plant[], far: trees, bush: [] as Plant[] };

  // The mouth: a stone face with a ring of cut stones
  const face = new THREE.Shape();
  face.moveTo(L, -3);
  for (let i = 0; i <= 40; i++) face.lineTo(lerp(L, R, i / 40), rise(lerp(L, R, i / 40)));
  face.lineTo(R, -24);
  face.lineTo(12, -24);
  face.lineTo(12, -3);
  const hole = new THREE.Path();
  outline(0.02).forEach(([d, y], i) => (i ? hole.lineTo(d, y) : hole.moveTo(d, y)));
  face.holes.push(hole);
  const stand = (mesh: THREE.Mesh) => {
    g.place(a, 0, 0, mesh.position);
    mesh.rotation.y = -g.road.at(a).h;
    group.add(mesh);
  };
  const wall = new THREE.ShapeGeometry(face);
  wall.setAttribute('color', new THREE.BufferAttribute(new Float32Array(wall.attributes.position!.count * 3).fill(1), 3));
  stand(new THREE.Mesh(wall, w.face));
  const ring = new Kit();
  const points = outline(0.45);
  for (let i = 1; i < points.length; i++) {
    const [p, q] = [points[i - 1]!, points[i]!];
    const long = Math.hypot(q[0] - p[0], q[1] - p[1]);
    const n = Math.max(1, Math.round(long / 1.1));
    for (let k = 0; k < n; k++) ring.add(new THREE.BoxGeometry((long / n) * 0.95, 1.05, 0.7), ['#cfc6b4', '#bdb4a3', '#d8cfbd'][(i + k) % 3]!, new THREE.Matrix4().makeRotationZ(Math.atan2(q[1] - p[1], q[0] - p[0])).setPosition(lerp(p[0], q[0], (k + 0.5) / n), lerp(p[1], q[1], (k + 0.5) / n), 0.18));
  }
  stand(ring.box(R - L, 0.5, 1.1, (L + R) / 2, 14.5, 0.1, '#c9c0ae').mesh(w.solid));
  const bush = Array.from({ length: 26 }, (_, i): Plant => {
    const d = lerp(-18, 22, (i + random()) / 26);
    const v = g.place(a - 0.35, d, rise(d) - 0.5 - random() ** 2 * 2.4);
    return { x: v.x, y: v.y, z: v.z, size: 0.5 + random() * 0.5, turn: random() * 7, tones: BUSHES[0]! };
  });
  return { near: trees, far: [] as Plant[], bush };
}

export function gallery(m: Mark, g: Ground, site: Site, w: Works) {
  const { from, to, group, random } = site;
  const [a, b] = [m.from, m.to];
  group.add(new Room(g, a, b).sweep(from, to, [[LO - 1.15, 0.05], [HI + 0.95, 0.05]], '#fff', -1, 3).mesh(w.gallery.road));
  const room = new Room(g, a, b);
  room.sweep(from, to, [[LO - 1.15, 0], [LO - 1.15, 7.4]], '#d9c8ac', 1, 3).sweep(from, to, [[HI + 0.95, 0], [HI + 0.95, 0.95], [HI + 1.95, 0.95], [HI + 1.95, -3]], '#b8afa4', -1, 3);
  for (const s of along(a, 4, { from, to: to >= b ? b + 1 : to })) {
    room.box(s, (LO + HI) / 2 + 0.5, 7.45, 0.38, HI - LO + 5, 0.5, '#8a4a30').box(s, HI + 3.02, 7.45, 0.34, 0.06, 0.44, '#e8d9b8');
    if (Math.round((s - a) / 4) % 2) continue;
    room.box(s, HI + 1.45, 3.8, 0.5, 0.5, 5.8, '#a3492c').box(s, HI + 1.45, 1.2, 0.8, 0.8, 0.6, '#cfc6b6').box(s, HI + 1.45, 6.3, 1.9, 0.44, 0.34, '#9a4a30').box(s, LO - 0.98, 3.8, 0.5, 0.4, 7.2, '#a3492c');
  }
  for (const s of along(a + 2, 4, site)) {
    for (const d of [-3, 0.4, 3.8]) room.box(s, d, 7.8, 4.05, 0.24, 0.24, '#9a5636');
    room.box(s, HI + 1.45, 6.75, 4.05, 0.56, 0.56, '#a3492c').box(s, LO - 0.98, 7.05, 4.05, 0.45, 0.4, '#a3492c').box(s, LO - 0.75, 0.3, 4.05, 0.7, 0.4, '#a69d93');
  }
  group.add(room.mesh(w.gallery.plain));
  // Creepers over the edge, and trees above
  const plant = (s: number, d: number, y: number, size: number): Plant => {
    const v = g.place(s, d, y);
    return { x: v.x, y: v.y, z: v.z, size, turn: random() * 7, tones: BUSHES[0]! };
  };
  const any = () => lerp(from, to, random());
  const bush = Array.from({ length: 46 }, (_, i) => (i % 5 ? plant(any(), HI + 2.6 - random() ** 2 * 7, 7.6 - random() ** 3 * 1.4, 0.35 + random() * 0.45) : plant(any(), LO - 1 + random() * 2.4, 7.9, 0.45 + random() * 0.4)));
  const near = [...along(a + 2, 5.5, site)].flatMap((s) => [plant(s + random() * 3, LO - 7 - random() * 3, 8.2, 0.8 + random() * 0.5), plant(s + random() * 3, LO - 12 - random() * 3, 12.2, 0.8 + random() * 0.5)]);
  return { near, far: [] as Plant[], bush };
}

export function bridge(m: Mark, g: Ground, site: Site, w: Works) {
  const { from, to, group } = site;
  const [a, b] = [m.from, m.to];
  const [red, dark, stone] = [new THREE.Color('#cf3f2a'), new THREE.Color('#8f2f24'), new THREE.Color('#c9bfae')];
  const [p0, p1] = [a + 26, b - 26];
  const rise = (s: number) => 4 * ((s - p0) / (p1 - p0)) * (1 - (s - p0) / (p1 - p0)) * 27 - 5;
  const kit = new Kit();
  const [start, end] = [Math.max(from, p0), Math.min(to, p1)];
  for (const side of [-1, 1]) {
    const e = side * (ROAD_HALF + 0.9);
    group.add(g.strip(from, to, 4, () => [[e - side * 0.35, 0.02], [e - side * 0.35, 0.32], [e + side * 0.35, 0.32], [e + side * 0.35, -2.2], [e - side * 0.6, -2.2]], w.solid, { tint: () => red }));
    for (const y of [0.75, 1.2]) group.add(g.strip(from, to, 4, () => [[e - 0.07, y], [e - 0.07, y + 0.13], [e + 0.07, y + 0.13], [e + 0.07, y], [e - 0.07, y]], w.solid, { tint: () => red }));
    for (const s of along(a, 4, site)) {
      const v = g.place(s, e), turn = -g.road.at(s).h;
      kit.box(0.2, 1.3, 0.2, v.x, v.y + 0.85, v.z, '#cf3f2a', turn).box(0.34, 0.16, 0.34, v.x, v.y + 1.56, v.z, '#cf3f2a', turn);
    }
    // The great arch, with its hangers
    const x = e + side * 0.95;
    if (end > start) group.add(g.strip(start, end, 3, (s) => [[x - 0.62, rise(s)], [x - 0.62, rise(s) + 1.9], [x + 0.62, rise(s) + 1.9], [x + 0.62, rise(s)], [x - 0.62, rise(s)]], w.solid, { tint: () => red }));
    for (const s of along(p0 + 14, 9, { from: start, to: Math.min(end, p1 - 12) })) if (rise(s) > 1.5) {
      const v = g.place(s, x);
      kit.add(new THREE.CylinderGeometry(0.11, 0.11, rise(s), 5, 1, true), '#8f2f24', at(v.x, v.y + rise(s) / 2, v.z));
    }
    for (const s of [a + 4, a + 26, b - 26, b - 4]) if (s >= from && s < to) {
      const v = g.place(s, e - side * 0.4);
      const h = v.y - RIVER + 8;
      kit.add(new THREE.CylinderGeometry(1.5, 2.1, h, 10), '#c9bfae', at(v.x, v.y - 2 - h / 2, v.z));
    }
    for (const s of [a + 0.8, b - 0.8]) if (s >= from && s < to) {
      const v = g.place(s, e + side * 0.3), turn = -g.road.at(s).h;
      kit.box(1.5, 3.4, 1.5, v.x, v.y + 1.2, v.z, '#cfc6b4', turn).box(1.9, 0.4, 1.9, v.x, v.y + 3, v.z, '#b8ae9c', turn);
    }
  }
  void dark;
  // What the road comes off at each end: cut stone, down into the water, with wings to hold back the land
  for (const s of [a + 1.3, b - 1.3]) if (s >= from && s < to) {
    const v = g.place(s, 0), deep = v.y - RIVER + 9;
    for (const [wide, top, thick] of [[ROAD_HALF * 2 + 5, 0.12, 2.6], [ROAD_HALF * 2 + 17, 2.6, 2]] as const) {
      const mesh = new Kit().add(new THREE.BoxGeometry(wide, deep, thick), '#d8cdb9').mesh(w.face);
      const q = mesh.geometry.attributes.position!;
      mesh.geometry.setAttribute('uv', new THREE.Float32BufferAttribute(Array.from({ length: q.count }, (_, i) => [q.getX(i) + q.getZ(i), q.getY(i)]).flat(), 2));
      mesh.position.set(v.x, v.y - top - deep / 2, v.z);
      mesh.rotation.y = -g.road.at(s).h;
      group.add(mesh);
    }
  }
  group.add(g.strip(from, to, 4, () => [[LO - 1, -0.08], [HI + 1, -0.08]], w.solid, { tint: () => stone }), kit.mesh(w.solid));
}

/** The cliff a waterfall comes off, and the fall itself, straight down to a pool behind the wall. */
export function fall(m: Mark, g: Ground, site: Site, w: Works) {
  const { group, random } = site;
  const s0 = m.s, lo = g.road.edges(s0)[0];
  const rock = new THREE.BoxGeometry(46, 52, 16, 40, 40, 6).toNonIndexed();
  const p = rock.attributes.position!;
  for (let i = 0; i < p.count; i++) {
    const [x, y, z] = [p.getX(i), p.getY(i), p.getZ(i)];
    const [f, crack] = [fbm(x * 0.09 + 3, y * 0.05, 5), fbm(x * 0.35, y * 0.08 + 9, 3)];
    p.setXYZ(i, x * (1.15 - (y / 52) * 0.35), y - (Math.abs(x) / 23) ** 2 * 14 * smooth(y, -10, 26), z + (z > 0 ? (f - 0.5) * 9 + (crack - 0.5) * 4 - (y > 0 ? (y / 26) * 4 : 0) : 0));
  }
  rock.computeVertexNormals();
  const n = rock.attributes.normal!;
  const cliff = new Kit().add(rock, (x, y, _z, i) => new THREE.Color('#625c5a').lerp(new THREE.Color('#ab9e8e'), clamp(fbm(x * 0.12, y * 0.3, 3) * 1.2 - 0.1, 0, 1)).lerp(new THREE.Color('#6f8a3c'), smooth(n.getY(i), 0.3, 0.7) * 0.9)).mesh(w.solid);
  g.place(s0, lo - 21, 20, cliff.position);
  cliff.rotation.y = -g.road.at(s0).h + Math.PI / 2;
  group.add(cliff);
  // The fall, in three, each with loose spray in front of it, stepping out where it strikes a ledge
  const position: number[] = [], flow: number[] = [], index: number[] = [];
  const falls = [[s0, 10.5, lo - 8, 44], [s0 - 9, 4.4, lo - 7, 33], [s0 + 9.5, 5.4, lo - 9, 37]] as const;
  const out = (v: number) => -7 * (1 - v) ** 3 + 0.9 * smooth(v, 0.33, 0.38) + 0.9 * smooth(v, 0.65, 0.7);
  for (const loose of [0, 1]) for (const [s, wide, d0, high] of falls) for (let i = 0; i <= 30; i++) for (let j = 0; j <= 6; j++) {
    const [v, e] = [i / 30, j / 3 - 1];
    const across = e * wide * (0.42 + v * 0.2 + loose * 0.05) + (noise(v * 5 + s, e) - 0.5) * 0.8;
    g.place(s + across, d0 + out(v) + 1.2 * (1 - Math.abs(e)) + loose * (0.5 + v * 0.9), high * (1 - v) + 2 * v).toArray(position, position.length);
    flow.push((e + 1) / 2, across + s * 1.7 + loose * 31, (high - 2) * v, v * 0.999 + loose * 2);
    const k = position.length / 3 - 1;
    if (i && j) index.push(k - 8, k - 7, k, k - 8, k, k - 1);
  }
  const sheet = new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(position, 3)).setAttribute('flow', new THREE.Float32BufferAttribute(flow, 4));
  sheet.setIndex(index);
  const water = new THREE.Mesh(sheet, w.water);
  // Rocks it breaks over
  const rocks = new Kit();
  for (const [s, , d0, high] of falls) for (const v of [0.36, 0.68]) for (let i = 0; i < 3; i++) {
    const r = (0.8 + random() * 1.1) * (high > 40 ? 1 : 0.62);
    const stone = new THREE.IcosahedronGeometry(r, 1);
    const q = stone.attributes.position!;
    for (let j = 0; j < q.count; j++) {
      const f = 0.75 + noise(q.getX(j) * 1.3 + s + i, q.getY(j) * 1.3 + q.getZ(j)) * 0.5;
      q.setXYZ(j, q.getX(j) * f * 1.3, q.getY(j) * f * 0.8, q.getZ(j) * f);
    }
    stone.computeVertexNormals();
    const p = g.place(s + (i - 1 + (random() - 0.5) * 0.7) * (high > 40 ? 3.2 : 1.1), d0 + out(v) - 0.5 + random() * 0.5, high * (1 - v) + 2 * v - 0.4);
    rocks.add(stone, (_x, y) => new THREE.Color('#4c4a4d').lerp(new THREE.Color('#8b857d'), smooth(y, -r, r)), at(p.x, p.y, p.z, random() * 6));
  }
  group.add(rocks.mesh(w.solid), water);
  // Mist: thick at the foot and over the wall, thinner where it strikes the ledges
  const spots: number[] = [], corner: number[] = [], puff: number[] = [], order: number[] = [];
  const cloud = (s: number, d: number, y: number, size: number, thick: number, rise: number) => {
    const p = g.place(s, d, y), life = random(), k = spots.length / 3;
    for (const [x, y] of [[-1, -1], [1, -1], [1, 1], [-1, 1]] as const) {
      spots.push(p.x, p.y, p.z);
      corner.push(x, y);
      puff.push(size, life, thick, rise);
    }
    order.push(k, k + 1, k + 2, k, k + 2, k + 3);
  };
  for (const [s, wide, d0, high] of falls) {
    for (const v of [0.38, 0.7]) for (let i = 0; i < 4; i++) cloud(s + (random() - 0.5) * wide, d0 + out(v) + 1.5, high * (1 - v) + 2 * v, 2.2 + random() * 2.2, 0.42, 1 + random() * 2);
    for (let i = 0; i < 9; i++) cloud(s + (random() - 0.5) * wide * 1.3, d0 + 1 + random() * 2.5, 3 + random() * 2.5, 3.8 + random() * 3.4, 0.62, 2 + random() * 5);
  }
  for (let i = 0; i < 9; i++) cloud(s0 + (random() - 0.5) * 34, lo - 5 - random() * 3, 5 + random() * 2, 4.5 + random() * 4, 0.36, 1 + random() * 3);
  const veil = new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(spots, 3)).setAttribute('corner', new THREE.Float32BufferAttribute(corner, 2)).setAttribute('puff', new THREE.Float32BufferAttribute(puff, 4));
  veil.setIndex(order);
  group.add(new THREE.Mesh(veil, w.mist));
  const near = Array.from({ length: 22 }, (_, i): Plant => {
    const u = (i % 2 ? 1 : -1) * (9 + random() * 15);
    const v = g.place(s0 + u, lo - 13 - random() * 14, 36 - Math.abs(u) * 0.75 + random() * 3);
    return { x: v.x, y: v.y, z: v.z, size: 0.8 + random() * 0.5, turn: random() * 7, tones: MAPLES[0]! };
  });
  return { near, far: [] as Plant[], bush: [] as Plant[] };
}

/** Three bays of a stone viaduct, starting so far along its line. */
export const BAY = 15;
export function viaduct(line: Line, u: number, w: Works) {
  const kit = new Kit();
  const stone = (x: number, y: number, z: number) => new THREE.Color('#c0b09a').lerp(new THREE.Color('#8f8471'), noise(x * 0.7 + z * 0.5, y * 0.8)).multiplyScalar(0.94 + 0.1 * noise(z * 2, y * 2));
  const [deep, half] = [3.9, BAY / 2];
  const arch = new THREE.Shape();
  arch.moveTo(-half, 0);
  arch.lineTo(half, 0);
  arch.lineTo(half, -30);
  arch.lineTo(half - 1.25, -30);
  arch.lineTo(half - 1.05, -7.4);
  arch.absarc(0, -7.4, half - 1.05, 0, Math.PI, false);
  arch.lineTo(-half + 1.25, -30);
  arch.lineTo(-half, -30);
  const ring = new THREE.Shape();
  ring.absarc(0, -7.4, half - 0.45, 0, Math.PI, false);
  ring.absarc(0, -7.4, half - 1.05, Math.PI, 0, true);
  const cut = (shape: THREE.Shape, d: number) => new THREE.ExtrudeGeometry(shape, { depth: d, bevelEnabled: false, curveSegments: 9 }).translate(0, 0, -d / 2).rotateY(Math.PI / 2);
  const [one, trim] = [cut(arch, deep), cut(ring, deep + 0.36)];
  for (let i = 0; i < 3; i++) {
    const p = line.at(u + (i + 0.5) * BAY);
    const here = at(p.x, line.y, -p.z, -p.h);
    const put = (g: THREE.BufferGeometry, color: Parameters<Kit['add']>[1], m: THREE.Matrix4) => kit.add(g, color, here.clone().multiply(m));
    const beam = (a: number, b: number, x: number, y: number, color: string) => put(new THREE.BoxGeometry(a, b, BAY + 0.35), color, at(x, y, 0));
    put(one, stone, at(0, -0.9, 0));
    put(trim, '#d4c6b0', at(0, -0.9, 0));
    put(new THREE.BoxGeometry(deep + 0.7, 22, 2.9), '#a99b86', at(0, -19, half));
    beam(deep + 1, 0.45, 0, -0.75, '#d4c6b0');
    beam(deep + 0.4, 0.5, 0, -0.4, '#a89c8a');
    for (const s of [-1, 1]) {
      beam(0.3, 0.75, s * (deep / 2 + 0.2), -0.05, '#c6b8a2');
      beam(0.42, 0.14, s * (deep / 2 + 0.2), 0.38, '#ddd0ba');
      beam(0.1, 0.16, s * 0.72, -0.05, '#6b6d76');
    }
  }
  return kit.mesh(w.solid);
}

/** A little red train: its cars, and the bellows between them. Forwards is -z. */
export const CAR_LONG = 16.9;
export function train() {
  const [W, H, C] = [2.8, 2.75, 16.2];
  const body = surface({ brush: 0.05 }), lit = flat({ bright: 1.1 });
  const make = (front: boolean, back: boolean) => {
    const t = new Kit(), lamps = new Kit();
    const round = (w: number, h: number, l: number, r: number, y: number, z: number, c: string) => t.add(new RoundedBoxGeometry(w, h, l, 2, r), c, at(0, y, z));
    round(W, H, C, 0.3, 1 + H / 2, 0, '#f8eedb');
    round(W + 0.05, 1.12, C + 0.02, 0.16, 1.5, 0, '#d23a26');
    t.box(W + 0.08, 0.1, C - 0.3, 0, 2.12, 0, '#f2c14e');
    round(W - 0.5, 0.34, C - 0.8, 0.14, 1 + H + 0.06, 0, '#8d929c');
    for (const q of [-4.6, 0, 4.6]) round(1.5, 0.34, 2.5, 0.1, 1 + H + 0.32, q, '#a9adb5');
    t.box(W - 0.5, 0.5, C - 1.4, 0, 0.82, 0, '#3a3c45');
    for (const q of [-5.2, 5.2]) {
      t.box(W - 0.5, 0.36, 3, 0, 0.5, q, '#2c2e36');
      for (const x of [-0.95, 0.95]) for (const k of [-1, 1]) t.add(new THREE.CylinderGeometry(0.4, 0.4, 0.16, 10).rotateZ(Math.PI / 2), '#1f2026', at(x, 0.42, q + k));
    }
    for (const x of [-1, 1]) {
      t.box(0.05, 0.86, C - 1.3, x * (W / 2 + 0.012), 2.72, 0, '#38566b');
      for (let k = 0; k <= 9; k++) t.box(0.09, 0.92, 0.17, x * (W / 2 + 0.012), 2.72, -C / 2 + 0.7 + (k * (C - 1.4)) / 9, '#f8eedb');
      for (const q of [-5.6, 5.6]) {
        t.box(0.1, 1.95, 1.3, x * (W / 2 + 0.02), 2.12, q, '#e4d8c2');
        for (const u of [-0.3, 0.3]) t.box(0.12, 0.8, 0.44, x * (W / 2 + 0.025), 2.68, q + u, '#38566b');
      }
    }
    for (const [end, s] of [[front, -1], [back, 1]] as const) if (end) {
      const z = (s * C) / 2;
      t.box(W - 0.55, 0.92, 0.07, 0, 2.78, z + s * 0.012, '#2f4a5e').box(0.1, 0.96, 0.1, 0, 2.78, z + s * 0.03, '#f8eedb');
      for (const x of [-0.9, 0.9]) lamps.add(new THREE.CylinderGeometry(0.17, 0.17, 0.1, 12).rotateX(Math.PI / 2), s > 0 ? '#ff4a32' : '#fff3c4', at(x, 1.62, z + s * 0.04));
    }
    const group = new THREE.Group().add(t.mesh(body));
    if (front || back) group.add(lamps.mesh(lit));
    return group;
  };
  const link = () => {
    const t = new Kit();
    for (const k of [-0.32, -0.11, 0.11, 0.32]) t.add(new RoundedBoxGeometry(W - 0.36, H - 0.3, 0.17, 1, 0.05), '#33363f', at(0, 1 + H / 2, k));
    return t.box(W - 0.5, H - 0.42, 1.5, 0, 1 + H / 2, 0, '#23252c').box(0.4, 0.3, 1.8, 0, 0.72, 0, '#23252c').mesh(body);
  };
  const root = new THREE.Group();
  const cars = Array.from({ length: 5 }, (_, i) => make(i === 4, i === 0)), links = Array.from({ length: 4 }, link);
  root.add(...cars, ...links);
  const put = (o: THREE.Object3D, line: Line, a: number, b: number) => {
    const [p, q] = [line.at(a), line.at(b)];
    o.position.set((p.x + q.x) / 2, line.y, -(p.z + q.z) / 2);
    o.rotation.y = -Math.atan2(q.x - p.x, q.z - p.z);
  };
  return {
    root,
    /** Stands it on the line, its tail so far along. Each car sits on its own wheels, so it bends where the line does. */
    at(line: Line, tail: number) {
      cars.forEach((c, i) => put(c, line, tail + i * CAR_LONG + 2.9, tail + i * CAR_LONG + 13.3));
      links.forEach((c, i) => put(c, line, tail + (i + 1) * CAR_LONG - 1.4, tail + (i + 1) * CAR_LONG + 0.7));
    },
  };
}

/** A timber house of the old kind, one floor or two, its paper windows lit. */
function house(kind: number) {
  const kit = new Kit(), warm = new Kit();
  const r = seeded(kind * 77 + 3);
  const two = kind % 3 !== 1;
  const [w, deep, h] = [3.6 + r() * 1.3, 3.3 + r() * 0.8, 3.1];
  const [wood, wall] = [['#5b3b2c', '#6a4632', '#4c342c'][kind % 3]!, ['#e6d6ba', '#d9c4a2', '#8a5a40'][kind % 3]!];
  kit.box(w * 2 + 0.5, 0.5, deep * 2 + 0.5, 0, 0.1, 0, '#8d867c');
  const storey = (y: number, a: number, b: number, high: number) => {
    kit.box(a * 2, high, b * 2, 0, y + high / 2, 0, wall);
    for (const f of [0.02, 0.5, 0.97]) kit.box(a * 2 + 0.14, 0.16, b * 2 + 0.14, 0, y + high * f, 0, wood);
    const bays = 5, up = y + high * (y > 1 ? 0.42 : 0.3);
    for (let i = 0; i <= bays; i++) for (const s of [-1, 1]) {
      const u = (i / bays) * 2 - 1;
      kit.box(0.17, high, 0.17, u * a, y + high / 2, s * b, wood);
      if (i && i < bays) kit.box(0.17, high, 0.17, s * a, y + high / 2, u * b, wood);
    }
    for (let i = 0; i < bays; i++) for (const s of [-1, 1]) {
      const u = ((i + 0.5) / bays) * 2 - 1;
      const color = r() < 0.34 ? '#ffdc94' : '#ffc068';
      if (r() < 0.78) {
        warm.box((a * 2) / bays - 0.22, high * 0.44, 0.06, u * a, up, s * (b + 0.02), color);
        kit.box(0.05, high * 0.44, 0.05, u * a, up, s * (b + 0.07), wood);
      }
      if (r() < 0.78) {
        warm.box(0.06, high * 0.44, (b * 2) / bays - 0.22, s * (a + 0.02), up, u * b, color);
        kit.box(0.05, high * 0.44, 0.05, s * (a + 0.07), up, u * b, wood);
      }
    }
  };
  storey(0.3, w, deep, h);
  cover(kit, 0.3 + h, w + 1.1, deep + 1.1, two ? w - 0.6 : w * 0.55, two ? deep - 0.6 : 0.2, two ? 0.9 : 2.3, 0.18, 0.2, NIGHT, [8, 2]);
  if (two) {
    storey(0.3 + h + 0.8, w - 0.7, deep - 0.7, 2.6);
    cover(kit, 0.3 + h + 3.4, w + 0.5, deep + 0.5, w * 0.5, 0.2, 2.2, 0.25, 0.22, NIGHT, [8, 2]);
  }
  return { body: seen(kit.merge()), warm: seen(warm.merge()) };
}

/** Leaves off what never shows: a house's back, away from the road, and the undersides and ends of its timbers. */
function seen(from: THREE.BufferGeometry) {
  const g = from.index ? from.toNonIndexed() : from;
  const p = g.attributes.position!;
  const [a, b, c] = [new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3()];
  const keep: number[] = [];
  for (let i = 0; i < p.count; i += 3) {
    [a, b, c].forEach((v, j) => v.fromBufferAttribute(p, i + j));
    const n = b.sub(a).cross(c.sub(a));
    const area = n.length() / 2;
    n.normalize();
    if (n.z > 0.3 || n.y < -0.9 || (n.y > 0.9 && area < 0.03) || area < 1e-5) continue;
    keep.push(i, i + 1, i + 2);
  }
  const out = new THREE.BufferGeometry();
  for (const [name, list] of Object.entries(g.attributes)) {
    const { itemSize } = list;
    out.setAttribute(name, new THREE.Float32BufferAttribute(keep.flatMap((i) => Array.from({ length: itemSize }, (_, k) => list.array[i * itemSize + k]!)), itemSize));
  }
  return out;
}

/** A stretch of the village: houses either side, and paper lanterns strung between posts. */
export function village(g: Ground, site: Site, w: Works, much: (s: number) => number) {
  const { from, to, group, random, glow } = site;
  const [posts, lanterns] = [new Kit(), new Kit()];
  const trees: Plant[] = [];
  const paper = new THREE.SphereGeometry(0.34, 7, 4).scale(1, 1.15, 1), lid = new THREE.CylinderGeometry(0.17, 0.17, 0.09, 5, 1, true);
  for (const side of [-1, 1]) {
    const edge = (s: number) => g.road.edges(s)[side < 0 ? 0 : 1];
    for (let i = 0; i < 4; i++) {
      const s = from + i * 12 + 2 + random() * 2;
      const d = edge(s) + side * (7.4 + random() * 1.4);
      if (much(s) < 0.9 || much(s + 12) < 0.9 || much(s - 12) < 0.9 || g.road.apart(s, d, 8)) continue;
      const v = g.place(s, d);
      v.y = g.height(s, d, v.x, -v.z) - 0.2;
      const { body, warm } = w.houses[Math.floor(random() * 6)]!;
      for (const [shape, material] of [[body, w.solid], [warm, w.bright]] as const) {
        const one = new THREE.Mesh(shape, material);
        one.position.copy(v);
        one.rotation.y = -g.road.at(s).h + (side * Math.PI) / 2;
        one.scale.setScalar(1.06);
        group.add(one);
      }
      glow.pool((x, y) => g.place(s + y * 7, edge(s) + side * 1 + x * 6, 0.12), '#ff9a48', 0.34, true);
      if (i % 3 === 0) {
        const [t, o] = [s + 5, edge(s) + side * 15];
        const q = g.place(t, o);
        trees.push({ x: q.x, y: g.height(t, o, q.x, -q.z) - 0.3, z: q.z, size: 1.1 + random() * 0.4, turn: random() * 7, tones: MAPLES[0]! });
      }
    }
    const e = (s: number) => edge(s) + side * 2.1;
    for (let s = from; s < to; s += 12) {
      if (much(s) < 0.6 || much(s + 12) < 0.6 || [0, 6, 12].some((o) => g.road.apart(s + o, e(s + o), 1.5)) || Math.abs(e(s + 12) - e(s)) > 3) continue;
      const v = g.place(s, e(s));
      posts.add(new THREE.CylinderGeometry(0.08, 0.1, 4.2, 5), '#4a3028', at(v.x, v.y + 1.9, v.z));
      const sag = (o: number) => 3.75 - 0.36 * Math.sin((o / 12) * Math.PI);
      for (let o = 0; o < 12; o += 2) {
        const [p, q] = [g.place(s + o, e(s + o), sag(o)), g.place(s + o + 2, e(s + o + 2), sag(o + 2))];
        posts.add(new THREE.CylinderGeometry(0.025, 0.025, p.distanceTo(q), 3, 1, true), '#3a2a30', new THREE.Matrix4().compose(p.clone().lerp(q, 0.5), new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), q.clone().sub(p).normalize()), new THREE.Vector3(1, 1, 1)));
      }
      for (const o of [2, 4, 6, 8, 10]) {
        const p = g.place(s + o, e(s + o), sag(o) - 0.45);
        lanterns.add(paper, '#ff6a38', at(p.x, p.y, p.z));
        for (const y of [0.4, -0.4]) lanterns.add(lid, '#2a1c1c', at(p.x, p.y + y, p.z));
        glow.disc(p, 2.6, '#ff7a30', 0.42, true);
      }
    }
  }
  if (posts.any) group.add(posts.mesh(w.solid), lanterns.mesh(w.bright));
  return { near: trees, far: [] as Plant[], bush: [] as Plant[] };
}

/** Surf along the foot of the bank, and rocks out in the water. */
export function coast(g: Ground, site: Site, w: Works, sea: (s: number) => number, tones: readonly [string, string, string]) {
  const { from, to, group, random } = site;
  const white = new THREE.Color('#fff');
  const foam = (o0: number, wide: number) => g.strip(from, to, 3, (s) => {
    const e = g.road.edges(s)[1] + o0 + noise(s * 0.05, o0) * 6 + noise(s * 0.3, 2) * 1.5;
    const k = wide * (0.4 + noise(s * 0.12, o0 + 4)) * smooth(sea(s), 0.7, 1);
    return [[e, RIVER + 0.12 - g.road.y(s)], [e + k, RIVER + 0.12 - g.road.y(s)]];
  }, w.foam, { tint: () => white });
  group.add(foam(17.5, 3.4), foam(23.5, 1.3), foam(30, 0.9));
  if (random() < 0.45 || sea(from) < 0.98 || sea(to) < 0.98) return [];
  const [r, h, s] = [5 + random() ** 2 * 15, 0, from + random() * CHUNK];
  const tall = r * (1.2 + random() * 0.8) + h, d = ROAD_HALF + 38 + r * 1.6 + random() * 70;
  const rock = new THREE.IcosahedronGeometry(1, 4);
  const p = rock.attributes.position!;
  for (let i = 0; i < p.count; i++) {
    const [x, y, z] = [p.getX(i), p.getY(i), p.getZ(i)];
    const k = 0.72 + fbm(x * 2.2 + s, y * 1.6 + z * 2.2, 4) * 0.62;
    p.setXYZ(i, x * k * r, Math.sign(y) * Math.abs(y) ** 0.75 * tall * k, z * k * r);
  }
  rock.computeVertexNormals();
  const n = rock.attributes.normal!;
  const v = g.place(s, d);
  const mesh = new Kit().add(rock, (x, y, z, i) => new THREE.Color(tones[0]).lerp(new THREE.Color(tones[1]), fbm(x * 0.2, y * 0.4 + z * 0.1, 3)).lerp(new THREE.Color(tones[2]), smooth(n.getY(i) + (fbm(x * 0.3, z * 0.3, 2) - 0.5) * 0.5, 0.45, 0.75) * smooth(y, 1, 4) * 0.9).multiplyScalar(lerp(0.6, 1, smooth(y, 0, 2)))).mesh(w.solid);
  mesh.position.set(v.x, RIVER - 0.5, v.z);
  group.add(mesh);
  return r < 7 ? [] : Array.from({ length: Math.round(r / 2.2) }, (): Plant => ({ x: v.x + (random() - 0.5) * r * 0.9, y: RIVER + tall * 0.78, z: v.z + (random() - 0.5) * r * 0.9, size: 0.4 + random() * 0.3, turn: random() * 7, tones: MAPLES[0]! }));
}
