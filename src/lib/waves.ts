/** The two wave shapes, as [x, y] points in a 1440 x 80 box: start, control, control,
 * end, control, end. The control missing from the second curve mirrors the first's.
 * `sway` is how far each point rises and falls when the page is scrolled. */
type Points = readonly (readonly [number, number])[];

export const waves: readonly Points[] = [
  [[0, 46], [200, 62], [420, 70], [680, 52], [1180, 8], [1440, 26]],
  [[0, 26], [260, 8], [500, 14], [760, 40], [1240, 70], [1440, 46]],
];
const sway = [3, 7, 5, -1, -7, -3];

/** The shape's points with the water `swell` (-1 to 1) of the way through a sway. */
export const swayed = (index: number, swell: number): Points =>
  waves[index % waves.length]!.map(([x, y], i) => [x, y + sway[i]! * swell] as const);

export function path(index: number, swell = 0) {
  const [a, b, c, d, e, f] = swayed(index, swell).map((p) => p.map((n) => +n.toFixed(2)).join(' '));
  return `M${a}C${b} ${c} ${d}S${e} ${f}V80H0Z`;
}
