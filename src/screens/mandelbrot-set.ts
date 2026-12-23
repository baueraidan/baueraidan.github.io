import { calm, lerp, type Screen } from './util';
import { shader } from './shader';

const source = `
uniform vec2 centre;uniform float width;uniform float low;
vec3 ramp(float v){v=clamp(v,0.,1.);return vec3(.235+.765*min(1.,v*2.3),max(0.,v*1.25-.42),.25*(1.-min(1.,v*2.2)));}
void main(){
  vec2 c=centre+((gl_FragCoord.xy-size*.5)/size.x+vec2(0,.074))*width,z=vec2(0);
  gl_FragColor=vec4(0,0,0,1);
  for(int i=0;i<420;i++){
    z=vec2(z.x*z.x-z.y*z.y,2.*z.x*z.y)+c;
    if(dot(z,z)>64.){float n=float(i)+1.-log2(log2(dot(z,z))*.5);gl_FragColor=vec4(ramp((n-low)/105.),1);break;}
  }
}`;

// Drifts gently closer to one of the set's small copies of itself, and back.
export const screen: Screen = (host) => {
  let begun = -1;
  shader(host, 540, 960, source, (u, gl, now) => {
    if (begun < 0) begun = now;
    const zoom = calm ? 0 : 0.5 - 0.5 * Math.cos(((now - begun) / 24) * 2 * Math.PI);
    const k = 2.2 ** -zoom;
    const width = 0.016 * k;
    gl.uniform2f(u('centre'), lerp(0.4045, 0.4042, k), lerp(0.1445, 0.1425, k));
    gl.uniform1f(u('width'), width);
    gl.uniform1f(u('low'), 13 + (Math.log2(2.7 / width) - 7.4) * 1.6);
  }, 30); // it drifts too slowly for more to show
};
