import * as THREE from 'three';
import { air } from './air';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { fuse } from './kit';

/** A Rivian R2 in Catalina Cove, boiled down: two clean boxes, flush glass, one line of light at each end.
 * Shorter and taller than life, on bigger wheels. Faces -z. */
const HALF = 1.03;
const AXLE = 1.34;
const WHEEL = 0.47;
const [NOSE, TAIL] = [-2.12, 1.96];
const WAIST = 1.27;
const TOP = 2.0;

/** Extrudes a side view (x towards the nose, y up) across the car, leaning it in above the waist. */
function slab(shape: THREE.Shape, half: number, round: number, lean = 0) {
  const g = new THREE.ExtrudeGeometry(shape, { depth: (half - round) * 2, bevelEnabled: true, bevelSize: round, bevelOffset: -round, bevelThickness: round, bevelSegments: 4, curveSegments: 18 });
  g.translate(0, 0, -(half - round));
  g.rotateY(Math.PI / 2);
  const p = g.attributes.position!;
  for (let i = 0; i < p.count; i++) p.setX(i, p.getX(i) * (1 - Math.max(p.getY(i) - WAIST, 0) * lean));
  g.computeVertexNormals();
  return g;
}

function outline(points: readonly (readonly [x: number, y: number, round?: number])[]) {
  const shape = new THREE.Shape();
  const n = points.length;
  points.forEach(([x, y, r = 0], i) => {
    const [px, py] = points[(i + n - 1) % n]!;
    const [nx, ny] = points[(i + 1) % n]!;
    const [a, b] = [Math.hypot(px - x, py - y), Math.hypot(nx - x, ny - y)];
    const [sx, sy] = [x + ((px - x) / a) * r, y + ((py - y) / a) * r];
    if (i) shape.lineTo(sx, sy);
    else shape.moveTo(sx, sy);
    if (r) shape.quadraticCurveTo(x, y, x + ((nx - x) / b) * r, y + ((ny - y) / b) * r);
  });
  shape.closePath();
  return shape;
}

export function car() {
  const root = new THREE.Group();
  const body = new THREE.Group();
  root.add(body);

  // Catalina Cove goes from deep Pacific blue, face on, to a translucent green at a glance.
  const cove = new THREE.MeshPhysicalMaterial({ roughness: 0.5, clearcoat: 0.22, clearcoatRoughness: 0.2, specularIntensity: 0.35, envMapIntensity: 0.14 });
  cove.onBeforeCompile = (s) => {
    s.uniforms.inside = air.inside;
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform float inside;');
    s.fragmentShader = s.fragmentShader.replace(
      '#include <color_fragment>',
      `#include <color_fragment>
      float glance = pow(1. - abs(dot(normalize(vNormal), normalize(vViewPosition))), 1.35);
      float up = normalize(vNormal).y * .5 + .5;
      diffuseColor.rgb = mix(vec3(.0, .06, .165), vec3(.0, .2, .165), clamp(glance * 1.1 + up * .35, 0., 1.));
      diffuseColor.rgb *= mix(vec3(1.), vec3(.78, .6, .58), inside);`,
    );
  };
  const plain = (color: string, rough = 0.7) => new THREE.MeshStandardMaterial({ color, roughness: rough, envMapIntensity: 0.4 });
  const dark = plain('#1b1f26', 0.85);
  const seam = new THREE.MeshBasicMaterial({ color: '#06222c' });
  const glass = new THREE.MeshPhysicalMaterial({ color: '#0a1a26', roughness: 0.35, specularIntensity: 0.25, envMapIntensity: 0.25 });
  const red = new THREE.MeshBasicMaterial({ color: new THREE.Color('#ff2329').multiplyScalar(1.5) });
  const white = new THREE.MeshBasicMaterial({ color: new THREE.Color('#fffaf0').multiplyScalar(1.35) });
  const put = (g: THREE.BufferGeometry, m: THREE.Material, x = 0, y = 0, z = 0) => {
    const mesh = new THREE.Mesh(g, m);
    mesh.position.set(x, y, z);
    body.add(mesh);
    return mesh;
  };
  const block = (w: number, h: number, d: number, r: number, m: THREE.Material, x: number, y: number, z: number) => put(new RoundedBoxGeometry(w, h, d, 2, r), m, x, y, z);

  // The lower box, with plain openings for the wheels
  const R = WHEEL + 0.06;
  const foot = 0.47;
  const lower = new THREE.Shape();
  lower.moveTo(-TAIL, foot);
  lower.lineTo(-TAIL, WAIST - 0.1);
  lower.quadraticCurveTo(-TAIL, WAIST, -TAIL + 0.1, WAIST);
  lower.lineTo(1.0, WAIST);
  lower.lineTo(1.9, WAIST - 0.05);
  lower.quadraticCurveTo(-NOSE, WAIST - 0.07, -NOSE, WAIST - 0.25);
  lower.lineTo(-NOSE, foot);
  for (const x of [AXLE, -AXLE]) {
    const dip = Math.asin((foot - WHEEL) / R);
    lower.lineTo(x + R * Math.cos(dip), foot);
    lower.absarc(x, WHEEL, R, dip, Math.PI - dip, false);
  }
  lower.closePath();
  const shell = slab(lower, HALF, 0.035);
  // The openings are cut square, so no rim catches the light round them
  const p = shell.attributes.position!;
  for (let i = 0; i < p.count; i++) for (const z of [-AXLE, AXLE]) if (Math.hypot(p.getZ(i) - z, p.getY(i) - WHEEL) < R + 0.037) p.setX(i, Math.sign(p.getX(i)) * (Math.abs(p.getX(i)) > HALF - 0.04 ? HALF : Math.abs(p.getX(i))));
  shell.computeVertexNormals();
  put(shell, cove);
  // Dark below, set back, and dark inside the openings
  block(HALF * 2 - 0.1, 0.16, TAIL - NOSE - 0.1, 0.06, dark, 0, 0.46, (TAIL + NOSE) / 2);
  for (const z of [-AXLE, AXLE]) put(new THREE.CylinderGeometry(R + 0.01, R + 0.01, HALF * 2 - 0.12, 28, 1, false, 0, Math.PI).rotateZ(Math.PI / 2), dark, 0, WHEEL, z);

  // The upper box: all glass, with the roof and the broad rear pillar flush over it
  const lean = 0.13;
  const back = -TAIL + 0.09;
  put(slab(outline([[back, WAIST - 0.06], [back + 0.05, TOP - 0.02, 0.05], [0.26, TOP - 0.02, 0.1], [1.02, WAIST - 0.06]]), HALF - 0.045, 0.06, lean), glass);
  put(slab(outline([[back + 0.035, TOP - 0.1], [back + 0.045, TOP + 0.05, 0.07], [0.12, TOP + 0.05, 0.12], [0.36, TOP - 0.1]]), HALF - 0.035, 0.05, lean), cove);
  const side = (points: [number, number][], m: THREE.Material, out: number) => {
    for (const s of [-1, 1]) {
      const g = new THREE.ShapeGeometry(outline(points)).rotateY(Math.PI / 2);
      const p = g.attributes.position!;
      for (let i = 0; i < p.count; i++) p.setX(i, s * ((HALF - 0.045) * (1 - Math.max(p.getY(i) - WAIST, 0) * lean) + out));
      if (s < 0) g.index!.array.reverse();
      g.computeVertexNormals();
      put(g, m);
    }
  };
  side([[back + 0.06, WAIST - 0.02], [-1.24, WAIST - 0.02], [-1.46, TOP - 0.06], [back + 0.1, TOP - 0.06]], cove, 0.008);
  side([[0.89, WAIST - 0.02], [0.985, WAIST - 0.02], [0.3, TOP - 0.05], [0.2, TOP - 0.05]], cove, 0.008);
  side([[-0.3, WAIST], [-0.23, WAIST], [-0.23, TOP - 0.06], [-0.3, TOP - 0.06]], dark, 0.006);

  // Shut lines
  for (const s of [-1, 1]) {
    for (const [z, y, h] of [[-0.68, 0.9, 0.7], [0.27, 0.9, 0.7]] as const) block(0.008, h, 0.014, 0.003, seam, s * (HALF + 0.001), y, z);
    // Small mirrors
    block(0.17, 0.11, 0.09, 0.035, cove, s * (HALF + 0.05), WAIST + 0.1, -0.76);
  }
  block(HALF * 2 - 0.24, 0.012, 0.008, 0.003, seam, 0, 0.74, TAIL + 0.001);

  // One unbroken line of light at each end, wrapping the corners
  const wrap = outline([[-HALF - 0.006, TAIL - 0.4], [HALF + 0.006, TAIL - 0.4], [HALF + 0.006, TAIL + 0.006, 0.04], [-HALF - 0.006, TAIL + 0.006, 0.04]]);
  put(new THREE.ExtrudeGeometry(wrap, { depth: 0.06, bevelEnabled: false, curveSegments: 8 }).rotateX(Math.PI / 2), red, 0, 1.09, 0);
  block(HALF * 2 - 0.44, 0.05, 0.2, 0.024, white, 0, 0.92, NOSE + 0.088);
  for (const s of [-1, 1]) {
    const lamp = put(new THREE.CapsuleGeometry(0.095, 0.17, 8, 20), white, s * 0.79, 0.92, NOSE + 0.02);
    lamp.scale.z = 0.4;
    const socket = put(new THREE.CapsuleGeometry(0.135, 0.17, 8, 20), dark, s * 0.79, 0.92, NOSE + 0.025);
    socket.scale.z = 0.24;
  }

  // Wheels: a tyre and a plain disc with a few cuts
  const tyre = new THREE.MeshBasicMaterial({ color: '#0b0c0f' });
  const disc = plain('#7d868d', 0.5);
  // All four at once
  const wheels = [-AXLE, AXLE].flatMap((z) => [-1, 1].map((s) => {
    const wheel = new THREE.Object3D();
    wheel.rotation.order = 'YXZ';
    wheel.position.set(s * (HALF - 0.16), WHEEL, z);
    return wheel;
  }));
  const one = new THREE.Group();
  one.add(new THREE.Mesh(new THREE.LatheGeometry([[0.3, -0.14], [0.42, -0.15], [WHEEL, -0.1], [WHEEL, 0.1], [0.42, 0.15], [0.3, 0.14]].map(([x, y]) => new THREE.Vector2(x, y)), 40).rotateZ(Math.PI / 2), tyre));
  one.add(new THREE.Mesh(new THREE.CylinderGeometry(0.31, 0.31, 0.25, 36).rotateZ(Math.PI / 2), disc));
  for (const s of [-1, 1]) for (let i = 0; i < 5; i++) {
    const slot = new THREE.Mesh(new RoundedBoxGeometry(0.01, 0.15, 0.05, 2, 0.004).translate(s * 0.125, 0.2, 0), dark);
    slot.rotation.x = (i / 5) * Math.PI * 2 + 0.3;
    one.add(slot);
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
