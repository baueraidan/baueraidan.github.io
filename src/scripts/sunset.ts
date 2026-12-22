/** Paints the hero: a swirling sky, ordered-dithered, at the visitor's own time of day.
 * Inlined into the HTML by Sunset.astro so that it draws before the first paint:
 * no imports, and only types that can simply be erased. */

/** Size of one dither dot, in CSS pixels. */
const DOT = 2;
const FRAME_MS = 1000 / 30;

const vertex = `
attribute vec2 p;
void main() { gl_Position = vec4(p, 0.0, 1.0); }`;

const fragment = `
precision highp float;
uniform vec2 size;    // in dots
uniform float time;
uniform vec3 sky[7];  // the hour's colours, dark to light
uniform vec4 mood;    // horizon glow, sun, night, phase of the moon
uniform vec3 event;   // 1 satellites or 2 meteors, seconds since it began, seed
uniform vec4 words;   // centre and half-size of the text, in dots

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x),
             mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
}
float fbm(vec2 p) {
  float v = 0.0, a = 0.5;
  for (int i = 0; i < 5; i++) { v += a * noise(p); p = p * 2.03 + 17.0; a *= 0.5; }
  return v;
}

// 8x8 Bayer threshold, 0..1
float bayer2(vec2 a) { a = floor(a); return fract(a.x / 2.0 + a.y * a.y * 0.75); }
float bayer8(vec2 a) {
  return bayer2(a * 0.25) * 0.0625 + bayer2(a * 0.5) * 0.25 + bayer2(a) + 0.0078;
}

vec3 palette(float i) {
  if (i < 0.5) return sky[0];
  if (i < 1.5) return sky[1];
  if (i < 2.5) return sky[2];
  if (i < 3.5) return sky[3];
  if (i < 4.5) return sky[4];
  if (i < 5.5) return sky[5];
  return sky[6];
}

// Turns p about an eddy, faster toward the middle, winding streaks into spirals.
vec2 eddy(vec2 p, vec2 centre, float radius, float turn) {
  vec2 v = p - centre;
  float a = turn * exp(-dot(v, v) / (radius * radius));
  float c = cos(a), s = sin(a);
  return centre + vec2(c * v.x - s * v.y, s * v.x + c * v.y);
}

// Long brush strokes, carried round the eddies for \`wound\` radians.
float strokes(vec2 p, float aspect, float wound, float seed) {
  p = eddy(p, vec2(0.52 * aspect, 0.20), 0.25, wound);
  p = eddy(p, vec2(0.83 * aspect, 0.46), 0.27, -wound * 1.1);
  p = eddy(p, vec2(0.17 * aspect, 0.24), 0.17, -wound);
  p = eddy(p, vec2(0.10 * aspect, 0.66), 0.20, wound * 0.9);
  p = eddy(p, vec2(0.52 * aspect, 0.78), 0.18, -wound * 0.8);
  p.x -= wound * 0.10;
  p.y += 0.05 * sin(p.x * 4.0);
  return fbm(vec2(p.x * 1.6, p.y * 10.0) + seed);
}

// A star: a soft core inside rings that travel outward.
float star(vec2 p, vec2 centre, float radius) {
  float d = distance(p, centre) / radius;
  return exp(-d * d * 1.6) * (0.80 + 0.20 * cos(d * 11.0 - time * 1.1));
}

// Fixed stars, each a dot or a small cross. They come out one by one as night
// falls. Returns 0, or how brightly this dot is twinkling.
float stars(vec2 at, float night) {
  vec2 cell = floor(at / 17.0);
  float which = hash(cell + 3.1);
  if (which < 1.0 - night * 0.55) return 0.0;
  vec2 spot = 2.0 + floor(vec2(hash(cell + 7.7), hash(cell + 13.3)) * 13.0);
  vec2 off = abs(floor(at) - cell * 17.0 - spot);
  if (off.x + off.y > (which > 0.94 ? 1.5 : 0.5)) return 0.0;
  return 0.62 + 0.38 * sin(time * (0.6 + 1.8 * hash(cell + 21.0)) + which * 90.0);
}

// A streak of light, brightest at its head, moving along \`way\`.
float streak(vec2 p, vec2 head, vec2 way, float reach, float fade) {
  vec2 v = p - head;
  float behind = -dot(v, way);
  float aside = abs(v.x * way.y - v.y * way.x);
  if (behind < 0.0 || behind > reach || aside > 0.9 / size.y) return 0.0;
  return (1.0 - behind / reach) * fade;
}

// Rarely, a shower of them, all from the same corner of the sky.
float shower(vec2 p, float aspect) {
  vec2 from = vec2(0.74 * aspect, -0.30);
  float light = 0.0;
  for (int k = 0; k < 16; k++) {
    vec2 id = vec2(float(k), event.z);
    float t = event.y - (float(k) + hash(id)) * 0.62;
    if (t < 0.0 || t > 0.8) continue;
    float a = mix(0.35, 2.75, hash(id + 3.7));
    vec2 way = vec2(cos(a), sin(a));
    vec2 head = from + way * (mix(0.34, 0.75, hash(id + 8.1)) + t * 0.7);
    light = max(light, streak(p, head, way, 0.20, 1.0 - t / 0.8));
  }
  return light;
}

// Or a string of new satellites, evenly spaced, crossing above the words.
float train(vec2 at, float aspect) {
  vec2 from = vec2(-0.02, 0.25) * size.y;
  vec2 way = normalize(vec2(aspect + 0.04, -0.21));
  float gap = max(7.0, size.y * 0.018);
  float head = event.y * size.y * 0.08;
  float k = floor((head - dot(at - from, way)) / gap + 0.5);
  if (k < 0.0 || k > 21.0) return 0.0;
  vec2 off = floor(at) - floor(from + way * (head - k * gap));
  return off.y == 0.0 && (off.x == 0.0 || off.x == -1.0) ? 1.0 : 0.0; // two dots wide, to stand out from the stars
}

// Now and then, one falls.
float falling(vec2 p, float aspect) {
  float turn = floor(time / 19.0), t = time - turn * 19.0;
  if (t > 0.9) return 0.0;
  vec2 way = vec2(-0.91, 0.41);
  vec2 head = vec2((0.35 + 0.6 * hash(vec2(turn, 5.0))) * aspect, 0.04 + 0.16 * hash(vec2(turn, 9.0))) + way * t * 0.8;
  return streak(p, head, way, 0.24, 1.0 - t / 0.9);
}

// The lit part of the moon's face: 1 lit, 0 in shadow. m is -1..1 across it.
float lit(vec2 m, float phase) {
  float limb = cos(phase * 6.2832) * sqrt(max(1.0 - m.y * m.y, 0.0));
  return (phase < 0.5 ? m.x : -m.x) > limb ? 1.0 : 0.0;
}

void main() {
  vec2 dot = vec2(gl_FragCoord.x, size.y - gl_FragCoord.y);
  float aspect = size.x / size.y;
  vec2 p = dot / size.y;

  // Winding forever would shred the strokes, so two copies take turns: each
  // starts over while the other is the one showing.
  float cycle = time / 16.0;
  float a = fract(cycle), b = fract(cycle + 0.5);
  float mixing = abs(2.0 * a - 1.0);
  float paint = mix(
    strokes(p, aspect, 1.6 + a * 4.2, floor(cycle) * 7.3),
    strokes(p, aspect, 1.6 + b * 4.2, floor(cycle + 0.5) * 7.3 + 31.0),
    mixing) - 0.48;
  // Averaging the two flattens them; put the contrast back.
  paint /= sqrt(mixing * mixing + (1.0 - mixing) * (1.0 - mixing));

  float light = 0.06 + mood.x * pow(p.y, 1.8) + paint * 0.62;
  light += mood.y * star(p, vec2(0.83 * aspect, 0.46), 0.20);
  light += mood.y * 0.48 * star(p, vec2(0.52 * aspect, 0.20), 0.11);
  light += mood.y * 0.42 * star(p, vec2(0.17 * aspect, 0.24), 0.07);
  light = clamp(light, 0.0, 0.86);

  // Keep it dark behind the words.
  float away = length(max(abs(dot - words.xy) - words.zw, 0.0));
  light = mix(light, 0.07 + light * 0.34, smoothstep(size.y * 0.17, 0.0, away));

  // The moon takes the sun's place, or on a narrow screen, clears the words.
  float night = mood.z;
  float wide = smoothstep(0.75, 1.25, aspect);
  vec2 moon = (p - vec2(mix(0.77, 0.83, wide) * aspect, mix(0.17, 0.44, wide))) / mix(0.052, 0.074, wide);
  float r = length(moon);
  light += night * 0.30 * exp(-r * 0.62) * (0.85 + 0.15 * cos(r * 3.2 - time * 0.9));
  if (r < 1.0) {
    float face = mix(light * 0.6 + 0.08, 0.99 - 0.13 * smoothstep(0.46, 0.66, fbm(moon * 1.5 + 4.0)), lit(moon, mood.w));
    light = mix(light, face, smoothstep(0.35, 0.85, night));
  }

  float grain = bayer8(dot);
  float step = clamp(light, 0.0, 1.0) * 6.0;
  float i = floor(step) + (fract(step) > grain ? 1.0 : 0.0);

  // Stars keep clear of the moon, the words, the horizon and anything bright.
  if (night > 0.0 && r > 1.15) {
    float dim = smoothstep(0.88, 0.5, p.y) * smoothstep(0.52, 0.34, light) * smoothstep(0.0, size.y * 0.04, away);
    float s = stars(dot, night) * dim;
    if (s > 0.2) i = max(i, s > 0.8 ? 6.0 : s > 0.45 ? 5.0 : 4.0);
    if (falling(p, aspect) * night * dim > grain) i = 6.0;
    if (event.x == 1.0 && train(dot, aspect) * smoothstep(0.0, size.y * 0.04, away) > 0.5) i = 6.0;
    if (event.x == 2.0 && shower(p, aspect) * night * dim > grain) i = 6.0;
  }
  gl_FragColor = vec4(palette(min(i, 6.0)), 1.0);
}`;

/** From zones.ts, put here by Sunset.astro. */
declare const ZONES: string;

type Place = readonly [latitude: number, longitude: number];
type Sky = readonly [altitude: number, colors: number[], glow: number, sun: number, night: number];

/** The sky by the height of the sun, in degrees: seven colours, then horizon glow, sun and night. */
const at = (altitude: number, list: string, glow: number, sun: number, night: number): Sky => [
  altitude,
  list.split(' ').flatMap((c) => [0, 2, 4].map((k) => parseInt(c.slice(k, k + 2), 16) / 255)),
  glow,
  sun,
  night,
];
const dark = at(-15, '0b0d22 14183a 232a58 3a4580 6673ab a9b0d6 f3eedc', 0.4, 0.16, 1);
const day = at(24, '173c66 215283 326d9b 5592b6 98c2d2 efdfb4 fff8e4', 0.56, 0.62, 0);
const sunset = '211232 4a1a45 842650 c93849 ec7c50 ecbb45 fde8b8';
const morning = [
  dark,
  at(-8, '171539 2b2352 4d3268 87487a c67886 eab49a fbe6cc', 0.62, 0.3, 0.45),
  at(1, '272650 45386b 75497a b8687f e99a84 f7cd94 fff0d2', 0.72, 0.55, 0),
  at(13, '1f3560 2f4f7c 46698f 6f8fa8 b3b5b0 f2d3a4 fff3d8', 0.6, 0.6, 0),
  day,
];
const evening = [
  dark,
  at(-8, '150f30 291748 4a2058 7c305f b1546e d99a8c f3dfc8', 0.5, 0.34, 0.5),
  at(-2.5, sunset, 0.62, 0.62, 0),
  at(3, sunset, 0.62, 0.62, 0),
  at(11, '26305a 40406e 6d4f74 ab6a6c e0975f f3c566 fdeabf', 0.62, 0.62, 0),
  day,
];
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const clamp = (x: number, low: number, high: number) => Math.min(high, Math.max(low, x));

function blend(a: Sky, b: Sky, t: number): Sky {
  return [mix(a[0], b[0], t), a[1].map((x, i) => mix(x, b[1][i]!, t)), mix(a[2], b[2], t), mix(a[3], b[3], t), mix(a[4], b[4], t)];
}
function pick(skies: Sky[], altitude: number) {
  const next = skies.findIndex((s) => s[0] > altitude);
  if (next === 0) return skies[0]!;
  if (next < 0) return skies.at(-1)!;
  const a = skies[next - 1]!;
  const b = skies[next]!;
  return blend(a, b, (altitude - a[0]) / (b[0] - a[0]));
}

/** Roughly where the visitor is: the city their time zone is named after. */
function here(): Place {
  const zone = Intl.DateTimeFormat().resolvedOptions().timeZone;
  const found = ZONES.split(';').find((z) => z.startsWith(`${zone} `))?.split(' ');
  // Failing that, the clock still gives away the longitude.
  return found ? [+found[1]!, +found[2]!] : [35, -new Date().getTimezoneOffset() / 4];
}

function skyAt(ms: number, [latitude, longitude]: Place) {
  const rad = Math.PI / 180;
  // Where the sun is, to within a degree or so.
  const days = ms / 86400000 - 10957.5; // since noon on 1 January 2000
  const anomaly = (357.53 + 0.9856 * days) * rad;
  const along = (280.46 + 0.98565 * days + 1.915 * Math.sin(anomaly)) * rad;
  const tilt = Math.asin(0.3978 * Math.sin(along));
  const ascension = Math.atan2(0.9175 * Math.sin(along), Math.cos(along));
  const turn = (280.46 + 360.98565 * days + longitude) * rad - ascension; // 0 at solar noon
  const altitude =
    Math.asin(
      Math.sin(latitude * rad) * Math.sin(tilt) +
        Math.cos(latitude * rad) * Math.cos(tilt) * Math.cos(turn),
    ) / rad;

  // Mornings and evenings have their own colours, and cross over around noon
  // and midnight for places where the sun is still low (or up) by then.
  const later = clamp(0.5 + 1.5 * Math.sin(turn), 0, 1);
  const [, colors, glow, sun, night] = blend(pick(morning, altitude), pick(evening, altitude), later);

  // Days since a known new moon, in lunar months. Never quite new: a sliver
  // always shows. South of the equator it's lit from the other side.
  const phase = clamp(((ms - 947182440000) / 86400000 / 29.530588) % 1, 0.07, 0.93);
  return { colors, mood: [glow, sun, night, latitude < 0 ? 1 - phase : phase] };
}

const canvas = document.querySelector<HTMLCanvasElement>('[data-sunset]')!;
const box = canvas.parentElement!;
const gl = canvas.getContext('webgl', { alpha: false, antialias: false });
let halt = () => {};

if (gl) {
  start(gl);
  // Phones take the graphics away from pages left in the background. Start over when they're back.
  canvas.addEventListener('webglcontextlost', (e) => {
    e.preventDefault();
    halt();
  });
  canvas.addEventListener('webglcontextrestored', () => start(gl));
}

function start(gl: WebGLRenderingContext) {
  const program = gl.createProgram()!;
  for (const [type, source] of [
    [gl.VERTEX_SHADER, vertex],
    [gl.FRAGMENT_SHADER, fragment],
  ] as const) {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    console.error('Sunset shader:', gl.getProgramInfoLog(program));
    return;
  }
  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const p = gl.getAttribLocation(program, 'p');
  gl.enableVertexAttribArray(p);
  gl.vertexAttribPointer(p, 2, gl.FLOAT, false, 0, 0);

  const size = gl.getUniformLocation(program, 'size');
  const time = gl.getUniformLocation(program, 'time');
  const colors = gl.getUniformLocation(program, 'sky');
  const mood = gl.getUniformLocation(program, 'mood');
  const event = gl.getUniformLocation(program, 'event');
  const words = gl.getUniformLocation(program, 'words');
  const still = matchMedia('(prefers-reduced-motion: reduce)');

  const text = document.querySelector('[data-intro]')!;
  let last = -Infinity;
  let frame = 0;

  // The rest of the page borrows the darkest colour: behind the canvas, past the
  // top of the page, and in the browser's own bar. See also motion.ts.
  const root = document.documentElement;
  let tinted = '';
  function tint(sky: number[]) {
    const color = (i: number) =>
      `rgb(${sky.slice(i * 3, i * 3 + 3).map((c) => Math.round(c * 255)).join(' ')})`;
    if (color(0) + color(3) === tinted) return;
    tinted = color(0) + color(3);
    root.style.setProperty('--dusk', color(0));
    // The logo and the footer sweep through the four colours in the middle.
    for (let i = 1; i <= 4; i++) root.style.setProperty(`--stripe-${i}`, color(i + 1));
    if (!root.hasAttribute('data-past-sky')) {
      document.querySelector<HTMLMetaElement>('meta[name=theme-color]')!.content = color(0);
    }
  }

  const place = here();

  // Something rare crosses the night sky every minute or two of watching: a new
  // string of Starlinks, or a meteor shower. In mid August and mid December, when
  // the Perseids and Geminids really fall, it's always the shower.
  const TRAIN = 1;
  const SHOWER = 2;
  const wait = (from: number, to: number) => mix(from, to, Math.random()) * 1000;
  let show = 0;
  let began = 0;
  let next = wait(15, 45);
  function events(now: number, date: Date, night: number) {
    if (show) {
      const seconds = (now - began) / 1000;
      const over = show === TRAIN ? (canvas.width / canvas.height + 0.6) / 0.08 : 12;
      if (seconds > over) {
        show = 0;
        next = now + wait(60, 150);
      }
    } else if (now > next && night > 0.6) {
      const today = (date.getMonth() + 1) * 100 + date.getDate();
      const peak = (today >= 811 && today <= 813) || (today >= 1213 && today <= 1214);
      begin(peak || Math.random() < 0.4 ? SHOWER : TRAIN, now);
    }
    gl.uniform3f(event, show, (now - began) / 1000, (began / 1000) % 61);
  }
  function begin(which: number, now: number) {
    show = which;
    began = now;
  }

  function draw(now: number) {
    const date = new Date();
    const sky = skyAt(date.getTime(), place);
    events(now, date, sky.mood[2]!);
    gl.uniform3fv(colors, sky.colors);
    gl.uniform4fv(mood, sky.mood);
    tint(sky.colors);
    gl.uniform1f(time, 60 + now / 1000);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }
  function loop(now: number) {
    frame = requestAnimationFrame(loop);
    if (now - last < FRAME_MS) return;
    last = now;
    draw(now);
  }
  function resize() {
    canvas.width = Math.ceil(box.offsetWidth / DOT);
    canvas.height = Math.ceil(box.offsetHeight / DOT);
    // Exact multiples, so every dot is the same size.
    canvas.style.width = `${canvas.width * DOT}px`;
    canvas.style.height = `${canvas.height * DOT}px`;
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniform2f(size, canvas.width, canvas.height);
    const from = box.getBoundingClientRect();
    const t = text.getBoundingClientRect();
    gl.uniform4f(
      words,
      (t.left - from.left + t.width / 2) / DOT,
      (t.top - from.top + t.height / 2) / DOT,
      t.width / 2 / DOT,
      t.height / 2 / DOT,
    );
    draw(still.matches ? 0 : performance.now());
  }

  resize();
  const observer = new ResizeObserver(resize);
  observer.observe(box);
  observer.observe(text); // it reflows when the font arrives

  // Only runs while it can be seen, and holds still if asked to.
  let visible = false;
  const play = () => {
    cancelAnimationFrame(frame);
    if (visible && !still.matches) frame = requestAnimationFrame(loop);
  };
  const watcher = new IntersectionObserver(([entry]) => {
    visible = entry!.isIntersecting;
    play();
  });
  watcher.observe(box);
  still.addEventListener('change', play);
  halt = () => {
    cancelAnimationFrame(frame);
    observer.disconnect();
    watcher.disconnect();
    still.removeEventListener('change', play);
  };
}
