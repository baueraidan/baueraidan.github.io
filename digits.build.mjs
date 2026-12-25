/** Makes src/assets/fonts/arcade.woff2, the racing game's numerals: `node digits.build.mjs`. Ten digits and a point,
 * drawn here on a 500 by 700 grid, corners cut and leaning forwards. */
import { writeFile } from 'node:fs/promises';
import { compress } from 'wawoff2';

const flip = (points) => points.map(([x, y]) => [x, 700 - y]);
const round = (points) => points.map(([x, y]) => [500 - x, 700 - y]);
const hole = (a, b, c, d, k = 34) => [[a + k, b], [c - k, b], [c, b + k], [c, d - k], [c - k, d], [a + k, d], [a, d - k], [a, b + k]];
const two = [[100, 700], [400, 700], [500, 600], [500, 380], [400, 280], [140, 280], [140, 140], [500, 140], [500, 0], [0, 0], [0, 320], [100, 420], [360, 420], [360, 560], [140, 560], [140, 480], [0, 480], [0, 600]];
const six = [[100, 700], [400, 700], [500, 600], [500, 510], [360, 510], [360, 560], [140, 560], [140, 420], [400, 420], [500, 320], [500, 100], [400, 0], [100, 0], [0, 100], [0, 600]];
const glyphs = {
  '.': [[[0, 0], [0, 160], [160, 160], [160, 0]]],
  0: [[[100, 700], [400, 700], [500, 600], [500, 100], [400, 0], [100, 0], [0, 100], [0, 600]], hole(140, 140, 360, 560)],
  1: [[[220, 700], [365, 700], [365, 0], [220, 0], [220, 530], [95, 450], [95, 615]]],
  2: [two],
  3: [[[100, 700], [400, 700], [500, 600], [500, 400], [450, 350], [500, 300], [500, 100], [400, 0], [100, 0], [0, 100], [0, 220], [140, 220], [140, 140], [360, 140], [360, 280], [130, 280], [130, 420], [360, 420], [360, 560], [140, 560], [140, 480], [0, 480], [0, 600]]],
  4: [[[0, 700], [140, 700], [140, 360], [330, 360], [330, 700], [475, 700], [475, 0], [330, 0], [330, 220], [0, 220]]],
  5: [flip(two).reverse()],
  6: [six, hole(140, 140, 360, 280)],
  7: [[[0, 700], [500, 700], [500, 520], [285, 0], [125, 0], [345, 535], [345, 560], [0, 560]]],
  8: [[[100, 700], [400, 700], [500, 600], [500, 400], [450, 350], [500, 300], [500, 100], [400, 0], [100, 0], [0, 100], [0, 300], [50, 350], [0, 400], [0, 600]], hole(140, 420, 360, 560), hole(140, 140, 360, 280)],
  9: [round(six), hole(140, 420, 360, 560)],
};

const u16 = (...n) => Buffer.from(n.flatMap((v) => [(v >> 8) & 255, v & 255]));
const u32 = (...n) => Buffer.concat(n.map((v) => u16(Math.floor(v / 65536), v & 65535)));
const lean = ([x, y]) => [Math.round(x + y * 0.17 - 10), y];
const names = Object.keys(glyphs).sort(); // the point, then 0 to 9
const shapes = [[], ...names.map((n) => glyphs[n].map((c) => c.map(lean)))];
const wide = [600, ...names.map((n) => (n === '.' ? 250 : 590))];

const box = (cs) => {
  const [xs, ys] = [0, 1].map((k) => cs.flat().map((p) => p[k]));
  return cs.length ? [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)] : [0, 0, 0, 0];
};
const drawn = shapes.map((cs) => {
  if (!cs.length) return Buffer.alloc(0);
  const points = cs.flat();
  let end = -1;
  const steps = (k) => u16(...points.map((p, i) => p[k] - (i ? points[i - 1][k] : 0)));
  const all = Buffer.concat([u16(cs.length, ...box(cs)), u16(...cs.map((c) => (end += c.length))), u16(0), Buffer.alloc(points.length, 1), steps(0), steps(1)]);
  return Buffer.concat([all, Buffer.alloc((4 - (all.length % 4)) % 4)]);
});
const whole = box(shapes.flat());
let at = 0;
const loca = u32(0, ...drawn.map((d) => (at += d.length)));
const count = shapes.length;
const points = Math.max(...shapes.map((s) => s.flat().length));
const text = ['Race Arcade', 'Regular', 'Race Arcade Regular', 'Race Arcade', 'Version 1', 'RaceArcade-Regular'].map((s) => Buffer.from(s, 'utf16le').swap16());
let from = 0;
const name = Buffer.concat([u16(0, text.length, 6 + 12 * text.length), ...text.map((t, i) => (from += t.length, u16(3, 1, 0x409, i + 1, t.length, from - t.length))), ...text]);
// Characters 46, then 48 to 57
const map = u16(4, 40, 0, 6, 4, 1, 2, 46, 57, 0xffff, 0, 46, 48, 0xffff, 1 - 46, 2 - 48, 1, 0, 0, 0);
const tables = {
  'OS/2': Buffer.concat([u16(4, 590, 700, 5, 0, 650, 600, 0, 75, 650, 600, 0, 350, 50, 300, 0), Buffer.alloc(10), u32(1, 0, 0, 0), Buffer.from('NONE'), u16(0x40, 46, 57, 760, -60, 0, 800, 100), u32(1, 0), u16(500, 700, 0, 32, 0)]),
  cmap: Buffer.concat([u16(0, 1, 3, 1), u32(12), map]),
  glyf: Buffer.concat(drawn),
  head: Buffer.concat([u32(0x10000, 0x10000, 0, 0x5f0f3cf5), u16(3, 1000), Buffer.alloc(16), u16(...whole, 0, 8, 2, 1, 0)]),
  hhea: Buffer.concat([u32(0x10000), u16(760, -60, 0, 600, whole[0], 0, whole[2], 1, 0, 0, 0, 0, 0, 0, 0, count)]),
  hmtx: u16(...shapes.flatMap((s, i) => [wide[i], box(s)[0]])),
  loca,
  maxp: Buffer.concat([u32(0x10000), u16(count, points, 3, 0, 0, 2, 0, 0, 0, 0, 0, 0, 0, 0)]),
  name,
  post: Buffer.concat([u32(0x30000, 0), u16(-100, 50), u32(1, 0, 0, 0, 0)]),
};
const sum = (b) => {
  let n = 0;
  for (let i = 0; i < b.length; i += 4) n = (n + Buffer.concat([b.subarray(i, i + 4), Buffer.alloc(4)]).readUInt32BE(0)) >>> 0;
  return n;
};
const list = Object.entries(tables);
let offset = 12 + 16 * list.length;
const [heads, bodies] = [[], []];
for (const [tag, b] of list) {
  heads.push(Buffer.from(tag), u32(sum(b), offset, b.length));
  bodies.push(b, Buffer.alloc((4 - (b.length % 4)) % 4));
  offset += Math.ceil(b.length / 4) * 4;
}
const n = list.length;
const top = 2 ** Math.floor(Math.log2(n)) * 16;
const font = Buffer.concat([u32(0x10000), u16(n, top, Math.log2(top / 16), n * 16 - top), ...heads, ...bodies]);
font.writeUInt32BE((0xb1b0afba - sum(font)) >>> 0, font.indexOf(tables.head) + 8);
const packed = await compress(font);
await writeFile(new URL('./src/assets/fonts/arcade.woff2', import.meta.url), packed);
console.log(`${names.join('')} in ${packed.length} bytes`);
