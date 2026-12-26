import * as THREE from 'three';
import { air } from './air';
import { FullScreenQuad } from 'three/addons/postprocessing/Pass.js';

const VERTEX = 'varying vec2 v; void main(){ v=uv; gl_Position=vec4(position.xy,0.,1.); }';

/** One haze over everything by how far off it is, and a lens that lets the distance go soft and smears what rushes
 * past, while the car and the road ahead stay sharp. All the softness is worked out at half size, where nobody can
 * tell, and laid over the sharp picture. */
export function lens(renderer: THREE.WebGLRenderer, scene: THREE.Scene, camera: THREE.PerspectiveCamera, focus: { from: number; to: number }) {
  const eight = { type: THREE.UnsignedByteType, colorSpace: THREE.SRGBColorSpace } as const;
  const raw = new THREE.WebGLRenderTarget(4, 4, { ...eight, samples: 4, depthTexture: new THREE.DepthTexture(4, 4, THREE.UnsignedIntType) });
  const small = new THREE.WebGLRenderTarget(4, 4, { ...eight, depthBuffer: false });
  const soft = new THREE.WebGLRenderTarget(4, 4, { ...eight, depthBuffer: false });

  const back = { value: new THREE.Matrix4() };
  const depths = { depth: { value: raw.depthTexture }, near: { value: camera.near }, far: { value: camera.far }, slope: { value: new THREE.Vector2() }, back, haze: air.haze, hazing: air.hazing };
  const READ = `
    uniform sampler2D depth; uniform float near, far; uniform vec2 slope; uniform mat4 back; uniform vec3 haze, hazing; varying vec2 v;
    float away(vec2 p){ float z = texture2D(depth, p).r * 2. - 1.; return 2. * near * far / (far + near - z * (far - near)); }
    vec3 place(float d){ return (back * vec4((v * 2. - 1.) * slope * d, -d, 1.)).xyz; }
    vec3 hazed(vec3 c, float d, float y){
      float much = d > 1500. ? 0. : (1. - exp(-max(d - hazing.x, 0.) / hazing.y)) * mix(1., .72, smoothstep(-10., 90., y));
      return mix(c, haze, much * hazing.z);
    }`;
  const px = { value: new THREE.Vector2() };
  const car = { value: new THREE.Matrix4() };
  /** Smaller, with how far out of focus in the alpha: none is .25, and 0 is the car, to be left out of the smear. */
  const shrink = new THREE.ShaderMaterial({
    uniforms: { ...depths, image: { value: raw.texture }, car, focus: { value: new THREE.Vector2(focus.from, focus.to) } },
    vertexShader: VERTEX,
    fragmentShader: `${READ}
      uniform sampler2D image; uniform mat4 car; uniform vec2 focus;
      void main(){
        float d = away(v);
        vec3 world = place(d);
        vec3 q = abs((car * vec4(world, 1.)).xyz - vec3(0., .12, 0.));
        float a = q.x < 1.3 && q.y < 1.08 && q.z < 2.5 ? 0. : .25 + .75 * smoothstep(focus.x, focus.y, d);
        gl_FragColor = vec4(hazed(texture2D(image, v).rgb, d, world.y), a);
      }`,
  });
  const last = new THREE.Matrix4();
  /** Its softness, and in the alpha how much of it to lay over the sharp picture. */
  const blur = new THREE.ShaderMaterial({
    uniforms: { ...depths, image: { value: small.texture }, px, reach: { value: 1 }, last: { value: last }, smear: { value: 0 } },
    vertexShader: VERTEX,
    fragmentShader: `${READ}
      uniform sampler2D image; uniform vec2 px; uniform float reach, smear; uniform mat4 last;
      void main(){
        vec4 here = texture2D(image, v);
        vec3 sum = here.rgb; float weight = 1., lay = 0.;
        float grain = fract(52.98 * fract(dot(gl_FragCoord.xy, vec2(.0671, .00584))));
        float r = (here.a - .25) / .75 * reach;
        if (r > .4) {
          for (int i = 1; i < 11; i++) {
            float k = sqrt((float(i) - .4) / 10.) * r, a = float(i) * 2.39996 + grain * 1.2;
            vec4 s = texture2D(image, v + vec2(cos(a), sin(a)) * k * px);
            // What's in focus doesn't bleed into what isn't.
            float w = smoothstep(k - 1., k + 1., (s.a - .25) / .75 * reach + .5);
            sum += s.rgb * w; weight += w;
          }
          lay = smoothstep(.4, 1.2, r);
        } else if (here.a > .12 && smear > 0.) {
          // Where this was a moment ago
          vec4 was = last * vec4(place(away(v)), 1.);
          vec2 m = (v - (was.xy / max(was.w, .1) * .5 + .5)) * smear;
          // Less in the middle, where the road is read
          m *= smoothstep(.1, .52, length((v - vec2(.5, .58)) * vec2(1., .9)));
          m *= min(1., .1 / max(length(m), .0001));
          float far = length(m / px);
          if (far > .6) {
            for (int i = 0; i < 8; i++) {
              vec4 s = texture2D(image, v + m * ((float(i) + grain) / 8. - .5));
              float w = step(.12, s.a);
              sum += s.rgb * w; weight += w;
            }
            lay = smoothstep(.6, 2., far);
          }
        }
        gl_FragColor = vec4(sum / weight, lay);
      }`,
  });
  const lay = new THREE.ShaderMaterial({
    uniforms: { ...depths, image: { value: raw.texture }, soft: { value: soft.texture }, fine: { value: new THREE.Vector2() }, rush: { value: 0 }, grey: { value: 0 }, flash: { value: 0 } },
    vertexShader: VERTEX,
    fragmentShader: `${READ}
      uniform sampler2D image, soft; uniform float rush, grey, flash; uniform vec2 fine;
      float light(vec3 c){ return sqrt(dot(c, vec3(.299, .587, .114))); }
      /** The sharp picture. Given the size of a pixel, its edges are smoothed along the way they run. */
      vec3 sharp(){
        vec3 c = texture2D(image, v).rgb;
        if (fine.x == 0.) return c;
        float m = light(c);
        float nw = light(texture2D(image, v + vec2(-.5, .5) * fine).rgb), ne = light(texture2D(image, v + vec2(.5, .5) * fine).rgb);
        float sw = light(texture2D(image, v + vec2(-.5, -.5) * fine).rgb), se = light(texture2D(image, v + vec2(.5, -.5) * fine).rgb);
        float lo = min(m, min(min(nw, ne), min(sw, se))), hi = max(m, max(max(nw, ne), max(sw, se)));
        if (hi - lo < max(.03, hi * .09)) return c;
        vec2 along = vec2((nw + ne) - (sw + se), (nw + sw) - (ne + se));
        float ease = max((nw + ne + sw + se) * .03, .008);
        along = clamp(along / (min(abs(along.x), abs(along.y)) + ease), -6., 6.) * fine;
        vec3 a = .5 * (texture2D(image, v - along / 6.).rgb + texture2D(image, v + along / 6.).rgb);
        vec3 b = a * .5 + .25 * (texture2D(image, v - along * .5).rgb + texture2D(image, v + along * .5).rgb);
        float l = light(b);
        return l < lo || l > hi ? a : b;
      }
      void main(){
        vec4 s = texture2D(soft, v);
        vec3 c = s.rgb;
        if (s.a < .99) {
          float d = away(v);
          c = mix(hazed(sharp(), d, place(d).y), c, s.a);
        }
        // Richer, and closing in a little at the edges with speed
        float l = dot(c, vec3(.2126, .7152, .0722));
        c = max(mix(vec3(l), c, 1.1 * (1. - grey)), 0.);
        // With the colour gone, deeper darks and a breath of cold
        c = mix(c, c * (.78 + .42 * smoothstep(0., .5, l)) * vec3(.95, 1., 1.07), grey * .8);
        c += flash * (.35 + l) * vec3(1., .93, .8);
        vec2 q = v - .5;
        c *= 1. - rush * smoothstep(.12, .5, dot(q, q));
        gl_FragColor = vec4(c, 1.);
        #include <colorspace_fragment>
      }`,
  });
  for (const m of [shrink, blur, lay]) m.depthTest = m.depthWrite = false;
  const quad = new FullScreenQuad();
  const pass = (material: THREE.Material, to: THREE.WebGLRenderTarget | null) => {
    renderer.setRenderTarget(to);
    quad.material = material;
    quad.render(renderer);
  };

  return {
    /** Has what it draws with made ahead of time. */
    prepare() {
      const flat = new THREE.PlaneGeometry(2, 2).deleteAttribute('normal');
      for (const [material, to] of [[shrink, small], [blur, soft], [lay, null]] as const) {
        renderer.setRenderTarget(to);
        renderer.compile(new THREE.Mesh(flat, material), camera);
      }
    },
    /** Where the scene's drawn. */
    raw,
    resize(w: number, h: number, samples: number) {
      if (raw.samples !== samples) {
        raw.samples = samples;
        raw.dispose();
      }
      [w, h] = [Math.round(w), Math.round(h)];
      raw.setSize(w, h);
      lay.uniforms.fine!.value.set(samples ? 0 : 1 / w, samples ? 0 : 1 / h);
      small.setSize(w >> 1, h >> 1);
      soft.setSize(w >> 1, h >> 1);
      px.value.set(1 / (w >> 1), 1 / (h >> 1));
      blur.uniforms.reach!.value = Math.min(w, h) * 0.0045;
    },
    /** `smear` is how many times the last frame's movement to smear over; `inside` takes the world to the car. */
    draw(smear: number, rush: number, inside: THREE.Matrix4, grey = 0, flash = 0) {
      const tall = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
      depths.slope.value.set(tall * camera.aspect, tall);
      renderer.setRenderTarget(raw);
      renderer.render(scene, camera);
      back.value.copy(camera.matrixWorld);
      car.value.copy(inside);
      blur.uniforms.smear!.value = smear;
      lay.uniforms.rush!.value = rush;
      lay.uniforms.grey!.value = grey;
      lay.uniforms.flash!.value = flash;
      pass(shrink, small);
      pass(blur, soft);
      pass(lay, null);
      last.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse);
    },
  };
}
