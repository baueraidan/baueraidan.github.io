import { calm, type Screen } from './util';
import { shader } from './shader';

// Where an electron probably is: a surface of constant |ψ| around the nucleus, for the
// 3d orbital that solves the Schrödinger equation, coloured by which way it faces.
const source = `
uniform mat3 turn;
float f(vec3 p){float r=length(p);return abs(3.*p.z*p.z-r*r)*exp(-r/3.)/2.5-1.;}
vec4 hit(vec2 px){
  vec2 s=(px-size*vec2(.5,.59))/size.x*45.5;
  vec3 o=turn*vec3(s*.72,58.),d=turn*normalize(vec3(s*.28,-58.));
  // The whole surface lies within 16 of the nucleus. Most rays miss that, and the rest skip to it.
  float b=dot(o,d),h=b*b-dot(o,o)+256.;
  if(h<0.)return vec4(0,0,0,1);
  h=sqrt(h);
  float step=38./110.,t=39.+max(0.,floor((-b-h-39.)/step))*step,last=t;
  for(int i=0;i<110;i++){
    if(t>h-b)break;
    if(f(o+d*t)>0.){
      float a=last,c=t;
      for(int k=0;k<8;k++){float m=(a+c)*.5;if(f(o+d*m)>0.)c=m;else a=m;}
      vec3 p=o+d*c;vec2 e=vec2(.02,0);
      vec3 n=-normalize(vec3(f(p+e.xyy)-f(p-e.xyy),f(p+e.yxy)-f(p-e.yxy),f(p+e.yyx)-f(p-e.yyx)));
      return vec4(n*turn*.5+.5,1);
    }
    last=t;t+=step;
  }
  return vec4(0,0,0,1);
}
void main(){gl_FragColor=(hit(gl_FragCoord.xy+vec2(.25,-.25))+hit(gl_FragCoord.xy+vec2(-.25,.25)))*.5;}`;

type M = number[];
const mul = (a: M, b: M) => a.map((_, i) => { const c = Math.floor(i / 3), r = i % 3; return a[r]! * b[c * 3]! + a[3 + r]! * b[c * 3 + 1]! + a[6 + r]! * b[c * 3 + 2]!; });
const about = (axis: 'x' | 'y', t: number): M => { const [c, s] = [Math.cos(t), Math.sin(t)]; return axis === 'y' ? [c, 0, -s, 0, 1, 0, s, 0, c] : [1, 0, 0, 0, c, s, 0, -s, c]; };
const flip = (m: M) => [m[0]!, m[3]!, m[6]!, m[1]!, m[4]!, m[7]!, m[2]!, m[5]!, m[8]!];

export const screen: Screen = (host) => {
  const still = mul(about('x', -0.27), about('y', -0.92));
  shader(host, 540, 960, source, (u, gl, now) => {
    // All the way around, every 11 seconds
    const pose = calm ? still : mul(about('y', now * 0.55), still);
    gl.uniformMatrix3fv(u('turn'), false, flip(pose));
  });
};
