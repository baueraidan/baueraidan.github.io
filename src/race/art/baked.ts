import * as THREE from 'three';
import { air } from './air';
import { CURTAIN } from './aurora';
import { LANE, OTHER, PAINT, ROAD_HALF } from '../game';
import { BEAMS, beams, clamp, grain, Kit, MELT, share, smooth, wind } from './kit';

/** What the great halls and the night streets are made of: colour that already holds its light, worked out once where
 * the land's made. A lamp costs nothing to draw that way, however many there are. */

/** Light up to twice as bright as white, kept as its square root so there's enough of it in the dark. */
const [PACK, UNPACK] = [(v: number) => Math.sqrt(clamp(v * 0.5, 0, 1)), 'color.rgb*color.rgb*2.'];
const HEAD = 'uniform sampler2D grain; uniform float wind;';
const uniforms = () => ({ grain: { value: grain() }, wind, ...beams, high: air.high, mid: air.mid, low: air.low, aurora: air.aurora, sun: air.sun, sunlight: air.sunlight, skylight: air.skylight });

/** What `kind` of moving or patterned thing a flow is. */
export const FLOW = { lava: 1, sea: 3, shore: 3.3, star: 4, windows: 5, boards: 6, squares: 7, paper: 8, screen: 9, ice: 10, glacier: 11 } as const;

export function bakeds() {
  const solid = share(new THREE.ShaderMaterial({
    side: THREE.DoubleSide, uniforms: uniforms(),
    vertexShader: `attribute vec4 color; varying vec3 c, w, n; varying float far; void main(){ c=${UNPACK}; w=position; n=normal; vec4 p=viewMatrix*vec4(w,1.); far=length(p.xyz); gl_Position=projectionMatrix*p; }`,
    fragmentShader: `${HEAD} varying vec3 c, w, n; varying float far; ${BEAMS}
      void main(){ ${MELT}
        vec2 f=vec2(w.x+w.y*.8, w.z-w.y*1.3); float g=texture2D(grain,f*.085).r, h=texture2D(grain,f*.017).g;
        vec3 k=c*(.72+.4*g+.24*h); if(lampAt.w>0.) k+=c*beams(w,normalize(n))*.5;
        gl_FragColor=vec4(k,1.);
        #include <colorspace_fragment>
      }`,
  }));
  // `flow` is where on it: across and along, how much there is of whatever it is, and which kind
  const flowing = (options: THREE.ShaderMaterialParameters) => new THREE.ShaderMaterial({
    ...options,
    side: THREE.DoubleSide, uniforms: uniforms(),
    vertexShader: `attribute vec4 color, flow; varying vec3 c, w, n; varying vec4 f; varying float far; void main(){ c=${UNPACK}; f=flow; w=position; n=normal; vec4 p=viewMatrix*vec4(w,1.); far=length(p.xyz); gl_Position=projectionMatrix*p; }`,
    fragmentShader: `${HEAD} varying vec3 c, w, n; varying vec4 f; varying float far; ${BEAMS}
      uniform vec3 high,mid,low,sun,sunlight,skylight; uniform float aurora;
      ${CURTAIN}
      vec3 heavens(vec3 d){ vec3 c=mix(low,mid,smoothstep(-.02,.2,d.y)); c=mix(c,high,smoothstep(.12,.62,d.y)); if(aurora>0.) c+=(curtain(d,0.)+(d.y<.75?curtain(d,1.)*.8*smoothstep(.75,.45,d.y):vec3(0.)))*aurora; return c; }
      // How near the join between two cells: straight cracks that meet at corners
      vec2 cell(vec2 i){ return fract(sin(vec2(dot(i,vec2(12.99,78.23)),dot(i,vec2(39.35,11.14))))*43758.5); }
      float joins(vec2 p){ vec2 i=floor(p), q=fract(p); float a=9., b=9.; for(int y=-1;y<=1;y++) for(int x=-1;x<=1;x++){ vec2 o=vec2(float(x),float(y)); float l=length(o+cell(i+o)-q); if(l<a){ b=a; a=l; } else b=min(b,l); } return b-a; }
      float hash(vec2 p){ return fract(sin(dot(p,vec2(12.99,78.23)))*43758.5); }
      float speck(vec2 p,float k){ vec2 i=floor(p), q=fract(p)-.5; float h=hash(i); vec2 o=(vec2(h,fract(h*57.3))-.5)*.7; return h>k?smoothstep(.17,.0,length(q-o)):0.; }
      float line(float x,float at,float wide){ float e=fwidth(x)*.8; return 1.-smoothstep(wide-e,wide+e,abs(x-at)); }
      void main(){ ${MELT}
        vec2 v=vec2(w.x+w.y*.8, w.z-w.y*1.3); float g=texture2D(grain,v*.085).r, h=texture2D(grain,v*.017).g;
        vec3 k=c*(.72+.4*g+.24*h); bool lit=true; float thick=1.;
        if(f.w>10.5){
          // The glacier's face, wet: the sky in it, and hard bright streaks where it catches the light
          vec3 e=normalize(w-cameraPosition), nn=normalize(n+vec3(texture2D(grain,w.xz*.03+w.y*.012).r-.5,(h-.5)*.4,texture2D(grain,w.zx*.034+w.y*.014).g-.5)*.42); if(dot(nn,e)>0.) nn=-nn;
          vec3 d=reflect(e,nn); d.y=abs(d.y)+.03; float fr=pow(1.-clamp(-dot(nn,e),0.,1.),3.), snow=f.z;
          vec3 deep=c*(.8+.25*g+.2*h); vec3 r=heavens(normalize(d)); float gl=pow(max(dot(normalize(d),normalize(sun+vec3(0.,.15,0.))),0.),26.);
          float lum=dot(r,vec3(.3,.5,.2)); r=mix(r,vec3(.35,.8,1.)*lum,.55); k=mix(deep*.92+r*(.1+.8*fr)+vec3(.85,.97,1.)*gl*1.2,mix(deep,vec3(.62,.8,1.)*(.4+.6*dot(deep,vec3(.33))),.55)*1.2,snow); lit=false;
        } else if(f.w>9.5){
          // Polished ice: dark and clear with cracks and trapped air down in it, and over that everything there is to see, upside down
          vec3 e=normalize(w-cameraPosition); vec2 right=vec2(c.x-1.,1.-c.y), on1=vec2(-right.y,right.x)*-1.;
          float a1=texture2D(grain,w.xz*.031).g, a2=texture2D(grain,w.xz*.0085+.3).b, a3=texture2D(grain,w.xz*.12).r;
          float close=1.-smoothstep(35.,110.,far);
          vec3 body=mix(vec3(.008,.085,.26),vec3(.05,.36,.6),smoothstep(.3,.75,a2*.6+a1*.4)); body=mix(body,vec3(.3,.78,.92),smoothstep(.6,.86,a1)*.45);
          // Cracks: thin and white, paler all about them
          vec2 q=w.xz*.105+(vec2(a3,texture2D(grain,w.zx*.12+.5).r)-.5)*.03+(vec2(a1,a2)-.5)*.22; float c1=1., some=smoothstep(.42,.62,texture2D(grain,w.xz*.013+.7).r), wd=.0006*far;
          if(close>0.) c1=joins(q);
          body+=vec3(.25,.6,.75)*smoothstep(.13,.0,c1)*.3*close*(.35+.65*some); body=mix(body,vec3(.82,.97,1.),smoothstep(.016+wd,.0,c1)*close*(.12+.45*some));
          body+=vec3(.5,.8,.9)*(speck(w.xz*1.7,.72)+speck(w.xz*3.7+3.,.76)*.7)*.3*(1.-smoothstep(12.,45.,far));
          body*=.55+.5*dot(skylight+sunlight*.45,vec3(.333));
          // What's in it: the sky, and the glacier where that's in the way of it
          vec3 nn=normalize(vec3((a1-.5)*.07+(a3-.5)*.012,1.,(a2-.5)*.05)); vec3 d=reflect(e,nn); d.y=abs(d.y)+.01;
          float fr=pow(1.-clamp(-e.y,0.,1.),2.2); vec3 r=heavens(d);
          float dl=dot(d.xz,right), hit=(-17.-f.x)/min(dl,-.001), up=d.y*hit; float ice=(1.-smoothstep(17.,25.,up+7.*(texture2D(grain,vec2((f.y+dot(d.xz,on1)*hit)*.011,.4)).g-.5)))*step(dl,-.001);
          float rib=texture2D(grain,vec2((f.y+dot(d.xz,on1)*hit)*.03,.2)).r; r=mix(r,mix(vec3(.03,.24,.62),vec3(.4,.85,1.),smoothstep(.3,.8,rib)*.7+up*.012),ice*.9);
          float streak=texture2D(grain,vec2(dot(w.xz,right)*.21,dot(w.xz,on1)*.006)).r;
          k=mix(body,r,clamp(.16+.8*fr,0.,.8))*(.9+.22*streak); k=mix(k,vec3(.75,.95,1.),smoothstep(.02+wd,.0,c1)*close*(.06+.24*some));
          // The glint of the light ahead, drawn out along it
          k+=vec3(.7,1.,.95)*pow(max(d.y>0.?1.-abs(dot(d.xz,right))*2.2:0.,0.),5.)*smoothstep(.5,.75,streak)*.17;
          if(lampAt.w>0.){
            // The car's own, and its lamps'
            vec2 v0=w.xz-lampAt.xz; float low=smoothstep(2.6,.3,lampAt.y-w.y-.8), al=dot(v0,lampTo), as=dot(v0,vec2(-lampTo.y,lampTo.x)), x=abs(as);
            float body1=smoothstep(1.12,.9,x)*smoothstep(-6.9,-6.2,al)*smoothstep(-1.,-3.,al)*low, tail=exp(-pow((al+5.05)/.28,2.))*smoothstep(1.05,.8,x)*low;
            k=mix(k,vec3(.01,.07,.1)+vec3(.02,.2,.22)*smoothstep(-5.6,-6.4,al),body1*.72); k+=vec3(1.,.06,.05)*(tail*.72+exp(-pow((al+6.2)/2.2,2.)-x*x*.7)*.12*low);
            for(int i=0;i<2;i++){ float o=as-(i==0?-.72:.72); k+=vec3(1.,.82,.5)*exp(-o*o*3.5)*smoothstep(.5,3.,al)*smoothstep(26.,4.,al)*(.35+.5*streak)*.55; }
          }
          thick=smoothstep(.0,1.,f.z*1.5+(a1-.5)*1.1*(1.-smoothstep(.75,1.,f.z))+(a3-.5)*.3*(1.-smoothstep(.75,1.,f.z))-.25*(1.-f.z))*smoothstep(0.,.08,f.z); lit=false;
        } else if(f.w<2.5){
          // Rock where there's none, and as it comes in: a glow under the crust, then all alight. It runs down the walls and on along the floor.
          float down=f.w-1.;
          vec2 p=vec2(f.x*.05,f.y*.03), q=vec2(f.x*.019,f.y*.012); vec2 off=(texture2D(grain,q*1.7).rg-.5)*.28;
          float still=texture2D(grain,p+off+vec2(0.,wind*.006)).b, b=texture2D(grain,q+off*.6).g, fine=texture2D(grain,p*2.7+off).r;
          float run=texture2D(grain,vec2(f.y*.075,f.x*.02+wind*(.05+.09*down))).b*.55+texture2D(grain,vec2(f.y*.17+.4,f.x*.034+wind*(.1+.16*down))).r*.45;
          float edge=f.z+(texture2D(grain,vec2(f.x*.09,f.y*.09)).r-.5)*.34;
          float on=smoothstep(.36,.6,edge);
          float crust=1.-smoothstep(.0,.2,abs(still-.5)+(b-.42)*.5)+.16*(fine-.5);
          float heat=mix(crust*.92+.1,.36+(run-.3)*1.15,down); heat=mix(heat,max(heat,.62),(1.-smoothstep(.58,.8,edge))*.8);
          vec3 hot=mix(vec3(.13,.012,.02),vec3(.82,.07,.01),smoothstep(.0,.35,heat)); hot=mix(hot,vec3(1.,.33,.02),smoothstep(.3,.62,heat)); hot=mix(hot,vec3(1.,.8,.28),smoothstep(.62,1.02,heat));
          hot*=mix(1.,.42+.72*abs(dot(normalize(n),normalize(cameraPosition-w))),down); k=mix(k+vec3(1.,.2,.02)*smoothstep(.02,.42,edge)*.5*(1.-on),hot*1.08,on); lit=on<.5;
        } else if(f.w<3.5){
          // Light through the waves, dancing over whatever's under them
          float net=0.; vec2 q=w.xz*.42; for(int i=0;i<3;i++){ float t=wind*.6+float(i)*2.; q+=vec2(sin(q.y*1.3+t),cos(q.x*1.1-t)); net+=1./length(vec2(sin(q.x+t*.3),cos(q.y+t*.2))*5.+.3); }
          net=smoothstep(.5,1.6,net)*(1.-smoothstep(60.,130.,far)); k=k*(.86+.5*net)+vec3(.08,.2,.19)*net*min(f.z,1.4); if(f.w>3.2) thick=smoothstep(0.,1.,f.z+(h-.5)*.7*(1.-smoothstep(.7,1.,f.z)));
        } else if(f.w<4.5){
          // Glass over a stream of stars, bright along its edges
          // It's wider by the other road where they run as one, and less than 4 is that road by itself
          float x=f.x, own=step(f.w,3.9), more=max(f.w-4.,0.)*12.; float e=max(1.-(mix(${(ROAD_HALF + 0.75).toFixed(2)}+more,${(OTHER / 2 + 0.75).toFixed(2)},own)-abs(x+mix(more,${(ROAD_HALF + (PAINT / 21) ** 2 + OTHER / 2).toFixed(2)},own)))/${(ROAD_HALF + 0.75).toFixed(2)},0.); float a=texture2D(grain,vec2(x*.035,f.y*.0045)).g, b=texture2D(grain,vec2(x*.09+a*.2,f.y*.011)).b;
          vec3 s=mix(vec3(.05,.055,.27),vec3(.24,.12,.55),smoothstep(.3,.7,a)); s=mix(s,vec3(.1,.38,.72),smoothstep(.5,.85,b)*.75)+vec3(1.,.5,.75)*smoothstep(.62,.9,a)*.35;
          s+=vec3(.95,.95,1.)*(speck(vec2(x*1.5,f.y*.85),.62)+speck(vec2(x*3.1+7.,f.y*1.9),.7)*.7*smoothstep(90.,20.,far));
          s+=mix(vec3(.55,.85,1.),vec3(1.,.8,.95),.5+.5*sin(f.y*.03))*(smoothstep(.86,1.,e)*.9+smoothstep(.45,1.,e)*.14);
          k=s; thick=smoothstep(0.,1.,f.z); lit=true;
        } else if(f.w<5.5){
          // Windows, lit here and there, each floor much like itself. They're set back in the wall, with a room behind
          vec3 nn=normalize(n), eye=normalize(w-cameraPosition), tan1=normalize(vec3(nn.z,0.,-nn.x)+1e-5); float into=max(-dot(eye,nn),.16);
          vec2 slant=vec2(dot(eye,tan1),eye.y)/into; float soft=clamp(max(fwidth(f.x),fwidth(f.y))*1.3,0.,1.), deep=1.-soft;
          vec2 q=fract(f.xy), i=floor(f.xy); float r=hash(i+f.z*17.), row=hash(vec2(i.y,f.z*31.)), kind=fract(f.z*7.13);
          vec2 pane=kind>.5?vec2(.06,.2):vec2(.17,.17); float on=step(r,row<.2?.88:.34)*step(1.,i.y+1.);
          vec2 e=soft*.2+vec2(.02), a1=smoothstep(pane-e,pane+e,q)*smoothstep(pane-e,pane+e,1.-q); float open=a1.x*a1.y;
          // The glass, a little way in: what's in front of it is the side of the opening
          vec2 g1=q+clamp(slant*vec2(.13,.1),-.3,.3)*deep, a2=smoothstep(pane-e,pane+e,g1)*smoothstep(pane-e,pane+e,1.-g1); float glassy=a2.x*a2.y;
          // The room: its back wall further in, its ceiling light, whatever's stood in it
          vec2 room=clamp((q+slant*vec2(.5,.38)*deep-.5)/(1.-pane*.6)+.5,0.,1.); float back=smoothstep(0.,.12,room.x)*smoothstep(1.,.88,room.x), id=hash(i*3.1+f.z);
          vec3 a=kind<.25?vec3(1.,.72,.34):kind<.5?vec3(1.,.46,.72):kind<.75?vec3(.36,.8,1.):vec3(1.,.8,.5); a=mix(a,vec3(1.,.93,.8),id*.55);
          vec3 inside=a*(.35+.75*room.y)*(.6+.4*back)*(1.-.55*step(room.y,.1+.3*hash(i+9.))*step(abs(room.x-.3-.4*id),.16)*deep);
          vec3 dark=c*.34+vec3(.10,.07,.26)*pow(1.-into,2.)*1.6+a*.02;
          vec3 pane1=mix(dark,inside*(.55+.6*hash(i*1.7)),on), side=c*(slant.y>0.&&g1.y>1.-pane.y?.4:.62)+a*on*.22;
          // A lip under each floor catches the light from the street, and shades what's beneath
          float lip=smoothstep(.1,.05,q.y)*deep, shade=1.-.3*smoothstep(.8,1.,q.y)*deep;
          k=k*shade*(1.+.5*lip); k=mix(k,mix(side,pane1,glassy),open); k=mix(k,c*.8+a*(row<.2?.26:.12),soft*.7);
        } else if(f.w<6.5){
          // Polished boards, with the lamps and the way out in them again
          float col=floor(f.x/.82), at=f.y+hash(vec2(col,3.))*7., len=floor(at/7.); float id=hash(vec2(col,len));
          float grainy=texture2D(grain,vec2(f.x*1.7+id*9.,f.y*.06)).r;
          vec3 wood=mix(vec3(.2,.055,.022),vec3(.36,.12,.05),id)*(.75+.5*grainy)*(1.-.6*max(line(fract(f.x/.82)*.82,0.,.018),line(mod(at,7.),0.,.03)));
          float up=clamp(-normalize(w-cameraPosition).y,.04,1.), along=mod(f.y,12.)-6.; float sh=0.; for(int i=0;i<2;i++){ float dy=(f.x-(i==0?-5.2:5.2))/(.9+.5*g); sh+=exp(-dy*dy)*(.3+.7*exp(-along*along/7.)); }
          float post=0.; for(int i=0;i<2;i++){ float dy=(f.x-(i==0?-9.4:9.4)); post+=exp(-dy*dy*.6)*exp(-along*along*.0+-pow(abs(along)-6.,2.)*.35); }
          k=wood*c*1.9+vec3(1.,.62,.26)*sh*.3*(1.-up*.6)*(.6+.8*g)+vec3(.5,.07,.03)*post*.4+vec3(1.,.86,.6)*f.z*(1.-up)*(.4+.6*g);
        } else if(f.w<7.5){
          // Flowers in gold rings, each on its own colour
          vec2 q=fract(f.xy)-.5, i=floor(f.xy); float r=hash(i), a=atan(q.y,q.x)+r*6., d=length(q); vec3 b=r<.25?vec3(.03,.1,.13):r<.5?vec3(.3,.03,.02):r<.75?vec3(.03,.06,.23):vec3(.04,.17,.08);
          float leaf=smoothstep(.0,.05,.17+.09*cos(a*8.)-d); vec3 bloom=mix(vec3(1.,.66,.7),vec3(1.,.86,.55),hash(i+4.)); b=mix(b,bloom,leaf*.85); b=mix(b,vec3(.85,.45,.1),smoothstep(.02,.0,abs(d-.36)-.012)+smoothstep(.06,.04,d)); b=mix(b,vec3(.32,.03,.015),smoothstep(.44,.45,max(abs(q.x),abs(q.y))));
          k=b*c*(.8+.4*g);
        } else if(f.w>8.5&&f.w<9.5){
          // Billboards: across and up from the middle, which picture, and all of them moving a little
          float art=floor(f.z), id=fract(f.z), t=wind*.6+id*20.; vec2 q=f.xy; vec3 b; float e=max(fwidth(q.x),fwidth(q.y))+.004;
          if(art<.5){
            // The mountain at sundown, over the water
            b=mix(vec3(1.,.5,.22),vec3(.36,.1,.6),smoothstep(-.5,.9,q.y)); b=mix(b,vec3(1.,.93,.55),smoothstep(e,-e,length(q-vec2(.5,.22))-.34));
            float h=.55-abs(q.x+.2)*.82-.1*smoothstep(.0,.25,abs(q.x+.2)); b=mix(b,q.y>.24+.07*sin(q.x*19.)?vec3(1.,.96,.98):vec3(.2,.13,.5),smoothstep(-e,e,h-q.y));
            b=mix(b,mix(vec3(.08,.2,.55),vec3(1.,.6,.45),smoothstep(.35,.75,sin(q.y*26.+sin(q.x*5.+t*2.)*1.2+t)*.5+.5)),smoothstep(e,-e,q.y+.42));
          } else if(art<1.5){
            // A coin, turning
            float a=atan(q.y,q.x); b=mix(vec3(.95,.12,.42),vec3(1.,.42,.55),smoothstep(.45,.55,abs(fract(a*1.9099+t*.12)-.5)*2.));
            vec2 c=vec2(q.x/max(abs(cos(t*1.4)),.12),q.y); float d=length(c), s=atan(c.x,c.y); s=abs(fract(s*.79577+.5)-.5)*2.;
            b=mix(b,vec3(.92,.5,.05),smoothstep(e,-e,d-.74)); b=mix(b,vec3(1.,.8,.16),smoothstep(e,-e,d-.64)); b=mix(b,vec3(1.,.98,.75),smoothstep(e,-e,d-mix(.46,.2,s)));
          } else if(art<2.5){
            // Waves, one row behind another
            vec2 p=q*vec2(2.2,4.4)+vec2(t*.25,0.); float row=floor(p.y), d=9.; for(int i=0;i<3;i++){ float y=row-float(i)+1.; vec2 c=vec2(fract(p.x+mod(y,2.)*.5)-.5,(p.y-y)*.5); float l=length(c*2.); if(c.y<.52&&l<1.&&d>8.) d=l; }
            b=d>8.?vec3(.05,.2,.6):mix(vec3(.06,.26,.72),vec3(.85,.97,1.),smoothstep(.35,.65,abs(fract(d*3.)-.5)*2.));
          } else if(art<3.5){
            // Music
            float x=q.x*4.5, c=floor(x), h=.15+.75*abs(sin(t*(1.6+fract(c*.37)*1.7)+c*2.1)*sin(t*.7+c)), y=(q.y+.85)/1.7; float bar=step(.14,fract(x))*step(fract(x),.86)*step(.2,fract(y*12.));
            b=vec3(.05,.03,.17)+mix(vec3(.1,.9,1.),vec3(1.,.25,.7),y)*bar*(step(floor(y*12.)/12.,h)*1.1+.1)*step(0.,y)*step(y,1.);
          } else if(art<4.5){
            // Blossom coming down
            b=mix(vec3(1.,.55,.72),vec3(1.,.82,.86),q.y*.5+.5); for(int i=0;i<2;i++){ float z=i==0?2.6:1.25; vec2 p=q*z+vec2(sin(t*.4+q.y)*.2+float(i)*.37,t*(i==0?.35:.22)), c=floor(p); p=fract(p)-.5; float a=atan(p.y,p.x)+t*.4+hash(c)*6.; b=mix(b,mix(vec3(1.,.95,.75),i==0?vec3(1.,.9,.94):vec3(.95,.2,.5),smoothstep(.05,.09,length(p))),smoothstep(e*z,-e*z,length(p)-(.26+.09*abs(cos(a*2.5))))); }
          } else {
            // A road into the sun
            float y=q.y+.18; b=mix(vec3(1.,.3,.6),vec3(.14,.05,.42),smoothstep(0.,.95,y)); float d=length(q-vec2(0.,.12)); b=mix(b,mix(vec3(1.,.25,.55),vec3(1.,.9,.35),smoothstep(-.3,.5,q.y)),smoothstep(e,-e,d-.46)*(q.y>.12?1.:step(.35,fract(q.y*13.))));
            if(y<0.){ float z=.2/(-y+.02); vec2 p=vec2(q.x*z*2.4,z*1.6+t*1.6); vec2 g2=abs(fract(p)-.5)*2.; b=vec3(.1,.03,.3)+vec3(.2,.85,1.)*(smoothstep(.86,1.,g2.x)+smoothstep(.82,1.,g2.y))*smoothstep(.0,-.12,y); }
          }
          k=b*(1.08+.06*sin(wind*3.+id*9.))*mix(.82+.36*step(.3,fract(q.y*24.)),1.,smoothstep(.01,.03,e));
        } else {
          // Paper, with the day behind it, in a lattice
          vec2 q=f.xy; vec3 p=mix(vec3(1.,.66,.3),vec3(1.,.88,.6),smoothstep(-.2,1.,f.z))*(.86+.28*h); p*=1.-.25*smoothstep(.56,.74,texture2D(grain,vec2(q.x*.09,q.y*.03)).b);
          float bars=max(line(fract(q.x),.5,.035),line(fract(q.y),.5,.035))*smoothstep(1.2,.3,fwidth(q.x)+fwidth(q.y)); k=mix(p,vec3(.07,.018,.008),bars*.95);
        }
        if(lit&&lampAt.w>0.) k+=c*beams(w,normalize(n))*.5;
        gl_FragColor=vec4(k,thick);
        #include <colorspace_fragment>
      }`,
  });
  // Not blending makes it one program with the next
  const flow = share(flowing({ blending: THREE.NoBlending }));
  /** The same, thinning to nothing over whatever it's laid on. */
  const veil = share(Object.assign(flowing({ transparent: true, depthWrite: false, forceSinglePass: true }), { userData: { order: 0 } }));
  const glass = share(Object.assign(new THREE.ShaderMaterial({
    side: THREE.DoubleSide, transparent: true, depthWrite: false, forceSinglePass: true,
    vertexShader: 'varying vec3 n, e, w; varying float far; void main(){ vec3 nn=normal; n=mat3(viewMatrix)*nn; w=position; vec4 p=viewMatrix*vec4(position,1.); e=-p.xyz; far=length(e); gl_Position=projectionMatrix*p; }',
    fragmentShader: `varying vec3 n, e, w; varying float far; void main(){ ${MELT} float f=1.-abs(dot(normalize(n),normalize(e))); float a=fract(w.z*.021+w.y*.05), s=smoothstep(.35,.5,a)*smoothstep(.66,.5,a); gl_FragColor=vec4(vec3(.75,.97,1.),.03+.24*f*f*f+.07*s);
      #include <colorspace_fragment>
      }`,
  }), { userData: { order: 2 } }));
  /** Whatever swims, flies or waddles, each in its own colour. `swim` is how it goes: how far round its circle it is to begin with, how fast, how wide a circle, how hard it beats its tail. */
  const fish = share(Object.assign(new THREE.ShaderMaterial({
    side: THREE.DoubleSide, uniforms: uniforms(),
    vertexShader: `attribute vec4 color; attribute vec3 body; uniform float wind; varying vec3 c; varying float far;
      void main(){ vec4 m=instanceMatrix[3]; vec3 q=position; float big=length(instanceMatrix[0].xyz), t=wind*(5.5/(.6+big*.9))+m.x*1.7+m.z*.9;
        if(body.z>1.5){
          // Birds: ones that go round and round, beating their wings now and then, and ones that stand about
          vec3 nn=normal, n; vec4 p; float id=m.x*.37+m.z*.23;
          if(body.z<2.5){
            float a=wind*.8+atan(instanceMatrix[0].z,instanceMatrix[0].x), beat=sin(wind*13.+id*5.)*smoothstep(-.5,.4,sin(wind*1.3+id*3.));
            q.y+=abs(q.x)*(.2+.62*beat)-q.x*.3; mat3 way=mat3(-cos(a),0.,-sin(a),0.,1.,0.,sin(a),0.,-cos(a));
            p=vec4(m.xyz+way*q*big+vec3(cos(a),0.,sin(a))*body.y+vec3(0.,sin(wind*.7+id)*.6,0.),1.); n=way*nn;
          } else {
            float rock=.13*sin(wind*5.+id)*smoothstep(0.,.5,sin(wind*.6+id*2.)), look=.8*sin(wind*.8+id*3.)*smoothstep(.85,1.05,q.y);
            q.xz=mat2(cos(look),-sin(look),sin(look),cos(look))*q.xz; q.xy=mat2(cos(rock),sin(rock),-sin(rock),cos(rock))*q.xy; q.y+=.3*abs(sin(wind*8.+id))*smoothstep(.9,1.,sin(wind*.7+id*4.));
            p=instanceMatrix*vec4(q,1.); n=normalize(mat3(instanceMatrix)*nn);
          }
          vec4 v=viewMatrix*p; far=length(v.xyz); c=color.rgb*color.rgb*2.*instanceColor*mix(vec3(.5,.55,.68),vec3(1.12),n.y*.5+.5); gl_Position=projectionMatrix*v; return;
        }
        // From nose to tail, more and more: fish from side to side, whales up and down
        float wave=sin(t-body.x*2.6)*body.x*body.x*body.y; q.x+=wave*step(body.z,.5); q.y+=wave*step(.5,body.z);
        vec3 ahead=-instanceMatrix[2].xyz/big;
        // On the way it's facing, and round again, too small to see as it starts over
        float whale=step(.5,body.z), run=mix(44.,90.,whale), s=fract(wind*mix(.05+fract(m.x*.37)*.03,.05,whale)+fract(m.z*.13+m.x*.071))-.5;
        q*=smoothstep(.5,.4,abs(s)); vec4 p=instanceMatrix*vec4(q,1.); p.xyz+=ahead*s*run+vec3(0.,sin(wind*.5+m.x)*.35,0.);
        vec4 v=viewMatrix*p; far=length(v.xyz); vec3 nn=normal, n=normalize(mat3(instanceMatrix)*nn);
        c=${UNPACK}*instanceColor*mix(vec3(.38,.6,.85),vec3(1.,1.2,1.12),n.y*.5+.5); gl_Position=projectionMatrix*v; }`,
    fragmentShader: `varying vec3 c; varying float far; void main(){ ${MELT} gl_FragColor=vec4(c,1.);
      #include <colorspace_fragment>
      }`,
  }), { userData: { many: true, only: true } }));
  return { solid, flow, veil, glass, fish };
}
export type Bakeds = ReturnType<typeof bakeds>;

export type Lamp = { p: THREE.Vector3; c: THREE.Color; r: number };
type Ambient = (n: THREE.Vector3, p: THREE.Vector3) => THREE.Color;
/** Lights the colours of a shape by these, once and for all, and packs them. */
export function bake(g: THREE.BufferGeometry, lamps: Lamp[], ambient: Ambient | THREE.Color, wrap = 0.35) {
  const p = g.attributes.position!, n = g.attributes.normal!, c = g.attributes.color!;
  const [a, b] = [new THREE.Vector3(), new THREE.Vector3()], sum = new THREE.Color();
  const list = c.array as Float32Array;
  for (let i = 0; i < p.count; i++) {
    a.fromBufferAttribute(p, i);
    b.fromBufferAttribute(n, i);
    sum.copy(typeof ambient === 'function' ? ambient(b, a) : ambient);
    for (const q of lamps) {
      const [x, y, z] = [q.p.x - a.x, q.p.y - a.y, q.p.z - a.z];
      const f2 = x * x + y * y + z * z;
      if (f2 > q.r * q.r * 30) continue;
      const f = Math.sqrt(f2), face = clamp(((x * b.x + y * b.y + z * b.z) / f + wrap) / (1 + wrap), 0, 1);
      const e = (smooth(face, 0, 0.8) * 0.75 + face * 0.25) / (1 + f2 / (q.r * q.r));
      sum.r += q.c.r * e;
      sum.g += q.c.g * e;
      sum.b += q.c.b * e;
    }
    list[i * 3] = PACK(list[i * 3]! * sum.r);
    list[i * 3 + 1] = PACK(list[i * 3 + 1]! * sum.g);
    list[i * 3 + 2] = PACK(list[i * 3 + 2]! * sum.b);
  }
  return g;
}
const PLAIN = new THREE.Color(1, 1, 1);
/** Colour as it is, by its own light. */
export const glowing = (g: THREE.BufferGeometry, bright = 1.1) => bake(g, [], PLAIN.clone().multiplyScalar(bright));

/** A grid along the road, for a wall, a floor or a roof. Its corners are along, across and above the road. */
export type Weave = { rows: number; cols: number; at: (i: number, j: number) => readonly [s: number, d: number, y: number]; tone: (s: number, d: number, y: number, n: THREE.Vector3, i: number, j: number) => THREE.Color; flow?: (s: number, d: number, y: number, i: number, j: number) => readonly [number, number, number, number]; keep?: (i: number, j: number) => boolean; /** a point its faces look towards */ to?: (s: number) => THREE.Vector3 };
export function weave(place: (s: number, d: number, y: number, out?: THREE.Vector3) => THREE.Vector3, w: Weave) {
  const { rows, cols, at, tone, flow, keep, to } = w, wide = cols + 1;
  const pad = cols + 1;
  // One more row at either end, so the light meets its neighbours'
  const pos: number[] = [], where: (readonly [number, number, number])[] = [], v = new THREE.Vector3();
  for (let i = -1; i <= rows + 1; i++) for (let j = 0; j < pad; j++) {
    const q = at(i, j);
    where.push(q);
    place(q[0], q[1], q[2], v).toArray(pos, pos.length);
  }
  const position = new Float32Array((rows + 1) * wide * 3), normal = position.slice(), color = position.slice();
  const flows = flow ? new Float32Array((rows + 1) * wide * 4) : null;
  const [a, b, n] = [new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3()];
  const get = (i: number, j: number, out: THREE.Vector3) => out.fromArray(pos, ((i + 1) * pad + j) * 3);
  const [p, q] = [new THREE.Vector3(), new THREE.Vector3()];
  for (let i = 0; i <= rows; i++) for (let j = 0; j <= cols; j++) {
    const k = i * wide + j;
    a.copy(get(i + 1, j, p)).sub(get(i - 1, j, q));
    b.copy(get(i, Math.min(j + 1, cols), p)).sub(get(i, Math.max(j - 1, 0), q));
    n.crossVectors(a, b).normalize();
    const [s, d, y] = where[(i + 1) * pad + j]!;
    get(i, j, p).toArray(position, k * 3);
    if (to ? to(s).sub(p).dot(n) < 0 : n.y < 0) n.negate();
    n.toArray(normal, k * 3);
    tone(s, d, y, n, i, j).toArray(color, k * 3);
    if (flows) flows.set(flow!(s, d, y, i, j), k * 4);
  }
  const index: number[] = [];
  for (let i = 1; i <= rows; i++) for (let j = 1; j <= cols; j++) {
    if (keep && !keep(i - 0.5, j - 0.5)) continue;
    const k = i * wide + j;
    index.push(k - wide - 1, k - wide, k, k - wide - 1, k, k - 1);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(position, 3));
  g.setAttribute('normal', new THREE.BufferAttribute(normal, 3));
  g.setAttribute('color', new THREE.BufferAttribute(color, 3));
  if (flows) g.setAttribute('flow', new THREE.BufferAttribute(flows, 4));
  g.setIndex(index);
  return g;
}

/** Gives every corner of a shape the same flow, or one worked out from where it is. */
export function flowing(g: THREE.BufferGeometry, flow: (i: number) => readonly [number, number, number, number]) {
  const n = g.attributes.position!.count, list = new Float32Array(n * 4);
  for (let i = 0; i < n; i++) list.set(flow(i), i * 4);
  return g.setAttribute('flow', new THREE.BufferAttribute(list, 4));
}

export const hue = (c: string) => new THREE.Color(c);
export const blend = (a: string | THREE.Color, b: string | THREE.Color, t: number) => new THREE.Color(a).lerp(new THREE.Color(b), clamp(t, 0, 1));
export { Kit, LANE };
