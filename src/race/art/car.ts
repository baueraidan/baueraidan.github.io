import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { air } from './air';
import { fuse } from './kit';

/** The car: a low little hatchback, soft at the corners, with round lamps in a pale panel at the front and square ones in a
 * dark band at the back, under slats. It faces -z; a side view is drawn with x towards the nose and y up. */
type Point = readonly [x: number, y: number, round?: number];
const HALF = 1;
const AXLE = 1.34;
const WHEEL = 0.47;
/** Where the windows begin, how high the roof is, and how far the cabin leans in on its way there. */
const [WAIST, TOP, LEAN] = [1.08, 1.64, 0.3];

function outline(points: readonly Point[]) {
  const shape = new THREE.Shape(), n = points.length;
  points.forEach(([x, y, r = 0], i) => {
    const [px, py] = points[(i + n - 1) % n]!, [nx, ny] = points[(i + 1) % n]!;
    const [a, b] = [Math.hypot(px - x, py - y), Math.hypot(nx - x, ny - y)];
    const [sx, sy] = [x + ((px - x) / a) * r, y + ((py - y) / a) * r];
    if (i) shape.lineTo(sx, sy);
    else shape.moveTo(sx, sy);
    if (r) shape.quadraticCurveTo(x, y, x + ((nx - x) / b) * r, y + ((ny - y) / b) * r);
  });
  shape.closePath();
  return shape;
}

/** A shape with no hollows in it, filled with a grid fine enough to bend. */
function sheet(shape: THREE.Shape, across = 4) {
  const edge = shape.extractPoints(6).shape, ys = edge.map((e) => e.y), [low, high] = [Math.min(...ys), Math.max(...ys)];
  const rows = [...ys, ...Array.from({ length: 9 }, (_, i) => low + ((high - low) * i) / 8)].sort((a, b) => a - b).filter((y, i, all) => !i || y - all[i - 1]! > (high - low) * 1e-3);
  const at: number[] = [], index: number[] = [];
  rows.forEach((y, j) => {
    const xs: number[] = [];
    edge.forEach((a, i) => {
      const b = edge[(i + 1) % edge.length]!, [lo, hi] = [Math.min(a.y, b.y), Math.max(a.y, b.y)], near = (high - low) * 1.1e-3;
      if (y < lo - near || y > hi + near) return;
      if (hi - lo < near) xs.push(a.x, b.x);
      else xs.push(a.x + (b.x - a.x) * Math.min(Math.max((y - a.y) / (b.y - a.y), 0), 1));
    });
    const [l, r] = [Math.min(...xs), Math.max(...xs)];
    for (let i = 0; i <= across; i++) at.push(l + ((r - l) * i) / across, y, 0);
    if (j) for (let i = 0; i < across; i++) {
      const o = j * (across + 1) + i, u = o - across - 1;
      index.push(u, u + 1, o + 1, u, o + 1, o);
    }
  });
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(at, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array((at.length / 3) * 2), 2));
  g.setIndex(index);
  return g;
}

export function car() {
  const root = new THREE.Group(), body = new THREE.Group();
  root.add(body);

  // Deep blue face on, green at a glance
  const paint = new THREE.MeshPhysicalMaterial({ roughness: 0.5, clearcoat: 0.25, clearcoatRoughness: 0.2, specularIntensity: 0.35, envMapIntensity: 0.16 });
  paint.onBeforeCompile = (s) => {
    s.uniforms.inside = air.inside;
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform float inside;').replace('#include <color_fragment>', `#include <color_fragment>
      float glance = pow(1. - abs(dot(normalize(vNormal), normalize(vViewPosition))), 1.35);
      float up = normalize(vNormal).y * .5 + .5;
      diffuseColor.rgb = mix(vec3(.0, .06, .165), vec3(.0, .2, .165), clamp(glance * 1.1 + up * .35, 0., 1.));
      diffuseColor.rgb *= mix(vec3(1.), vec3(.8, .65, .63), inside);`);
  };
  const plain = (color: string, rough: number) => new THREE.MeshStandardMaterial({ color, roughness: rough, envMapIntensity: 0.4 });
  const bright = (color: string, by = 1) => new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(by) });
  const [dark, cream, alloy] = [plain('#1b1f26', 0.85), plain('#d9d2c2', 0.6), plain('#7f888f', 0.48)];
  const [hollow, red, amber, white] = [bright('#0a0c10'), bright('#ff2329', 1.45), bright('#ff9a2a', 1.1), bright('#fffaf0', 1.35)];
  // The post between the side windows is only a shade off the glass
  const tinted = (color: string) => new THREE.MeshPhysicalMaterial({ color, roughness: 0.35, specularIntensity: 0.25, envMapIntensity: 0.25 });
  const [glass, post] = [tinted('#0a1a26'), tinted('#112936')];
  // The paint in shadow, not a drawn line
  const seam = new THREE.MeshBasicMaterial({ color: '#04202e', transparent: true, opacity: 0.34, depthWrite: false });

  const put = (g: THREE.BufferGeometry, k: THREE.Material, x = 0, y = 0, z = 0) => {
    const mesh = new THREE.Mesh(g, k);
    mesh.position.set(x, y, z);
    body.add(mesh);
    return mesh;
  };
  const block = (w: number, h: number, d: number, r: number, k: THREE.Material, x: number, y: number, z: number, tip = 0) => {
    const mesh = put(new RoundedBoxGeometry(w, h, d, 3, r), k, x, y, z);
    mesh.rotation.x = tip;
    return mesh;
  };
  const round = (r: number, deep: number, k: THREE.Material, x: number, y: number, z: number, n = 28) => put(new THREE.CylinderGeometry(r, r, deep, n).rotateX(Math.PI / 2), k, x, y, z);
  /** A side view drawn out across the car, leaning in above the waist. */
  const slab = (shape: THREE.Shape, half: number, soft: number, k: THREE.Material) => {
    const g = new THREE.ExtrudeGeometry(shape, { depth: (half - soft) * 2, bevelEnabled: true, bevelSize: soft, bevelOffset: -soft, bevelThickness: soft, bevelSegments: 5, curveSegments: 20 });
    g.translate(0, 0, -(half - soft)).rotateY(Math.PI / 2);
    const p = g.attributes.position!;
    for (let i = 0; i < p.count; i++) p.setX(i, p.getX(i) * (1 - Math.max(p.getY(i) - WAIST, 0) * LEAN));
    g.computeVertexNormals();
    return put(g, k);
  };
  /** The body below the windows, with openings for the wheels cut square through its sides. */
  const lower = (over: readonly Point[], foot: number, open: number, soft: number) => {
    // `over` goes from the bottom of the tail, over the top, to the bottom of the nose
    const s = new THREE.Shape();
    over.forEach(([x, y, r = 0], i) => {
      if (!i) return void s.moveTo(x, y);
      const [px, py] = over[i - 1]!, next = over[i + 1];
      if (!r || !next) return void s.lineTo(x, y);
      const a = Math.hypot(px - x, py - y), b = Math.hypot(next[0] - x, next[1] - y);
      s.lineTo(x + ((px - x) / a) * r, y + ((py - y) / a) * r);
      s.quadraticCurveTo(x, y, x + ((next[0] - x) / b) * r, y + ((next[1] - y) / b) * r);
    });
    const dip = Math.asin((foot - WHEEL) / open);
    for (const x of [AXLE, -AXLE]) {
      s.lineTo(x + open * Math.cos(dip), foot);
      s.absarc(x, WHEEL, open, dip, Math.PI - dip, false);
    }
    s.closePath();
    const mesh = slab(s, HALF, soft, paint), p = mesh.geometry.attributes.position!;
    for (let i = 0; i < p.count; i++) for (const z of [-AXLE, AXLE]) if (Math.hypot(p.getZ(i) - z, p.getY(i) - WHEEL) < open + soft + 0.002) p.setX(i, Math.sign(p.getX(i)) * (Math.abs(p.getX(i)) > HALF - soft - 0.005 ? HALF : Math.abs(p.getX(i))));
    mesh.geometry.computeVertexNormals();
    for (const z of [-AXLE, AXLE]) put(new THREE.CylinderGeometry(open + 0.01, open + 0.01, HALF * 2 - 0.1, 28, 1, false, 0, Math.PI).rotateZ(Math.PI / 2), hollow, 0, WHEEL, z);
    return mesh;
  };
  /** The faces of something that look much the same way as `way`, for finding what's under a point. */
  const facing = (mesh: THREE.Mesh, way: THREE.Vector3) => {
    const g = mesh.geometry.index ? mesh.geometry.toNonIndexed() : mesh.geometry, all = g.attributes.position!, [a, b, c] = [new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3()], at: number[] = [];
    for (let i = 0; i < all.count; i += 3) {
      [a, b, c].forEach((v, k) => v.fromBufferAttribute(all, i + k));
      if (b.clone().sub(a).cross(c.clone().sub(a)).normalize().dot(way) > 0.35) at.push(...a.toArray(), ...b.toArray(), ...c.toArray());
    }
    return new THREE.Mesh(new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(at, 3)));
  };
  /** The cabin, in rings from the bottom up. It spreads out at its foot to run into the body it stands on. */
  const upper = (on: THREE.Mesh) => {
    const under = facing(on, new THREE.Vector3(0, 1, 0)), ray = new THREE.Raycaster(), down = new THREE.Vector3(0, -1, 0);
    // Where the screens would meet the roof, how far from there they start to bend into it, and how they slope
    const [nose, tail] = [{ x: 0.06, bend: 0.24, run: -1.485 }, { x: -1.36, bend: 0.18, run: 0.7576 }];
    const screen = ({ x, bend, run }: typeof nose, y: number) => {
      const from = TOP - bend / Math.hypot(1, run);
      if (y <= from) return x + (y - TOP) * run;
      const k = Math.sqrt(Math.max((TOP - y) / (TOP - from), 0));
      return x + (from - TOP) * run * k * k - Math.sign(-run) * bend * (1 - k) * (1 - k);
    };
    const wide = (y: number) => 0.9 * (1 - (y - WAIST) * LEAN) - 0.08 * (1 - Math.sqrt(1 - Math.min(Math.max((y - TOP) / 0.08 + 1, 0), 1) ** 2));
    const FOOT = 0.13, rows = [...Array.from({ length: 9 }, (_, i) => ({ foot: i / 8 })), ...Array.from({ length: 5 }, (_, i) => ({ y: (i + 1) / 5 })), ...Array.from({ length: 9 }, (_, i) => ({ top: 1 - (i + 1) / 9 }))] as { foot?: number; y?: number; top?: number }[];
    const at: number[] = [], index: number[] = [], bend = TOP - 0.15;
    let n = 0, low: number[] = [];
    const ring = (y: number, out: number) => {
      const [w, f, b, r] = [wide(y) + 0.05 * out, screen(nose, y) + 0.3 * out, screen(tail, y) - 0.12 * out, 0.09 + 0.09 * out], points: [number, number][] = [];
      // Round from the front, each corner in turn, with a few along each side
      const corners = [[w - r, f - r, 0], [-(w - r), f - r, 1], [-(w - r), b + r, 2], [w - r, b + r, 3]] as const;
      corners.forEach(([x, z, q], i) => {
        for (let k = 0; k <= 6; k++) points.push([x + r * Math.cos((q + k / 6) * Math.PI / 2), z + r * Math.sin((q + k / 6) * Math.PI / 2)]);
        const last = points.at(-1)!, [nx, nz, nq] = corners[(i + 1) % 4]!, next = [nx + r * Math.cos((nq * Math.PI) / 2), nz + r * Math.sin((nq * Math.PI) / 2)] as const;
        for (let k = 1; k < 6; k++) points.push([last[0] + ((next[0] - last[0]) * k) / 6, last[1] + ((next[1] - last[1]) * k) / 6]);
      });
      return points;
    };
    rows.forEach(({ foot, y = 0, top }, j) => {
      const out = foot === undefined ? 0 : 1 - Math.sqrt(1 - (1 - foot) ** 2);
      const high = top !== undefined ? TOP - (TOP - bend) * top * top : WAIST + FOOT + (bend - WAIST - FOOT) * y;
      const points = ring(foot === undefined ? high : WAIST + 0.01 + (FOOT - 0.01) * foot, out);
      if (!j) low = points.map(([x, z]) => {
        ray.set(new THREE.Vector3(x, WAIST + 0.5, -z), down);
        return (ray.intersectObject(under)[0]?.point.y ?? WAIST) - 0.002;
      });
      n = points.length;
      points.forEach(([x, z], i) => at.push(x, foot === undefined ? high : low[i]! + (WAIST + FOOT - low[i]!) * foot, -z));
      if (j) for (let i = 0; i < n; i++) {
        const [o, u] = [j * n, (j - 1) * n], k = (i + 1) % n;
        index.push(u + i, u + k, o + k, u + i, o + k, o + i);
      }
    });
    const last = (rows.length - 1) * n;
    at.push(0, TOP, 0.65);
    for (let i = 0; i < n; i++) index.push(last + i, last + ((i + 1) % n), at.length / 3 - 1);
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(at, 3));
    g.setIndex(index);
    g.computeVertexNormals();
    return put(g, paint);
  };
  /** Something flat on both sides of the cabin, which leans in. */
  const side = (points: readonly Point[], k: THREE.Material) =>
    [-1, 1].map((s) => {
      const g = sheet(outline(points)).rotateY(Math.PI / 2), p = g.attributes.position!;
      for (let i = 0; i < p.count; i++) p.setX(i, s * (0.9 * (1 - Math.max(p.getY(i) - WAIST, 0) * LEAN) + 0.006));
      if (s < 0) g.index!.array.reverse();
      g.computeVertexNormals();
      return put(g, k);
    });
  /** A window across the car, from its foot to its top, each given as in a side view, and how wide it is at each. */
  const soft = 0.08, out = 0.012;
  const pane = (a: Point, b: Point, wa: number, wb: number) => {
    const g = sheet(outline([[-wa, 0, soft], [wa, 0, soft], [wb, 1, soft], [-wb, 1, soft]])), p = g.attributes.position!;
    const l = Math.hypot(b[0] - a[0], b[1] - a[1]), fore = b[0] < a[0] ? 1 : -1, nx = ((b[1] - a[1]) / l) * fore, ny = ((a[0] - b[0]) / l) * fore;
    for (let i = 0; i < p.count; i++) {
      const t = p.getY(i), x = a[0] + (b[0] - a[0]) * t + nx * out, y = a[1] + (b[1] - a[1]) * t + ny * out;
      p.setXYZ(i, p.getX(i) * (fore > 0 ? -1 : 1), y, -x);
    }
    g.computeVertexNormals();
    return put(g, glass);
  };
  /** Bends a window to the bodywork it's set in, so it lies on it all over, even where that curves away. */
  const flush = (window: THREE.Mesh, on: THREE.Mesh, out = 0.004) => {
    const cut = window.geometry, p = cut.attributes.position!, ray = new THREE.Raycaster(new THREE.Vector3(), new THREE.Vector3(), 0, 0.3);
    const way = new THREE.Vector3().fromBufferAttribute(cut.attributes.normal!, Math.floor(p.count / 2)), at = new THREE.Vector3();
    const under = facing(on, way);
    for (let i = 0; i < p.count; i++) {
      // A ray can slip through where two faces meet, so it's asked again from a hair to one side
      for (const aside of [0, 1e-3, -1e-3]) {
        ray.set(at.fromBufferAttribute(p, i).addScaledVector(way, 0.2).add(new THREE.Vector3(aside, aside * 0.7, aside * 1.3)), way.clone().negate());
        const hit = ray.intersectObject(under)[0];
        if (!hit) continue;
        const down = hit.distance - 0.2 - out;
        p.setXYZ(i, p.getX(i) - way.x * down, p.getY(i) - way.y * down, p.getZ(i) - way.z * down);
        break;
      }
    }
    cut.computeVertexNormals();
  };

  const base = lower([[-1.98, 0.36], [-2.02, 0.7, 0.1], [-1.96, WAIST, 0.16], [0.95, WAIST + 0.01, 0.25], [2.06, 1.02, 0.14], [2.1, 0.36]], 0.36, 0.505, 0.045);
  const cabin = upper(base);
  // The glass, with the same width of paint left round every side of it
  for (const window of side([[-1.628, WAIST + 0.065, 0.06], [0.642, WAIST + 0.065, 0.05], [0.034, 1.555, 0.1], [-1.317, 1.555, 0.08]], glass)) flush(window, cabin, 0.005);
  for (const strip of side([[-0.29, WAIST + 0.065], [-0.255, WAIST + 0.065], [-0.255, 1.555], [-0.29, 1.555]], post)) flush(strip, cabin, 0.01);
  flush(pane([0.82, WAIST + 0.048], [0.143, 1.584], 0.8, 0.664), cabin);
  flush(pane([-1.731, WAIST + 0.068], [-1.424, 1.56], 0.795, 0.67), cabin);
  // Slats over the back window, following its slope
  for (let i = 0; i < 4; i++) {
    const f = 0.16 + i * 0.235;
    block(1.5 - f * 0.17, 0.026, 0.13, 0.01, dark, 0, WAIST + 0.085 + f * 0.4, 1.755 - f * 0.303, 0.1);
  }
  block(1.8, 0.12, 3.7, 0.05, dark, 0, 0.36, 0);
  for (const s of [-1, 1]) block(0.05, 0.09, 1.6, 0.02, dark, s * (HALF - 0.01), 0.37, 0);
  // The face: a pale panel with a round lamp at each end
  block(1.72, 0.27, 0.07, 0.033, cream, 0, 0.82, -2.085);
  for (const s of [-1, 1]) {
    round(0.123, 0.05, dark, s * 0.68, 0.82, -2.11, 36);
    round(0.1, 0.05, white, s * 0.68, 0.82, -2.122, 36);
    round(0.036, 0.05, amber, s * 0.495, 0.82, -2.11, 20);
  }
  for (const x of [-0.18, -0.06, 0.06, 0.18]) block(0.045, 0.14, 0.03, 0.012, dark, x, 0.82, -2.115);
  block(1.94, 0.15, 0.17, 0.06, dark, 0, 0.52, -2.08);
  block(1.84, 0.04, 0.14, 0.015, dark, 0, 0.37, -2.07);
  // The tail: six square lamps in a dark band, and two pairs of pipes
  block(1.82, 0.2, 0.05, 0.03, dark, 0, 0.83, 2.0);
  for (const s of [-1, 1]) for (let i = 0; i < 3; i++) block(0.17, 0.13, 0.05, 0.025, i < 2 ? red : amber, s * (0.78 - i * 0.205), 0.83, 2.013);
  block(1.94, 0.17, 0.17, 0.06, dark, 0, 0.5, 1.97);
  for (const x of [-0.62, -0.48, 0.48, 0.62]) {
    round(0.052, 0.34, alloy, x, 0.315, 1.9, 20);
    round(0.037, 0.01, dark, x, 0.315, 2.068, 20);
  }
  for (const s of [-1, 1]) {
    // Door edges, and mirrors
    for (const z of [-0.7, 0.27]) block(0.008, 0.52, 0.014, 0.003, seam, s * (HALF + 0.001), 0.75, z);
    block(0.18, 0.13, 0.1, 0.035, paint, s * 0.95, WAIST + 0.1, -0.7);
  }

  // Wheels: five broad spokes standing out from a dark well, plain enough to follow as they turn. All four at once.
  const wheels = [-AXLE, AXLE].flatMap((z) => [-1, 1].map((s) => {
    const w = new THREE.Object3D();
    w.rotation.order = 'YXZ';
    w.position.set(s * 0.88, WHEEL, z);
    return w;
  }));
  const one = new THREE.Group(), tyre = new THREE.MeshBasicMaterial({ color: '#0b0c0f' });
  one.add(new THREE.Mesh(new THREE.LatheGeometry([[0.3, -0.14], [0.42, -0.15], [WHEEL, -0.1], [WHEEL, 0.1], [0.42, 0.15], [0.3, 0.14]].map(([x, y]) => new THREE.Vector2(x, y)), 44).rotateZ(Math.PI / 2), tyre));
  one.add(new THREE.Mesh(new THREE.CylinderGeometry(0.31, 0.31, 0.25, 40).rotateZ(Math.PI / 2), dark));
  const spoke = new THREE.Shape([[-0.05, 0.03], [0.05, 0.03], [0.038, 0.296], [-0.038, 0.296]].map(([x, y]) => new THREE.Vector2(x, y)));
  const add = (g: THREE.BufferGeometry, turned = 0) => {
    const mesh = new THREE.Mesh(g, alloy);
    mesh.rotation.x = turned;
    one.add(mesh);
  };
  for (const s of [-1, 1]) {
    add(new THREE.TorusGeometry(0.298, 0.022, 8, 48).rotateY(Math.PI / 2).translate(s * 0.132, 0, 0));
    for (let i = 0; i < 5; i++) add(new THREE.ExtrudeGeometry(spoke, { depth: 0.014, bevelEnabled: true, bevelSize: 0.006, bevelThickness: 0.006, bevelSegments: 1 }).translate(0, 0, -0.007).rotateY(Math.PI / 2).translate(s * 0.134, 0, 0), (i / 5) * Math.PI * 2 + 0.3);
    add(new THREE.CylinderGeometry(0.078, 0.086, 0.035, 28).rotateZ(-s * Math.PI / 2).translate(s * 0.135, 0, 0));
  }
  fuse(one);
  const rings = (one.children as THREE.Mesh[]).map((o) => new THREE.InstancedMesh(o.geometry, o.material, 4));
  for (const ring of rings) ring.frustumCulled = false;
  root.add(...rings);
  /** Puts the wheels where they've been turned to. */
  const turn = () => wheels.forEach((w, i) => {
    w.updateMatrix();
    for (const ring of rings) {
      ring.setMatrixAt(i, w.matrix);
      ring.instanceMatrix.needsUpdate = true;
    }
  });
  /** Puts back any that have come off. */
  const places = wheels.map((w) => w.position.clone());
  const reset = () => wheels.forEach((w, i) => {
    w.position.copy(places[i]!);
    w.rotation.set(0, 0, 0);
  });
  turn();
  fuse(body);
  return { root, body, wheels, turn, reset };
}
