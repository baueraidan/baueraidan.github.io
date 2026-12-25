import * as THREE from 'three';
import { fbm, paint, seeded } from './kit';

export function sky(sun: THREE.Vector3) {
  const group = new THREE.Group();
  const dome = new THREE.Mesh(
    new THREE.SphereGeometry(1900, 32, 24),
    new THREE.ShaderMaterial({
      side: THREE.BackSide,
      depthWrite: false,
      uniforms: { high: { value: new THREE.Color('#1766d1') }, mid: { value: new THREE.Color('#4fa3ee') }, low: { value: new THREE.Color('#d3ecfa') }, sun: { value: sun } },
      vertexShader: 'varying vec3 v; void main(){ v=normalize(position); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
      fragmentShader: `uniform vec3 high,mid,low,sun; varying vec3 v;
        void main(){ float y=normalize(v).y; vec3 c=mix(low,mid,smoothstep(-.02,.2,y)); c=mix(c,high,smoothstep(.12,.62,y));
        c+=vec3(1.,.93,.75)*pow(max(dot(normalize(v),sun),0.),40.)*.25; gl_FragColor=vec4(c,1.);
        #include <colorspace_fragment>
        }`,
    }),
  );
  dome.renderOrder = -10;
  group.add(dome);
  const random = seeded(31);

  // Mountains, each range paler than the one in front
  const ranges = [{ z: -420, h: 120, c: '#6f8f78', w: 0.0075 }, { z: -560, h: 185, c: '#6f9db4', w: 0.0058 }, { z: -780, h: 270, c: '#86b6dc', w: 0.0044 }, { z: -1100, h: 370, c: '#a9d0ee', w: 0.0034 }];
  ranges.forEach(({ z, h, c, w }, k) => {
    const g = new THREE.PlaneGeometry(-z * 5.2, h + 160, 260, 14);
    const p = g.attributes.position!;
    const colors = new Float32Array(p.count * 3);
    const base = new THREE.Color(c);
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i);
      const v = (p.getY(i) + (h + 160) / 2) / (h + 160);
      const peak = fbm(x * w + k * 31.7 + 4, k * 7.3, 6);
      const top = (0.28 + peak * 0.95) * h;
      const y = -90 + v * (top + 90);
      const fold = fbm(x * w * 5 + v * 2, v * 4 + k * 9, 4);
      // All the way round, near enough
      const out = -z - (1 - v) * 130 - (fold - 0.5) * 70;
      p.setXYZ(i, Math.sin(-x / z) * out, y, -Math.cos(-x / z) * out);
      // Folds lit from one side, and autumn on the nearest
      const tint = base.clone();
      if (k === 0) tint.lerp(new THREE.Color(fold > 0.55 ? '#d8743a' : '#b9a548'), 0.55 * THREE.MathUtils.smoothstep(fold, 0.35, 0.65));
      tint.lerp(new THREE.Color('#d9eefb'), (1 - v) * (0.3 + k * 0.06));
      tint.multiplyScalar(0.62 + fold * 0.76);
      tint.toArray(colors, i * 3);
    }
    g.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    g.computeVertexNormals();
    const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ vertexColors: true, fog: false }));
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
  const kinds = [3, 14, 27].map(cloud);
  for (const [a, y, s] of [[0.2, 330, 900], [-0.28, 420, 980], [0.62, 380, 1000], [0.42, 700, 620], [0.03, 760, 560], [-0.5, 800, 620], [0.85, 760, 620], [-0.9, 360, 1000], [1.25, 400, 1000], [-1.3, 640, 760], [1.7, 600, 800], [-1.8, 420, 1000]] as const) {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(s, s * 0.62), new THREE.MeshBasicMaterial({ map: kinds[Math.floor(random() * 3)]!, transparent: true, depthWrite: false, fog: false }));
    m.position.set(Math.sin(a) * 1300, y, -Math.cos(a) * 1300);
    m.rotation.y = -a;
    m.renderOrder = -5;
    group.add(m);
  }
  return group;
}
