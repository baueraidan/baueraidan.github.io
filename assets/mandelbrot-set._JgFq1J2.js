import{a as e,n as t}from"./util.B49yTG4_.js";import{t as n}from"./shader.B_5YaVxj.js";var r=`
uniform vec2 centre;uniform float width;uniform float low;
vec3 ramp(float v){v=clamp(v,0.,1.);return vec3(.235+.765*min(1.,v*2.3),max(0.,v*1.25-.42),.25*(1.-min(1.,v*2.2)));}
void main(){
  vec2 c=centre+((gl_FragCoord.xy-size*.5)/size.x+vec2(0,.074))*width,z=vec2(0);
  gl_FragColor=vec4(0,0,0,1);
  for(int i=0;i<420;i++){
    z=vec2(z.x*z.x-z.y*z.y,2.*z.x*z.y)+c;
    if(dot(z,z)>64.){float n=float(i)+1.-log2(log2(dot(z,z))*.5);gl_FragColor=vec4(ramp((n-low)/105.),1);break;}
  }
}`,i=i=>{let a=-1;n(i,540,960,r,(n,r,i)=>{a<0&&(a=i);let o=2.2**-(t?0:.5-.5*Math.cos((i-a)/24*2*Math.PI)),s=.016*o;r.uniform2f(n(`centre`),e(.4045,.4042,o),e(.1445,.1425,o)),r.uniform1f(n(`width`),s),r.uniform1f(n(`low`),13+(Math.log2(2.7/s)-7.4)*1.6)},30)};export{i as screen};