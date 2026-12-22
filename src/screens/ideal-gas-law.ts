import { animate, calm, canvas, lerp, type Screen } from './util';

type V3 = [number, number, number];
const W = 541, H = 962;
const PITCH = 0.24;
/** For each face: which way it points, and the two directions along it. */
const faces: [V3, V3, V3][] = [
  [[1, 0, 0], [0, 1, 0], [0, 0, 1]], [[-1, 0, 0], [0, 1, 0], [0, 0, 1]],
  [[0, 1, 0], [1, 0, 0], [0, 0, 1]], [[0, -1, 0], [1, 0, 0], [0, 0, 1]],
  [[0, 0, 1], [1, 0, 0], [0, 1, 0]], [[0, 0, -1], [1, 0, 0], [0, 1, 0]],
];
/** The box's volume, how many particles it holds and their temperature, as the seconds pass. */
const script: [number, number, number, number][] = [[0, 6000, 60, 1200], [3, 6000, 60, 1200], [6, 10000, 60, 1200], [9, 10000, 100, 1200], [13, 3200, 100, 5000], [17, 3200, 100, 5000], [22, 6000, 60, 1200]];

// Particles in a box that swells, fills up, and shrinks as it heats.
export const screen: Screen = (host) => {
  const { ctx } = canvas(host, W, H);
  let [volume, count, heat] = script[0]!.slice(1) as V3;
  let yaw = 0.42;
  const parts = Array.from({ length: 100 }, () => ({
    p: [0, 0, 0].map(() => Math.random() * 1.8 - 0.9) as V3,
    d: [0, 0, 0].map(() => Math.random() * 2 - 1) as V3,
  }));
  let begun = -1;

  animate(host, (now, dt) => {
    if (begun < 0) begun = now;
    if (!calm) {
      const t = (now - begun) % 22;
      const k = script.findIndex(([s]) => s > t);
      const [a, b] = [script[k - 1]!, script[k]!];
      const u = ((x) => x * x * (3 - 2 * x))((t - a[0]) / (b[0] - a[0]));
      [volume, count, heat] = [lerp(a[1], b[1], u), Math.round(lerp(a[2], b[2], u)), lerp(a[3], b[3], u)];
    }
    yaw += dt * 0.1;

    const size = Math.cbrt(volume / 10000);
    const [cy, sy, cp, sp] = [Math.cos(yaw), Math.sin(yaw), Math.cos(PITCH), Math.sin(PITCH)];
    const turn = ([x, y, z]: V3): V3 => {
      const a = x * cy + z * sy, b = -x * sy + z * cy;
      return [a, y * cp - b * sp, y * sp + b * cp];
    };
    const F = 1010, CAM = 6.1;
    const flat = (p: V3) => {
      const [x, y, z] = turn([p[0] * size, p[1] * size, p[2] * size]);
      const s = F / (CAM - z);
      return [W / 2 + x * s, H * 0.41 - y * s, s, z] as const;
    };
    const square = ([n, u, v]: [V3, V3, V3]) => [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]) => flat([0, 1, 2].map((i) => n[i]! + u[i]! * a! + v[i]! * b!) as V3));
    const trace = (corners: ReturnType<typeof square>) => {
      ctx.beginPath();
      corners.forEach(([x, y]) => ctx.lineTo(x, y));
      ctx.closePath();
    };

    ctx.fillStyle = '#000';
    ctx.fillRect(0, 0, W, H);
    // The far walls, each lit from its middle
    for (const face of faces) {
      if (turn(face[0])[2] * CAM - size >= 0) continue;
      const corners = square(face);
      const [x, y] = flat(face[0]);
      const reach = Math.max(...corners.map((p) => Math.hypot(p[0] - x, p[1] - y)));
      const g = ctx.createRadialGradient(x, y, reach * 0.18, x, y, reach);
      g.addColorStop(0, '#fff');
      g.addColorStop(0.45, '#fafafa');
      g.addColorStop(1, '#e6e6e8');
      ctx.fillStyle = g;
      trace(corners);
      ctx.fill();
    }
    const pace = Math.sqrt(heat) * 0.034;
    const shown = parts.slice(0, count).map((o) => {
      const len = Math.hypot(...o.d);
      for (let i = 0; i < 3; i++) {
        o.p[i]! += ((o.d[i]! / len) * pace * dt) / size;
        if (Math.abs(o.p[i]!) > 0.95) {
          o.p[i] = Math.sign(o.p[i]!) * 0.95;
          o.d[i]! *= -1;
        }
      }
      return flat(o.p);
    });
    for (const [x, y, s] of shown.sort((a, b) => a[3] - b[3])) {
      const r = s * 0.0195;
      const g = ctx.createRadialGradient(x - r * 0.3, y - r * 0.4, 0, x, y, r);
      g.addColorStop(0, '#ff6f61');
      g.addColorStop(0.6, '#f7332b');
      g.addColorStop(1, '#d41f1d');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, 7);
      ctx.fill();
    }
    // The near walls are glass: only their edges show
    ctx.strokeStyle = 'rgb(255 255 255 / .75)';
    ctx.lineWidth = 1.2;
    for (const face of faces) {
      if (turn(face[0])[2] * CAM - size < 0) continue;
      trace(square(face));
      ctx.stroke();
    }
  });
};
