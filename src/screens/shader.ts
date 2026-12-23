import { animate } from './util';

type Uniform = (name: string) => WebGLUniformLocation | null;

/** A full-size fragment shader. `set` runs before each frame, to fill in uniforms. */
export function shader(host: HTMLElement, w: number, h: number, source: string, set: (u: Uniform, gl: WebGLRenderingContext, now: number) => void, fps?: number) {
  const el = document.createElement('canvas');
  const scale = (320 / w) * Math.min(2, devicePixelRatio || 1);
  el.width = Math.round(w * scale);
  el.height = Math.round(h * scale);
  el.className = 'fill';
  host.append(el);
  const gl = el.getContext('webgl', { antialias: false });
  if (!gl) return;

  let u: Uniform;
  const prepare = () => {
    const program = gl.createProgram()!;
    for (const [type, code] of [[gl.VERTEX_SHADER, 'attribute vec2 p;void main(){gl_Position=vec4(p,0,1);}'], [gl.FRAGMENT_SHADER, `precision highp float;uniform vec2 size;${source}`]] as const) {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, code);
      gl.compileShader(s);
      gl.attachShader(program, s);
    }
    gl.linkProgram(program);
    if (!gl.isContextLost() && !gl.getProgramParameter(program, gl.LINK_STATUS)) console.error('Screen shader:', gl.getProgramInfoLog(program));
    gl.useProgram(program);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const p = gl.getAttribLocation(program, 'p');
    gl.enableVertexAttribArray(p);
    gl.vertexAttribPointer(p, 2, gl.FLOAT, false, 0, 0);
    gl.viewport(0, 0, el.width, el.height);
    const found = new Map<string, WebGLUniformLocation | null>();
    u = (name) => {
      if (!found.has(name)) found.set(name, gl.getUniformLocation(program, name));
      return found.get(name)!;
    };
    gl.uniform2f(u('size'), el.width, el.height);
  };
  const draw = (now: number) => {
    set(u, gl, now);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };
  // Phones take the graphics away from pages left in the background. Start over when they're back.
  let last = 0;
  el.addEventListener('webglcontextlost', (e) => e.preventDefault());
  el.addEventListener('webglcontextrestored', () => {
    prepare();
    draw(last);
  });
  prepare();
  animate(host, (now) => {
    if (!gl.isContextLost()) draw((last = now));
  }, fps);
}
