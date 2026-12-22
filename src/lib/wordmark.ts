/**
 * The "Aidan Bauer" ⇄ "AB" wordmark, in Google Sans Flex at weight 600.
 *
 * `outline` is the font's own glyph, so at rest this is exactly the typeface.
 * `strokes` are the pen strokes that write the letter, in the order a hand makes
 * them. They are drawn as wide brushes clipped to the outline, and never seen
 * directly. Units: 1000 per em, baseline y = 0, y grows downward.
 */
interface Stroke {
  d: string;
  width: number;
  /** Keep the brush left / right of this x, off a stem that isn't its own. */
  left?: number;
  right?: number;
}
interface Glyph {
  advance: number;
  outline: string;
  strokes?: Stroke[];
}

const glyphs: Record<string, Glyph> = {
  A: {
    advance: 692.5,
    outline: 'M9 0L283 -716L411 -716L683 0L537 0L375 -465L347 -554L344 -554L316 -466L152 0L9 0ZM136 -158L174 -262L501 -262L541 -158L136 -158Z',
  },
  i: {
    advance: 265,
    outline: 'M66 0L66 -513L199 -513L199 0L66 0ZM133 -602Q100 -602 78 -624Q55 -647 55 -679Q55 -712 78 -734Q100 -756 133 -756Q166 -756 188 -734Q210 -712 210 -679Q210 -647 188 -624Q166 -602 133 -602Z',
    // stem, then dot
    strokes: [
      { d: 'M132 -515V3', width: 140 },
      { d: 'M132 -762V-595', width: 165 },
    ],
  },
  d: {
    advance: 631,
    outline: 'M271 17Q167 17 99 -58Q31 -133 31 -256Q31 -376 100 -453Q170 -529 276 -529Q327 -529 371 -507Q414 -485 435 -449L439 -449L439 -716L570 -716L570 0L443 0L443 -87L456 -67L440 -67Q417 -29 371 -6Q326 17 271 17ZM301 -95Q361 -95 402 -140Q442 -186 442 -256Q442 -327 401 -372Q360 -416 301 -416Q242 -416 201 -372Q160 -327 160 -256Q160 -186 200 -140Q241 -95 301 -95Z',
    // bowl, then stem
    strokes: [
      { d: 'M474 -300C474 -400 390 -473 290 -473C175 -473 95 -380 95 -256C95 -132 175 -39 290 -39C390 -39 474 -110 474 -210', width: 152, left: 444 },
      { d: 'M504 -720V3', width: 140 },
    ],
  },
  a: {
    advance: 576.5,
    outline: 'M211 17Q129 17 80 -28Q30 -73 30 -147Q30 -229 90 -276Q150 -322 246 -322Q288 -322 325 -315Q362 -308 387 -298L387 -326Q387 -375 354 -403Q322 -430 267 -430Q219 -430 182 -413Q146 -396 113 -362L47 -434Q103 -485 158 -507Q213 -529 283 -529Q394 -529 457 -476Q519 -423 519 -325L519 0L387 0L387 -115L417 -75L384 -75Q364 -36 318 -10Q272 17 211 17ZM257 -84Q314 -84 351 -121Q387 -158 387 -213L387 -215Q367 -228 338 -235Q308 -242 276 -242Q224 -242 192 -221Q160 -200 160 -161Q160 -124 187 -104Q214 -84 257 -84Z',
    // arch into stem, then bowl
    strokes: [
      { d: 'M56 -374C130 -450 200 -479 278 -479C395 -479 453 -425 453 -325V3', width: 150 },
      { d: 'M420 -262C370 -280 310 -284 255 -284C155 -284 95 -230 95 -152C95 -80 150 -33 232 -33C320 -33 390 -80 420 -160', width: 142, left: 391 },
    ],
  },
  n: {
    advance: 602,
    outline: 'M61 0L61 -513L188 -513L188 -420L173 -438L191 -438Q215 -480 262 -505Q309 -530 359 -530Q446 -530 496 -478Q546 -425 546 -336L546 0L413 0L413 -307Q413 -362 387 -390Q360 -419 309 -419Q260 -419 227 -381Q194 -343 194 -288L194 0L61 0Z',
    // stem, then arch
    strokes: [
      { d: 'M125 -515V3', width: 142 },
      { d: 'M125 -290C130 -400 200 -474 320 -474C430 -474 480 -410 480 -320V3', width: 148, right: 186 },
    ],
  },
  B: {
    advance: 634,
    outline: 'M76 0L76 -716L365 -716Q454 -716 514 -662Q574 -608 574 -527Q574 -472 547 -432Q520 -392 474 -372L474 -368Q530 -352 565 -307Q600 -263 600 -203Q600 -117 537 -58Q475 0 381 0L76 0ZM209 -111L360 -111Q404 -111 435 -141Q465 -170 465 -214Q465 -258 433 -286Q402 -314 357 -314L169 -314L169 -414L344 -414Q388 -414 416 -442Q445 -469 445 -508Q445 -548 417 -575Q389 -602 348 -602L209 -602L209 -111Z',
  },
  u: {
    advance: 602,
    outline: 'M247 17Q156 17 106 -35Q56 -87 56 -182L56 -513L189 -513L189 -202Q189 -146 215 -116Q241 -86 289 -86Q339 -86 374 -125Q408 -164 408 -219L408 -513L540 -513L540 0L416 0L416 -130L476 -70L412 -70Q391 -32 346 -7Q302 17 247 17Z',
    // down and around, then stem
    strokes: [
      { d: 'M122 -515V-195C122 -90 170 -35 265 -35C370 -35 440 -110 474 -215', width: 148, left: 412 },
      { d: 'M474 -515V3', width: 140 },
    ],
  },
  e: {
    advance: 580,
    outline: 'M297 17Q177 17 104 -59Q31 -135 31 -255Q31 -374 105 -451Q178 -529 297 -529Q406 -529 477 -456Q548 -384 548 -264Q548 -251 547 -242Q546 -234 544 -218L96 -218L96 -318L419 -318Q413 -364 381 -394Q349 -423 296 -423Q236 -423 199 -380Q161 -336 161 -260Q161 -179 203 -132Q245 -84 313 -84Q358 -84 393 -104Q427 -123 456 -163L535 -100Q494 -42 437 -13Q380 17 297 17Z',
    // bar, then round
    strokes: [
      { d: 'M150 -268H424', width: 108 },
      { d: 'M484 -214C484 -380 415 -476 297 -476C175 -476 97 -385 97 -257C97 -120 180 -34 305 -34C390 -34 455 -72 514 -156', width: 148 },
    ],
  },
  r: {
    advance: 416,
    outline: 'M61 0L61 -513L188 -513L188 -416L173 -433L191 -433Q206 -475 246 -502Q287 -530 333 -530Q347 -530 361 -527Q376 -525 399 -517L399 -390Q367 -402 350 -405Q332 -409 317 -409Q264 -409 229 -369Q194 -330 194 -270L194 0L61 0Z',
    // stem, then arm
    strokes: [
      { d: 'M125 -515V3', width: 142 },
      { d: 'M125 -280C135 -400 205 -470 320 -470C360 -470 400 -462 430 -450', width: 152, right: 186 },
    ],
  },
};

/** Length of a path made of absolute M, V, H and C commands. */
function pathLength(d: string) {
  let [x, y, total] = [0, 0, 0];
  for (const [, command, args] of d.matchAll(/([MVHC])([^MVHC]*)/g)) {
    const n = args!.trim().split(/\s+/).map(Number) as [number, number, number, number, number, number];
    if (command === 'M') [x, y] = n;
    else if (command === 'V') (total += Math.abs(n[0] - y)), (y = n[0]);
    else if (command === 'H') (total += Math.abs(n[0] - x)), (x = n[0]);
    else {
      let [px, py] = [x, y];
      for (let i = 1; i <= 24; i++) {
        const t = i / 24;
        const u = 1 - t;
        const at = (a: number, b: number, c: number, e: number) =>
          u ** 3 * a + 3 * u * u * t * b + 3 * u * t * t * c + t ** 3 * e;
        const [qx, qy] = [at(x, n[0], n[2], n[4]), at(y, n[1], n[3], n[5])];
        total += Math.hypot(qx - px, qy - py);
        [px, py] = [qx, qy];
      }
      [x, y] = [n[4], n[5]];
    }
  }
  return total;
}

/** Distance the pen travels in the air between strokes. */
const LIFT = 70;

/** Lay out the letters after a capital, timing each stroke within the word. */
function write(capital: string, rest: string) {
  let x = glyphs[capital]!.advance;
  let pen = 0;
  const letters = [...rest].map((ch) => {
    const { advance, outline, strokes } = glyphs[ch]!;
    const letter = {
      x,
      outline,
      strokes: strokes!.map((s) => {
        const from = pen;
        const length = pathLength(s.d);
        pen += length + LIFT;
        return { ...s, from, length };
      }),
    };
    x += advance;
    return letter;
  });
  // Normalise to 0…1 of the time spent writing the word.
  const total = pen - LIFT;
  for (const { strokes } of letters) {
    for (const s of strokes) (s.from /= total), (s.length /= total);
  }
  return { capital: glyphs[capital]!.outline, letters, width: x };
}

const first = write('A', 'idan');
const last = write('B', 'auer');

const SPACE = 230;
const OPEN = first.width + SPACE;
/** Collapsed, the B sits closer to the A than the font's own spacing (692.5). */
const SHUT = 585;

/**
 * Everything to the right of the A's leg, plus a sliver of air. The B is seen
 * through this, so the leg notches its corner when they are close, and the
 * corner fills back in as the B slides clear.
 */
const AIR = 50;
const pastLeg = (y: number) => 683 + AIR + (y * (683 - 411)) / 716;

export const wordmark = {
  first,
  last,
  clip: `M${pastLeg(-780).toFixed(1)} -780H9000V40H${pastLeg(40).toFixed(1)}Z`,
  /** x of the "B" with the name shown, and with it hidden. */
  open: OPEN,
  shut: SHUT,
  width: { open: OPEN + last.width, shut: SHUT + glyphs.B!.advance },
  top: -760,
  height: 780,
};
