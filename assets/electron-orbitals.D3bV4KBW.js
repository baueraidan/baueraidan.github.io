import{n as e}from"./util.B49yTG4_.js";import{t}from"./shader.B_5YaVxj.js";var n=`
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
void main(){gl_FragColor=(hit(gl_FragCoord.xy+vec2(.25,-.25))+hit(gl_FragCoord.xy+vec2(-.25,.25)))*.5;}`,r=(e,t)=>e.map((n,r)=>{let i=Math.floor(r/3),a=r%3;return e[a]*t[i*3]+e[3+a]*t[i*3+1]+e[6+a]*t[i*3+2]}),i=(e,t)=>{let[n,r]=[Math.cos(t),Math.sin(t)];return e===`y`?[n,0,-r,0,1,0,r,0,n]:[1,0,0,0,n,r,0,-r,n]},a=e=>[e[0],e[3],e[6],e[1],e[4],e[7],e[2],e[5],e[8]],o=o=>{let s=r(i(`x`,-.27),i(`y`,-.92));t(o,540,960,n,(t,n,o)=>{let c=e?s:r(i(`y`,o*.55),s);n.uniformMatrix3fv(t(`turn`),!1,a(c))})};export{o as screen};