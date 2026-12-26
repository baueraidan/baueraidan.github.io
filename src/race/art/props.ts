import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { TUNING, type Vehicle } from '../game';
import { at, clamp, Kit, lerp, noise, paint, seeded, smooth, surface } from './kit';

const paper = (draw: (c: CanvasRenderingContext2D, w: number, h: number) => void, w: number, h: number) => surface({ vertex: false, brush: 0, double: true, map: paint([w, h], draw) });
const VERMILION = '#d8452b';

/** Things that stand on and beside the road. Each faces -z, the way the road goes, and is made once. */
export function props() {
  const solid = surface({ brush: 0.1 });
  const lit = new THREE.MeshBasicMaterial({ vertexColors: true });
  const make = (build: (kit: Kit) => void, material: THREE.Material = solid) => {
    const kit = new Kit();
    build(kit);
    const g = kit.merge();
    return () => {
      const mesh = new THREE.Mesh(g, material);
      return mesh;
    };
  };
  const round = (kit: Kit, w: number, h: number, d: number, r: number, x: number, y: number, z: number, color: string) => kit.add(new RoundedBoxGeometry(w, h, d, 2, r), color, at(x, y, z));

  const { length, height, width } = TUNING.ramp;
  const slope = Math.atan(height / length);
  // Which way to go: each arrow one piece, mitred at its point
  const chevron3 = new THREE.ExtrudeGeometry(new THREE.Shape([[-0.95, -0.42], [0, 0.26], [0.95, -0.42], [0.95, 0], [0, 0.68], [-0.95, 0]].map(([x, y]) => new THREE.Vector2(x, y! - 0.13))), { depth: 0.03, bevelEnabled: false }).rotateX(-Math.PI / 2);
  /** A timber ramp. */
  const ramp = make((k) => {
    const deck = Math.hypot(length, height);
    const tilt = new THREE.Matrix4().makeRotationX(slope).setPosition(0, height / 2, -length / 2);
    const planks = 13;
    for (let i = 0; i < planks; i++) k.add(new THREE.BoxGeometry(width, 0.12, deck / planks - 0.05), i % 2 ? '#b98250' : '#a87344', tilt.clone().multiply(at(0, -0.06, deck / 2 - ((i + 0.5) * deck) / planks)));
    for (const s of [-1, 1]) {
      k.add(new THREE.BoxGeometry(0.16, 0.2, deck), VERMILION, tilt.clone().multiply(at(s * (width / 2), 0, 0)));
      for (const f of [0.35, 0.65, 0.97]) k.box(0.2, height * f, 0.2, s * (width / 2 - 0.15), (height * f) / 2, -length * f, '#7d5233');
    }
    for (const z of [0.24, -0.02, -0.28]) k.add(chevron3, '#fff3d8', tilt.clone().multiply(at(0, 0.03, z * deck)));
  });
  const arrow = new THREE.PlaneGeometry(1.5, 1.5);
  const chevron = (blind: boolean) => paper((g, w, h) => {
    g.fillStyle = blind ? '#d8402f' : '#f3bd3a';
    g.fillRect(0, 0, w, h);
    g.strokeStyle = blind ? '#fff8ea' : '#23252c';
    g.lineWidth = 26;
    g.lineJoin = 'miter';
    for (const x of [40, 82]) {
      g.beginPath();
      g.moveTo(x - 20, 14);
      g.lineTo(x + 18, h / 2);
      g.lineTo(x - 20, h - 14);
      g.stroke();
    }
  }, 128, 128);
  const boards = [chevron(false), chevron(true)];
  const merge = paper((g, w, h) => {
    g.fillStyle = '#f3bd3a';
    g.fillRect(0, 0, w, h);
    g.strokeStyle = '#23252c';
    g.lineWidth = 8;
    g.strokeRect(8, 8, w - 16, h - 16);
    g.lineWidth = 12;
    g.lineCap = 'round';
    g.beginPath();
    g.moveTo(42, 108);
    g.lineTo(42, 22);
    g.moveTo(94, 108);
    g.lineTo(94, 78);
    g.lineTo(66, 48);
    g.lineTo(66, 22);
    g.stroke();
  }, 128, 128);
  const pole = make((k) => void k.add(new THREE.CylinderGeometry(0.06, 0.06, 3, 6), '#d9d4cc', at(0, 1.1, 0)));
  const sign = (material: THREE.Material, flip: boolean, y = 1.9) => {
    const group = new THREE.Group();
    const board = new THREE.Mesh(arrow, material);
    board.position.set(0, y, 0.08);
    if (flip) board.rotation.z = Math.PI;
    group.add(pole(), board);
    return group;
  };

  /** The round orange mirrors at blind bends. */
  const mirror = make((k) => {
    k.add(new THREE.CylinderGeometry(0.08, 0.08, 3.4, 8), '#e2702a', at(0, 1.7, 0));
    k.add(new THREE.CylinderGeometry(0.75, 0.75, 0.12, 24).rotateX(Math.PI / 2), '#e2702a', at(0, 3.1, 0.1));
    k.add(new THREE.SphereGeometry(1.3, 20, 8, 0, 7, 0, 0.52).rotateX(Math.PI / 2), (_, y) => new THREE.Color('#5f8f6a').lerp(new THREE.Color('#cfe9f8'), clamp(y + 0.5, 0, 1)), at(0, 3.1, -0.93));
  });
  const cone = make((k) => {
    k.box(0.5, 0.06, 0.5, 0, 0.03, 0, '#c9512a');
    k.add(new THREE.CylinderGeometry(0.05, 0.2, 0.8, 10, 4), (_, y) => new THREE.Color(Math.abs(y) < 0.18 ? '#fff6ea' : '#ea6a2c'), at(0, 0.44, 0));
  });
  /** Yellow and black, before a hole. */
  const barrier = make((k) => {
    for (const s of [-1, 1]) k.box(0.1, 0.95, 0.4, s * 0.75, 0.47, 0, '#d9d4cc');
    for (let i = 0; i < 8; i++) for (const y of [0.55, 0.9]) k.box(0.235, 0.2, 0.08, -0.82 + i * 0.235, y, 0.1, (i + (y > 0.6 ? 1 : 0)) % 2 ? '#23252c' : '#f3bd3a');
  });

  /** A post that gives, along the line between the two ways. */
  const wand = make((k) => {
    k.add(new THREE.CylinderGeometry(0.17, 0.2, 0.06, 12), '#c9512a', at(0, 0.03, 0));
    k.add(new THREE.CylinderGeometry(0.055, 0.065, 0.8, 8, 10), (_, y) => new THREE.Color(Math.abs(y - 0.12) < 0.07 || Math.abs(y - 0.3) < 0.05 ? '#fff6ea' : '#f0662a'), at(0, 0.43, 0));
  });
  /** Rocks come down the hill and across the road, `wide` across. */
  function slide(wide: number, seed: number) {
    const kit = new Kit(), r = seeded(seed);
    const rock = (x: number, y: number, z: number, size: number) => {
      const g = new THREE.IcosahedronGeometry(size, 2), p = g.attributes.position!, o = r() * 50;
      for (let i = 0; i < p.count; i++) {
        const [a, b, c] = [p.getX(i) / size, p.getY(i) / size, p.getZ(i) / size];
        const k = 0.78 + noise(a * 1.3 + o, b * 1.3 + c * 1.1) * 0.42;
        const flat = (v: number) => Math.sign(v) * Math.min(Math.abs(v), 0.74) * 1.15;
        p.setXYZ(i, flat(a) * k * size, flat(b) * k * size * 0.82, flat(c) * k * size);
      }
      g.computeVertexNormals();
      const tone = r();
      kit.add(g, (x, y, z) => new THREE.Color('#6d655f').lerp(new THREE.Color('#b0a290'), clamp(0.35 + y / size * 0.5 + tone * 0.3 + noise(x * 2 + o, z * 2) * 0.3 - 0.15, 0, 1)).lerp(new THREE.Color('#7f8a45'), y / size > 0.35 && noise(x * 1.5, z * 1.5 + o) > 0.6 ? 0.5 : 0), new THREE.Matrix4().makeRotationY(r() * 7).setPosition(x, y, z));
    };
    // The earth that came with it, running out ragged at both ends
    const g = new THREE.PlaneGeometry(1, 1, 44, 30).rotateX(-Math.PI / 2), p = g.attributes.position!;
    const top = (x: number, z: number) => {
      const f = clamp(x / wide + 0.5, 0, 1);
      const mid = 1 - Math.abs(f - 0.55) * 1.7;
      const half = lerp(2.4, 4.6, mid) * (0.72 + noise(f * 5 + seed, z > 0 ? 3 : 8) * 0.6);
      const k = clamp(1 - Math.abs(z) / half, 0, 1);
      return (lerp(0.7, 2.5, smooth(mid, 0, 0.9)) * smooth(k, 0, 0.8) + (noise(x * 0.9 + seed, z * 0.9) - 0.5) * 1.1 * smooth(k, 0, 0.4)) * smooth(f, 0, 0.14) * (1 - smooth(f, 0.88, 1));
    };
    for (let i = 0; i < p.count; i++) { const [x, z] = [(p.getX(i)) * wide * 1.04, p.getZ(i) * 14]; p.setXYZ(i, x, top(x, z) - 0.07, z); }
    g.computeVertexNormals();
    kit.add(g, (x, y, z) => new THREE.Color('#5f4633').lerp(new THREE.Color('#a47c50'), clamp(noise(x * 1.7, z * 1.7) * 0.8 + y * 0.12, 0, 1)));
    for (let i = 0; i < 46; i++) {
      const f = r(), z = (r() - 0.5) * lerp(4.5, 8, 1 - Math.abs(f - 0.55) * 1.7), size = 0.32 + r() ** 2.2 * 1.35;
      const x = (f - 0.5) * wide * 0.98;
      rock(x, Math.max(top(x, z), 0) + size * 0.18, z, size);
    }
    for (const [x, z, size] of [[-3.2, -1, 1.7], [0.4, 0.5, 1.45], [3.1, -0.4, 1.2], [-1.4, 2.4, 1.1], [4.9, 1.1, 0.8]] as const) rock(x, Math.max(top(x, z), 0) + size * 0.25, z, size);
    return kit.mesh(solid);
  }
  const lampW = make((k) => round(k, 0.32, 0.22, 0.08, 0.04, 0, 0, 0, '#fff4d8'), lit);
  /** One coming the other way: its lights are on. */
  function facing(v: Vehicle) {
    const one = vehicle(v), truck = v.height > 2;
    for (const s of [-1, 1]) {
      const l = lampW();
      l.position.set(s * (truck ? 0.78 : 0.56), truck ? 0.95 : 0.76, truck ? -4.38 : -2.06);
      one.group.add(l);
    }
    return one;
  }

  /** A fallen trunk across the road, `wide` long, its roots at the right or left end. */
  function log(wide: number, roots: number, seed: number) {
    const kit = new Kit();
    const bark = (x: number, y: number, z: number) => new THREE.Color('#6f4c38').lerp(new THREE.Color(y > 0.15 ? '#7f8a45' : '#4d352b'), noise(x * 1.4 + seed, y * 3 + z * 2) * (y > 0.15 ? 0.75 : 0.6));
    const body = new THREE.CylinderGeometry(0.4, 0.54, wide, 12, 10).rotateZ(roots * Math.PI / 2);
    const p = body.attributes.position!;
    for (let i = 0; i < p.count; i++) p.setY(i, p.getY(i) * (0.9 + noise(p.getX(i) * 2 + seed, i % 13) * 0.2) + Math.sin(p.getX(i) * 0.9 + seed) * 0.06);
    body.computeVertexNormals();
    kit.add(body, bark, at(0, 0.5, 0));
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      kit.add(new THREE.CylinderGeometry(0.03, 0.15, 0.95, 5).translate(0, 0.45, 0), '#5b4030', new THREE.Matrix4().makeRotationX(a).setPosition(roots * (wide / 2 - 0.1), 0.55, 0));
    }
    for (const [x, turn, long] of [[-0.25, 0.7, 1.3], [0.1, -0.9, 1.1], [-0.05, 0.25, 0.9]] as const) kit.add(new THREE.CylinderGeometry(0.04, 0.12, long, 6).translate(0, long / 2, 0), '#6f4c38', new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(turn, 0, -roots * 0.7)).setPosition(-roots * wide * (0.2 - x), 0.75, 0));
    return kit.mesh(solid);
  }

  /** A great tree down over this whole side, `wide` across: torn out by the roots at the right, its top at the left. */
  function fallen(wide: number, seed: number) {
    const kit = new Kit(), r = seeded(seed);
    const bark = (x: number, y: number, z: number) => new THREE.Color('#6f4c38').lerp(new THREE.Color(y > 0.4 ? '#7f8a45' : '#46302a'), noise(x * 1.1 + seed, y * 2.4 + z * 2) * (y > 0.4 ? 0.8 : 0.65));
    const body = new THREE.CylinderGeometry(0.5, 1.02, wide - 0.9, 16, 14).rotateZ(-Math.PI / 2).rotateZ(Math.PI);
    const p = body.attributes.position!;
    for (let i = 0; i < p.count; i++) p.setY(i, p.getY(i) * (0.9 + noise(p.getX(i) * 1.6 + seed, (i % 17) % 16) * 0.22));
    body.computeVertexNormals();
    kit.add(body, bark, new THREE.Matrix4().makeRotationZ(-0.02).setPosition(-0.2, 1, 0));
    // The earth its roots tore up, and the roots
    const plate = new THREE.IcosahedronGeometry(1, 3), q = plate.attributes.position!;
    for (let i = 0; i < q.count; i++) {
      const k = 0.8 + noise(q.getY(i) * 1.9 + seed, q.getZ(i) * 1.9 + q.getX(i)) * 0.45;
      q.setXYZ(i, q.getX(i) * 0.5 * k, q.getY(i) * 1.7 * k, q.getZ(i) * 1.85 * k);
    }
    plate.computeVertexNormals();
    kit.add(plate, (x, y, z) => new THREE.Color('#5f4633').lerp(new THREE.Color('#94704a'), noise(y * 2.2 + x, z * 2.2)), at(wide / 2 - 0.65, 1.15, 0));
    const limb = (x: number, y: number, z: number, long: number, thick: number, tip: THREE.Euler, tone = '#5b4030') => kit.add(new THREE.CylinderGeometry(thick * 0.25, thick, long, 6, 2).translate(0, long / 2, 0), tone, new THREE.Matrix4().makeRotationFromEuler(tip).setPosition(x, y, z));
    for (let i = 0; i < 11; i++) limb(wide / 2 - 0.5, 1.15, 0, 1.7 + r() * 0.8, 0.17, new THREE.Euler((i / 11) * Math.PI * 2 + r() * 0.3, 0, -0.25 - r() * 0.3));
    // Boughs, thickest towards its top, and some broken off
    for (let i = 0; i < 9; i++) limb(-wide * (0.02 + r() * 0.42), 1.1, 0, 1.5 + r() * 1.3, 0.2, new THREE.Euler((r() - 0.5) * 2.6, 0, 0.35 + r() * 0.6), '#6f4c38');
    for (let i = 0; i < 6; i++) kit.add(new THREE.CylinderGeometry(0.05, 0.11, 0.9 + r() * 1.1, 6).rotateZ(Math.PI / 2), '#7a5640', at((r() - 0.5) * wide * 0.85, 0.1, (r() < 0.5 ? -1 : 1) * (1.3 + r() * 0.9), r() * 3));
    return kit.mesh(solid);
  }

  // Traffic: little boxy cars, vans and lorries
  const paints = ['#f4ede0', '#e8b84a', '#8fc3d8', '#e9e6e2', '#a9cbb0', '#d9d3c8', '#e58f7a'];
  const wheels = (k: Kit, half: number, axles: number[], r: number) => {
    for (const z of axles) for (const s of [-1, 1]) {
      k.add(new THREE.CylinderGeometry(r, r, 0.24, 14).rotateZ(Math.PI / 2), '#24262c', at(s * (half - 0.1), r, z));
      k.add(new THREE.CylinderGeometry(r * 0.55, r * 0.55, 0.26, 10).rotateZ(Math.PI / 2), '#b9bdc0', at(s * (half - 0.1), r, z));
    }
  };
  const ends = (k: Kit, half: number, tail: number, y: number) => {
    for (const s of [-1, 1]) {
      round(k, 0.2, 0.24, 0.08, 0.03, s * (half - 0.36), y, tail, '#e23a32');
      round(k, 0.22, 0.24, 0.14, 0.03, s * (half - 0.13), y, tail - 0.03, '#a8621c');
    }
    k.box(0.5, 0.2, 0.05, 0, y - 0.22, tail + 0.02, '#f3efdf');
  };
  const small = paints.flatMap((color) => [
    make((k) => {
      round(k, 1.7, 0.66, 4.1, 0.16, 0, 0.66, 0, color);
      round(k, 1.52, 0.6, 2.5, 0.14, 0, 1.17, 0.35, '#26343f');
      round(k, 1.44, 0.1, 2.1, 0.05, 0, 1.47, 0.4, color);
      ends(k, 0.85, 2.05, 0.8);
      wheels(k, 0.85, [-1.28, 1.28], 0.34);
    }),
    make((k) => {
      round(k, 1.66, 1.3, 3.9, 0.17, 0, 1.0, 0.05, color);
      round(k, 1.7, 0.46, 3.3, 0.06, 0, 1.3, 0.15, '#26343f');
      round(k, 1.4, 0.46, 3.96, 0.06, 0, 1.3, 0.05, '#26343f');
      ends(k, 0.83, 2.01, 0.8);
      wheels(k, 0.83, [-1.25, 1.25], 0.33);
    }),
  ]);
  const lorries = ['#f2efe8', '#d9583c', '#4f8aa8'].map((color) => make((k) => {
    round(k, 2.26, 2.95, 6.7, 0.09, 0, 2.25, 1.12, '#f5f1e8');
    k.box(2.29, 0.5, 6.5, 0, 1.7, 1.12, color).box(2.29, 0.12, 6.5, 0, 2.2, 1.12, '#e8b84a');
    for (const s of [-1, 1]) k.box(0.04, 2.6, 0.05, s * 0.03, 2.25, 4.48, '#8f8f92');
    round(k, 2.1, 2.1, 1.9, 0.14, 0, 1.6, -3.4, color);
    round(k, 1.9, 0.8, 1.94, 0.08, 0, 2.0, -3.42, '#26343f');
    k.box(2.1, 0.3, 8.6, 0, 0.62, 0, '#3a3c44');
    ends(k, 1.1, 4.5, 0.86);
    wheels(k, 1.1, [-3.3, 1.9, 3.2], 0.46);
  }));
  /** A recovery truck with its steel bed let down behind it. It's seen from behind and above, so what makes it a truck
   * is wider and taller than the bed: the back of its cab, its stacks and mirrors, and fat wheels under arches. The cab
   * is on its own, to sink on its springs as the weight comes up the bed, or nothing could clear it. */
  const haulers = ['#f2b32c', '#e4572e', '#2f8fc4'].map((color) => [make((k) => {
    const { length, height, whole } = TUNING.haul;
    const tail = whole / 2, deck = Math.hypot(length, height), slope = Math.atan(height / length), wide = 2.3;
    const tilt = new THREE.Matrix4().makeRotationX(slope).setPosition(0, height / 2, tail - length / 2);
    const on = (g: THREE.BufferGeometry, c: string, x: number, y: number, z: number) => k.add(g, c, tilt.clone().multiply(at(x, y, z)));
    // Steel plates, a rail down each side, and stripes across its lip
    for (let i = 0; i < 7; i++) on(new THREE.BoxGeometry(wide, 0.14, deck / 7 - 0.05), i % 2 ? '#5d6675' : '#687283', 0, -0.07, deck / 2 - ((i + 0.5) * deck) / 7);
    for (const s of [-1, 1]) {
      on(new RoundedBoxGeometry(0.16, 0.34, deck - 0.5, 2, 0.05), '#e9ecef', s * (wide / 2 + 0.02), 0.03, -0.25);
      on(new THREE.BoxGeometry(0.17, 0.12, deck - 0.6), color, s * (wide / 2 + 0.03), 0.03, -0.25);
    }
    for (let i = 0; i < 8; i++) on(new THREE.BoxGeometry(wide / 8, 0.02, 0.42), i % 2 ? '#22252d' : '#ffc933', -wide / 2 + ((i + 0.5) * wide) / 8, 0.012, deck / 2 - 0.24);
    for (const z of [0.25, 0, -0.25]) k.add(chevron3, '#ffd23e', tilt.clone().multiply(at(0, 0.012, z * deck, 0, 1.06)));
    // The frame under it, and the rams that hold it up
    for (const s of [-1, 1]) {
      k.box(0.22, 0.34, whole - 4.2, s * 0.55, 0.66, -1.7, '#2b2e37');
      k.add(new THREE.CylinderGeometry(0.1, 0.1, 2.1, 8).rotateX(-0.75), '#d5d9de', at(s * 0.8, 1.15, -1.5));
    }
    k.box(2, 0.12, 0.5, 0, 0.9, -2.6, '#3a3f4b');
    const wheel = (x: number, z: number, r: number, w: number) => {
      k.add(new THREE.CylinderGeometry(r, r, w, 18).rotateZ(Math.PI / 2), '#1d1f25', at(x, r, z));
      k.add(new THREE.CylinderGeometry(r * 0.58, r * 0.58, w + 0.03, 12).rotateZ(Math.PI / 2), '#cfd3d8', at(x, r, z));
      k.add(new THREE.CylinderGeometry(r * 0.2, r * 0.2, w + 0.08, 8).rotateZ(Math.PI / 2), '#7a808a', at(x, r, z));
    };
    for (const s of [-1, 1]) {
      for (const z of [0.55, 1.75]) wheel(s * 1.33, z, 0.52, 0.42);
      // Arches over them, then flaps, lights and a step behind
      for (const [y, z, w, tip] of [[1.13, 1.15, 1.9, 0], [0.98, 2.27, 0.62, 0.62], [0.98, 0.03, 0.62, -0.62]] as const) k.add(new RoundedBoxGeometry(0.52, 0.1, w, 1, 0.04), color, new THREE.Matrix4().makeRotationX(tip).setPosition(s * 1.33, y, z));
      k.box(0.46, 0.62, 0.05, s * 1.33, 0.44, 2.52, '#23262e').box(0.46, 0.1, 0.06, s * 1.33, 0.2, 2.53, '#f4f4f0');
      round(k, 0.5, 0.3, 0.12, 0.04, s * 1.33, 0.92, 2.6, '#f3f1ea');
      round(k, 0.26, 0.22, 0.1, 0.04, s * 1.41, 0.92, 2.67, '#ff2d24');
      round(k, 0.14, 0.22, 0.1, 0.03, s * 1.18, 0.92, 2.67, '#ffa51e');
      // Tanks along its sides
      k.add(new THREE.CylinderGeometry(0.34, 0.34, 1.6, 14).rotateX(Math.PI / 2), '#dfe3e7', at(s * 1.08, 0.72, -1.35));
      for (const z of [-1.85, -0.85]) k.add(new THREE.CylinderGeometry(0.355, 0.355, 0.08, 14).rotateX(Math.PI / 2), '#8a919c', at(s * 1.08, 0.72, z));
    }
    const front = -tail;
    for (const s of [-1, 1]) wheel(s * 1.22, front + 1.1, 0.52, 0.36);
    k.box(2.5, 0.34, 0.3, 0, 0.5, front + 0.12, '#dfe3e7');
  }), make((k) => {
    // Its foot is where it turns about: see others() in view.ts
    const { length, whole } = TUNING.haul;
    const front = -whole / 2, back = whole / 2 - length - 0.1, middle = (front + back) / 2, long = back - front;
    round(k, 2.62, 1.75, long, 0.16, 0, 0.9, middle, color);
    k.box(2.66, 0.18, long - 0.1, 0, 0.5, middle, '#fff4df');
    round(k, 2.46, 1.42, long - 0.3, 0.2, 0, 2.3, middle - 0.02, color);
    // Glass all round: the back one's what shows
    round(k, 1.86, 0.72, long - 0.26, 0.08, 0, 2.3, middle, '#22303b');
    k.add(new THREE.PlaneGeometry(0.5, 0.95), '#4d6b7c', new THREE.Matrix4().makeRotationZ(-0.5).setPosition(-0.42, 2.3, back - 0.14));
    round(k, 2.5, 0.72, long - 1.1, 0.06, 0, 2.3, middle - 0.1, '#22303b');
    k.box(2.3, 0.1, 0.05, 0, 1.78, back - 0.13, '#fff4df');
    // A visor, a bar of lamps and two horns along the roof
    round(k, 2.2, 0.16, long - 0.5, 0.06, 0, 3.04, middle, color);
    k.box(2.1, 0.09, 0.34, 0, 3.14, back - 0.55, '#2b2e37');
    for (const x of [-0.84, -0.42, 0, 0.42, 0.84]) round(k, 0.3, 0.2, 0.3, 0.06, x, 3.26, back - 0.55, x ? '#ffa51e' : '#fff1c4');
    for (const s of [-1, 1]) {
      k.add(new THREE.CylinderGeometry(0.115, 0.115, 3.3, 12), '#eef1f4', at(s * 1.44, 1.95, back + 0.2));
      k.add(new THREE.CylinderGeometry(0.16, 0.16, 1.2, 12), '#aab1bb', at(s * 1.44, 1.7, back + 0.2));
      k.add(new THREE.CylinderGeometry(0.075, 0.075, 0.05, 10), '#1c1d22', at(s * 1.44, 3.61, back + 0.2));
      k.box(0.42, 0.06, 0.06, s * 1.46, 2.56, front + 0.5, '#2b2e37').box(0.42, 0.06, 0.06, s * 1.46, 2.02, front + 0.5, '#2b2e37');
      round(k, 0.2, 0.8, 0.3, 0.05, s * 1.72, 2.3, front + 0.52, color);
      round(k, 0.15, 0.66, 0.04, 0.015, s * 1.72, 2.3, front + 0.69, '#bfe0ee');
    }
  })] as const);
  const lamp = make((k) => round(k, 0.27, 0.29, 0.18, 0.04, 0, 0, 0, '#ffb02e'), lit);
  const glow = new THREE.SpriteMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    map: paint(128, (g, w) => {
      const f = g.createRadialGradient(w / 2, w / 2, 0, w / 2, w / 2, w / 2);
      for (const [at, color] of [[0, '#fff2c8'], [0.12, '#ffc04a'], [0.3, '#ff8a10a0'], [0.6, '#ff6a0030'], [1, '#ff600000']] as const) f.addColorStop(at, color);
      g.fillStyle = f;
      g.fillRect(0, 0, w, w);
    }),
  });
  /** One of the other cars, and its indicators, left and right. */
  function vehicle(v: Vehicle) {
    const group = new THREE.Group();
    const pick = Math.floor(Math.abs(Math.sin(v.meet * 7.3)) * 1000);
    if (v.haul) {
      const [bed, cab] = haulers[pick % haulers.length]!.map((one) => one()) as unknown as [THREE.Object3D, THREE.Object3D];
      cab.position.y = 0.5;
      group.add(bed, cab);
      // Never about to move over, but there's a place for them, as on all the others
      return { group, signals: [new THREE.Group(), new THREE.Group()] as [THREE.Group, THREE.Group], cab };
    }
    const truck = v.height > 2;
    const body = (truck ? lorries[pick % lorries.length]! : small[pick % small.length]!)();
    group.add(body);
    const signals = [-1, 1].map((s) => {
      const one = new THREE.Group();
      one.position.set(s * ((truck ? 1.1 : 0.84) - 0.13), truck ? 0.86 : 0.8, truck ? 4.48 : 2.0);
      const shine = new THREE.Sprite(glow);
      shine.position.z = 0.2;
      one.add(lamp(), shine);
      one.visible = false;
      group.add(one);
      return one;
    });
    return { group, signals: signals as [THREE.Group, THREE.Group], cab: null as THREE.Object3D | null };
  }

  return { ramp, chevron: (blind: boolean, dir: number) => sign(boards[blind ? 1 : 0]!, dir < 0, 1.95), narrow: (side: number) => { const s = sign(merge, false, 2); if (side < 0) s.children[1]!.scale.x = -1; return s; }, mirror, cone, barrier, log, vehicle, facing, wand, slide, fallen };
}
export type Props = ReturnType<typeof props>;
