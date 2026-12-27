import * as THREE from 'three';
import { air, now } from './air';
import { CURTAIN } from './aurora';
import { clamp, fbm, paint, seeded, wind } from './kit';

/** How many slices the mountains are in. */
const AROUND = 260;

/** The heavens go along with the camera. `sea` is how much of the view ahead is open water, where the mountains stand back. */
export function sky() {
  const group = new THREE.Group();
  const dome = new THREE.Mesh(
    new THREE.SphereGeometry(1900, 32, 24),
    new THREE.ShaderMaterial({
      side: THREE.BackSide,
      depthWrite: false,
      uniforms: { high: air.high, mid: air.mid, low: air.low, aurora: air.aurora, wind, stars: air.stars, at0: air.suns[0]!.at, at1: air.suns[1]!.at, color0: air.suns[0]!.color, color1: air.suns[1]!.color, look0: air.suns[0]!.look, look1: air.suns[1]!.look },
      vertexShader: 'varying vec3 v; void main(){ v=normalize(position); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
      fragmentShader: `uniform vec3 high,mid,low,at0,at1,color0,color1,look0,look1; uniform float stars, aurora, wind; varying vec3 v;
${CURTAIN}
        // A glow, and in it the disc of a low sun, or a bigger, paler moon
        vec3 shine(vec3 c, vec3 d, vec3 at, vec3 tint, vec3 look){
          float g = max(dot(d, at), 0.);
          c = mix(c, tint, pow(g, look.x) * look.y);
          c = mix(c, vec3(1., .95, .8), smoothstep(.9975, .9985, g) * clamp(look.z, 0., 1.) * .9 * step(look.x, 40.));
          return mix(c, vec3(1., .98, .9), smoothstep(.9988, .9991, g) * clamp(look.z, 0., 1.) * step(40., look.x));
        }
        void main(){ float y=normalize(v).y; vec3 c=mix(low,mid,smoothstep(-.02,.2,y)); c=mix(c,high,smoothstep(.12,.62,y));
        vec3 d=normalize(v); c=shine(shine(c,d,at0,color0,look0),d,at1,color1,look1); if(aurora>0.) for(int i=0;i<3;i++) c+=curtain(d,float(i))*aurora*(.95-.2*float(i)); gl_FragColor=vec4(c,1.);
        #include <colorspace_fragment>
        }`,
    }),
  );
  dome.renderOrder = -10;
  group.add(dome);
  const random = seeded(31);

  // Mountains, each range paler than the one in front
  const ranges = [{ z: -420, h: 120, c: '#6f8f78', w: 0.0075 }, { z: -560, h: 185, c: '#6f9db4', w: 0.0058 }, { z: -780, h: 270, c: '#86b6dc', w: 0.0044 }, { z: -1100, h: 370, c: '#a9d0ee', w: 0.0034 }];
  const slices: THREE.BufferGeometry[] = [];
  const sea = { value: 0 };
  const mountains = new THREE.ShaderMaterial({
    uniforms: { sea, tint: air.range, much: air.rangeMix },
    vertexShader: 'attribute vec4 color; attribute float low; uniform float sea; varying vec4 c; void main(){ c=color; gl_Position=projectionMatrix*modelViewMatrix*vec4(position.x,mix(position.y,low,sea),position.z,1.); }',
    fragmentShader: 'uniform vec3 tint; uniform float much; varying vec4 c; void main(){ gl_FragColor=vec4(mix(c.rgb,tint*c.a,much),1.);\n#include <colorspace_fragment>\n}',
  });
  ranges.forEach(({ z, h, c, w }, k) => {
    const g = new THREE.PlaneGeometry(-z * 5.2, h + 160, AROUND, 14);
    const p = g.attributes.position!;
    const colors = new Float32Array(p.count * 4), low = new Float32Array(p.count);
    const base = new THREE.Color(c);
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i);
      const v = (p.getY(i) + (h + 160) / 2) / (h + 160);
      const peak = fbm(x * w + k * 31.7 + 4, k * 7.3, 6);
      const top = (0.28 + peak * 0.95) * h;
      const y = -90 + v * (top + 90);
      // By the sea they sink away to the right
      low[i] = -90 + v * (top * (1 - 0.97 * THREE.MathUtils.smoothstep(-x / z, 0.02, 0.2) * (k < 3 ? 1 : 0.86)) + 76);
      const fold = fbm(x * w * 5 + v * 2, v * 4 + k * 9, 4);
      // All the way round, near enough
      const out = -z - (1 - v) * 130 - (fold - 0.5) * 70;
      p.setXYZ(i, Math.sin(-x / z) * out, y, -Math.cos(-x / z) * out);
      // Folds lit from one side, and autumn on the nearest
      const tint = base.clone();
      if (k === 0) tint.lerp(new THREE.Color(fold > 0.55 ? '#d8743a' : '#b9a548'), 0.55 * THREE.MathUtils.smoothstep(fold, 0.35, 0.65));
      tint.lerp(new THREE.Color('#d9eefb'), (1 - v) * (0.3 + k * 0.06));
      tint.multiplyScalar(0.62 + fold * 0.76);
      tint.toArray(colors, i * 4);
      colors[i * 4 + 3] = 0.82 + fold * 0.3 + k * 0.08;
    }
    g.setAttribute('color', new THREE.BufferAttribute(colors, 4)).setAttribute('low', new THREE.BufferAttribute(low, 1));
    // Slice by slice round the horizon, so only those ahead need be drawn
    const index: number[] = [];
    for (let i = 0; i < AROUND; i++) for (let j = 0; j < 14; j++) {
      const a = j * (AROUND + 1) + i;
      index.push(a, a + AROUND + 1, a + 1, a + AROUND + 1, a + AROUND + 2, a + 1);
    }
    g.setIndex(index);
    slices.push(g);
    const m = new THREE.Mesh(g, mountains);
    m.frustumCulled = false;
    group.add(m);
  });

  // Cumulus: a heap of round billows, lit as one big shape with only a hint of each
  const cloud = (seed: number) => paint([896, 560], (g, w, h) => {
    const r = seeded(seed);
    const high = new Float32Array(w * h).fill(-1);
    const [nx, ny] = [new Float32Array(w * h), new Float32Array(w * h)];
    const base = h * 0.76;
    const ball = (x: number, y: number, s: number, ox: number, oy: number) => {
      for (let j = Math.max(0, Math.floor(y - s)); j < Math.min(h, y + s); j++) for (let i = Math.max(0, Math.floor(x - s)); i < Math.min(w, x + s); i++) {
        const [a, b] = [(i - x) / s, (j - y) / s];
        const q = 1 - a * a - b * b;
        const k = j * w + i;
        const z = Math.sqrt(Math.max(q, 0)) * s;
        if (q <= 0 || z < high[k]!) continue;
        high[k] = z;
        nx[k] = ox * 0.62 + a * 0.5;
        ny[k] = oy * 0.62 + b * 0.5;
      }
    };
    for (let m = 0; m < 6; m++) {
      const u = m / 5;
      const s = h * (0.13 + r() * 0.13) * (1.2 - Math.abs(u - 0.45));
      const [x, y] = [w * (0.2 + 0.6 * u), base - s * (0.5 + r() * 0.9)];
      ball(x, y, s * 0.95, 0, 0);
      for (let i = 0; i < 70; i++) {
        const [a, d] = [r() * 7, 0.55 + r() * 0.5];
        const [ox, oy] = [Math.cos(a) * d, Math.sin(a) * d * 0.9];
        ball(x + ox * s, y + oy * s, s * (0.12 + r() * 0.26), ox, oy);
      }
    }
    const image = g.createImageData(w, h);
    const s = THREE.MathUtils.smoothstep;
    for (let k = 0; k < w * h; k++) {
      if (high[k]! < 0) continue;
      const y = Math.floor(k / w) / h;
      const l = s(nx[k]! * 0.55 - ny[k]! * 0.8 + 0.35 - s(y, 0.45, 0.76) * 0.55, -0.35, 0.6);
      image.data.set([168 + 87 * l, 196 + 58 * l, 232 + 18 * l, 255 * s(high[k]!, 0, 9) * (1 - s(y, 0.68, 0.78))], k * 4);
    }
    g.putImageData(image, 0, 0);
    // Softens the joins
    g.filter = 'blur(3px)';
    g.globalAlpha = 0.6;
    g.drawImage(g.canvas, 0, 0);
  });
  const kinds = [3, 14, 27].map((seed) => new THREE.MeshBasicMaterial({ map: cloud(seed), transparent: true, depthWrite: false, fog: false }));
  const low: { m: THREE.Mesh; y: number }[] = [];
  for (const [a, y, s] of [[0.2, 330, 900], [-0.28, 420, 980], [0.62, 380, 1000], [0.42, 700, 620], [0.03, 760, 560], [-0.5, 800, 620], [0.85, 760, 620], [-0.9, 360, 1000], [1.25, 400, 1000], [-1.3, 640, 760], [1.7, 600, 800], [-1.8, 420, 1000]] as const) {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(s, s * 0.62), kinds[Math.floor(random() * 3)]!);
    if (y < 500) low.push({ m, y });
    m.position.set(Math.sin(a) * 1300, y, -Math.cos(a) * 1300);
    m.rotation.y = -a;
    m.renderOrder = -5;
    group.add(m);
  }

  const points: number[] = [];
  for (let i = 0; i < 900; i++) {
    const [a, y] = [random() * 7, 0.08 + random() * 0.9];
    const q = Math.sqrt(1 - y * y);
    points.push(Math.cos(a) * q * 1800, y * 1800, Math.sin(a) * q * 1800);
  }
  const dots = new THREE.PointsMaterial({ color: '#fff', size: 3.2, sizeAttenuation: false, transparent: true, depthWrite: false });
  const stars = new THREE.Points(new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(points, 3)), dots);
  stars.renderOrder = -8;
  group.add(stars);

  return {
    group,
    /** `way` is which way the eye looks, and `wide` how far round it sees to either side. */
    update(by: number, ratio: number, way: number, wide: number) {
      const all = Math.abs(way) + wide > Math.PI;
      const [a, b] = [way - wide, way + wide].map((v) => clamp((v / 5.2 + 0.5) * AROUND, 0, AROUND)) as [number, number];
      const [from, to] = all ? [0, AROUND] : [Math.floor(a), Math.ceil(b)];
      for (const g of slices) g.setDrawRange(from * 14 * 6, (to - from) * 14 * 6);
      sea.value = by;
      for (const { m, y } of low) {
        m.position.y = y + 130 * by;
        m.scale.setScalar(1 - 0.38 * by);
      }
      for (const k of kinds) {
        k.color.copy(now.cloud);
        k.opacity = now.cloudA;
      }
      dots.opacity = now.stars;
      dots.size = 1.6 * ratio;
      stars.visible = now.stars > 0.01;
    },
  };
}
