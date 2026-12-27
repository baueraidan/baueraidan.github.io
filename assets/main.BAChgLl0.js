import{t as e}from"./Race.astro_astro_type_script_index_0_lang.219mPQPc.js";var t={speed:{start:52.5,top:92.5,ramp:4e3},steer:{thumb:22,follow:13,key:16.5,snap:.6,flick:.9,swell:.13,glide:.085,grip:80},drift:{tiers:[.8,1.8,3],longer:.7,pull:.9,hold:.1,push:7,tighten:.4,widen:5,thumb:4.5,follow:5,gain:.55,ease:.8,grip:16,edge:2.5,linger:.5,exit:.5},boost:[{time:1,speed:.22},{time:1.8,speed:.3},{time:3,speed:.38},{time:1.4,speed:.25},{time:3.2,speed:.48}],ramp:{length:9,height:1.7,width:3.2,time:1.15,flip:1.5,gravity:14,shove:6},haul:{length:9.4,height:2.3,width:2.7,whole:12.2,time:1.4,flip:1.75,chance:.4,beside:[.4,1],both:[0,.8]},traffic:.35,gap:[2.2,1.5],pack:{row:[1.2,.62],across:.28,pair:[.15,.85],change:[.05,.5],truck:[.05,.2]},change:{signal:2.3,start:1.35,end:.65},hills:[[5,210],[1.1,84]],taper:50,harder:2200,late:{from:6e3,over:12e3,speed:24,gap:.55,row:.15,across:.05,pair:.15,change:.35,truck:.15,rows:3,swing:.35,again:[.2,.75],hop:[3.2,2.65],corner:.4},endless:{from:3e4,half:6e4,most:.25},rocks:{from:14500,over:14e3,size:[1.6,1.95],land:.95,fall:1.5,high:19,straight:.35,gravity:17,near:.5,chance:[.3,.45],car:[0,.6],among:[0,.4],apart:[1.55,1.05],room:.56},meet:{first:2600,rest:[2,4],shut:[1.3,4],apart:[2.8,1.75],ahead:[2.1,1.3],speed:.5,short:.5,clip:1.1,far:[0,.45],between:[0,.8],pair:[0,.5]},coins:{apart:8,run:[5,11],rest:[4,10],wide:2,high:2.3,along:2.6,shows:[.75,.35],before:[.15,.34],after:[0,.28]},hole:1.4,barrier:.8},n=t,r=3.7,i=6.050000000000001,a={length:4,width:1.7},o=i-a.width/2-.1,s=[-8.200000000000001,-11.900000000000002],c=e=>1-Math.exp(-Math.max(e-n.late.from,0)/n.late.over),l=e=>n.speed.top-(n.speed.top-n.speed.start)*Math.exp(-Math.max(e,0)/n.speed.ramp)+n.late.speed*c(e),u=e=>1-Math.exp(-Math.max(e,0)/n.harder),d=e=>{let{from:t,half:r,most:i}=n.endless,a=Math.max(e-t,0);return 1-i*a/(a+r)},f=e=>1-Math.exp(-Math.max(e-n.rocks.from,0)/n.rocks.over);function p({s:e,x:t,land:r},i){let{land:a,fall:o,high:s,gravity:c,near:u}=n.rocks,d=e-i*l(e)*(1-u),f=a-i;if(f<-o)return null;if(f<0){let e=f/o+1,t=-17.05;return{s:d,x:t+(r-t)*e,y:s*(1-e*e),turn:e*7,since:f}}let p=(t-r)/a,m=Math.min(f,a)+.45*(1-Math.exp(-Math.max(f-a,0)/.45)),h=0,g=f;for(let e of[.5,.36,.26,.18]){if(g<e){h=c/2*g*(e-g);break}g-=e}return{s:d,x:r+p*m,y:h,turn:7+f*9,since:f}}var m=([e,t],n)=>e+(t-e)*n,h=(e,t,n)=>Math.min(Math.max(e,t),n),g=e=>e*e*(3-2*e),_=(e,t,n)=>e<t?Math.min(e+n,t):Math.max(e-n,t),v=2,y=5;function b(e){return()=>{e=e+0x6d2b79f5|0;let t=Math.imul(e^e>>>15,1|e);return(((t=t+Math.imul(t^t>>>7,61|t)^t)^t>>>14)>>>0)/4294967296}}var x=4e3,S=class e{blocks=[];ramps=[];hauls=[];traffic=[];corners=[];narrows=[];coins=[];meets=[];rocks=[];due=0;way=[];luck=b(7);bends=[];points=[];first=-300;built=0;sections=0;heading=0;hills;random;rest=null;constructor(e,t=!1){this.random=t?b(y):e,t&&(this.rest=e),this.hills=this.random()*1e3,this.points.push({x:0,z:this.first,h:0})}at(e){let t=h((e-this.first)/v,0,this.points.length-1.001),n=this.points[Math.floor(t)],r=this.points[Math.floor(t)+1]??n,i=t%1;return{x:n.x+(r.x-n.x)*i,z:n.z+(r.z-n.z)*i,h:n.h+(r.h-n.h)*i}}lie=null;flat=null;settle(e){let{flat:t}=this;if(t){for(let n of this.rocks)n.s>e&&!n.flat&&t(n.s)&&(n.flat=!0,this.car(n.s,n.x/r,{order:1,from:n.land===n.x?null:n.land/r}));for(let n of this.blocks)n.slide&&n.s>e&&([n.kind,n.length]=t(n.s)?[`fallen`,5]:[`rocks`,8])}}y(e){let t=e=>{let t=Math.floor(e),[n,r]=[t,t+1].map(e=>Math.abs(Math.sin(e*127.1+this.hills)*43758.5453)%1);return n+(r-n)*g(e-t)-.5},r=n.hills.reduce((n,[r,i])=>n+2*r*t(e/i),0);return this.lie?this.lie(e,r):r}edges(e){let[t,a]=[-6.050000000000001,i];for(let i of this.narrows){let o=r*g(h(Math.min(e-i.start,i.end+n.taper-e)/n.taper,0,1));i.side<0?t+=o:a-=o}let o=this.meet(e);return o&&e>o.from-40&&e<o.to+40&&(t=this.other(o,e)-8),[t,a]}meet(e){return this.meets.find(t=>e>t.from-200&&e<t.to+200)??null}gap(e,t){return(Math.max(e.from-t,t-e.to,0)/21)**2}other(e,t){return-6.050000000000001-this.gap(e,t)}rise(e,t){return Math.max(this.gap(e,t)-4,0)*.07}apart(e,t,n=0){let r=t<0&&this.meet(e);return!r||e>r.from-40&&e<r.to+40?!1:Math.abs(t-this.other(r,e)+4)<4+n}bounds(e){let[t,n]=this.edges(e),r=this.meet(e);return r?[-6.050000000000001-8*(g(h((e-r.from+30)/36,0,1))*(1-g(h((e-r.close)/(r.to-r.close),0,1)))),n]:[t,n]}near(e,t){let{points:n}=this,[r,i]=[0,n.length-1];for(;i-r>1;){let e=r+i>>1;n[e].z<t?r=e:i=e}let a=r=>(n[r].x-e)**2+(n[r].z-t)**2,o=r;for(let e of[16,4,1]){let t=o,r=e===16?8:4;for(let i=-r;i<=r;i++){let r=h(t+i*e,0,n.length-1);a(r)<a(o)&&(o=r)}}let s=n[o],[c,l]=[e-s.x,t-s.z];return{s:this.first+o*v+c*Math.sin(s.h)+l*Math.cos(s.h),d:c*Math.cos(s.h)-l*Math.sin(s.h)}}extend(e,t){for(;this.built<t+x;)this.section();for(;this.first+(this.points.length-1)*v<t;){let e=this.first+(this.points.length-.5)*v,{x:t,z:n,h:r}=this.points.at(-1),i=this.curve(e)*v;this.points.push({x:t+Math.sin(r+i/2)*v,z:n+Math.cos(r+i/2)*v,h:r+i})}let r=Math.floor((e-300-this.first)/v);r>50&&(this.points.splice(0,r),this.first+=r*v,this.narrows=this.narrows.filter(t=>t.end+n.taper>e),this.blocks=this.blocks.filter(t=>t.s+t.length>e),this.ramps=this.ramps.filter(t=>t.s>e-20),this.hauls=this.hauls.filter(t=>t.s>e-20),this.corners=this.corners.filter(t=>t.end>e),this.bends=this.bends.filter(t=>t.end>e),this.meets=this.meets.filter(t=>t.to+200+60>e),this.rocks=this.rocks.filter(t=>t.s>e))}static ease({start:e,end:t},n){let r=(n-e)/(t-e);return g(h(Math.min(r,1-r)/.2,0,1))}curve(t){let n=0;for(let r of this.bends)n+=r.k*e.ease(r,t);return n}bend(e,t,n){this.bends.push({start:e,end:t,k:n/((t-e)*.8)}),this.heading+=n}car(e,t,{truck:n=!1,order:i=0,from:a=null}={}){let o=t*r;this.traffic.push({meet:e,lane:o,s:e,x:o,y:0,width:n?2.3:1.75,length:n?9:4.2,height:n?3.8:1.4,order:i,from:a===null?null:a*r,signal:0,beside:!1,bumped:!1,oncoming:!1,haul:!1})}facing(e,t,n){this.car(e,0,{truck:this.random()<.12+.16*n}),Object.assign(this.traffic.at(-1),{lane:s[t],oncoming:!0})}meeting(e,t,r){let{random:a}=this,o=l(e),c=n.meet,u=!this.meets.length&&e<c.first*2,d=this.pack(e+o*1.6,2,t,[-1,0,1],!1),f=Math.ceil(Math.max(e+170,d-20)/48)*48+40,p=u?0:Math.min(Math.max(t-.65,0)*1.1+r*.75,1),h=Math.floor(m(c.shut,p)+a()*.99);for(let e=f-130;e<f+o*.5;e+=o*(.7+a()*.6))this.facing(e,a()<.5?0:1,t);d=f+o*m(c.ahead,p);let g=0,_=[`hole`,`rocks`,`fallen`].map(e=>[a(),e]).sort((e,t)=>e[0]-t[0]);for(let e=0;e<h;e++){let n=_[e%3][1],r={hole:13,rocks:8,fallen:5}[n],l=e&&a()<m(c.far,p)?1:0;if(d+=r/2,e){let e=d-r/2-o*m(c.apart,p)*.5;a()<m(c.between,p)&&g===l?(this.facing(e,g,t),this.way.push({s:e,x:-3.7})):g===l&&this.facing(e,+!l,t)}this.blocks.push({s:d,from:c.short-i,to:i,kind:n,length:r,ramp:null,open:s[l],beside:!1,slide:n===`rocks`}),this.settle(d-1),this.way.push({s:d-r/2-14,x:s[l]},{s:d+r/2+6,x:s[l]});let u=d+(a()-.5)*(r+8);this.facing(u,+!l,t),a()<m(c.pair,p)&&this.facing(u+16+a()*8,+!l,t),g=l,d+=r/2+o*m(c.apart,p)}let v=this.blocks.at(-1),y=v.s+v.length/2,b=Math.ceil((y+o*1.15+40)/48)*48-40;this.way.push({s:y+o*.75,x:0}),this.meets.push({from:f,to:b,close:y+o*.35});for(let e=b+10;e<b+150;e+=o*(.6+a()*.5))this.facing(e,a()<.5?0:1,t);return d=this.pack(Math.max(b+70,v.s+185),2,t,[-1,0,1],!1),Math.max(d,b+200-o*1.5)}pack(e,t,i,a,o=!0){let{random:s}=this,u=l(e),p=c(e),h=e=>e[Math.floor(s()*e.length)],g=d(e),_=o&&a.length>2?f(e):0,v=h(a),y=0;for(let o=0;o<t;o++){let t=v;if(o){let r=a.filter(e=>e!==t);v=t&&a.includes(0)&&s()<.8-.3*i-n.late.swing*p?0:h(r),e+=u*Math.max(g*(m(n.pack.row,i)-n.late.row*p+s()*.12)+(Math.abs(v-t)-1)*(n.pack.across-n.late.across*p),y),y=0}let c=o?t:h(a.filter(e=>e!==v)),l=-c-v;this.way.push({s:e,x:v*r});let d=Math.abs(c-v)===1&&s()<m(n.pack.change,i)+n.late.change*p,f=!d&&s()<m(n.pack.truck,i)+n.late.truck*p;f&&o&&(e+=u*.12),this.car(e,c,{truck:f,from:d?v:null}),a.length>2&&s()<m(n.pack.pair,i)+n.late.pair*p&&(_&&!f&&s()<m(n.rocks.among,_)?(this.rock(e,l),y=n.rocks.room):this.car(e+(s()-.5)*3,l,{order:1})),f&&(e+=u*.1)}return e}rock(e,t){let{random:i}=this,a=t<0||i()<n.rocks.straight;return this.rocks.push({s:e,x:t*r,land:(a?t:t-1)*r,size:m(n.rocks.size,i()),beside:!1,flat:!1}),this.settle(e-1),a}rockfall(e,t){let{random:i}=this,a=l(e),o=1+Math.floor(t*2.2+i()*.8),s=Math.floor(i()*3)-1;for(let c=0;c<o;c++){c&&(e+=a*d(e)*(m(n.rocks.apart,t)+i()*.2));let o=i()<.7?s:Math.floor(i()*3)-1,l=this.rock(e,o);s=o?0:l&&i()<.5?1:-1,this.way.push({s:e,x:s*r}),i()<m(n.rocks.car,t)&&this.car(e,-o-s)}return e}block(e,t,a){let{random:o}=this,s=o()<.5?-1:1;a&&t<3&&(t=s===a?2:1);let c=o()<.5?`tree`:`hole`,l=c===`tree`?1.2:t===3?14:9,u=t===3?-s*i:s*(t===1?r/2:-1.85),d=null;t===3&&(d=this.leap(e,a),e+=n.ramp.length+16);let f=d?d.x:t===1?0:-s*r;d||this.way.push({s:e-6,x:f},{s:e+l+6,x:f}),this.blocks.push({s:e+l/2,from:Math.min(s*i,u),to:Math.max(s*i,u),kind:c,length:l,ramp:d,open:f,beside:!1})}leap(e,t){let i=this.ramps.at(-1),a=[-1,0,1].filter(n=>(!t||n!==t)&&!(i&&e-i.s<4*l(e)&&i.x===n*3.7)),o={s:e,x:a[Math.floor(this.random()*a.length)]*r};return this.ramps.push(o),this.way.push({s:e,x:o.x,ramp:n.ramp}),o}haul(e,t,r){let{random:i}=this,{length:a,height:o,width:s,whole:c,time:l,beside:u,both:d}=n.haul,f=[-1,0,1].filter(e=>!r||e!==r),p=f[Math.floor(i()*f.length)],h=1/(1-n.traffic),g=e+c/2*h;this.car(g,p);let _=Object.assign(this.traffic.at(-1),{haul:!0,width:s-.2,length:c,height:o});return this.hauls.push({s:e,x:_.x,car:_}),f.filter(e=>e!==p).sort(()=>i()-.5).forEach((e,n)=>i()<m(n?d:u,t)&&this.car(g+(i()-.5)*3,e)),this.way.push({s:e,x:_.x,ramp:{length:a*h,height:o,time:l}}),e+a*h}section(){let e=this.sections++;e&&this.rest&&([this.random,this.rest]=[this.rest,null]);let{random:t}=this,i=this.built,a=l(i),o=u(i),s=c(i),p=-Math.sign(this.heading),h=()=>t()<.5?-1:1,g=f(i),_=()=>a*d(i)*(m(n.gap,o)-n.late.gap*s+t()*.4),v=i+a*(e===0?3.2:1.6);if(e===0)this.car(v,0),this.way.push({s:i,x:0},{s:v,x:this.luck()<.5?-3.7:r}),v=this.pack(v+a*1.8,3,0,[-1,0,1]);else if(i>n.meet.first&&--this.due<0){let[e,r]=n.meet.rest;this.due=e+Math.floor(t()*(r-e+1)),v=this.meeting(i,o,s)}else{let r=2+Math.floor(t()*.8+o*1.4),c=e===2||e>3&&t()<.3?h():0,l=[-1,0,1].filter(e=>!c||e!==c),u=e===1?1:t()<.5?0:Math.floor(t()*r);for(let i=0;i<r;i++)if(i&&(v+=_()),i===u||t()<.12+.12*o){if(e>2&&t()<n.haul.chance){v=this.haul(v,o,c)+a*2.2;continue}if(e>1&&t()<.85?this.block(v,3,c):this.leap(v,c),s>0)for(let e=0;e<3&&t()<m(n.late.again,s)-e*.2;e++)v+=a*m(n.late.hop,s),this.block(v,3,c);v+=a*2}else g&&!c&&t()<m(n.rocks.chance,g)?v=this.rockfall(v,g):t()<.22?this.block(v,t()<.3+.5*o?2:1,c):v=this.pack(v,3+Math.floor(t()*2+o*2.5+n.late.rows*s),o,l);c&&this.narrows.push({start:i+a*.3,end:v+8,side:c})}let y=v+a*1.5;e>0&&this.bend(i,y,(Math.abs(this.heading)>.45?p:h())*(.1+t()*.25));let b=e===2||e>3&&t()<.35,x=Math.abs(this.heading)>.2?-Math.sign(this.heading):h(),S=x*(e===0||t()<.4?1+t()*.15:.4+t()*.45),C=Math.abs(S-this.heading),w=Math.max(C/(.41+o*.05+t()*.05+(b?.04:0)),2.6),T=y+a*w;this.bend(y,T,x*C),this.corners.push({start:y,end:T,dir:x,blind:b}),e>5&&w>3.5&&!b&&t()<.25+n.late.corner*s&&this.car(y+(T-y)*.6,-x),this.scatter(i,T,a),this.built=T}risky(e,t,r,i){let{before:a,after:o}=n.coins,s=e-i*(o[0]+o[1]*r)-6,c=e+i*(a[0]+a[1]*r)+6;return this.traffic.some(e=>e.meet>s&&e.meet<c&&Math.abs(e.lane-t)<2.4)||this.rocks.some(e=>!e.flat&&e.s>s&&e.s<c&&Math.abs(e.x-t)<2.6)||this.blocks.some(e=>e.s+e.length/2>s&&e.s-e.length/2<c&&t>e.from-1&&t<e.to+1)}scatter(e,t,i){let{luck:a}=this,{apart:o,run:s,rest:c,shows:l}=n.coins,{gravity:d}=n.ramp,f=this.corners.at(-1),p=[this.way[0]??{s:e,x:0},...this.way.slice(1),{s:f.start,x:0},{s:t,x:0}];this.way=[{s:t,x:0}];let _=([e,t])=>e+Math.floor(a()*(t-e+1)),v=m(l,u(e)),y=p.map((e,t)=>this.sections===1||!t||e.ramp||t>p.length-3||a()<v?e.x:r*(Math.floor(a()*3)-1)),b=_(s),x=0,S=0;for(let n=e+(this.sections===1?i:0);n<t;n+=o){for(;x<p.length-2&&p[x+1].s<n;)x++;let[e,t]=[p[x],p[x+1]],a=[e,t].find(e=>e.ramp&&n>e.s&&n<e.s+e.ramp.length+i*e.ramp.time);if(!a&&b--<=0){let e=_(c),t=Math.min(S,e);S-=t,n+=(e-t)*o,b=_(s);continue}let l=0,{x:u}=e;if(a){({x:u}=a);let{length:e,height:t,time:r}=a.ramp,o=(n-a.s-e)/i;l=o<0?(n-a.s)/e*t:t+(d*r/2-t/r)*o-d*o*o/2}else{let[a,o]=[e.s+(e.ramp?e.ramp.length+i*e.ramp.time:4),t.s-(t.ramp?4:6)],s=g(h((n-a)/Math.max(o-a,1),0,1)),c=u+(t.x-e.x)*s;u=y[x]+(y[x+1]-y[x])*s;let l=Math.abs(u-(n-e.s<t.s-n?e.x:t.x))/r;if(Math.abs(u-c)>.6&&(this.risky(n,u,l,i)||t.ramp&&t.s-n<i*.34*l+6)){S++,b++;continue}}let[f,m]=this.bounds(n);this.coins.push({s:n,x:h(u,f+1.3,m-1.3),y:Math.max(l,0)})}}},C=class{road;s=0;speed=n.speed.start;x=0;vx=0;y=0;coins=0;time=0;over=!1;fell=!1;why=``;struck=null;events=[];drifting=null;charge=0;flip=!1;flight=0;roll=0;ramp=null;hang=1;boost=0;boostTier=0;boostLevel=0;scraping=0;controls;aim=0;pull=0;held=0;keys=0;eased=!1;slow=0;vy=0;airborne=!1;seed;constructor(e,t=null,n=Math.floor(Math.random()*1e9)){this.seed=n,this.controls=e,this.road=new S(t??b(n),!t&&n<0),this.road.extend(-40,1100),this.move()}get tier(){return n.drift.tiers.filter(e=>this.charge>=e).length}get limits(){let[e,t]=this.road.bounds(this.s),n=a.width/2+.1;return[e+n,t-n]}drag(e){this.drifting&&(e*=n.drift.gain),this.aim=h(this.aim+e,...this.limits);let t=this.corner(.8);this.pull=t?Math.max(this.pull+e*t.dir,0):0}touch(){this.aim=this.x,this.pull=0}corner(e=0){return this.road.corners.find(t=>this.s>t.start-e*this.speed&&this.s<t.end)??null}step(e){this.over||(this.time+=e,this.boost=Math.max(this.boost-e,0),this.slow=Math.max(this.slow-e*.9,0),this.boostLevel=_(this.boostLevel,+(this.boost>0),e*(this.boost>0?7:2.2)),this.speed=l(this.s)*(1+n.boost[this.boostTier].speed*this.boostLevel)*(1-.35*this.slow),this.s+=this.speed*e,this.road.extend(this.s-40,this.s+1100),this.move(),this.air(e),this.drift(e),this.steer(e),this.collect(),this.collide())}get worth(){return this.boost<=0?1:this.boostTier===4?3:2}collect(){let{wide:e,high:t,along:r}=n.coins;this.road.coins=this.road.coins.filter(n=>n.s<this.s-12?!1:Math.abs(n.s-this.s)>r||Math.abs(n.x-this.x)>e||Math.abs(n.y-this.y)>t||(this.coins+=this.worth,this.events.push({type:`coin`,coin:n,worth:this.worth}),!1))}foot(e){return`car`in e?e.car.s-e.car.length/2:e.s}get climb(){if(!this.ramp)return 0;let{length:e,height:t}=`car`in this.ramp?n.haul:n.ramp;return Math.atan(t/e)}move(){for(let e of this.road.traffic){if(e.meet>this.s+2400)continue;if(e.oncoming){e.s=e.meet+(e.meet-this.s)*n.meet.speed;let t=this.road.meet(e.s);e.x=e.lane-(t?this.road.gap(t,e.s):0),e.y=t?this.road.rise(t,e.s):0;continue}let t=(e.meet-this.s)/l(e.meet);if(e.s=e.meet-(e.meet-this.s)*n.traffic,e.x=e.lane,e.signal=0,e.from!==null){let{signal:r,start:i,end:a}=n.change;e.x=e.from+(e.lane-e.from)*g(h((i-t)/(i-a),0,1)),t<r&&t>a&&(e.signal=e.lane>e.from?1:-1)}e.y=0;for(let t of this.road.narrows){let r=g(h(Math.min(e.s-t.start+50,t.end+n.taper+40-e.s)/50,0,1));e.s-=e.order*7*r,e.lane*t.side>1&&(e.x-=e.x*r)}for(let t of this.road.blocks){let r=t.s-e.s;if(r>60||r<-40)continue;let i=g(h(r>0?(60-r)/30:(40+r)/30,0,1));if(e.s-=e.order*7*i,(t.ramp||e.lane>t.from-1.3&&e.lane<t.to+1.3)&&(e.x+=(t.open-e.x)*i),!t.ramp)continue;let a=(e.s-t.ramp.s)/n.ramp.length;a>0&&(e.y=a<1?a*n.ramp.height:Math.max(n.ramp.height+(a-1)*1.575-(a-1)**2*.5,0))}}}air(e){let{gravity:t}=n.ramp;if(!this.airborne&&!this.ramp){let e=e=>{let{length:t,width:r}=`car`in e?n.haul:n.ramp,i=this.s-this.foot(e);return i>0&&i<t&&Math.abs(this.x-e.x)<(r+a.width)/2},r=this.road.ramps.find(e)??this.road.hauls.find(e),{length:i,width:o}=r&&`car`in r?n.haul:n.ramp;r&&this.s<this.foot(r)+i*.5&&Math.abs(this.x-r.x)<o/2?(this.ramp=r,this.flip=this.boost>0,this.roll=0):r&&(this.roll=this.x>r.x?1:-1,this.flip=this.airborne=!0,this.hang=n.ramp.flip,this.vy=t*this.hang/2,this.flight=0,this.vx=this.roll*n.ramp.shove,this.aim=h(this.x+this.roll*1.2,...this.limits),this.events.push({type:`flip`}))}if(this.ramp){let{length:e,height:r,time:i,flip:a}=`car`in this.ramp?n.haul:n.ramp,o=this.s-this.foot(this.ramp);if(this.y=h(o/e,0,1)*r,o<e)return;this.ramp=null,this.airborne=!0,this.hang=this.flip?a:i,this.vy=t*this.hang/2-r/this.hang,this.flight=0,this.flip&&(this.boost=0),this.push(this.flip?4:3),this.events.push({type:this.flip?`flip`:`ramp`})}this.airborne&&(this.flight=Math.min(this.flight+e/this.hang,1),this.vy-=t*e,this.y+=this.vy*e,this.y>0||(this.y=0,this.airborne=this.flip=!1,this.events.push({type:`land`})))}push(e,t=0){let r=n.boost[e].time+t;this.boost>=r||(this.boost=r,this.boostTier=e)}drift(e){let{thumb:t,left:r,right:i}=this.controls,a=e=>e.dir>0?i:r;if(!this.drifting){let r=this.corner(.35);if(this.held=r&&a(r)?this.held+e:0,!r||this.s>r.end-.3*this.speed||this.held<n.drift.hold&&!(t&&this.pull>n.drift.pull))return;this.drifting=r,this.charge=0,this.aim=this.x,this.events.push({type:`drift`});return}let o=this.drifting;if(!this.airborne&&this.s<o.end){let t=this.tier;this.charge+=e,this.tier>t&&this.events.push({type:`tier`,tier:this.tier})}let s=(this.s-o.end)/this.speed;if((t||a(o))&&s<n.drift.linger)return;this.drifting=null,this.pull=this.held=0;let{tier:c}=this,l=Math.max(this.charge-n.drift.tiers[2],0)*n.drift.longer;this.charge=0,c?(this.push(c-1,l),this.events.push({type:`boost`,tier:c})):this.events.push({type:`short`})}steer(e){let{thumb:t,left:r,right:i}=this.controls,a=Number(i)-Number(r),o=this.corner(),s=0,c;if(this.drifting&&!t){let{dir:e}=this.drifting;c=e*(r&&i?-n.drift.widen:n.drift.tighten)}else c=t?this.drifting?h((this.aim-this.x)*n.drift.follow,-n.drift.thumb,n.drift.thumb):h((this.aim-this.x)*n.steer.follow,-n.steer.thumb,n.steer.thumb):a*n.steer.key;if(this.drifting&&t?s=-this.drifting.dir*n.drift.ease:o&&!this.drifting&&!this.airborne&&this.s<o.end-n.drift.exit*this.speed&&(s=-o.dir*n.drift.push*S.ease(o,this.s+.25*this.speed)),t||this.drifting)this.vx=_(this.vx,c,(this.drifting?n.drift.grip:n.steer.grip)*(t?3:1)*e);else{let{key:t,snap:r,flick:i,swell:o,glide:s}=n.steer,l=this.corner(.75);if(l&&a===l.dir&&!this.airborne&&this.s<l.end-n.drift.exit*this.speed?this.eased=!0:a!==this.keys&&(this.eased=!1),this.eased)c=a*n.drift.edge;else if(a&&a!==this.keys){let e=a*t*(this.vx*a<-2?i:r);e*a>this.vx*a&&(this.vx=e)}this.vx+=(c-this.vx)*(1-Math.exp(-e/(a?o:s)))}this.drifting&&!t&&(this.eased=!0),this.keys=a;let l=this.limits;this.x=h(this.x+(this.vx+s)*e,...l),this.aim=t?h(this.aim+s*e,...l):this.x,s&&!this.drifting&&(s>0?this.x>=l[1]-.01:this.x<=l[0]+.01)?(this.scraping||this.events.push({type:`scrape`}),this.scraping+=e,this.slow=Math.min(this.slow+e*2.5,.7),this.scraping>n.barrier&&this.crash(`Ran wide`)):this.scraping=Math.max(this.scraping-e*2,0)}collide(){for(let e of this.road.traffic){if(e.haul&&(this.ramp||this.airborne||this.s<e.s-e.length/2+n.haul.length)){e.beside=!0;continue}let t=Math.abs(e.x-this.x)-(e.width+a.width)/2;if(Math.abs(e.s-this.s)>(e.length+a.length)/2-.2||this.y>e.y+e.height)e.beside=!1;else{if(t<0&&!e.beside&&t<-.6){this.struck=e,this.crash(`Hit traffic`);return}if(t<0){let t=this.x<e.x?-1:1;this.x=h(e.x+t*((e.width+a.width)/2+.05),...this.limits),this.vx=t*7,this.aim=h(this.x+t*.7,...this.limits),e.bumped||this.events.push({type:`bump`}),e.bumped=!0,this.slow=Math.max(this.slow,.5)}e.beside=!0}}this.road.traffic=this.road.traffic.filter(e=>e.s>this.s-30);for(let e of this.road.rocks){if(e.flat)continue;let t=p(e,(e.s-this.s)/l(e.s));if(!t||Math.abs(t.s-this.s)>e.size*.85+a.length/2-.2||this.y>t.y+e.size*1.7||t.y>this.y+1.45){e.beside=!1;continue}let n=e.size*.85+a.width/2,r=Math.abs(t.x-this.x)-n;if(r<-.7&&!e.beside)return this.crash(`Hit rocks`);if(r<0){let r=this.x<t.x?-1:1;this.x=h(t.x+r*(n+.05),...this.limits),this.vx=r*7,this.aim=h(this.x+r*.7,...this.limits),e.beside||this.events.push({type:`bump`}),this.slow=Math.max(this.slow,.5)}e.beside=!0}for(let e of this.road.blocks){let t=e.kind===`tree`,r=e.length/2+(e.kind===`hole`?0:a.length/2-.2);if(Math.abs(e.s-this.s)>r||this.y>(t?.8:e.kind===`hole`?.1:9)){e.beside=!1;continue}let i=Math.min(this.x+a.width/2-e.from,e.to-this.x+a.width/2);if(e.kind===`rocks`||e.kind===`fallen`){if(i<=0)continue;if(i>n.meet.clip)return this.crash(e.kind===`rocks`?`Hit rocks`:`Hit a tree`);let t=e.from-a.width/2-.05;this.x=Math.max(t,this.x-.13),this.vx=-7,this.aim=t-.7,e.beside||this.events.push({type:`bump`}),e.beside=!0,this.slow=Math.max(this.slow,.5)}else if(!t&&!e.ramp){if(i<=0)continue;if(i>n.hole&&!e.beside)return this.fell=!0,this.crash(`Fell in a hole`);let t=e.open>(e.from+e.to)/2?1:-1,r=t>0?e.to+a.width/2+.05:e.from-a.width/2-.05;this.x=h(_(this.x,r,.13),...this.limits),this.vx=t*7,this.aim=h(r+t*.5,...this.limits),e.beside||this.events.push({type:`bump`}),e.beside=!0,this.slow=Math.max(this.slow,.4)}else{if(i>(t?.6:a.width*.5)&&!(t&&e.beside))return this.fell=!t,this.crash(t?`Hit a tree`:`Fell in a hole`);i>0&&t&&!e.beside&&(this.events.push({type:`bump`}),this.slow=Math.max(this.slow,.4)),e.beside=!0}}}crash(e){this.over=!0,this.why=e,this.events.push({type:`crash`,why:e})}},w={ArrowLeft:`left`,ArrowRight:`right`,KeyA:`left`,KeyD:`right`,ArrowUp:`start`,Space:`start`,Enter:`start`},T=.26,E=class{el;places;shown=0;left=0;constructor(e){this.el=e;let[t,n]=[...e.children].map(e=>[...e.children].map(e=>e.firstElementChild));this.places=t.map((e,t)=>[e,n[t]])}set(e){if(e===this.shown)return;this.shown=e;let{places:t,el:n}=this,r=String(Math.min(e,10**t.length-1)),i=t.length-r.length;t.forEach((e,t)=>{let n=`translateY(${-100/11*(t<i?10:Number(r[t-i]))}%)`;for(let t of e)t.style.transform!==n&&(t.style.transform=n)});let a=`translateX(${-50/t.length*i}%)`;for(let e of n.children)e.style.transform!==a&&(e.style.transform=a)}pop(){this.left=T}step(e){if(!this.left)return;this.left=Math.max(this.left-e,0);let t=(this.left/T)**3;this.el.style.transform=t?`scale(${1+.24*t})`:``,this.el.lastElementChild.style.opacity=t?String(t):``}tell(){this.el.setAttribute(`aria-label`,`Coins: ${this.shown}`)}},D=1e3,O=1001,k=1002,A=1003,j=1004,ee=1005,M=1006,te=1007,ne=1008,re=1009,ie=1010,ae=1011,oe=1012,se=1013,ce=1014,le=1015,ue=1016,de=1017,fe=1018,pe=1020,me=35902,he=35899,ge=1021,_e=1022,ve=1023,ye=1026,be=1027,xe=1028,Se=1029,Ce=1030,we=1031,Te=1033,Ee=33776,et=33777,tt=33778,nt=33779,rt=35840,it=35841,at=35842,ot=35843,st=36196,ct=37492,lt=37496,N=37488,ut=37489,dt=37490,ft=37491,P=37808,pt=37809,F=37810,mt=37811,ht=37812,gt=37813,_t=37814,vt=37815,yt=37816,bt=37817,xt=37818,St=37819,Ct=37820,wt=37821,Tt=36492,Et=36494,en=36495,tn=36283,nn=36284,rn=36285,an=36286,on=2300,sn=2301,cn=2302,ln=2303,un=2400,dn=2401,fn=2402,pn=3200,mn=`srgb`,hn=`srgb-linear`,gn=`linear`,_n=`srgb`,vn=7680,yn=35044,bn=35048,xn=2e3;function Sn(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function Cn(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function wn(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function Tn(){let e=wn(`canvas`);return e.style.display=`block`,e}var En={};function er(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function tr(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function I(...e){e=tr(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function L(...e){e=tr(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function nr(...e){let t=e.join(` `);t in En||(En[t]=!0,I(...e))}function rr(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var ir={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},ar=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},or=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),sr=1234567,cr=Math.PI/180,lr=180/Math.PI;function ur(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(or[e&255]+or[e>>8&255]+or[e>>16&255]+or[e>>24&255]+`-`+or[t&255]+or[t>>8&255]+`-`+or[t>>16&15|64]+or[t>>24&255]+`-`+or[n&63|128]+or[n>>8&255]+`-`+or[n>>16&255]+or[n>>24&255]+or[r&255]+or[r>>8&255]+or[r>>16&255]+or[r>>24&255]).toLowerCase()}function R(e,t,n){return Math.max(t,Math.min(n,e))}function dr(e,t){return(e%t+t)%t}function fr(e,t,n){return(1-n)*e+n*t}function pr(e){return 2**Math.floor(Math.log2(e))}function mr(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function hr(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=mr(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function gr(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=mr(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var _r={DEG2RAD:cr,RAD2DEG:lr,generateUUID:ur,clamp:R,euclideanModulo:dr,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:fr,damp:function(e,t,n,r){return fr(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(dr(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(sr=e);let t=sr+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*cr},radToDeg:function(e){return e*lr},isPowerOfTwo:function(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log2(e))},floorPowerOfTwo:pr,setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:I(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:gr,denormalize:hr},z=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=R(this.x,e.x,t.x),this.y=R(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=R(this.x,e,t),this.y=R(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(R(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(R(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},vr=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:I(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(R(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(br.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(br.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=R(this.x,e.x,t.x),this.y=R(this.y,e.y,t.y),this.z=R(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=R(this.x,e,t),this.y=R(this.y,e,t),this.z=R(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(R(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return yr.copy(this).projectOnVector(e),this.sub(yr)}reflect(e){return this.sub(yr.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(R(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},yr=new B,br=new vr,V=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return nr(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(xr.makeScale(e,t)),this}rotate(e){return nr(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(xr.makeRotation(-e)),this}translate(e,t){return nr(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(xr.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},xr=new V,Sr=new V().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Cr=new V().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),wr=function(){let e={enabled:!0,workingColorSpace:hn,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=Tr(e.r),e.g=Tr(e.g),e.b=Tr(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=Er(e.r),e.g=Er(e.g),e.b=Er(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?gn:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[hn]:{primaries:t,whitePoint:r,transfer:gn,toXYZ:Sr,fromXYZ:Cr,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:mn},outputColorSpaceConfig:{drawingBufferColorSpace:mn}},[mn]:{primaries:t,whitePoint:r,transfer:_n,toXYZ:Sr,fromXYZ:Cr,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:mn}}}),e}();function Tr(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function Er(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var ei,ti=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ei===void 0&&(ei=wn(`canvas`)),ei.width=e.width,ei.height=e.height;let t=ei.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=ei}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=wn(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=Tr(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(Tr(t[e]/255)*255):t[e]=Tr(t[e]);return{data:t,width:e.width,height:e.height}}return I(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},ni=0,ri=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ni++}),this.uuid=ur(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(ii(r[t].image)):e.push(ii(r[t]))}else e=ii(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function ii(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?ti.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(I(`Texture: Unable to serialize Texture.`),{})}var ai=0,oi=new B,si=class e extends ar{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=O,i=O,a=M,o=ne,s=ve,c=re,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ai++}),this.uuid=ur(),this.name=``,this.source=new ri(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new z(0,0),this.repeat=new z(1,1),this.center=new z(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new V,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(oi).x}get height(){return this.source.getSize(oi).y}get depth(){return this.source.getSize(oi).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){I(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?I(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case D:e.x-=Math.floor(e.x);break;case O:e.x=e.x<0?0:1;break;case k:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case D:e.y-=Math.floor(e.y);break;case O:e.y=e.y<0?0:1;break;case k:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};si.DEFAULT_IMAGE=null,si.DEFAULT_MAPPING=300,si.DEFAULT_ANISOTROPY=1;var ci=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=R(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(r=n=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=R(this.x,e.x,t.x),this.y=R(this.y,e.y,t.y),this.z=R(this.z,e.z,t.z),this.w=R(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=R(this.x,e,t),this.y=R(this.y,e,t),this.z=R(this.z,e,t),this.w=R(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(R(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},li=class extends ar{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:M,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ci(0,0,e,t),this.scissorTest=!1,this.viewport=new ci(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new si({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:M,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new ri(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},ui=class extends li{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},di=class extends si{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=A,this.minFilter=A,this.wrapR=O,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},fi=class extends si{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=A,this.minFilter=A,this.wrapR=O,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},H=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/pi.setFromMatrixColumn(e,0).length(),i=1/pi.setFromMatrixColumn(e,1).length(),a=1/pi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(hi,e,gi)}lookAt(e,t,n){let r=this.elements;return yi.subVectors(e,t),yi.lengthSq()===0&&(yi.z=1),yi.normalize(),_i.crossVectors(n,yi),_i.lengthSq()===0&&(Math.abs(n.z)===1?yi.x+=1e-4:yi.z+=1e-4,yi.normalize(),_i.crossVectors(n,yi)),_i.normalize(),vi.crossVectors(yi,_i),r[0]=_i.x,r[4]=vi.x,r[8]=yi.x,r[1]=_i.y,r[5]=vi.y,r[9]=yi.y,r[2]=_i.z,r[6]=vi.z,r[10]=yi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],ee=r[14],M=r[3],te=r[7],ne=r[11],re=r[15];return i[0]=a*x+o*T+s*k+c*M,i[4]=a*S+o*E+s*A+c*te,i[8]=a*C+o*D+s*j+c*ne,i[12]=a*w+o*O+s*ee+c*re,i[1]=l*x+u*T+d*k+f*M,i[5]=l*S+u*E+d*A+f*te,i[9]=l*C+u*D+d*j+f*ne,i[13]=l*w+u*O+d*ee+f*re,i[2]=p*x+m*T+h*k+g*M,i[6]=p*S+m*E+h*A+g*te,i[10]=p*C+m*D+h*j+g*ne,i[14]=p*w+m*O+h*ee+g*re,i[3]=_*x+v*T+y*k+b*M,i[7]=_*S+v*E+y*A+b*te,i[11]=_*C+v*D+y*j+b*ne,i[15]=_*w+v*O+y*ee+b*re,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=pi.set(r[0],r[1],r[2]).length(),o=pi.set(r[4],r[5],r[6]).length(),s=pi.set(r[8],r[9],r[10]).length();i<0&&(a=-a),mi.copy(this);let c=1/a,l=1/o,u=1/s;return mi.elements[0]*=c,mi.elements[1]*=c,mi.elements[2]*=c,mi.elements[4]*=l,mi.elements[5]*=l,mi.elements[6]*=l,mi.elements[8]*=u,mi.elements[9]*=u,mi.elements[10]*=u,t.setFromRotationMatrix(mi),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=xn,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=xn,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},pi=new B,mi=new H,hi=new B(0,0,0),gi=new B(1,1,1),_i=new B,vi=new B,yi=new B,bi=new H,xi=new vr,Si=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(R(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-R(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(R(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-R(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(R(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-R(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:I(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return bi.makeRotationFromQuaternion(e),this.setFromRotationMatrix(bi,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return xi.setFromEuler(this),this.setFromQuaternion(xi,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Si.DEFAULT_ORDER=`XYZ`;var Ci=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},wi=0,Ti=new B,Ei=new vr,ea=new H,ta=new B,na=new B,ra=new B,ia=new vr,aa=new B(1,0,0),oa=new B(0,1,0),sa=new B(0,0,1),ca={type:`added`},la={type:`removed`},ua={type:`childadded`,child:null},da={type:`childremoved`,child:null},fa=!0,pa=!0,ma=class e extends ar{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:wi++}),this.uuid=ur(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new B,n=new Si,r=new vr,i=new B(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new H},normalMatrix:{value:new V}}),this.matrix=new H,this.matrixWorld=new H,this.matrixAutoUpdate=fa,this.matrixWorldAutoUpdate=pa,this.matrixWorldNeedsUpdate=!1,this.layers=new Ci,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ei.setFromAxisAngle(e,t),this.quaternion.multiply(Ei),this}rotateOnWorldAxis(e,t){return Ei.setFromAxisAngle(e,t),this.quaternion.premultiply(Ei),this}rotateX(e){return this.rotateOnAxis(aa,e)}rotateY(e){return this.rotateOnAxis(oa,e)}rotateZ(e){return this.rotateOnAxis(sa,e)}translateOnAxis(e,t){return Ti.copy(e).applyQuaternion(this.quaternion),this.position.add(Ti.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(aa,e)}translateY(e){return this.translateOnAxis(oa,e)}translateZ(e){return this.translateOnAxis(sa,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ea.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ta.copy(e):ta.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),na.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ea.lookAt(na,ta,this.up):ea.lookAt(ta,na,this.up),this.quaternion.setFromRotationMatrix(ea),r&&(ea.extractRotation(r.matrixWorld),Ei.setFromRotationMatrix(ea),this.quaternion.premultiply(Ei.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(L(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ca),ua.child=e,this.dispatchEvent(ua),ua.child=null):L(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(la),da.child=e,this.dispatchEvent(da),da.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ea.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ea.multiply(e.parent.matrixWorld)),e.applyMatrix4(ea),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ca),ua.child=e,this.dispatchEvent(ua),ua.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(na,e,ra),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(na,ia,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return nr(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),fa}static set DEFAULT_MATRIX_AUTO_UPDATE(e){nr(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),fa=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return nr(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),pa}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){nr(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),pa=e}};ma.DEFAULT_UP=new B(0,1,0);var ha=class extends ma{constructor(){super(),this.isGroup=!0,this.type=`Group`}},ga={type:`move`},_a=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ha,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ha,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ha,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ga)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ha;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},va={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},ya={h:0,s:0,l:0},ba={h:0,s:0,l:0};function xa(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var U=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=mn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,wr.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=wr.workingColorSpace){return this.r=e,this.g=t,this.b=n,wr.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=wr.workingColorSpace){if(e=dr(e,1),t=R(t,0,1),n=R(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=xa(i,r,e+1/3),this.g=xa(i,r,e),this.b=xa(i,r,e-1/3)}return wr.colorSpaceToWorking(this,r),this}setStyle(e,t=mn){function n(t){t!==void 0&&parseFloat(t)<1&&I(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:I(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);I(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=mn){let n=va[e.toLowerCase()];return n===void 0?I(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Tr(e.r),this.g=Tr(e.g),this.b=Tr(e.b),this}copyLinearToSRGB(e){return this.r=Er(e.r),this.g=Er(e.g),this.b=Er(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=mn){return wr.workingToColorSpace(Sa.copy(this),e),Math.round(R(Sa.r*255,0,255))*65536+Math.round(R(Sa.g*255,0,255))*256+Math.round(R(Sa.b*255,0,255))}getHexString(e=mn){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=wr.workingColorSpace){wr.workingToColorSpace(Sa.copy(this),t);let n=Sa.r,r=Sa.g,i=Sa.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=wr.workingColorSpace){return wr.workingToColorSpace(Sa.copy(this),t),e.r=Sa.r,e.g=Sa.g,e.b=Sa.b,e}getStyle(e=mn){wr.workingToColorSpace(Sa.copy(this),e);let t=Sa.r,n=Sa.g,r=Sa.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(ya),this.setHSL(ya.h+e,ya.s+t,ya.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ya),e.getHSL(ba),ya.s===0&&(ya.h=ba.h),ba.s===0&&(ba.h=ya.h);let n=fr(ya.h,ba.h,t),r=fr(ya.s,ba.s,t),i=fr(ya.l,ba.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Sa=new U;U.NAMES=va;var Ca=class extends ma{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Si,this.environmentIntensity=1,this.environmentRotation=new Si,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},wa=new B,Ta=new B,Ea=new B,eo=new B,to=new B,no=new B,ro=new B,io=new B,ao=new B,oo=new B,so=new ci,co=new ci,lo=new ci,uo=class e{constructor(e=new B,t=new B,n=new B){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),wa.subVectors(e,t),r.cross(wa);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){wa.subVectors(r,t),Ta.subVectors(n,t),Ea.subVectors(e,t);let a=wa.dot(wa),o=wa.dot(Ta),s=wa.dot(Ea),c=Ta.dot(Ta),l=Ta.dot(Ea),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,eo)!==null&&eo.x>=0&&eo.y>=0&&eo.x+eo.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,eo)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,eo.x),s.addScaledVector(a,eo.y),s.addScaledVector(o,eo.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return so.setScalar(0),co.setScalar(0),lo.setScalar(0),so.fromBufferAttribute(e,t),co.fromBufferAttribute(e,n),lo.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(so,i.x),a.addScaledVector(co,i.y),a.addScaledVector(lo,i.z),a}static isFrontFacing(e,t,n,r){return wa.subVectors(n,t),Ta.subVectors(e,t),wa.cross(Ta).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return wa.subVectors(this.c,this.b),Ta.subVectors(this.a,this.b),wa.cross(Ta).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;to.subVectors(r,n),no.subVectors(i,n),io.subVectors(e,n);let s=to.dot(io),c=no.dot(io);if(s<=0&&c<=0)return t.copy(n);ao.subVectors(e,r);let l=to.dot(ao),u=no.dot(ao);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(to,a);oo.subVectors(e,i);let f=to.dot(oo),p=no.dot(oo);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(no,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return ro.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(ro,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(to,a).addScaledVector(no,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},fo=class{constructor(e=new B(1/0,1/0,1/0),t=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(mo.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(mo.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=mo.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,mo):mo.fromBufferAttribute(r,t),mo.applyMatrix4(e.matrixWorld),this.expandByPoint(mo);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),ho.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),ho.copy(e.boundingBox)),ho.applyMatrix4(e.matrixWorld),this.union(ho)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,mo),mo.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(So),Co.subVectors(this.max,So),go.subVectors(e.a,So),_o.subVectors(e.b,So),vo.subVectors(e.c,So),!es(Eo,go,_o,vo,Co)))return!1;yo.subVectors(_o,go),bo.subVectors(vo,_o),xo.subVectors(go,vo);let t=[0,-yo.z,yo.y,0,-bo.z,bo.y,0,-xo.z,xo.y,yo.z,0,-yo.x,bo.z,0,-bo.x,xo.z,0,-xo.x,-yo.y,yo.x,0,-bo.y,bo.x,0,-xo.y,xo.x,0];return es(t,go,_o,vo,Co)?(wo.crossVectors(yo,bo),t=[wo.x,wo.y,wo.z],es(t,go,_o,vo,Co)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,mo).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(mo).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(po[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),po[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),po[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),po[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),po[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),po[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),po[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),po[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(po)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},po=[new B,new B,new B,new B,new B,new B,new B,new B],mo=new B,ho=new fo,go=new B,_o=new B,vo=new B,yo=new B,bo=new B,xo=new B,So=new B,Co=new B,wo=new B,To=new B,Eo=[1,0,0,0,1,0,0,0,1];function es(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){To.fromArray(e,a);let o=i.x*Math.abs(To.x)+i.y*Math.abs(To.y)+i.z*Math.abs(To.z),s=t.dot(To),c=n.dot(To),l=r.dot(To);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var ts=new B,ns=new z,rs=0,is=class extends ar{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:rs++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=yn,this.updateRanges=[],this.gpuType=le,this.version=0,this._normalizationScale=e===void 0?void 0:mr(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ns.fromBufferAttribute(this,t),ns.applyMatrix3(e),this.setXY(t,ns.x,ns.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)ts.fromBufferAttribute(this,t),ts.applyMatrix3(e),this.setXYZ(t,ts.x,ts.y,ts.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)ts.fromBufferAttribute(this,t),ts.applyMatrix4(e),this.setXYZ(t,ts.x,ts.y,ts.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ts.fromBufferAttribute(this,t),ts.applyNormalMatrix(e),this.setXYZ(t,ts.x,ts.y,ts.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ts.fromBufferAttribute(this,t),ts.transformDirection(e),this.setXYZ(t,ts.x,ts.y,ts.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?hr(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?gr(e,this.array):Math.round(e*t)}},as=class extends is{constructor(e,t,n){super(new Uint16Array(e),t,n)}},os=class extends is{constructor(e,t,n){super(new Uint32Array(e),t,n)}},W=class extends is{constructor(e,t,n){super(new Float32Array(e),t,n)}},ss=new fo,cs=new B,ls=new B,us=class{constructor(e=new B,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?ss.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;cs.subVectors(e,this.center);let t=cs.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(cs,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ls.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(cs.copy(e.center).add(ls)),this.expandByPoint(cs.copy(e.center).sub(ls))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ds=0,fs=new H,ps=new ma,ms=new B,hs=new fo,gs=new fo,_s=new B,vs=new B,ys=new B,G=class e extends ar{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ds++}),this.uuid=ur(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(Sn(e)?os:as)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new V().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return fs.makeRotationFromQuaternion(e),this.applyMatrix4(fs),this}rotateX(e){return fs.makeRotationX(e),this.applyMatrix4(fs),this}rotateY(e){return fs.makeRotationY(e),this.applyMatrix4(fs),this}rotateZ(e){return fs.makeRotationZ(e),this.applyMatrix4(fs),this}translate(e,t,n){return fs.makeTranslation(e,t,n),this.applyMatrix4(fs),this}scale(e,t,n){return fs.makeScale(e,t,n),this.applyMatrix4(fs),this}lookAt(e){return ps.lookAt(e),ps.updateMatrix(),this.applyMatrix4(ps.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ms).negate(),this.translate(ms.x,ms.y,ms.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new W(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&I(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new fo);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)L(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];hs.setFromBufferAttribute(n),this.morphTargetsRelative?(vs.addVectors(this.boundingBox.min,hs.min),ys.addVectors(this.boundingBox.max,hs.max),this.boundingBox.expandByPoint(vs),this.boundingBox.expandByPoint(ys)):(this.boundingBox.expandByPoint(hs.min),this.boundingBox.expandByPoint(hs.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&L(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new us);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)L(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new B,1/0);else if(e){let n=this.boundingSphere.center;if(hs.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];gs.setFromBufferAttribute(n),this.morphTargetsRelative?(vs.addVectors(hs.min,gs.min),ys.addVectors(hs.max,gs.max),hs.expandByPoint(vs),hs.expandByPoint(ys)):(hs.expandByPoint(gs.min),hs.expandByPoint(gs.max))}hs.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)_s.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(_s));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)_s.fromBufferAttribute(a,t),o&&(ms.fromBufferAttribute(e,t),_s.add(ms)),r=Math.max(r,n.distanceToSquared(_s))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&L(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){L(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new is(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new B,s[e]=new B;let l=new B,u=new B,d=new B,f=new z,p=new z,m=new z,h=new B,g=new B;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new B,b=new B,x=new B,S=new B;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new is(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new B,i=new B,a=new B,o=new B,s=new B,c=new B,l=new B,u=new B;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)_s.fromBufferAttribute(e,t),_s.normalize(),e.setXYZ(t,_s.x,_s.y,_s.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new is(a,r,i)}if(this.index===null)return I(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},bs=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=yn,this.updateRanges=[],this.version=0,this.uuid=ur()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=xs(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=xs(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function xs(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=ur()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var Ss=new B,Cs=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:mr(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Ss.fromBufferAttribute(this,t),Ss.applyMatrix4(e),this.setXYZ(t,Ss.x,Ss.y,Ss.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ss.fromBufferAttribute(this,t),Ss.applyNormalMatrix(e),this.setXYZ(t,Ss.x,Ss.y,Ss.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ss.fromBufferAttribute(this,t),Ss.transformDirection(e),this.setXYZ(t,Ss.x,Ss.y,Ss.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){er(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new is(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){er(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?hr(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?gr(e,this.data.array):Math.round(e*t)}},ws=new B,Ts=new B,Es=new V,ec=class{constructor(e=new B(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=ws.subVectors(n,t).cross(Ts.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(ws),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Es.getNormalMatrix(e),r=this.coplanarPoint(ws).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},tc=0,nc=class extends ar{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:tc++}),this.uuid=ur(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new U(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=vn,this.stencilZFail=vn,this.stencilZPass=vn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){I(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?I(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new U().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new ec().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new z().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new z().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},rc=class extends nc{constructor(e){super(),this.isSpriteMaterial=!0,this.type=`SpriteMaterial`,this.color=new U(0xffffff),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ic,ac=new B,oc=new B,sc=new B,cc=new z,lc=new z,uc=new H,dc=new B,fc=new B,pc=new B,mc=new z,hc=new z,gc=new z,_c=class extends ma{constructor(e=new rc){if(super(),this.isSprite=!0,this.type=`Sprite`,ic===void 0){ic=new G;let e=new bs(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);ic.setIndex([0,1,2,0,2,3]),ic.setAttribute(`position`,new Cs(e,3,0,!1)),ic.setAttribute(`uv`,new Cs(e,2,3,!1))}this.geometry=ic,this.material=e,this.center=new z(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&L(`Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),oc.setFromMatrixScale(this.matrixWorld),uc.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),sc.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&oc.multiplyScalar(-sc.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;vc(dc.set(-.5,-.5,0),sc,a,oc,r,i),vc(fc.set(.5,-.5,0),sc,a,oc,r,i),vc(pc.set(.5,.5,0),sc,a,oc,r,i),mc.set(0,0),hc.set(1,0),gc.set(1,1);let o=e.ray.intersectTriangle(dc,fc,pc,!1,ac);if(o===null&&(vc(fc.set(-.5,.5,0),sc,a,oc,r,i),hc.set(0,1),(o=e.ray.intersectTriangle(dc,pc,fc,!1,ac))===null))return;let s=e.ray.origin.distanceTo(ac);s<e.near||s>e.far||t.push({distance:s,point:ac.clone(),uv:uo.getInterpolation(ac,dc,fc,pc,mc,hc,gc,new z),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function vc(e,t,n,r,i,a){cc.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?lc.copy(cc):(lc.x=a*cc.x-i*cc.y,lc.y=i*cc.x+a*cc.y),e.copy(t),e.x+=lc.x,e.y+=lc.y,e.applyMatrix4(uc)}var yc=new B,bc=new B,xc=new B,Sc=new B,Cc=class{constructor(e=new B,t=new B(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,yc)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=yc.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(yc.copy(this.origin).addScaledVector(this.direction,t),yc.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){bc.copy(e).add(t).multiplyScalar(.5),xc.copy(t).sub(e).normalize(),Sc.copy(this.origin).sub(bc);let i=e.distanceTo(t)*.5,a=-this.direction.dot(xc),o=Sc.dot(this.direction),s=-Sc.dot(xc),c=Sc.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(bc).addScaledVector(xc,d),f}intersectSphere(e,t){if(e.radius<0)return null;yc.subVectors(e.center,this.origin);let n=yc.dot(this.direction),r=yc.dot(yc)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,yc)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,ee,M;if(y>=b&&y>=x?(w=s,D=u,A=p,M=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,ee=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,ee=_)):b>=x?(w=c,D=d,A=m,M=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,ee=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,ee=v)):(w=l,D=f,A=h,M=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,ee=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,ee=g)),w===0)return null;let te=S/w,ne=C/w,re=1/w,ie=T-te*D,ae=E-ne*D,oe=O-te*A,se=k-ne*A,ce=j-te*M,le=ee-ne*M,ue=ce*se-le*oe,de=ie*le-ae*ce,fe=oe*ae-se*ie;if(r){if(ue<0||de<0||fe<0)return null}else if((ue<0||de<0||fe<0)&&(ue>0||de>0||fe>0))return null;let pe=ue+de+fe;if(pe===0)return null;let me=re*(ue*D+de*A+fe*M);return(pe>0?me<0:me>0)?null:this.at(me/pe,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},wc=class extends nc{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new U(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Si,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Tc=new H,Ec=new Cc,el=new us,tl=new B,nl=new B,rl=new B,il=new B,al=new B,ol=new B,sl=new B,cl=new z,ll=new z,ul=new z,dl=new ci,fl=new ci,pl=new B,ml=new B,K=class extends ma{constructor(e=new G,t=new wc){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){fl.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(dl.fromBufferAttribute(a[e],t),o?fl.addScaledVector(dl,r):fl.addScaledVector(dl.sub(n),r))}n.add(fl)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),el.copy(n.boundingSphere),el.applyMatrix4(i),Ec.copy(e.ray).recast(e.near),el.containsPoint(Ec.origin)===!1&&(Ec.intersectSphere(el,tl)===null||Ec.origin.distanceToSquared(tl)>(e.far-e.near)**2)||(Tc.copy(i).invert(),Ec.copy(e.ray).applyMatrix4(Tc),(n.boundingBox===null||Ec.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,Ec)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=gl(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=gl(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=gl(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=gl(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function hl(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;ml.copy(s),ml.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(ml);return c<n.near||c>n.far?null:{distance:c,point:ml.clone(),object:e}}function gl(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,nl),e.getVertexAttribute(`position`,c,rl),e.getVertexAttribute(`position`,l,il);let u=hl(e,t,n,r,nl,rl,il,pl);if(u){let t=new B;uo.getBarycoord(pl,nl,rl,il,t),i&&(e.getVertexAttribute(`uv`,s,cl),e.getVertexAttribute(`uv`,c,ll),e.getVertexAttribute(`uv`,l,ul),u.uv=new z().addScaledVector(cl,t.x).addScaledVector(ll,t.y).addScaledVector(ul,t.z)),a&&(e.getVertexAttribute(`uv1`,s,cl),e.getVertexAttribute(`uv1`,c,ll),e.getVertexAttribute(`uv1`,l,ul),u.uv1=new z().addScaledVector(cl,t.x).addScaledVector(ll,t.y).addScaledVector(ul,t.z)),o&&(e.getVertexAttribute(`normal`,s,al),e.getVertexAttribute(`normal`,c,ol),e.getVertexAttribute(`normal`,l,sl),u.normal=new B().addScaledVector(al,t.x).addScaledVector(ol,t.y).addScaledVector(sl,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new B,materialIndex:0};uo.getNormal(nl,rl,il,n.normal),u.face=n,u.barycoord=t}return u}var _l=class extends si{constructor(e=null,t=1,n=1,r,i,a,o,s,c=A,l=A,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},vl=class extends is{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},yl=new H,bl=new H,xl=[],Sl=new fo,Cl=new H,wl=new K,Tl=new us,El=class extends K{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new vl(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,Cl)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new fo),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,yl),Sl.copy(e.boundingBox).applyMatrix4(yl),this.boundingBox.union(Sl)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new us),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,yl),Tl.copy(e.boundingSphere).applyMatrix4(yl),this.boundingSphere.union(Tl)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(wl.geometry=this.geometry,wl.material=this.material,wl.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Tl.copy(this.boundingSphere),Tl.applyMatrix4(n),e.ray.intersectsSphere(Tl)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,yl),bl.multiplyMatrices(n,yl),wl.matrixWorld=bl,wl.raycast(e,xl);for(let e=0,n=xl.length;e<n;e++){let n=xl[e];n.instanceId=i,n.object=this,t.push(n)}xl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new vl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new _l(new Float32Array(r*this.count),r,this.count,xe,le));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},eu=new us,tu=new z(.5,.5),nu=new B,ru=class{constructor(e=new ec,t=new ec,n=new ec,r=new ec,i=new ec,a=new ec){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=xn,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),eu.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),eu.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(eu)}intersectsSprite(e){return eu.center.set(0,0,0),eu.radius=.7071067811865476+tu.distanceTo(e.center),eu.applyMatrix4(e.matrixWorld),this.intersectsSphere(eu)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(nu.x=r.normal.x>0?e.max.x:e.min.x,nu.y=r.normal.y>0?e.max.y:e.min.y,nu.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(nu)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},iu=new H,au=class e{constructor(){this.coordinateSystem=xn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];iu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new ru),n[e].setFromProjectionMatrix(iu,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new ru),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},ou=class extends nc{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new U(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},su=new H,cu=new Cc,lu=new us,uu=new B,du=class extends ma{constructor(e=new G,t=new ou){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),lu.copy(n.boundingSphere),lu.applyMatrix4(r),lu.radius+=i,e.ray.intersectsSphere(lu)===!1)return;su.copy(r).invert(),cu.copy(e.ray).applyMatrix4(su);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);uu.fromBufferAttribute(l,n),fu(uu,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)uu.fromBufferAttribute(l,a),fu(uu,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function fu(e,t,n,r,i,a,o){let s=cu.distanceSqToPoint(e);if(s<n){let n=new B;cu.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var pu=class extends si{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},mu=class extends si{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},hu=class extends si{constructor(e,t,n=ce,r,i,a,o=A,s=A,c,l=ye,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ri(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},gu=class extends hu{constructor(e,t=ce,n=301,r,i,a=A,o=A,s,c=ye){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},_u=class extends si{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},vu=class e extends G{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new W(c,3)),this.setAttribute(`normal`,new W(l,3)),this.setAttribute(`uv`,new W(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new B;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},yu=class e extends G{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new B,l=new z;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new W(a,3)),this.setAttribute(`normal`,new W(o,3)),this.setAttribute(`uv`,new W(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},q=class e extends G{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new B,_=new B,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new W(u,3)),this.setAttribute(`normal`,new W(d,3)),this.setAttribute(`uv`,new W(f,2));function _(n){let i=p,a=new z,m=new B,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},bu=class e extends G{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new B,r=new B,i=new B;for(let a=0;a<t.length;a+=3)l(t[a+0],n),l(t[a+1],r),l(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new B;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new B;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=f(e)/2/Math.PI+.5,r=p(e)/Math.PI+.5;a.push(n,1-r)}u(),s()}(),this.setAttribute(`position`,new W(i,3)),this.setAttribute(`normal`,new W(i.slice(),3)),this.setAttribute(`uv`,new W(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(c(a[e][n+1]),c(a[e+1][n]),c(a[e][n])):(c(a[e][n+1]),c(a[e+1][n+1]),c(a[e+1][n]))}}function s(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function c(e){i.push(e.x,e.y,e.z)}function l(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function u(){let e=new B,t=new B,n=new B,r=new B,o=new z,s=new z,c=new z;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=f(r);d(o,u+0,e,p),d(s,u+2,t,p),d(c,u+4,n,p)}}function d(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function f(e){return Math.atan2(e.z,-e.x)}function p(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},xu=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){I(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new z:new B);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new B,r=[],i=[],a=[],o=new B,s=new H;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new B)}i[0]=new B,a[0]=new B;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(R(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(R(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Su=class extends xu{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new z){let n=t,r=Math.PI*2,i=this.aEndAngle-this.aStartAngle,a=Math.abs(i)<2**-52;for(;i<0;)i+=r;for(;i>r;)i-=r;i<2**-52&&(i=a?0:r),this.aClockwise===!0&&!a&&(i===r?i=-r:i-=r);let o=this.aStartAngle+e*i,s=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=s-this.aX,r=c-this.aY;s=n*e-r*t+this.aX,c=n*t+r*e+this.aY}return n.set(s,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Cu=class extends Su{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function wu(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var Tu=new B,Eu=new B,ed=new wu,td=new wu,nd=new wu,rd=class extends xu{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new B){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o,c,l;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1),this.closed||o>0?c=r[(o-1)%i]:(Eu.subVectors(r[0],r[1]).add(r[0]),c=Eu);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(Tu.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=Tu),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),ed.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),td.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),nd.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(ed.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),td.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),nd.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(ed.calc(s),td.calc(s),nd.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new B().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function id(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function ad(e,t,n,r){return function(e,t){let n=1-e;return n*n*t}(e,t)+function(e,t){return 2*(1-e)*e*t}(e,n)+function(e,t){return e*e*t}(e,r)}function od(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+function(e,t){return 3*(1-e)*e*e*t}(e,r)+function(e,t){return e*e*e*t}(e,i)}var sd=class extends xu{constructor(e=new z,t=new z,n=new z,r=new z){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new z){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(od(e,r.x,i.x,a.x,o.x),od(e,r.y,i.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},cd=class extends xu{constructor(e=new B,t=new B,n=new B,r=new B){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new B){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(od(e,r.x,i.x,a.x,o.x),od(e,r.y,i.y,a.y,o.y),od(e,r.z,i.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ld=class extends xu{constructor(e=new z,t=new z){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new z){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new z){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ud=class extends xu{constructor(e=new B,t=new B){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new B){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new B){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},dd=class extends xu{constructor(e=new z,t=new z,n=new z){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new z){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(ad(e,r.x,i.x,a.x),ad(e,r.y,i.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},fd=class extends xu{constructor(e=new B,t=new B,n=new B){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new B){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(ad(e,r.x,i.x,a.x),ad(e,r.y,i.y,a.y),ad(e,r.z,i.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},pd=class extends xu{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new z){let n=t,r=this.points,i=(r.length-1)*e,a=Math.floor(i),o=i-a,s=r[a===0?a:a-1],c=r[a],l=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(id(o,s.x,c.x,l.x,u.x),id(o,s.y,c.y,l.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new z().fromArray(n))}return this}},md=Object.freeze({__proto__:null,ArcCurve:Cu,CatmullRomCurve3:rd,CubicBezierCurve:sd,CubicBezierCurve3:cd,EllipseCurve:Su,LineCurve:ld,LineCurve3:ud,QuadraticBezierCurve:dd,QuadraticBezierCurve3:fd,SplineCurve:pd}),hd=class extends xu{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new md[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new md[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},gd=class extends hd{constructor(e){super(),this.type=`Path`,this.currentPoint=new z,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new ld(this.currentPoint.clone(),new z(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new dd(this.currentPoint.clone(),new z(e,t),new z(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new sd(this.currentPoint.clone(),new z(e,t),new z(n,r),new z(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new pd([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new Su(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},_d=class extends gd{constructor(e){super(e),this.uuid=ur(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new gd().fromJSON(n))}return this}};function vd(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=yd(e,0,i,n,!0),o=[],s,c,l;if(!a||a.next===a.prev)return o;if(r&&(a=Ed(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return xd(a,o,n,s,c,l,0),o}function yd(e,t,n,r,i){let a;if(i===wf(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=xf(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=xf(i/r|0,e[i],e[i+1],a);return a&&pf(a,a.next)&&(Sf(a),a=a.next),a}function bd(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(pf(n,n.next)||ff(n.prev,n,n.next)===0)){if(Sf(n),(n=t=n.prev)===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function xd(e,t,n,r,i,a,o){if(!e)return;!o&&a&&af(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?Cd(e,r,i,a):Sd(e))t.push(c.i,e.i,l.i),Sf(e),e=l.next,s=l.next;else if((e=l)===s){o?o===1?(e=wd(bd(e),t),xd(e,t,n,r,i,a,2)):o===2&&Td(e,t,n,r,i,a):xd(bd(e),t,n,r,i,a,1);break}}}function Sd(e){let t=e.prev,n=e,r=e.next;if(ff(t,n,r)>=0)return!1;let i=t.x,a=n.x,o=r.x,s=t.y,c=n.y,l=r.y,u=Math.min(i,a,o),d=Math.min(s,c,l),f=Math.max(i,a,o),p=Math.max(s,c,l),m=r.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=d&&m.y<=p&&uf(i,s,a,c,o,l,m.x,m.y)&&ff(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Cd(e,t,n,r){let i=e.prev,a=e,o=e.next;if(ff(i,a,o)>=0)return!1;let s=i.x,c=a.x,l=o.x,u=i.y,d=a.y,f=o.y,p=Math.min(s,c,l),m=Math.min(u,d,f),h=Math.max(s,c,l),g=Math.max(u,d,f),_=sf(p,m,t,n,r),v=sf(h,g,t,n,r),y=e.prevZ,b=e.nextZ;for(;y&&y.z>=_&&b&&b.z<=v;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&uf(s,u,c,d,l,f,y.x,y.y)&&ff(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&uf(s,u,c,d,l,f,b.x,b.y)&&ff(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=_;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&uf(s,u,c,d,l,f,y.x,y.y)&&ff(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&uf(s,u,c,d,l,f,b.x,b.y)&&ff(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function wd(e,t){let n=e;do{let r=n.prev,i=n.next.next;!pf(r,i)&&mf(r,n,n.next,i)&&vf(r,i)&&vf(i,r)&&(t.push(r.i,n.i,i.i),Sf(n),Sf(n.next),n=e=i),n=n.next}while(n!==e);return bd(n)}function Td(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&df(o,e)){let s=bf(o,e);o=bd(o,o.next),s=bd(s,s.next),xd(o,t,n,r,i,a,0),xd(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function Ed(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=yd(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(cf(o))}i.sort(ef);for(let e=0;e<i.length;e++)n=tf(i[e],n);return n}function ef(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y)===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)),n}function tf(e,t){let n=nf(e,t);if(!n)return t;let r=bf(n,e);return bd(r,r.next),bd(n,n.next)}function nf(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(pf(e,n))return n;do{if(pf(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&lf(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);vf(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&rf(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}function rf(e,t){return ff(e.prev,e,t.prev)<0&&ff(t.next,e,e.next)<0}function af(e,t,n,r){let i=e;do i.z===0&&(i.z=sf(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,of(i)}function of(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}function sf(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function cf(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function lf(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function uf(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&lf(e,t,n,r,i,a,o,s)}function df(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!_f(e,t)&&(vf(e,t)&&vf(t,e)&&yf(e,t)&&(ff(e.prev,e,t.prev)||ff(e,t.prev,t))||pf(e,t)&&ff(e.prev,e,e.next)>0&&ff(t.prev,t,t.next)>0)}function ff(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function pf(e,t){return e.x===t.x&&e.y===t.y}function mf(e,t,n,r){let i=gf(ff(e,t,n)),a=gf(ff(e,t,r)),o=gf(ff(n,r,e)),s=gf(ff(n,r,t));return!!(i!==a&&o!==s||i===0&&hf(e,n,t)||a===0&&hf(e,r,t)||o===0&&hf(n,e,r)||s===0&&hf(n,t,r))}function hf(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function gf(e){return e>0?1:e<0?-1:0}function _f(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&mf(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function vf(e,t){return ff(e.prev,e,e.next)<0?ff(e,t,e.next)>=0&&ff(e,e.prev,t)>=0:ff(e,t,e.prev)<0||ff(e,e.next,t)<0}function yf(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}function bf(e,t){let n=Cf(e.i,e.x,e.y),r=Cf(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function xf(e,t,n,r){let i=Cf(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function Sf(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function Cf(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function wf(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}var Tf=class{static triangulate(e,t,n=2){return vd(e,t,n)}},Ef=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];ep(e),tp(n,e);let a=e.length;t.forEach(ep);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,tp(n,t[e]);let o=Tf.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function ep(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function tp(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var np=class e extends G{constructor(e=new _d([new z(.5,.5),new z(-.5,.5),new z(-.5,-.5),new z(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++)a(e[t]);this.setAttribute(`position`,new W(r,3)),this.setAttribute(`uv`,new W(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?rp:t.UVGenerator,g,_=!1,v,y,b,x;if(m){g=m.getSpacedPoints(s),_=!0,l=!1;let e=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(s,e),y=new B,b=new B,x=new B}l||(f=d=u=p=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;Ef.isClockWise(C)||(C=C.reverse());for(let e=0,t=w.length;e<t;e++){let t=w[e];Ef.isClockWise(t)&&(w[e]=t.reverse())}function T(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));s<=10000000000000001e-36*c*c?(e.splice(r,1),n--):t=i}}T(C),w.forEach(T);let E=w.length,D=C;for(let e=0;e<E;e++){let t=w[e];C=C.concat(t)}function O(e,t,n){return t||L(`ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let k=C.length;function A(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new z(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new z(r/a,i/a)}let j=[];for(let e=0,t=D.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),j[e]=A(D[e],D[n],D[r]);let ee=[],M,te=j.concat();for(let e=0,t=E;e<t;e++){let t=w[e];M=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),M[e]=A(t[e],t[r],t[i]);ee.push(M),te=te.concat(M)}let ne;if(p===0)ne=Ef.triangulateShape(D,w);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=D.length;t<n;t++){let n=O(D[t],j[t],a);oe(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=E;e<n;e++){let n=w[e];M=ee[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=O(n[e],M[e],a);oe(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}ne=Ef.triangulateShape(e,t)}let re=ne.length,ie=d+f;for(let e=0;e<k;e++){let t=l?O(C[e],te[e],ie):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),oe(x.x,x.y,x.z)):oe(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<k;t++){let n=l?O(C[t],te[t],ie):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),oe(x.x,x.y,x.z)):oe(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=D.length;e<t;e++){let t=O(D[e],j[e],r);oe(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];M=ee[e];for(let e=0,i=t.length;e<i;e++){let i=O(t[e],M[e],r);_?oe(i.x,i.y+g[s-1].y,g[s-1].x+n):oe(i.x,i.y,c+n)}}}(function(){let e=r.length/3;if(l){let e=0,t=k*e;for(let e=0;e<re;e++){let n=ne[e];se(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=k*e;for(let e=0;e<re;e++){let n=ne[e];se(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<re;e++){let t=ne[e];se(t[2],t[1],t[0])}for(let e=0;e<re;e++){let t=ne[e];se(t[0]+k*s,t[1]+k*s,t[2]+k*s)}}n.addGroup(e,r.length/3-e,0)})(),function(){let e=r.length/3,t=0;ae(D,t),t+=D.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];ae(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}();function ae(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=k*e,a=k*(e+1);ce(t+r+n,t+i+n,t+i+a,t+r+a)}}}function oe(e,t,n){a.push(e),a.push(t),a.push(n)}function se(e,t,i){le(e),le(t),le(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);ue(o[0]),ue(o[1]),ue(o[2])}function ce(e,t,i,a){le(e),le(t),le(a),le(t),le(i),le(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);ue(s[0]),ue(s[1]),ue(s[3]),ue(s[1]),ue(s[2]),ue(s[3])}function le(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function ue(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return ip(this.parameters.shapes,this.parameters.options,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new md[i.type]().fromJSON(i)),new e(r,t.options)}},rp={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new z(a,o),new z(s,c),new z(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new z(o,1-c),new z(l,1-d),new z(f,1-m),new z(h,1-_)]:[new z(s,1-c),new z(u,1-d),new z(p,1-m),new z(g,1-_)]}};function ip(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}var ap=class e extends bu{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},op=class e extends G{constructor(e=[new z(0,-.5),new z(.5,0),new z(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=R(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new B,d=new z,f=new B,p=new B,m=new B,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:m.normalize(),s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r,o=r+e.length,s=r+e.length+1,c=r+1;i.push(a,o,c),i.push(s,c,o)}this.setIndex(i),this.setAttribute(`position`,new W(a,3)),this.setAttribute(`uv`,new W(o,2)),this.setAttribute(`normal`,new W(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},sp=class e extends G{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new W(p,3)),this.setAttribute(`normal`,new W(m,3)),this.setAttribute(`uv`,new W(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},cp=class e extends G{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new B,d=new B,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new W(p,3)),this.setAttribute(`normal`,new W(m,3)),this.setAttribute(`uv`,new W(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},lp=class e extends bu{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type=`TetrahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},up=class e extends G{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new B,f=new B,p=new B;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new W(c,3)),this.setAttribute(`normal`,new W(l,3)),this.setAttribute(`uv`,new W(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},dp=class e extends G{constructor(e=new fd(new B(-1,-1,0),new B(-1,1,0),new B(1,1,0)),t=64,n=1,r=8,i=!1){super(),this.type=`TubeGeometry`,this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:i};let a=e.computeFrenetFrames(t,i);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new B,s=new B,c=new z,l=new B,u=[],d=[],f=[],p=[];(function(){for(let e=0;e<t;e++)m(e);m(i===!1?t:0),function(){for(let e=0;e<=t;e++)for(let n=0;n<=r;n++)c.x=e/t,c.y=n/r,f.push(c.x,c.y)}(),h()})(),this.setIndex(p),this.setAttribute(`position`,new W(u,3)),this.setAttribute(`normal`,new W(d,3)),this.setAttribute(`uv`,new W(f,2));function m(i){l=e.getPointAt(i/t,l);let c=a.normals[i],f=a.binormals[i];for(let e=0;e<=r;e++){let t=e/r*Math.PI*2,i=Math.sin(t),a=-Math.cos(t);s.x=a*c.x+i*f.x,s.y=a*c.y+i*f.y,s.z=a*c.z+i*f.z,s.normalize(),d.push(s.x,s.y,s.z),o.x=l.x+n*s.x,o.y=l.y+n*s.y,o.z=l.z+n*s.z,u.push(o.x,o.y,o.z)}}function h(){for(let e=1;e<=t;e++)for(let t=1;t<=r;t++){let n=(r+1)*(e-1)+(t-1),i=(r+1)*e+(t-1),a=(r+1)*e+t,o=(r+1)*(e-1)+t;p.push(n,i,o),p.push(i,a,o)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(t){return new e(new md[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function fp(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(mp(i))i.isRenderTargetTexture?(I(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(mp(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function pp(e){let t={};for(let n=0;n<e.length;n++){let r=fp(e[n]);for(let e in r)t[e]=r[e]}return t}function mp(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function hp(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function gp(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:wr.workingColorSpace}var _p={clone:fp,merge:pp},vp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,yp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,bp=class extends nc{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=vp,this.fragmentShader=yp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=fp(e.uniforms),this.uniformsGroups=hp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new U().setHex(r.value);break;case`v2`:this.uniforms[n].value=new z().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new B().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new ci().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new V().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new H().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},xp=class extends bp{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},Sp=class extends nc{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new U(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new U(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new z(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Si,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Cp=class extends Sp{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:``,PHYSICAL:``},this.type=`MeshPhysicalMaterial`,this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new z(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new U(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new U(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new U(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return R(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return nr(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){nr(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:``,PHYSICAL:``},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},wp=class extends nc{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:``},this.type=`MeshToonMaterial`,this.color=new U(0xffffff),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new U(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new z(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Tp=class extends nc{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=pn,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ep=class extends nc{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function em(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function tm(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var nm=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},rm=class extends nm{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:un,endingEnd:un}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case dn:i=e,o=2*t-n;break;case fn:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case dn:a=e,s=2*n-t;break;case fn:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},im=class extends nm{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},am=class extends nm{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},om=class extends nm{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=lm(n,t,g,y,r);i[p]=sm(x,o,_,b,m)}return i}};function sm(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function cm(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function lm(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=sm(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=cm(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var um=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=em(t,this.TimeBufferType),this.values=em(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:em(e.times,Array),values:em(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),tm(e.settings)&&(n.settings={inTangents:em(e.settings.inTangents,Array),outTangents:em(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new am(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new im(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new rm(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new om(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case on:t=this.InterpolantFactoryMethodDiscrete;break;case sn:t=this.InterpolantFactoryMethodLinear;break;case cn:t=this.InterpolantFactoryMethodSmooth;break;case ln:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return I(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return on;case this.InterpolantFactoryMethodLinear:return sn;case this.InterpolantFactoryMethodSmooth:return cn;case this.InterpolantFactoryMethodBezier:return ln}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;tm(this.settings)&&(dm(this.settings.inTangents,e),dm(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;tm(this.settings)&&(fm(this.settings.inTangents,e),fm(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(L(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(L(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){L(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){L(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&Cn(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){L(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===cn,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,tm(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function dm(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function fm(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}um.prototype.ValueTypeName=``,um.prototype.TimeBufferType=Float32Array,um.prototype.ValueBufferType=Float32Array,um.prototype.DefaultInterpolation=sn;var pm=class extends um{constructor(e,t,n){super(e,t,n)}};pm.prototype.ValueTypeName=`bool`,pm.prototype.ValueBufferType=Array,pm.prototype.DefaultInterpolation=on,pm.prototype.InterpolantFactoryMethodLinear=void 0,pm.prototype.InterpolantFactoryMethodSmooth=void 0;var mm=class extends um{constructor(e,t,n,r){super(e,t,n,r)}};mm.prototype.ValueTypeName=`color`;var hm=class extends um{constructor(e,t,n,r){super(e,t,n,r)}};hm.prototype.ValueTypeName=`number`;var gm=class extends nm{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)vr.slerpFlat(i,0,a,c-o,a,c,s);return i}},_m=class extends um{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new gm(this.times,this.values,this.getValueSize(),e)}};_m.prototype.ValueTypeName=`quaternion`,_m.prototype.InterpolantFactoryMethodSmooth=void 0;var vm=class extends um{constructor(e,t,n){super(e,t,n)}};vm.prototype.ValueTypeName=`string`,vm.prototype.ValueBufferType=Array,vm.prototype.DefaultInterpolation=on,vm.prototype.InterpolantFactoryMethodLinear=void 0,vm.prototype.InterpolantFactoryMethodSmooth=void 0;var ym=class extends um{constructor(e,t,n,r){super(e,t,n,r)}};ym.prototype.ValueTypeName=`vector`;var bm=class extends ma{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new U(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},xm=class extends bm{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(ma.DEFAULT_UP),this.updateMatrix(),this.groundColor=new U(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Sm=new H,Cm=new B,wm=new B,Tm=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new z(512,512),this.mapType=re,this.map=null,this.mapPass=null,this.matrix=new H,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ru,this._frameExtents=new z(1,1),this._viewportCount=1,this._viewports=[new ci(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Cm.setFromMatrixPosition(e.matrixWorld),t.position.copy(Cm),wm.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(wm),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){Sm.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Sm,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Sm)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Em=new B,eh=new vr,th=new B,nh=class extends ma{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new H,this.projectionMatrix=new H,this.projectionMatrixInverse=new H,this.coordinateSystem=xn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Em,eh,th),th.x===1&&th.y===1&&th.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Em,eh,th.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Em,eh,th),th.x===1&&th.y===1&&th.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Em,eh,th.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},rh=new B,ih=new z,ah=new z,oh=class extends nh{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=lr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(cr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return lr*2*Math.atan(Math.tan(cr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){rh.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(rh.x,rh.y).multiplyScalar(-e/rh.z),rh.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(rh.x,rh.y).multiplyScalar(-e/rh.z)}getViewSize(e,t){return this.getViewBounds(e,ih,ah),t.subVectors(ah,ih)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(cr*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},sh=class extends nh{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ch=class extends Tm{constructor(){super(new sh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},lh=class extends bm{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(ma.DEFAULT_UP),this.updateMatrix(),this.target=new ma,this.shadow=new ch}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},uh=class extends G{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},dh=class extends bs{constructor(e,t,n=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){let t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){let t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}},fh=-90,ph=1,mh=class extends ma{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new oh(fh,ph,e,t);r.layers=this.layers,this.add(r);let i=new oh(fh,ph,e,t);i.layers=this.layers,this.add(i);let a=new oh(fh,ph,e,t);a.layers=this.layers,this.add(a);let o=new oh(fh,ph,e,t);o.layers=this.layers,this.add(o);let s=new oh(fh,ph,e,t);s.layers=this.layers,this.add(s);let c=new oh(fh,ph,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},hh=class extends oh{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},gh=RegExp(`[\\[\\]\\.:\\/]`,`g`),_h=`[^\\[\\]\\.:\\/]`,vh=`((?:WC+[\\/:])*)`.replace(`WC`,_h),yh=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,_h),bh=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,_h),xh=RegExp(`^`+vh+`([^\\[\\]:\\/]+)?`+yh+bh+`$`),Sh=[`material`,`materials`,`bones`,`map`],Ch=[`__proto__`,`constructor`,`prototype`],wh=class{constructor(e,t,n){let r=n||Th.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Th=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(gh,``)}static parseTrackName(e){let t=xh.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);Sh.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){I(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(Ch.includes(r)||Ch.includes(n.objectIndex)||Ch.includes(i)||Ch.includes(a)){L(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){L(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){L(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){L(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){L(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){L(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){L(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){L(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){L(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){L(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){L(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){L(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Th.Composite=wh,Th.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Th.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Th.prototype.GetterByBindingType=[Th.prototype._getValue_direct,Th.prototype._getValue_array,Th.prototype._getValue_arrayElement,Th.prototype._getValue_toArray],Th.prototype.SetterByBindingTypeAndVersioning=[[Th.prototype._setValue_direct,Th.prototype._setValue_direct_setNeedsUpdate,Th.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Th.prototype._setValue_array,Th.prototype._setValue_array_setNeedsUpdate,Th.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Th.prototype._setValue_arrayElement,Th.prototype._setValue_arrayElement_setNeedsUpdate,Th.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Th.prototype._setValue_fromArray,Th.prototype._setValue_fromArray_setNeedsUpdate,Th.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Eh=new H,eg=class{constructor(e,t,n=0,r=1/0){this.ray=new Cc(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new Ci,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):L(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return Eh.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Eh),this}intersectObject(e,t=!0,n=[]){return ng(e,this,n,t),n.sort(tg),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)ng(e[r],this,n,t);return n.sort(tg),n}};function tg(e,t){return e.distance-t.distance}function ng(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)ng(r[e],t,n,!0)}}(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}});var rg=function(){let e=new ArrayBuffer(4),t=new Float32Array(e),n=new Uint32Array(e),r=new Uint32Array(512),i=new Uint32Array(512);for(let e=0;e<256;++e){let t=e-127;t<-27?(r[e]=0,r[e|256]=32768,i[e]=24,i[e|256]=24):t<-14?(r[e]=1024>>-t-14,r[e|256]=1024>>-t-14|32768,i[e]=-t-1,i[e|256]=-t-1):t<=15?(r[e]=t+15<<10,r[e|256]=t+15<<10|32768,i[e]=13,i[e|256]=13):t<128?(r[e]=31744,r[e|256]=64512,i[e]=24,i[e|256]=24):(r[e]=31744,r[e|256]=64512,i[e]=13,i[e|256]=13)}let a=new Uint32Array(2048),o=new Uint32Array(64),s=new Uint32Array(64);for(let e=1;e<1024;++e){let t=e<<13,n=0;for(;!(t&8388608);)t<<=1,n-=8388608;t&=-8388609,n+=947912704,a[e]=t|n}for(let e=1024;e<2048;++e)a[e]=939524096+(e-1024<<13);for(let e=1;e<31;++e)o[e]=e<<23;o[31]=0x47800000,o[32]=0x80000000;for(let e=33;e<63;++e)o[e]=0x80000000+(e-32<<23);o[63]=0xc7800000;for(let e=1;e<64;++e)e!==32&&(s[e]=1024);return{floatView:t,uint32View:n,baseTable:r,shiftTable:i,mantissaTable:a,exponentTable:o,offsetTable:s}}();function ig(e){Math.abs(e)>65504&&I(`DataUtils.toHalfFloat(): Value out of range.`),e=R(e,-65504,65504),rg.floatView[0]=e;let t=rg.uint32View[0],n=t>>23&511;return rg.baseTable[n]+((t&8388607)>>rg.shiftTable[n])}function ag(e){let t=e>>10;return rg.uint32View[0]=rg.mantissaTable[rg.offsetTable[t]+(e&1023)]+rg.exponentTable[t],rg.floatView[0]}var og=class{static toHalfFloat(e){return ig(e)}static fromHalfFloat(e){return ag(e)}};function sg(e,t,n,r){let i=cg(r);switch(n){case ge:return e*t;case xe:case Se:return e*t/i.components*i.byteLength;case Ce:case we:return e*t*2/i.components*i.byteLength;case _e:return e*t*3/i.components*i.byteLength;case ve:case Te:return e*t*4/i.components*i.byteLength;case Ee:case et:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case tt:case nt:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case it:case ot:return Math.max(e,16)*Math.max(t,8)/4;case rt:case at:return Math.max(e,8)*Math.max(t,8)/2;case st:case ct:case N:case ut:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case lt:case dt:case ft:case P:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case pt:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case F:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case mt:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case ht:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case gt:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case _t:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case vt:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case yt:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case bt:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case xt:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case St:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Ct:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case wt:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Tt:case Et:case en:return Math.ceil(e/4)*Math.ceil(t/4)*16;case tn:case nn:return Math.ceil(e/4)*Math.ceil(t/4)*8;case rn:case an:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function cg(e){switch(e){case re:case ie:return{byteLength:1,components:1};case oe:case ae:case ue:return{byteLength:2,components:1};case de:case fe:return{byteLength:2,components:4};case ce:case se:case le:return{byteLength:4,components:1};case me:case he:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?I(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function lg(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function ug(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let a=n.array,o=n.updateRanges;if(e.bindBuffer(r,t),o.length===0)e.bufferSubData(r,0,a);else{o.sort(i);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(r,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}}}var J={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},dg=class extends ui{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new pu(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new vu(5,5,5),i=new bp({name:`CubemapFromEquirect`,uniforms:fp(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new K(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=M),new mh(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},fg=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new mh(1,10,null),this._boxMesh=new K(new vu(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=gg(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=hg(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=gg(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=hg(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function pg(e,t,n){return new dg(e,{minFilter:ne,generateMipmaps:t,type:ue,colorSpace:hn,depthBuffer:n})}function mg(e,t,n){return new bp({name:e,uniforms:t,vertexShader:J.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function hg(e){return mg(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function gg(e){return mg(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var _g=256,vg=256,yg=512,bg=class{constructor(e){this._cubeMapGenerator=new fg(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(pr(6/i),16),_g),o=Math.min(2*a,vg),s=2/o,c=2/a,l=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=pg(a,!1,!1),n.texture.minFilter=M);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=xg());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(l*l),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*l/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(pr(n),vg),yg);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=pg(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function xg(){return mg(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Y={common:{diffuse:{value:new U(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new V},alphaMap:{value:null},alphaMapTransform:{value:new V},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new V}},envmap:{envMap:{value:null},envMapRotation:{value:new V},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new V}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new V}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new V},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new V},normalScale:{value:new z(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new V},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new V}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new V}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new V}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new U(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new U(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new V},alphaTest:{value:0},uvTransform:{value:new V}},sprite:{diffuse:{value:new U(0xffffff)},opacity:{value:1},center:{value:new z(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new V},alphaMap:{value:null},alphaMapTransform:{value:new V},alphaTest:{value:0}}},Sg={basic:{uniforms:pp([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.fog]),vertexShader:J.meshbasic_vert,fragmentShader:J.meshbasic_frag},lambert:{uniforms:pp([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,Y.lights,{emissive:{value:new U(0)},envMapIntensity:{value:1}}]),vertexShader:J.meshlambert_vert,fragmentShader:J.meshlambert_frag},phong:{uniforms:pp([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,Y.lights,{emissive:{value:new U(0)},specular:{value:new U(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:J.meshphong_vert,fragmentShader:J.meshphong_frag},standard:{uniforms:pp([Y.common,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.roughnessmap,Y.metalnessmap,Y.fog,Y.lights,{emissive:{value:new U(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:J.meshphysical_vert,fragmentShader:J.meshphysical_frag},toon:{uniforms:pp([Y.common,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.gradientmap,Y.fog,Y.lights,{emissive:{value:new U(0)}}]),vertexShader:J.meshtoon_vert,fragmentShader:J.meshtoon_frag},matcap:{uniforms:pp([Y.common,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,{matcap:{value:null}}]),vertexShader:J.meshmatcap_vert,fragmentShader:J.meshmatcap_frag},points:{uniforms:pp([Y.points,Y.fog]),vertexShader:J.points_vert,fragmentShader:J.points_frag},dashed:{uniforms:pp([Y.common,Y.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:J.linedashed_vert,fragmentShader:J.linedashed_frag},depth:{uniforms:pp([Y.common,Y.displacementmap]),vertexShader:J.depth_vert,fragmentShader:J.depth_frag},normal:{uniforms:pp([Y.common,Y.bumpmap,Y.normalmap,Y.displacementmap,{opacity:{value:1}}]),vertexShader:J.meshnormal_vert,fragmentShader:J.meshnormal_frag},sprite:{uniforms:pp([Y.sprite,Y.fog]),vertexShader:J.sprite_vert,fragmentShader:J.sprite_frag},background:{uniforms:{uvTransform:{value:new V},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:J.background_vert,fragmentShader:J.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new V}},vertexShader:J.backgroundCube_vert,fragmentShader:J.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:J.cube_vert,fragmentShader:J.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:J.equirect_vert,fragmentShader:J.equirect_frag},distance:{uniforms:pp([Y.common,Y.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:J.distance_vert,fragmentShader:J.distance_frag},shadow:{uniforms:pp([Y.lights,Y.fog,{color:{value:new U(0)},opacity:{value:1}}]),vertexShader:J.shadow_vert,fragmentShader:J.shadow_frag}};Sg.physical={uniforms:pp([Sg.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new V},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new V},clearcoatNormalScale:{value:new z(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new V},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new V},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new V},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new V},sheen:{value:0},sheenColor:{value:new U(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new V},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new V},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new V},transmissionSamplerSize:{value:new z},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new V},attenuationDistance:{value:0},attenuationColor:{value:new U(0)},specularColor:{value:new U(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new V},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new V},anisotropyVector:{value:new z},anisotropyMap:{value:null},anisotropyMapTransform:{value:new V}}]),vertexShader:J.meshphysical_vert,fragmentShader:J.meshphysical_frag};var Cg={r:0,b:0,g:0},wg=new H,Tg=new V;Tg.set(-1,0,0,0,1,0,0,0,1);function Eg(e,t,n,r,i,a){let o=new U(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=n.mapping;n=(r===301||r===302||r===303||r===304)&&e.backgroundBlurriness>0&&n.isPMREMTexture===!1?g(e):t.get(n)}return n}function g(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new bg(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}function _(t,r){t.getRGB(Cg,gp(e)),n.buffers.color.setClear(Cg.r,Cg.g,Cg.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,_(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,_(o,s)},render:function(t){let r=!1,i=h(t);i===null?_(o,s):i&&i.isColor&&(_(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new K(new vu(1,1,1),new bp({name:`BackgroundCubeMaterial`,uniforms:fp(Sg.backgroundCube.uniforms),vertexShader:Sg.backgroundCube.vertexShader,fragmentShader:Sg.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(wg.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Tg),l.material.toneMapped=wr.getTransfer(i.colorSpace)!==_n,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new K(new sp(2,2),new bp({name:`BackgroundMaterial`,uniforms:fp(Sg.background.uniforms),vertexShader:Sg.background.vertexShader,fragmentShader:Sg.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=wr.getTransfer(i.colorSpace)!==_n,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function e_(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=u(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,l=s[c];l===void 0&&(l={},s[c]=l);let d=l[i.id];d===void 0&&(d={},l[i.id]=d);let f=d[o];return f===void 0&&(f=u(e.createVertexArray()),d[o]=f),f}function u(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function d(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function f(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function p(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function m(e){h(e,0)}function h(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function g(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function _(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function v(n,r,i,a){p();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}g()}function y(){b(),o=!0,a!==i&&(a=i,s(a.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,r,i,c,u){let p=!1,m=l(n,c,i,r);a!==m&&(a=m,s(a.object)),(p=d(n,c,i,u))&&f(n,c,i,u),u!==null&&t.update(u,e.ELEMENT_ARRAY_BUFFER),(p||o)&&(o=!1,v(n,r,i,c),u!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(u).buffer))},reset:y,resetDefaultState:b,dispose:function(){y();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:p,enableAttribute:m,disableUnusedAttributes:g}}function t_(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function n_(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(I(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&I(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&I(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function r_(e){let t=this,n=null,r=0,i=!1,a=!1,o=new ec,s=new V,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var i_=256,a_=3,o_=20,s_=256,c_=16,l_=3,u_=new B,d_=new U,f_=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new fg(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=u_}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(d_));let h=new mh(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(i_,pr(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?i_:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=pg(e,!1,!1),n=Math.log2(e)-a_;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=pg(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=p_(),this._integrationMaterial=m_());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/c_);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-l_)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(s_*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=h_());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function p_(){return mg(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${s_}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function m_(){return mg(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:c_}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function h_(){return mg(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${o_}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function g_(e){let t=new WeakMap,n=new WeakMap,r=null;function i(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return o(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new dg(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,c),o(i.texture,n.mapping)}return null}}}return n}function a(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new f_(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||o&&c&&s(c)?(r===null&&(r=new f_(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,l),i.texture):null}}}return t}function o(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function s(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function c(e){let n=e.target;n.removeEventListener(`dispose`,c);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function l(e){let t=e.target;t.removeEventListener(`dispose`,l);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(e,t=!1){return e==null?null:t?a(e):i(e)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function __(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&nr(`WebGLRenderer: `+e+` extension not supported.`),t}}}function v_(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?os:as)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function y_(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function b_(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:L(`WebGLInfo: Unknown draw mode:`,r)}}}}function x_(e,t,n){let r=new WeakMap,i=new ci;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new di(h,p,m,u);g.type=le,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new z(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function S_(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var C_={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function w_(e,t,n,r,i,a){let o=new ui(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new G;u.setAttribute(`position`,new W([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new W([0,2,0,0,2,0],2));let d=new xp({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new K(u,d),p=new sh(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1,x=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new ui(t,n,{type:ue,depthBuffer:!1,stencilBuffer:!1}),c=new ui(t,n,{type:ue,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new hu(t,n),a===!0&&(l.format=be,l.type=pe)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e){e.toneMapping=_,g=!0;let t=performance.now(),n=(t-x)/1e3;x=t;let r=o,i=s;for(let t=0;t<y.length;t++){let a=y[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},wr.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=C_[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var T_=new si,E_=new hu(1,1),e1=new gu(1),t1=new di,n1=new fi,r1=new pu,i1=[],a1=[],o1=new Float32Array(16),s1=new Float32Array(9),c1=new Float32Array(4);function l1(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=i1[i];if(a===void 0&&(a=new Float32Array(i),i1[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function u1(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function d1(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function f1(e,t){let n=a1[t];n===void 0&&(n=new Int32Array(t),a1[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function p1(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function m1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(u1(n,t))return;e.uniform2fv(this.addr,t),d1(n,t)}}function h1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(u1(n,t))return;e.uniform3fv(this.addr,t),d1(n,t)}}function g1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(u1(n,t))return;e.uniform4fv(this.addr,t),d1(n,t)}}function _1(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(u1(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),d1(n,t)}else{if(u1(n,r))return;c1.set(r),e.uniformMatrix2fv(this.addr,!1,c1),d1(n,r)}}function v1(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(u1(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),d1(n,t)}else{if(u1(n,r))return;s1.set(r),e.uniformMatrix3fv(this.addr,!1,s1),d1(n,r)}}function y1(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(u1(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),d1(n,t)}else{if(u1(n,r))return;o1.set(r),e.uniformMatrix4fv(this.addr,!1,o1),d1(n,r)}}function b1(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function x1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(u1(n,t))return;e.uniform2iv(this.addr,t),d1(n,t)}}function S1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(u1(n,t))return;e.uniform3iv(this.addr,t),d1(n,t)}}function C1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(u1(n,t))return;e.uniform4iv(this.addr,t),d1(n,t)}}function w1(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function T1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(u1(n,t))return;e.uniform2uiv(this.addr,t),d1(n,t)}}function E1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(u1(n,t))return;e.uniform3uiv(this.addr,t),d1(n,t)}}function e0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(u1(n,t))return;e.uniform4uiv(this.addr,t),d1(n,t)}}function t0(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function n0(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?t0(E_):T_,n.setTexture2D(t||a,i)}function r0(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||n1,i)}function i0(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?t0(e1):r1,n.setTextureCube(t||a,i)}function a0(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||t1,i)}function o0(e){switch(e){case 5126:return p1;case 35664:return m1;case 35665:return h1;case 35666:return g1;case 35674:return _1;case 35675:return v1;case 35676:return y1;case 5124:case 35670:return b1;case 35667:case 35671:return x1;case 35668:case 35672:return S1;case 35669:case 35673:return C1;case 5125:return w1;case 36294:return T1;case 36295:return E1;case 36296:return e0;case 35678:case 36198:case 36298:case 36306:case 35682:return n0;case 35679:case 36299:case 36307:return r0;case 35680:case 36300:case 36308:case 36293:return i0;case 36289:case 36303:case 36311:case 36292:return a0}}function s0(e,t){e.uniform1fv(this.addr,t)}function c0(e,t){let n=l1(t,this.size,2);e.uniform2fv(this.addr,n)}function l0(e,t){let n=l1(t,this.size,3);e.uniform3fv(this.addr,n)}function u0(e,t){let n=l1(t,this.size,4);e.uniform4fv(this.addr,n)}function d0(e,t){let n=l1(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function f0(e,t){let n=l1(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function p0(e,t){let n=l1(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function m0(e,t){e.uniform1iv(this.addr,t)}function h0(e,t){e.uniform2iv(this.addr,t)}function g0(e,t){e.uniform3iv(this.addr,t)}function _0(e,t){e.uniform4iv(this.addr,t)}function v0(e,t){e.uniform1uiv(this.addr,t)}function y0(e,t){e.uniform2uiv(this.addr,t)}function b0(e,t){e.uniform3uiv(this.addr,t)}function x0(e,t){e.uniform4uiv(this.addr,t)}function S0(e,t,n){let r=this.cache,i=t.length,a=f1(n,i),o;u1(r,a)||(e.uniform1iv(this.addr,a),d1(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?t0(E_):T_;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function C0(e,t,n){let r=this.cache,i=t.length,a=f1(n,i);u1(r,a)||(e.uniform1iv(this.addr,a),d1(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||n1,a[e])}function w0(e,t,n){let r=this.cache,i=t.length,a=f1(n,i),o;u1(r,a)||(e.uniform1iv(this.addr,a),d1(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?t0(e1):r1;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function T0(e,t,n){let r=this.cache,i=t.length,a=f1(n,i);u1(r,a)||(e.uniform1iv(this.addr,a),d1(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||t1,a[e])}function E0(e){switch(e){case 5126:return s0;case 35664:return c0;case 35665:return l0;case 35666:return u0;case 35674:return d0;case 35675:return f0;case 35676:return p0;case 5124:case 35670:return m0;case 35667:case 35671:return h0;case 35668:case 35672:return g0;case 35669:case 35673:return _0;case 5125:return v0;case 36294:return y0;case 36295:return b0;case 36296:return x0;case 35678:case 36198:case 36298:case 36306:case 35682:return S0;case 35679:case 36299:case 36307:return C0;case 35680:case 36300:case 36308:case 36293:return w0;case 36289:case 36303:case 36311:case 36292:return T0}}var ev=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=o0(t.type)}},tv=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=E0(t.type)}},nv=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},rv=/(\w+)(\])?(\[|\.)?/g;function iv(e,t){e.seq.push(t),e.map[t.id]=t}function av(e,t,n){let r=e.name,i=r.length;for(rv.lastIndex=0;;){let a=rv.exec(r),o=rv.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){iv(n,l===void 0?new ev(s,e,t):new tv(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new nv(s),iv(n,e)),n=e}}}var ov=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);av(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function sv(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var cv=37297,lv=0;function uv(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var dv=new V;function fv(e){wr._getMatrix(dv,wr.workingColorSpace,e);let t=`mat3( ${dv.elements.map(e=>e.toFixed(4))} )`;switch(wr.getTransfer(e)){case gn:return[t,`LinearTransferOETF`];case _n:return[t,`sRGBTransferOETF`];default:return I(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function pv(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+uv(e.getShaderSource(t),r)}return i}var mv={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},hv=new B;function gv(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function _v(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function vv(e){return e!==``}function yv(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function bv(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var xv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Sv(e){return e.replace(xv,Cv)}function Cv(e,t){let n=J[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return Sv(n)}var wv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Tv(e){return e.replace(wv,Ev)}function Ev(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function ey(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var ty={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},ny={302:`ENVMAP_MODE_REFRACTION`},ry={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function iy(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return ty[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=function(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:ny[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}(n),d=function(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:ry[e.combine]||`ENVMAP_BLENDING_NONE`}(n),f=function(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(vv).join(`
`)}(n),p=gv(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(vv).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(vv).join(`
`)).length>0&&(g+=`
`)):(h=[ey(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(vv).join(`
`),g=[ey(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:J.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=mv[t];return n===void 0?(I(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,J.colorspace_pars_fragment,function(e,t){let n=fv(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(wr.getLuminanceCoefficients(hv),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${hv.x.toFixed(4)}, ${hv.y.toFixed(4)}, ${hv.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(vv).join(`
`)),o=Sv(o),o=yv(o,n),o=bv(o,n),s=Sv(s),s=yv(s,n),s=bv(s,n),o=Tv(o),s=Tv(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=sv(i,i.VERTEX_SHADER,v),x=sv(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=pv(i,b,`vertex`),n=pv(i,x,`fragment`);L(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):I(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new ov(i,m),w=_v(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,cv)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=lv++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var ay=0,oy=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new sy(e),t.set(e,n)),n}},sy=class{constructor(e){this.id=ay++,this.code=e,this.usedTimes=0}};function cy(e,t,n,r,i,a){let o=new Ci,s=new oy,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function h(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}return{getParameters:function(i,o,l,u,m,h){let g=u.fog,_=m.geometry,v=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,b=t.get(i.envMap||v,y),x=f[i.type],S=r.precision;i.precision!==null&&(S=r.getMaxPrecision(i.precision))!==i.precision&&I(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,S,`instead.`);let C=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,w=C===void 0?0:C.length,T=0,E,D,O,k;if(_.morphAttributes.position!==void 0&&(T=1),_.morphAttributes.normal!==void 0&&(T=2),_.morphAttributes.color!==void 0&&(T=3),x){let e=Sg[x];E=e.vertexShader,D=e.fragmentShader}else{E=i.vertexShader,D=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),O=e.id,k=t.id}let A=e.getRenderTarget(),j=e.state.buffers.depth.getReversed(),ee=m.isInstancedMesh===!0,M=m.isBatchedMesh===!0,te=!!i.map,ne=!!i.matcap,re=!!b,ie=re&&b.isPMREMTexture===!0,ae=!!i.aoMap,oe=!!i.lightMap,se=!!i.bumpMap&&i.wireframe===!1,ce=!!i.normalMap,le=!!i.displacementMap,ue=!!i.emissiveMap,de=!!i.metalnessMap,fe=!!i.roughnessMap,pe=i.anisotropy>0,me=i.clearcoat>0,he=i.diffuseRoughness>0,ge=i.dispersion>0,_e=i.retroreflectivity>0,ve=i.iridescence>0,ye=i.sheen>0,be=i.transmission>0,xe=pe&&!!i.anisotropyMap,Se=me&&!!i.clearcoatMap,Ce=me&&!!i.clearcoatNormalMap,we=me&&!!i.clearcoatRoughnessMap,Te=he&&!!i.diffuseRoughnessMap,Ee=ve&&!!i.iridescenceMap,et=ve&&!!i.iridescenceThicknessMap,tt=ye&&!!i.sheenColorMap,nt=ye&&!!i.sheenRoughnessMap,rt=!!i.specularMap,it=!!i.specularColorMap,at=!!i.specularIntensityMap,ot=be&&!!i.transmissionMap,st=be&&!!i.thicknessMap,ct=!!i.gradientMap,lt=!!i.alphaMap,N=i.alphaTest>0,ut=!!i.alphaHash,dt=!!i.extensions,ft=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(ft=e.toneMapping);let P=ie?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,pt={shaderID:x,shaderType:i.type,shaderName:i.name,vertexShader:E,fragmentShader:D,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:S,batching:M,batchingColor:M&&m._colorsTexture!==null,instancing:ee,instancingColor:ee&&m.instanceColor!==null,instancingMorph:ee&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:wr.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:te,matcap:ne,envMap:re,envMapMode:re&&b.mapping,envMapPMREM:ie,envMapMaxLod:ie?P.length-1:null,envMapSize:ie?P[0].width:null,aoMap:ae,lightMap:oe,bumpMap:se,normalMap:ce,displacementMap:le,emissiveMap:ue,normalMapObjectSpace:ce&&i.normalMapType===1,normalMapTangentSpace:ce&&i.normalMapType===0,packedNormalMap:ce&&i.normalMapType===0&&function(e){return e===1030||e===37490||e===36285}(i.normalMap.format),metalnessMap:de,roughnessMap:fe,anisotropy:pe,anisotropyMap:xe,clearcoat:me,clearcoatMap:Se,clearcoatNormalMap:Ce,clearcoatRoughnessMap:we,diffuseRoughness:he,diffuseRoughnessMap:Te,dispersion:ge,retroreflection:_e,iridescence:ve,iridescenceMap:Ee,iridescenceThicknessMap:et,sheen:ye,sheenColorMap:tt,sheenRoughnessMap:nt,specularMap:rt,specularColorMap:it,specularIntensityMap:at,transmission:be,transmissionMap:ot,thicknessMap:st,gradientMap:ct,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:lt,alphaTest:N,alphaHash:ut,combine:i.combine,mapUv:te&&p(i.map.channel),aoMapUv:ae&&p(i.aoMap.channel),lightMapUv:oe&&p(i.lightMap.channel),bumpMapUv:se&&p(i.bumpMap.channel),normalMapUv:ce&&p(i.normalMap.channel),displacementMapUv:le&&p(i.displacementMap.channel),emissiveMapUv:ue&&p(i.emissiveMap.channel),metalnessMapUv:de&&p(i.metalnessMap.channel),roughnessMapUv:fe&&p(i.roughnessMap.channel),anisotropyMapUv:xe&&p(i.anisotropyMap.channel),clearcoatMapUv:Se&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:Ce&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:we&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Te&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Ee&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:et&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:tt&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:nt&&p(i.sheenRoughnessMap.channel),specularMapUv:rt&&p(i.specularMap.channel),specularColorMapUv:it&&p(i.specularColorMap.channel),specularIntensityMapUv:at&&p(i.specularIntensityMap.channel),transmissionMapUv:ot&&p(i.transmissionMap.channel),thicknessMapUv:st&&p(i.thicknessMap.channel),alphaMapUv:lt&&p(i.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(ce||pe),vertexNormals:!!_.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!_.attributes.uv&&(te||lt),fog:!!g,useFog:i.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||_.attributes.normal===void 0&&ce===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:j,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:w,morphTextureStride:T,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:ft,decodeVideoTexture:te&&i.map.isVideoTexture===!0&&wr.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ue&&i.emissiveMap.isVideoTexture===!0&&wr.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:dt&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(dt&&i.extensions.multiDraw===!0||M)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return pt.vertexUv1s=c.has(1),pt.vertexUv2s=c.has(2),pt.vertexUv3s=c.has(3),c.clear(),pt},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(m(t,e),h(t,e)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=Sg[t];n=_p.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new iy(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function ly(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function uy(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function dy(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function fy(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||uy),r.length>1&&r.sort(t||dy),i.length>1&&i.sort(t||dy)}}}function py(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new fy,e.set(t,[i])):n>=r.length?(i=new fy,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function my(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new B,color:new U};break;case`SpotLight`:n={position:new B,direction:new B,color:new U,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new B,color:new U,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new B,skyColor:new U,groundColor:new U};break;case`RectAreaLight`:n={color:new U,position:new B,halfWidth:new B,halfHeight:new B}}return e[t.id]=n,n}}}function hy(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new z};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new z,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var gy=0;function _y(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function vy(e){let t=new my,n=hy(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new B,a=new H,o=new H;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(_y);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=Y.LTC_FLOAT_1,r.rectAreaLTC2=Y.LTC_FLOAT_2):(r.rectAreaLTC1=Y.LTC_HALF_1,r.rectAreaLTC2=Y.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=gy++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function yy(e){let t=new vy(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function by(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new yy(e),t.set(n,[a])):r>=i.length?(a=new yy(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var xy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Sy=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Cy=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],wy=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],Ty=new H,Ey=new B,e2=new B;function t2(e,t,n){let r=new ru,i=new z,a=new z,o=new ci,s=new Tp,c=new Ep,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new bp({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new z},radius:{value:4}},vertexShader:xy,fragmentShader:Sy}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new G;m.setAttribute(`position`,new is(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new K(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(I(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){I(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){I(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new ui(i.x,i.y,{format:Ce,type:ue,minFilter:M,magFilter:M,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new hu(i.x,i.y,le),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=ye,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=A,d.map.depthTexture.magFilter=A}else l.isPointLight?(d.map=new dg(i.x),d.map.depthTexture=new gu(i.x,ce)):(d.map=new ui(i.x,i.y),d.map.depthTexture=new hu(i.x,i.y,ce)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=ye,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=M,d.map.depthTexture.magFilter=M):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=A,d.map.depthTexture.magFilter=A);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),Ey.setFromMatrixPosition(l.matrixWorld),e.position.copy(Ey),e2.copy(e.position),e2.add(Cy[t]),e.up.copy(wy[t]),e.lookAt(e2),e.updateMatrixWorld(),n.makeTranslation(-Ey.x,-Ey.y,-Ey.z),Ty.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(Ty,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new ui(i.x,i.y,{format:Ce,type:ue}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function n2(e,t){let n=new function(){let t=!1,n=new ci,r=null,i=new ci(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ce(e.DEPTH_TEST):le(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=ir[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ce(e.STENCIL_TEST):le(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new U(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,ee=e.getParameter(e.VERSION);ee.indexOf(`WebGL`)===-1?ee.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(ee)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(ee)[1]),A=j>=1);let M=null,te={},ne=e.getParameter(e.SCISSOR_BOX),re=e.getParameter(e.VIEWPORT),ie=new ci().fromArray(ne),ae=new ci().fromArray(re);function oe(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let se={};se[e.TEXTURE_2D]=oe(e.TEXTURE_2D,e.TEXTURE_2D,1),se[e.TEXTURE_CUBE_MAP]=oe(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),se[e.TEXTURE_2D_ARRAY]=oe(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),se[e.TEXTURE_3D]=oe(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),ce(e.DEPTH_TEST),r.setFunc(3),pe(!1),me(1),ce(e.CULL_FACE),fe(0);function ce(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function le(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let ue={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ue[103]=e.MIN,ue[104]=e.MAX;let de={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function fe(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(le(e.BLEND),p=!1);else if(p===!1&&(ce(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:L(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:L(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:L(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:L(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(ue[n],ue[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(de[r],de[i],de[o],de[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function pe(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function me(t){t===0?le(e.CULL_FACE):(ce(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function he(t,n,i){t?(ce(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):le(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:ce,disable:le,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:fe,setMaterial:function(t,a){t.side===2?le(e.CULL_FACE):ce(e.CULL_FACE);let o=t.side===1;a&&(o=!o),pe(o),t.blending===1&&t.transparent===!1?fe(0):fe(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),he(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ce(e.SAMPLE_ALPHA_TO_COVERAGE):le(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:pe,setCullFace:me,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:he,setScissorTest:function(t){t?ce(e.SCISSOR_TEST):le(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),M!==t&&(e.activeTexture(t),M=t)},bindTexture:function(t,n,r){r===void 0&&(r=M===null?e.TEXTURE0+k-1:M);let i=te[r];i===void 0&&(i={type:void 0,texture:void 0},te[r]=i),(i.type!==t||i.texture!==n)&&(M!==r&&(e.activeTexture(r),M=r),e.bindTexture(t,n||se[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=te[M];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){L(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){L(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){L(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){L(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){L(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){L(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){L(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){L(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){L(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){L(`WebGLState:`,e)}},scissor:function(t){ie.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ie.copy(t))},viewport:function(t){ae.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ae.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},M=null,te={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new U(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,ie.set(0,0,e.canvas.width,e.canvas.height),ae.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function r2(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new z,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):wn(`canvas`)}function v(e,t,n){let r=1,i=at(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),I(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&I(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function b(t){e.generateMipmap(t)}function x(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];I(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||I(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?gn:wr.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function C(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,I(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function w(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function T(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function E(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function re(e){ae(e.target)}function ie(e){oe(e.target)}function ae(e){e.removeEventListener(`dispose`,re),E(e),se(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function oe(e){e.removeEventListener(`dispose`,ie),E(e),le(e)}function se(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&ce(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}function ce(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}function le(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&ae(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}let ue=0;function de(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function fe(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)I(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)I(`WebGLRenderer: Texture marked for update but image is incomplete`);else{Se(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function pe(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?Ce(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let me={[D]:e.REPEAT,[O]:e.CLAMP_TO_EDGE,[k]:e.MIRRORED_REPEAT},he={[A]:e.NEAREST,[j]:e.NEAREST_MIPMAP_NEAREST,[ee]:e.NEAREST_MIPMAP_LINEAR,[M]:e.LINEAR,[te]:e.LINEAR_MIPMAP_NEAREST,[ne]:e.LINEAR_MIPMAP_LINEAR},ge={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function _e(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&nr(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=A,s=s!==1003&&s!==1006&&a.mipmaps.length>0?j:A),e.texParameteri(n,e.TEXTURE_WRAP_S,me[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,me[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,me[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,he[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,he[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,ge[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function ve(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,re),T(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=de(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&ce(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function ye(e,t,n){return Math.floor(Math.floor(e/n)/t)}function xe(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=ye(n.start,r.width,4),c=ye(t.start,r.width,4);n.start<=i+1&&a===c&&ye(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function Se(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=ve(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=wr.getPrimaries(wr.workingColorSpace),r=o.colorSpace===``?null:wr.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let r=v(o.image,!1,i.maxTextureSize);r=it(o,r);let p=a.convert(o.format,o.colorSpace),m=a.convert(o.type),h=S(o.internalFormat,p,m,o.normalized,o.colorSpace,o.isVideoTexture);_e(c,o);let g,_=o.mipmaps,x=o.isVideoTexture!==!0,T=f.__version===void 0||l===!0,E=u.dataReady,D=w(o,r);if(o.isDepthTexture)h=C(o.format===be,o.type),T&&(x?n.texStorage2D(e.TEXTURE_2D,1,h,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,null));else if(o.isDataTexture){if(_.length>0){x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data);o.generateMipmaps=!1}else x?(T&&n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height),E&&xe(o,r,p,m)):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,r.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){x&&T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,_[0].width,_[0].height,r.depth);for(let t=0,i=_.length;t<i;t++)if(g=_[t],o.format!==1023){if(p!==null){if(x){if(E){if(o.layerUpdates.size>0){let r=sg(g.width,g.height,o.format,o.type);for(let i of o.layerUpdates){let a=g.data.subarray(i*r/g.data.BYTES_PER_ELEMENT,(i+1)*r/g.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,g.width,g.height,1,p,a)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,g.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,g.data,0,0)}else I(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else x?E&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,m,g.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,p,m,g.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],o.format===1023?x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data):p===null?I(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):x?E&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,g.data):n.compressedTexImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,g.data)}}else if(o.isDataArrayTexture){if(x){if(T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,r.width,r.height,r.depth),E){if(o.layerUpdates.size>0){let t=sg(r.width,r.height,o.format,o.type);for(let i of o.layerUpdates){let a=r.data.subarray(i*t/r.data.BYTES_PER_ELEMENT,(i+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,r.width,r.height,1,p,m,a)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,h,r.width,r.height,r.depth,0,p,m,r.data)}else if(o.isData3DTexture)x?(T&&n.texStorage3D(e.TEXTURE_3D,D,h,r.width,r.height,r.depth),E&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)):n.texImage3D(e.TEXTURE_3D,0,h,r.width,r.height,r.depth,0,p,m,r.data);else if(o.isFramebufferTexture){if(T){if(x)n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<D;r++)n.texImage2D(e.TEXTURE_2D,r,h,t,i,0,p,m,null),t>>=1,i>>=1}}}else if(o.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let i=e.canvas,a;if(i.getAttribute(`content`)!==`drawable`&&i.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==i){i.appendChild(r),d.add(o),i.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},i.requestPaint();return}try{a=i.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;i.requestPaint();return}let s=Math.ceil(a.width),c=Math.ceil(a.height);if(s===0||c===0)return;(T||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(x&&T){let t=at(_[0]);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,p,m,g):n.texImage2D(e.TEXTURE_2D,t,h,p,m,g);o.generateMipmaps=!1}else if(x){if(T){let t=at(r);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}E&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,p,m,r)}else n.texImage2D(e.TEXTURE_2D,0,h,p,m,r);y(o)&&o.mipmapsAutoUpdate===!0&&b(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function Ce(t,o,s){if(o.image.length!==6)return;let c=ve(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=wr.getPrimaries(wr.workingColorSpace),r=o.colorSpace===``?null:wr.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=it(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),x=S(o.internalFormat,g,_,o.normalized,o.colorSpace),T=o.isVideoTexture!==!0,E=u.__version===void 0||c===!0,D=l.dataReady,O=w(o,h),k;if(_e(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(x=C(o.format===be,o.type),E){if(T)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,x,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,h.width,h.height,0,g,_,null)}}else if(f){T&&E&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,h.width,h.height);for(let t=0;t<6;t++){k=m[t].mipmaps;for(let r=0;r<k.length;r++){let i=k[r];o.format===1023?T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,g,_,i.data):g===null?I(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):T?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,i.data)}}}else{if(k=o.mipmaps,T&&E){k.length>0&&O++;let t=at(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,t.width,t.height)}for(let t=0;t<6;t++)if(p){T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<k.length;r++){let i=k[r].image[t].image;T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,i.width,i.height,0,g,_,i.data)}}else{T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,g,_,m[t]);for(let r=0;r<k.length;r++){let i=k[r];T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,g,_,i.image[t])}}}y(o)&&o.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function we(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=S(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),rt(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,nt(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function Te(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=C(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;rt(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,nt(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,nt(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=S(o.internalFormat,c,l,o.normalized,o.colorSpace);rt(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,nt(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,nt(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Ee(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?pe(i.depthTexture,0):fe(i.depthTexture,0);let u=c.__webglTexture,d=nt(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)rt(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)rt(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function et(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)Ee(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?Ee(i.__webglFramebuffer[0],t,0):Ee(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),Te(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),Te(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let tt=[];function nt(e){return Math.min(i.maxSamples,e.samples)}function rt(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function it(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(wr.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&I(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):L(`WebGLTextures: Unsupported texture color space:`,n)),t}function at(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=ue;return e>=i.maxTextures&&I(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),ue+=1,e},this.resetTextureUnits=function(){ue=0},this.getTextureUnits=function(){return ue},this.setTextureUnits=function(e){ue=e},this.setTexture2D=fe,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?Se(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?Se(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=pe,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&we(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&et(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,ie),T(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&rt(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=S(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=nt(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),Te(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),_e(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)we(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else we(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?b(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),_e(c,a),we(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&b(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),_e(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)we(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else we(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?b(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&et(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=x(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),b(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(rt(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(tt.length=0,tt.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&tt.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,tt))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=et,this.setupFrameBufferTexture=we,this.useMultisampledRTT=rt,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?oe(t):ae(t))}m.clear(),d.clear()}}function i2(e,t){return{convert:function(n,r=``){let i,a=wr.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var a2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,o2=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,s2=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new _u(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new bp({vertexShader:a2,fragmentShader:o2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new K(new sp(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},c2=class extends ar{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new s2,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new z,C=null,w=null,T=new oh;T.viewport=new ci;let E=new oh;E.viewport=new ci;let D=[T,E],O=new hh,k=null,A=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new _a,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new _a,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new _a,b[e]=t),t.getHandSpace()};function j(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ee(){r.removeEventListener(`select`,j),r.removeEventListener(`selectstart`,j),r.removeEventListener(`selectend`,j),r.removeEventListener(`squeeze`,j),r.removeEventListener(`squeezestart`,j),r.removeEventListener(`squeezeend`,j),r.removeEventListener(`end`,ee),r.removeEventListener(`inputsourceschange`,M);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}k=null,A=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,ae.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&I(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&I(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,j),r.addEventListener(`selectstart`,j),r.addEventListener(`selectend`,j),r.addEventListener(`squeeze`,j),r.addEventListener(`squeezestart`,j),r.addEventListener(`squeezeend`,j),r.addEventListener(`end`,ee),r.addEventListener(`inputsourceschange`,M),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?be:ye,a=_.stencil?pe:ce);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new ui(d.textureWidth,d.textureHeight,{format:ve,type:re,depthTexture:new hu(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new ui(f.framebufferWidth,f.framebufferHeight,{format:ve,type:re,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),ae.setContext(r),ae.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function M(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function te(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=E.near=T.near=t,O.far=E.far=T.far=n,(k!==O.near||A!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,A=O.far),O.layers.mask=e.layers.mask|6,T.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;te(O,i);for(let e=0;e<a.length;e++)te(a[e],i);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),ne(e,O,i)};function ne(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=lr*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let ie=null,ae=new lg;ae.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new oh,o.layers.enable(n),o.viewport=new ci,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new _u,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ie&&ie(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){ie=e},this.dispose=function(){}}},l2=new H,u2=new V;u2.set(-1,0,0,0,1,0,0,0,1);function d2(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(l2.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(u2),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function i(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function a(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function o(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function s(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,gp(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,c,l,u,d){c.isNodeMaterial?c.uniformsNeedUpdate=!1:c.isMeshBasicMaterial?r(e,c):c.isMeshLambertMaterial?(r(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshToonMaterial?(r(e,c),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,c)):c.isMeshPhongMaterial?(r(e,c),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshStandardMaterial?(r(e,c),o(e,c),c.isMeshPhysicalMaterial&&s(e,c,d)):c.isMeshMatcapMaterial?(r(e,c),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,c)):c.isMeshDepthMaterial?r(e,c):c.isMeshDistanceMaterial?(r(e,c),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,c)):c.isMeshNormalMaterial?r(e,c):c.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,c),c.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,c)):c.isPointsMaterial?i(e,c,l,u):c.isSpriteMaterial?a(e,c):c.isShadowMaterial?(e.color.value.copy(c.color),e.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}}}function f2(e,t,n,r){let i={},a={};function o(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)s(t[n],e,n,a);else s(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function s(t,n,r,i){if(l(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=f(i,!0);c(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else c(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function c(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function l(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)u(i[n],e,n)===!0&&(t=!0);return t}return u(i,r,a)}function u(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function d(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=f(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function f(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?I(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):I(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function p(t){let n=t.target;n.removeEventListener(`dispose`,p),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(d(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,p));let l=s.program;r.updateUBOMapping(n,l);let u=t.render.frame;a[n.id]!==u&&(o(n),a[n.id]=u)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var p2=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),m2=null;function h2(){return m2===null&&(m2=new _l(p2,16,16,Ce,ue),m2.name=`DFG_LUT`,m2.minFilter=M,m2.magFilter=M,m2.wrapS=O,m2.wrapT=O,m2.generateMipmaps=!1,m2.needsUpdate=!0),m2}var g2=class{constructor(e={}){let{canvas:t=Tn(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=re}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([Te,we,Se]),g=new Set([re,ce,oe,pe,de,fe]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,D=null,O=null,k=null,A=null;this._outputColorSpace=mn;let j=0,ee=0,M=null,te=-1,ie=null,ae=new ci,se=new ci,le=null,me=new U(0),he=0,ge=t.width,_e=t.height,ve=1,ye=null,be=null,xe=new ci(0,0,ge,_e),Ce=new ci(0,0,ge,_e),Ee=!1,et=new ru,tt=new au,nt=!1,rt=!1,it=new H,at=new B,ot=new ci,st={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ct=!1;function lt(){return M===null?ve:1}let N=n;function ut(e,n){return t.getContext(e,n)}let dt,ft,P,pt,F,mt,ht,gt,_t,vt,yt,bt,xt,St,Ct,wt,Tt,Et,en,tn,nn,rn,an;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,cn,!1),t.addEventListener(`webglcontextrestored`,ln,!1),t.addEventListener(`webglcontextcreationerror`,un,!1),N===null){let t=`webgl2`;if((N=ut(t,e))===null)throw ut(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}on()}catch(e){throw t.removeEventListener(`webglcontextlost`,cn,!1),t.removeEventListener(`webglcontextrestored`,ln,!1),t.removeEventListener(`webglcontextcreationerror`,un,!1),L(`WebGLRenderer: `+e.message),e}function on(){dt=new __(N),dt.init(),nn=new i2(N,dt),ft=new n_(N,dt,e,nn),P=new n2(N,dt),ft.reversedDepthBuffer&&d&&P.buffers.depth.setReversed(!0),O=N.createFramebuffer(),k=N.createFramebuffer(),A=N.createFramebuffer(),pt=new b_(N),F=new ly,mt=new r2(N,dt,P,F,ft,nn,pt),ht=new g_(T),gt=new ug(N),rn=new e_(N,gt),_t=new v_(N,gt,pt,rn),vt=new S_(N,_t,gt,rn,pt),Et=new x_(N,ft,mt),Ct=new r_(F),yt=new cy(T,ht,dt,ft,rn,Ct),bt=new d2(T,F),xt=new py,St=new by(dt),Tt=new Eg(T,ht,P,vt,p,s),wt=new t2(T,vt,ft),an=new f2(N,pt,ft,P),en=new t_(N,dt,pt),tn=new y_(N,dt,pt),pt.programs=yt.programs,T.capabilities=ft,T.extensions=dt,T.properties=F,T.renderLists=xt,T.shadowMap=wt,T.state=P,T.info=pt}m!==1009&&(w=new w_(m,t.width,t.height,o,r,i));let sn=new c2(T,N);this.xr=sn,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let e=dt.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=dt.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return ve},this.setPixelRatio=function(e){e!==void 0&&e!==ve&&(ve=e,this.setSize(ge,_e,!1))},this.getSize=function(e){return e.set(ge,_e)},this.setSize=function(e,n,r=!0){sn.isPresenting?I(`WebGLRenderer: Can't change size while VR device is presenting.`):(ge=e,_e=n,t.width=Math.floor(e*ve),t.height=Math.floor(n*ve),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ge*ve,_e*ve).floor()},this.setDrawingBufferSize=function(e,n,r){ge=e,_e=n,ve=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)L(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){I(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(ae)},this.getViewport=function(e){return e.copy(xe)},this.setViewport=function(e,t,n,r){e.isVector4?xe.set(e.x,e.y,e.z,e.w):xe.set(e,t,n,r),P.viewport(ae.copy(xe).multiplyScalar(lt()).round())},this.getScissor=function(e){return e.copy(Ce)},this.setScissor=function(e,t,n,r){e.isVector4?Ce.set(e.x,e.y,e.z,e.w):Ce.set(e,t,n,r),P.scissor(se.copy(Ce).multiplyScalar(lt()).round())},this.getScissorTest=function(){return Ee},this.setScissorTest=function(e){P.setScissorTest(Ee=e)},this.setOpaqueSort=function(e){ye=e},this.setTransparentSort=function(e){be=e},this.getClearColor=function(e){return e.copy(Tt.getClearColor())},this.setClearColor=function(){Tt.setClearColor(...arguments)},this.getClearAlpha=function(){return Tt.getClearAlpha()},this.setClearAlpha=function(){Tt.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(M!==null){let t=M.texture.format;e=h.has(t)}if(e){let e=M.texture.type,t=g.has(e),n=Tt.getClearColor(),r=Tt.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,N.clearBufferuiv(N.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,N.clearBufferiv(N.COLOR,0,v))}else r|=N.COLOR_BUFFER_BIT}t&&(r|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&N.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),D=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,cn,!1),t.removeEventListener(`webglcontextrestored`,ln,!1),t.removeEventListener(`webglcontextcreationerror`,un,!1),w!==null&&w.dispose(),Tt.dispose(),xt.dispose(),St.dispose(),mt.dispose(),F.dispose(),ht.dispose(),vt.dispose(),_t.dispose(),rn.dispose(),an.dispose(),yt.dispose(),sn.dispose(),sn.removeEventListener(`sessionstart`,hn),sn.removeEventListener(`sessionend`,gn),_n.stop()};function cn(e){e.preventDefault(),er(`WebGLRenderer: Context Lost.`),E=!0}function ln(){er(`WebGLRenderer: Context Restored.`),E=!1;let e=pt.autoReset,t=wt.enabled,n=wt.autoUpdate,r=wt.needsUpdate,i=wt.type;on(),pt.autoReset=e,wt.enabled=t,wt.autoUpdate=n,wt.needsUpdate=r,wt.type=i}function un(e){L(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function dn(e){let t=e.target;t.removeEventListener(`dispose`,dn),function(e){(function(e){let t=F.get(e).programs;t!==void 0&&(t.forEach(function(e){yt.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&yt.releaseShaderCache(e)})(e),F.remove(e)}(t)}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=st);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=ar(e,t,n,r,i);P.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=_t.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;rn.setup(i,r,s,n,c);let h,g=en;if(c!==null&&(h=gt.get(c),(g=tn).setIndex(h)),i.isMesh)r.wireframe===!0?(P.setLineWidth(r.wireframeLinewidth*lt()),g.setMode(N.LINES)):g.setMode(N.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),P.setLineWidth(e*lt()),i.isLineSegments?g.setMode(N.LINES):i.isLineLoop?g.setMode(N.LINE_LOOP):g.setMode(N.LINE_STRIP)}else i.isPoints?g.setMode(N.POINTS):i.isSprite&&g.setMode(N.TRIANGLES);if(i.isBatchedMesh){if(dt.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?gt.get(c).bytesPerElement:1,o=F.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(N,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function fn(e,t,n,r){D!==null&&e.isNodeMaterial&&D.setObject(r,e),nt===!0&&Ct.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,En(e,t,r),e.side=0,e.needsUpdate=!0,En(e,t,r),e.side=2):En(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),D!==null&&D.renderStart(e,t,n),x=St.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),D!==null&&D.updateLights(x.state.lightsArray),rt=this.localClippingEnabled,(nt=Ct.init(this.clippingPlanes,rt))===!0&&Ct.setGlobalState(this.clippingPlanes,t),D!==null&&wt.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];fn(o,n,t,e),r.add(o)}else fn(i,n,t,e),r.add(i)}}),x=C.pop(),D!==null&&D.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=F.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}dt.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let pn=null;function hn(){_n.stop()}function gn(){_n.start()}let _n=new lg;_n.setAnimationLoop(function(e){pn&&pn(e)}),typeof self<`u`&&_n.setContext(self),this.setAnimationLoop=function(e){pn=e,sn.setAnimationLoop(e),e===null?_n.stop():_n.start()},sn.addEventListener(`sessionstart`,hn),sn.addEventListener(`sessionend`,gn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){L(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;D!==null&&D.renderStart(e,t);let n=sn.enabled===!0&&sn.isPresenting===!0,r=w!==null&&(M===null||n)&&w.begin(T,M);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),sn.enabled===!0&&sn.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(sn.cameraAutoUpdate===!0&&sn.updateCamera(t),t=sn.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,M),x=St.get(e,C.length),x.init(t),x.state.textureUnits=mt.getTextureUnits(),C.push(x),it.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?tt.setFromArrayCamera(t):et.setFromProjectionMatrix(it,xn,t.reversedDepth),rt=this.localClippingEnabled,nt=Ct.init(this.clippingPlanes,rt),b=xt.get(e,S.length),b.init(),S.push(b),this.info.render.frame++,sn.enabled===!0&&sn.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&vn(e,t,-1/0,T.sortObjects)}vn(e,t,0,T.sortObjects),b.finish(),D!==null&&D.updateLights(x.state.lightsArray),T.sortObjects===!0&&b.sort(ye,be),(ct=sn.enabled===!1||sn.isPresenting===!1||sn.hasDepthSensing()===!1)&&Tt.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),nt===!0&&Ct.beginShadows();let i=x.state.shadowsArray;if(wt.render(i,e,t),nt===!0&&Ct.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)bn(n,r,e,i[t]);ct&&Tt.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];yn(b,e,n,n.viewport)}}else r.length>0&&bn(n,r,e,t),ct&&Tt.render(e),yn(b,e,t)}M!==null&&ee===0&&(mt.updateMultisampleRenderTarget(M),mt.updateRenderTargetMipmap(M)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),rn.resetDefaultState(),te=-1,ie=null,C.pop(),C.length>0?(x=C[C.length-1],mt.setTextureUnits(x.state.textureUnits),nt===!0&&Ct.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()};function vn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?tt:et;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&ot.setFromMatrixPosition(e.matrixWorld).applyMatrix4(it);let i=vt.update(e),a=e.material;a.visible&&b.push(e,i,a,n,ot.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?tt:et;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=vt.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),ot.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),ot.copy(e.boundingSphere.center)),ot.applyMatrix4(e.matrixWorld).applyMatrix4(it)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,ot.z,s,t)}}else a.visible&&b.push(e,i,a,n,ot.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)vn(i[e],t,n,r)}function yn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),nt===!0&&Ct.setGlobalState(T.clippingPlanes,n),r&&P.viewport(ae.copy(r)),i.length>0&&Sn(i,t,n),a.length>0&&Sn(a,t,n),o.length>0&&Sn(o,t,n),P.buffers.depth.setTest(!0),P.buffers.depth.setMask(!0),P.buffers.color.setMask(!0),P.setPolygonOffset(!1)}function bn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=dt.has(`EXT_color_buffer_half_float`)||dt.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new ui(1,1,{generateMipmaps:!0,type:e?ue:re,minFilter:ne,samples:Math.max(4,ft.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:wr.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||ae;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(me),(he=T.getClearAlpha())<1&&T.setClearColor(0xffffff,.5),T.clear(),ct&&Tt.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),nt===!0&&Ct.setGlobalState(T.clippingPlanes,r),Sn(e,n,r),mt.updateMultisampleRenderTarget(a),mt.updateRenderTargetMipmap(a),dt.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,Cn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(mt.updateMultisampleRenderTarget(a),mt.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(me,he),d!==void 0&&(r.viewport=d),T.toneMapping=u}function Sn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&Cn(o,t,n,s,l,c)}}function Cn(e,t,n,r,i,a){D!==null&&i.isNodeMaterial&&D.setObject(e,i),e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function wn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function En(e,t,n){t.isScene!==!0&&(t=st);let r=F.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=yt.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=yt.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=ht.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,dn),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return ir(e,s),d}else s.uniforms=yt.getUniforms(e),D!==null&&e.isNodeMaterial&&D.build(e,n,s),e.onBeforeCompile(s,T),d=yt.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Ct.uniform),ir(e,s),r.needsLights=function(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=wn(x.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function tr(e,t,n,r,i){let a=F.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=En(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function nr(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=ov.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function ir(e,t){let n=F.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function ar(e,t,n,r,i){t.isScene!==!0&&(t=st),mt.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=M===null?T.outputColorSpace:M.isXRRenderTarget===!0?M.texture.colorSpace:wr.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=ht.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(M===null||M.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=F.get(r),b=x.state.lights;if(nt===!0&&(rt===!0||e!==ie)){let t=e===ie&&r.id===te;Ct.setState(r,e,t)}let S=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==Ct.numPlanes||v.numIntersection!==Ct.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===wn(x.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):S=!0:S=!0:(S=!0,v.__version=r.version);let w=v.currentProgram;(S===!0||C===!0)&&(w=C===!0?tr(r,t,i,s,h):En(r,t,i),D&&r.isNodeMaterial&&D.onUpdateProgram(r,w,v));let E=!1,O=!1,k=!1,A=w.getUniforms(),j=v.uniforms;if(P.useProgram(w.program)&&(k=O=E=!0),r.id!==te&&(te=r.id,O=!0),E||ie!==e){P.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),A.setValue(N,`projectionMatrix`,e.projectionMatrix),A.setValue(N,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(N,at.setFromMatrixPosition(e.matrixWorld)),ft.logarithmicDepthBuffer&&A.setValue(N,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(N,`isOrthographic`,e.isOrthographicCamera===!0),ie!==e&&(ie=e,k=O=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&A.setValue(N,`sunShadowMap`,b.state.sunShadowMap,mt),b.state.directionalShadowMap.length>0&&A.setValue(N,`directionalShadowMap`,b.state.directionalShadowMap,mt),b.state.spotShadowMap.length>0&&A.setValue(N,`spotShadowMap`,b.state.spotShadowMap,mt),b.state.pointShadowMap.length>0&&A.setValue(N,`pointShadowMap`,b.state.pointShadowMap,mt)),i.isSkinnedMesh){A.setOptional(N,i,`bindMatrix`),A.setOptional(N,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(N,`boneTexture`,e.boneTexture,mt))}i.isBatchedMesh&&(A.setOptional(N,i,`batchingTexture`),A.setValue(N,`batchingTexture`,i._matricesTexture,mt),A.setOptional(N,i,`batchingIdTexture`),A.setValue(N,`batchingIdTexture`,i._indirectTexture,mt),A.setOptional(N,i,`batchingColorTexture`),i._colorsTexture!==null&&A.setValue(N,`batchingColorTexture`,i._colorsTexture,mt));let ee=n.morphAttributes;if((ee.position!==void 0||ee.normal!==void 0||ee.color!==void 0)&&Et.update(i,n,w),(O||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,A.setValue(N,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=h2()),O){if(A.setValue(N,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&or(j,k),a&&r.fog===!0&&bt.refreshFogUniforms(j,a),bt.refreshMaterialUniforms(j,r,ve,_e,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of x.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution,j.probesIntensity.value=e.intensity}ov.upload(N,nr(v),j,mt)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(ov.upload(N,nr(v),j,mt),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(N,`center`,i.center),A.setValue(N,`modelViewMatrix`,i.modelViewMatrix),A.setValue(N,`normalMatrix`,i.normalMatrix),A.setValue(N,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];an.update(n,w),an.bind(n,w)}}return w}function or(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return ee},this.getRenderTarget=function(){return M},this.setRenderTargetTextures=function(e,t,n){let r=F.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),F.get(e.texture).__webglTexture=t,F.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=F.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){M=e,j=t,ee=n;let r=null,i=!1,a=!1;if(e){let o=F.get(e);if(o.__useDefaultFramebuffer!==void 0){P.bindFramebuffer(N.FRAMEBUFFER,o.__webglFramebuffer),ae.copy(e.viewport),se.copy(e.scissor),le=e.scissorTest,P.viewport(ae),P.scissor(se),P.setScissorTest(le),te=-1;return}if(o.__webglFramebuffer===void 0)mt.setupRenderTarget(e);else if(o.__hasExternalTextures)mt.rebindTextures(e,F.get(e.texture).__webglTexture,F.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&F.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);mt.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=F.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&mt.useMultisampledRTT(e)===!1?F.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,ae.copy(e.viewport),se.copy(e.scissor),le=e.scissorTest}else ae.copy(xe).multiplyScalar(ve).round(),se.copy(Ce).multiplyScalar(ve).round(),le=Ee;if(n!==0&&(r=O),P.bindFramebuffer(N.FRAMEBUFFER,r)&&P.drawBuffers(e,r),P.viewport(ae),P.scissor(se),P.setScissorTest(le),i){let r=F.get(e.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=F.get(e.textures[t]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=F.get(e.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,t.__webglTexture,n)}te=-1};function sr(e){let t=F.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=ft.textureFormatReadable(e.format),t.__typeReadable=ft.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){L(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=F.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=P.getBoundFramebuffer(N.READ_FRAMEBUFFER);P.bindFramebuffer(N.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+s);let u=sr(o);if(u.__formatReadable===!1){L(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){L(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&N.readPixels(t,n,r,i,nn.convert(c),nn.convert(l),a)}finally{P.bindFramebuffer(N.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=F.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=P.getBoundFramebuffer(N.READ_FRAMEBUFFER);P.bindFramebuffer(N.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+s);let f=sr(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,p),N.bufferData(N.PIXEL_PACK_BUFFER,a.byteLength,N.STREAM_READ),N.readPixels(t,n,r,i,nn.convert(u),nn.convert(d),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),P.bindFramebuffer(N.READ_FRAMEBUFFER,o);let m=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await rr(N,m,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,p),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,a),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(p),N.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;mt.setTexture2D(e,0),P.activeTexture(N.TEXTURE0),N.copyTexSubImage2D(N.TEXTURE_2D,n,0,0,o,s,i,a),P.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=nn.convert(t.format),_=nn.convert(t.type),v;t.isData3DTexture?(mt.setTexture3D(t,0),v=N.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(mt.setTexture2DArray(t,0),v=N.TEXTURE_2D_ARRAY):(mt.setTexture2D(t,0),v=N.TEXTURE_2D),P.activeTexture(N.TEXTURE0),P.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,t.flipY),P.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),P.pixelStorei(N.UNPACK_ALIGNMENT,t.unpackAlignment);let y=P.getParameter(N.UNPACK_ROW_LENGTH),b=P.getParameter(N.UNPACK_IMAGE_HEIGHT),x=P.getParameter(N.UNPACK_SKIP_PIXELS),S=P.getParameter(N.UNPACK_SKIP_ROWS),C=P.getParameter(N.UNPACK_SKIP_IMAGES);P.pixelStorei(N.UNPACK_ROW_LENGTH,h.width),P.pixelStorei(N.UNPACK_IMAGE_HEIGHT,h.height),P.pixelStorei(N.UNPACK_SKIP_PIXELS,l),P.pixelStorei(N.UNPACK_SKIP_ROWS,u),P.pixelStorei(N.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=F.get(e),r=F.get(t),h=F.get(n.__renderTarget),g=F.get(r.__renderTarget);P.bindFramebuffer(N.READ_FRAMEBUFFER,h.__webglFramebuffer),P.bindFramebuffer(N.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,F.get(e).__webglTexture,i,d+n),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,F.get(t).__webglTexture,a,m+n)),N.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,N.DEPTH_BUFFER_BIT,N.NEAREST);P.bindFramebuffer(N.READ_FRAMEBUFFER,null),P.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||F.has(e)){let n=F.get(e),r=F.get(t);P.bindFramebuffer(N.READ_FRAMEBUFFER,k),P.bindFramebuffer(N.DRAW_FRAMEBUFFER,A);for(let e=0;e<c;e++)w?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,n.__webglTexture,i),T?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,r.__webglTexture,a),i===0?T?N.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):N.copyTexSubImage2D(v,a,f,p,l,u,o,s):N.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,N.COLOR_BUFFER_BIT,N.NEAREST);P.bindFramebuffer(N.READ_FRAMEBUFFER,null),P.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?N.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?N.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):N.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):N.texSubImage2D(N.TEXTURE_2D,a,f,p,o,s,g,_,h);P.pixelStorei(N.UNPACK_ROW_LENGTH,y),P.pixelStorei(N.UNPACK_IMAGE_HEIGHT,b),P.pixelStorei(N.UNPACK_SKIP_PIXELS,x),P.pixelStorei(N.UNPACK_SKIP_ROWS,S),P.pixelStorei(N.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&N.generateMipmap(v),P.unbindTexture()},this.initRenderTarget=function(e){F.get(e).__webglFramebuffer===void 0&&mt.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?mt.setTextureCube(e,0):e.isData3DTexture?mt.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?mt.setTexture2DArray(e,0):mt.setTexture2D(e,0),P.unbindTexture()},this.resetState=function(){j=0,ee=0,M=null,P.reset(),rn.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return xn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=wr._getDrawingBufferColorSpace(e),t.unpackColorSpace=wr._getUnpackColorSpace()}};function _2(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new G;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=v2(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=v2(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function v2(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;let c=s.isInterleavedBufferAttribute?le:s.gpuType;if(i===-1&&(i=c),i!==c)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new is(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}var y2=new Float64Array(1),b2=new Int32Array(y2.buffer);function x2(e,t=1e-4){t=Math.max(t,2**-52);let n=e.getIndex(),r=Object.values(e.attributes),i=0;for(let e of r)i+=e.itemSize;let a=r.length>0?r[0].count:0,o=n?n.count:a,s=t*.5,c=10**Math.log10(1/t),l=s*c,u=new Float64Array(a*i),d=0;for(let e of r){let t=e.itemSize;for(let n=0;n<a;n++)for(let r=0;r<t;r++){let t=Math.trunc(e.getComponent(n,r)*c+l)+0;u[n*i+d+r]=t===t?t:.5}d+=t}let f=1;for(;f<a*2;)f<<=1;let p=f-1,m=new Uint32Array(f).fill(0xffffffff),h=new Uint32Array(a).fill(0xffffffff),g=new Uint32Array(a),_=new Uint32Array(o),v=0;for(let e=0;e<o;e++){let t=n?n.getX(e):e,r=h[t];if(r===0xffffffff){let e=t*i,n=-0x7ee3623b;for(let t=0;t<i;t++)y2[0]=u[e+t],n^=b2[0]^b2[1],n=Math.imul(n,0x9e3779b1),n^=n>>>16;n=Math.imul(n,0x85ebca6b),n^=n>>>13,n=Math.imul(n,0xc2b2ae35),n^=n>>>16;let a=n&p;for(;;){let n=m[a];if(n===0xffffffff){g[v]=t,r=v++,m[a]=t;break}let o=n*i,s=!0;for(let t=0;t<i;t++)if(u[o+t]!==u[e+t]){s=!1;break}if(s){r=h[n];break}a=a+1&p}h[t]=r}_[e]=r}let y=g.subarray(0,v),b=new Map,x=e.clone();for(let t in e.attributes)x.setAttribute(t,S2(e.attributes[t],y,b));for(let t in e.morphAttributes)x.morphAttributes[t]=e.morphAttributes[t].map(e=>S2(e,y,b));return x.setIndex(v>65535?new os(_.buffer,1):new as(_,1)),x}function S2(e,t,n=new Map){let r=e.isInterleavedBufferAttribute,i=r?e.data:e,a=r?i.stride:e.itemSize,o=r?n.get(i):void 0;if(o===void 0){let s=new i.array.constructor(t.length*a);for(let e=0;e<t.length;e++)for(let n=0;n<a;n++)s[e*a+n]=i.array[t[e]*a+n];(o=r?new i.constructor(s,a,i.meshPerAttribute):new e.constructor(s,e.itemSize,e.normalized,e.meshPerAttribute)).setUsage(i.usage),r&&n.set(i,o)}let s=r?new e.constructor(o,e.itemSize,e.offset,e.normalized):o;return s.name=e.name,r||(s.gpuType=e.gpuType),s}var C2=(e,t)=>{let n=Math.sin(e*127.1+t*311.7)*43758.5453;return n-Math.floor(n)};function w2(e,t){let[n,r]=[Math.floor(e),Math.floor(t)],[i,a]=[e-n,t-r],[o,s]=[i*i*(3-2*i),a*a*(3-2*a)];return(C2(n,r)*(1-o)+C2(n+1,r)*o)*(1-s)+(C2(n,r+1)*(1-o)+C2(n+1,r+1)*o)*s}function T2(e,t,n=4){let[r,i,a]=[0,1,0];for(let o=0;o<n;o++,i/=2,e=e*2+17.3,t=t*2+9.1)r+=w2(e,t)*i,a+=i;return r/a}var E2=_r.clamp,X=_r.smoothstep,e4=_r.lerp,t4=class{parts=[];add(e,t,n){let r=e.index?e.toNonIndexed():e.clone();for(let e of Object.keys(r.attributes))[`position`,`normal`].includes(e)||r.deleteAttribute(e);r.attributes.normal||r.computeVertexNormals();let i=r.attributes.position,a=new Float32Array(i.count*3),o=typeof t==`string`?new U(t):null;for(let e=0;e<i.count;e++)(o??t(i.getX(e),i.getY(e),i.getZ(e),e)).toArray(a,e*3);return r.setAttribute(`color`,new is(a,3)),n&&r.applyMatrix4(n),this.parts.push(r),this}box(e,t,n,r,i,a,o,s=0){return this.add(new vu(e,t,n),o,Z(r,i,a,s))}get any(){return this.parts.length>0}merge(){return _2(this.parts)}mesh(e){return new K(this.merge(),e)}},n4=[],r4=new Map;function i4(e){return r4.set(e,n4.length),n4.push(e),e}function a4(e){let t=new Map;for(let n of e.children)n instanceof K&&t.set(n.material,[...t.get(n.material)??[],n]);for(let[n,r]of t){let t=r.map(e=>{e.removeFromParent(),e.updateMatrix();let t=(e.geometry.index?e.geometry.toNonIndexed():e.geometry.clone()).applyMatrix4(e.matrix);for(let e of Object.keys(t.attributes))[`position`,`normal`].includes(e)||t.deleteAttribute(e);return t});e.add(new K(x2(_2(t)),n))}}var Z=(e,t,n,r=0,i=1)=>new H().compose(new B(e,t,n),new vr().setFromAxisAngle(new B(0,1,0),r),new B(i,i,i));function o4(e,t){if(typeof document>`u`)return new si;let[n,r]=typeof e==`number`?[e,e]:e,i=document.createElement(`canvas`);i.width=n,i.height=r,t(i.getContext(`2d`),n,r);let a=new mu(i);return a.colorSpace=mn,a.anisotropy=8,a}var s4=null;function c4(){if(s4)return s4;let e=b(8),t=t=>{let n=Array.from({length:t*t},e);return(e,r)=>{let[i,a]=[Math.floor(e*t),Math.floor(r*t)],[o,s]=[X(e*t-i,0,1),X(r*t-a,0,1)],c=(e,r)=>n[r%t*t+e%t];return(c(i,a)*(1-o)+c(i+1,a)*o)*(1-s)+(c(i,a+1)*(1-o)+c(i+1,a+1)*o)*s}},[n,r,i]=[t(8),t(16),t(43)],a=new Uint8Array(65536);for(let e=0;e<16384;e++){let[t,o]=[e%128/128,Math.floor(e/128)/128];a.set([(r(t,o)*.6+i(t,o)*.4)*255,n(t,o)*255,r(t,o)*255,255],e*4)}return s4=new _l(a,128,128),s4.wrapS=s4.wrapT=D,s4.magFilter=M,s4.minFilter=ne,s4.generateMipmaps=!0,s4.needsUpdate=!0,s4}function l4(e={}){let t=h4(e,!1);e.thin||(t.userData.far=h4(e,!0)),t.userData.thin=e.thin,t.userData.many=e.many,t.userData.single=e.single;let{map:n,soft:r,mixed:i,thin:a,brush:o=.22,double:s=!1}=e;return n||r||i||a||(t.userData.paint={brush:o,double:s}),i4(t)}var u4=[],d4=()=>u4.push(l4({mixed:!0}),l4({mixed:!0,double:!0})),f4=[35,135],p4=[285,365],m4=`if (smoothstep(${p4[0]}., ${p4[1]}., far) > fract(52.98 * fract(dot(gl_FragCoord.xy, vec2(.0671, .00584)))) * .98 + .01) discard;`;function h4(e,t){let{map:n=null,brush:r=.22,double:i=!1,soft:a=!1,vertex:o=!0,color:s=`#fff`,thin:c=0,mixed:l=!1}=e,u=new wp({map:n,vertexColors:o,color:s,side:i||a?2:0,gradientMap:x4()});return u.onBeforeCompile=e=>{e.uniforms.grain={value:c4()},e.uniforms.brush={value:r},Object.assign(e.uniforms,_4),a&&(e.uniforms.wind=y4,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
uniform float wind;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
      transformed.xz += sin(wind * 2.2 + instanceMatrix[3].x * .4 + instanceMatrix[3].z * .3) * vec2(.1, .06) * max(position.y, 0.);`)),c&&(e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute float rank;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
      float lim = mix(${f4[1]}., ${f4[0]}., sqrt(rank / ${c}.));
      transformed *= smoothstep(lim, lim * .72, -(modelViewMatrix * instanceMatrix * vec4(0., 0., 0., 1.)).z);`)),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vBrush;`).replace(`#include <project_vertex>`,`#include <project_vertex>
      vec4 brushAt = vec4(transformed, 1.0);
      #ifdef USE_INSTANCING
      brushAt = instanceMatrix * brushAt;
      #endif
      vBrush = (modelMatrix * brushAt).xyz;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vBrush; uniform sampler2D grain; uniform float brush;${v4}`).replace(`#include <color_fragment>`,`#include <color_fragment>
      vec2 flat2 = vec2(vBrush.x + vBrush.y * .8, vBrush.z - vBrush.y * 1.3);
      float strokes = texture2D(grain, flat2 * .085).r;
      float wash = texture2D(grain, flat2 * .017).g;
      diffuseColor.rgb *= 1.0 + ${l?`vColor.a`:`brush`} * (strokes - .5) * 2.0;
      diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(1.1, 1.0, .84), wash * .6);`),e.fragmentShader=e.fragmentShader.replace(`#include <lights_fragment_end>`,`#include <lights_fragment_end>
      if (lampAt.w > 0.) reflectedLight.directDiffuse += diffuseColor.rgb * beams(vBrush, inverseTransformDirection(normal, viewMatrix));`),t&&(e.fragmentShader=e.fragmentShader.replace(`#include <clipping_planes_fragment>`,`float far = length(vViewPosition); ${m4}`)),a&&(e.fragmentShader=e.fragmentShader.replace(`#include <normal_fragment_begin>`,`#include <normal_fragment_begin>
normal = normalize(vNormal);`))},u.customProgramCacheKey=()=>`${a}${t}${c}${l}`,u}function g4(e={}){let{map:t=null,clear:n=!1,bright:r=1}=e,i=new wc({map:t,vertexColors:!0,side:2,forceSinglePass:!0,transparent:n,depthWrite:!n});return i.color.setScalar(r),i.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying float far;`).replace(`#include <project_vertex>`,`#include <project_vertex>
far = length(mvPosition.xyz);`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying float far;`).replace(`#include <clipping_planes_fragment>`,m4)},i4(i)}var _4={lampAt:{value:new ci},lampTo:{value:new z(0,-1)}},v4=`
uniform vec4 lampAt; uniform vec2 lampTo;
vec3 beams(vec3 p, vec3 n) {
  if (lampAt.w <= 0.) return vec3(0.);
  vec3 r = p - lampAt.xyz;
  float on = dot(r.xz, lampTo);
  if (on < .5 || on > 75.) return vec3(0.);
  float far = length(r), aside = abs(dot(r.xz, vec2(-lampTo.y, lampTo.x)));
  float cone = smoothstep(1.5, .05, aside / on) * smoothstep(.42, .02, r.y / on);
  float face = max(-dot(n, r) / far, 0.);
  return vec3(1., .66, .27) * lampAt.w * cone * sqrt(face) * (1. - .55 * abs(n.y)) * smoothstep(.5, 12., on) * smoothstep(75., 30., on) / (1. + far * far / 700.);
}`,y4={value:0},b4=null;function x4(){if(b4)return b4;let e=new Uint8Array(256);for(let t=0;t<64;t++){let n=t/63,r=.1+.62*X(n,.42,.68)+.28*X(n,.66,.98);e.set([r*255,r*255,r*255,255],t*4)}return b4=new _l(e,64,1),b4.minFilter=b4.magFilter=M,b4.needsUpdate=!0,b4}function S4(){let e=new ha,t=(e,t,n)=>n?new is(e===`normal`?new Int8Array(12):new Uint8Array(12),4,!0):new is(new Float32Array(3*t),t);for(let n of n4){if(!(n instanceof nc))continue;let{far:r,thin:i,many:a,single:o,only:s}=n.userData,{map:c,vertexColors:l}=n;if(n.userData.paint&&!l&&!a)continue;let u=(a,o=!a)=>{let u=new G,d=(e,n)=>u.setAttribute(e,t(e,n,o&&(e===`normal`||e===`color`)));if(d(`position`,3),n instanceof bp)for(let[,e,t]of n.vertexShader.matchAll(/attribute (float|vec\d) ([^;]+);/g))for(let n of t.split(`,`))d(n.trim(),e===`float`?1:Number(e.slice(3)));(!(n instanceof bp)||/= ?normal/.test(n.vertexShader))&&d(`normal`,3),(c||/\buv\b/.test(n.vertexShader??``))&&d(`uv`,2),l&&d(`color`,3),u.setIndex([0,1,2]);for(let t of r?[n,r]:[n]){let n=new K(u,t);if(a){let e=new El(u,t,1);s&&e.setColorAt(0,new U),i&&(u.setAttribute(`rank`,new vl(new Float32Array(1),1)),e.setColorAt(0,new U)),n=e}e.add(n)}};!i&&!s&&u(!1),o&&u(!1,!1),(i||a)&&u(!0,!!s)}return e}var C4=[`lava`,`temple`,`reef`],w4={deep:30,way:170,shut:104},T4=e=>e===`lava`||e===`reef`,E4=[[{region:`maple`,light:`day`,odds:[1,.3]},{region:`bamboo`,light:`bamboo`,odds:[1,.5]},{region:`cherry`,light:`cherry`,odds:[1,.5]},{region:`snow`,light:`snow`,odds:[1,.6]},{region:`torii`,light:`torii`,odds:[0,1.2],from:2600},{region:`flowers`,light:`flowers`,odds:[0,1.2],from:2600},{region:`palm`,light:`palm`,odds:[0,1.3],from:3600},{region:`jungle`,light:`jungle`,odds:[1.2,1.2],from:2700}],[{region:`maple`,light:`golden`,odds:[1,.35]},{region:`bigsur`,light:`bigsur`,odds:[1,.7]},{region:`desert`,light:`desert`,odds:[0,1.5],from:5e3}],[{region:`maple`,light:`dusk`,odds:[1,.35]},{region:`village`,light:`dusk`,odds:[1,.7]},{region:`festival`,light:`festival`,odds:[0,1.5],from:5e3}],[{region:`maple`,light:`night`,odds:[1,.35]},{region:`ice`,light:`ice`,odds:[.5,1.4],from:8e3},{region:`neon`,light:`neon`,odds:[0,1.4],from:7e3},{region:`star`,light:`star`,odds:[0,1.4],from:11e3}],[{region:`clouds`,light:`clouds`,odds:[1,.8]},{region:`maple`,light:`dawn`,odds:[.8,.3]},{region:`islands`,light:`islands`,odds:[0,1.7],from:14e3}]],e3=7e3,t3={temple:{from:3600,long:[7,6]},reef:{from:7e3,long:[14,12]},lava:{from:10500,long:[14,12]}},n3=2600,[r3,i3]=[0,3],[a3,o3]=[260,420],s3=new Set([`cherry`,`bigsur`,`clouds`,`palm`,`star`,`islands`,`ice`]),c3=[`clouds`,`star`,`islands`],l3=[`village`,`festival`,`torii`,`flowers`,`palm`,`desert`,`star`,`neon`,`islands`,`ice`,`jungle`],u3={palm:[-15.2,.3],star:[17,.7],islands:[9,.9],neon:[3,.6],desert:[0,.7],ice:[-14.2,.25],jungle:[0,.7]},d3=560,f3={tunnel:[`maple`,`bamboo`,`snow`,`desert`,`flowers`],bridge:[`maple`,`bamboo`,`snow`,`cherry`,`bigsur`],gallery:[`maple`,`snow`,`cherry`,`bigsur`,`clouds`],fall:[`maple`,`snow`,`cherry`],train:[`maple`,`snow`],temple:[`maple`,`bamboo`,`cherry`,`snow`,`torii`],reef:[`cherry`,`bigsur`,`palm`,`maple`],lava:[`maple`,`bamboo`,`snow`,`desert`,`bigsur`]},p3=e=>(e=Math.min(Math.max(e,0),1))*e*(3-2*e),m3=class{marks=[];legs=[];ends=-600;hour;second=!1;past=[];home;random;luck;indoors=0;seen=0;free=380;used=[];ids=0;road;lines=new Map;constructor(e,t){this.road=e,this.random=b(t^0x5bd1e995),this.home=t%8==0,this.luck=b(t^49734321),this.hour=this.home?r3:Math.floor(this.luck()*E4.length),e.lie=(e,t)=>this.lift(e,t),e.flat=e=>[e-100,e-50,e].some(e=>this.much(e,...l3)>.2),e.settle(0)}lift(e,t){let{a:n,b:r,t:i}=this.blend(e,`region`,d3),[a,o]=[u3[n]??[0,1],u3[r]??[0,1]];return a[0]+(o[0]-a[0])*i+t*(a[1]+(o[1]-a[1])*i)-this.dip(e)}dip(e){for(let t of this.marks)if(T4(t.kind)&&e>t.from&&e<t.to)return w4.deep*p3(Math.min(e-t.from,t.to-e)/w4.way);return 0}roofed(e){let t=this.within(e,...C4);return t&&T4(t.kind)?p3((Math.min(e-t.from,t.to-e)-w4.shut+30)/34):this.span(`temple`,e,14)}leg(){let{hour:e,past:t,ends:n,luck:r}=this,i=!this.legs.length&&this.home,a=E4[e].map(r=>{let i=t.lastIndexOf(r)<0?9:t.slice(t.lastIndexOf(r)+1).filter(t=>E4[e].includes(t)).length,[a,o]=r.odds,s=p3((n-(r.from??1500))/e3);return n<(r.from??-1/0)?0:(a+(o-a)*s||.05)*[0,.45,1][Math.min(i,2)]}),o=r()*a.reduce((e,t)=>e+t,0),s=a.findIndex(e=>e>0&&(o-=e)<=0);(s<0||i)&&(s=0);let{region:c,light:l}=E4[e][s];t.push(E4[e][s]),this.legs.push({from:n,region:c,light:l}),this.ends+=(t.length===1?1500:1250)+r()*450,(e===r3||e===i3&&n>9e3)&&!this.second?this.second=!0:[this.hour,this.second]=[(e+1)%E4.length,!1]}blend(e,t,n){for(;this.ends<e+n;)this.leg();let r=this.legs.length-1;for(;r>0&&this.legs[r].from>e;)r--;let[i,a]=[this.legs[r],this.legs[r+1]];return a&&e>a.from-n/2?{a:i[t],b:a[t],t:p3((e-a.from+n/2)/n)}:r&&e<i.from+n/2?{a:this.legs[r-1][t],b:i[t],t:p3((e-i.from+n/2)/n)}:{a:i[t],b:i[t],t:0}}region(e){return this.blend(e,`region`,a3)}light(e){let t=this.within(e,...C4),{a:n,b:r,t:i}=this.blend(e,`light`,o3);return t?{a:n,b:t.kind,t:p3((Math.min(e-t.from-4,t.to-(t.kind===`lava`?64:22)-e)-(T4(t.kind)?w4.shut-44:0))/(T4(t.kind)?56:34))}:{a:n,b:r,t:i}}much(e,...t){let{a:n,b:r,t:i}=this.region(e);return(t.includes(n)?1-i:0)+(t.includes(r)?i:0)}sea(e){let{a:t,b:n,t:r}=this.region(e);return(s3.has(t)?1-r:0)+(s3.has(n)?r:0)}span(e,t,n){let r=0;for(let i of this.marks)i.kind===e&&t>i.from-n&&t<i.to+n&&(r=Math.max(r,p3(Math.min(t-i.from+n,i.to+n-t)/n)));return r}within(e,...t){return this.marks.find(n=>t.includes(n.kind)&&e>=n.from&&e<n.to)??null}extend(e){let{corners:t}=this.road;for(let e=0;e+1<t.length;e++){let n=t[e];if(n.end<=this.seen)continue;let r=this.seen;this.seen=n.end,this.site(n,r,t[e+1].start)}if(this.marks.some(t=>t.to<e-700)){for(let t of this.marks)t.to<e-700&&this.lines.delete(t.id);this.marks=this.marks.filter(t=>t.to>=e-700)}for(;this.legs.length>2&&this.legs[2].from<e-900;)this.legs.shift()}pure(e,t){let[n,r]=[this.region(e),this.region(t)];return!n.t&&!r.t&&n.a===r.a?n.a:null}site(e,t,n){let{road:r,random:i}=this,a=[...r.ramps.map(e=>[e.s-70,e.s+210]),...r.hauls.map(e=>[e.s-70,e.s+230]),...r.blocks.map(e=>[e.s-40,e.s+40]),...r.narrows.map(e=>[e.start-30,e.end+90]),...r.rocks.map(e=>[e.s-170,e.s+45])].sort((e,t)=>e[0]-t[0]),o=[],s=Math.max(this.free,t);for(let[t,r]of[...a,[n,n]])t-s>200&&s<e.end&&o.push([s,Math.min(t,n)]),s=Math.max(s,r);let c=[];this.hall(e,t,n,c);let l=(e,t,n,i=(t+n)/2,a=90)=>{if(r.meets.some(e=>t<e.to+200+70&&n>e.from-200-70))return;let o=this.pure(t-a,n+a);o&&f3[e].includes(o)&&c.push({id:0,kind:e,from:t,to:n,s:i})};for(let[t,n]of o){let[r,i]=[Math.ceil(t/48),Math.floor(n/48)];for(let[n,a]of[[`tunnel`,5],[`bridge`,5],[`gallery`,4],[`tunnel`,4],[`bridge`,4]]){if(i-r<a||c.some(e=>e.kind===n&&e.from>t))continue;let o=r,s=1/0;for(let t=r;t+a<=i;t++){let r=Math.max(Math.min((t+a)*48,e.end)-Math.max(t*48,e.start),0)*(n===`gallery`?-1:1);r<s&&([o,s]=[t,r])}n===`bridge`&&s>90||l(n,o*48,(o+a)*48)}}let u=e.start+(e.end-e.start)*.55;if(e.dir>0&&u-40>this.free&&l(`fall`,u-26,u+26,u),e.dir<0&&e.start-420>this.free-150&&l(`train`,e.start-420,e.start+430,e.start,0),!c.length)return;let d=e=>(this.used.lastIndexOf(e.kind)<0?99:this.used.length-this.used.lastIndexOf(e.kind))+i()*1.5,f=c.find(e=>C4.includes(e.kind))??c.map(e=>[d(e),e]).sort((e,t)=>t[0]-e[0])[0][1];C4.includes(f.kind)&&(this.indoors=f.to),this.used.push(f.kind),this.marks.push({...f,id:++this.ids}),this.free=f.to+180}hall(e,t,n,r){let{road:i}=this,a=Math.max(this.free,t,this.indoors+n3),o=C4.filter(e=>a>t3[e].from).map(e=>[this.used.lastIndexOf(e),e]).sort((e,t)=>e[0]-t[0]).map(([,e])=>e),s=[...i.narrows.map(e=>[e.start-60,e.end+110]),...i.rocks.map(e=>[e.s-200,e.s+60]),...i.meets.map(e=>[e.from-200-90,e.to+200+90]),...i.blocks.filter(e=>e.kind===`fallen`||e.kind===`rocks`).map(e=>[e.s-40,e.s+40])].sort((e,t)=>e[0]-t[0]);for(let t of o)for(let i of t3[t].long){let o=a;for(let[a,c]of[...s,[n,n]]){let[s,l]=[Math.ceil(o/48),Math.floor(Math.min(a,n)/48)];for(let n=s;n+i<=l&&n*48<e.end;n++){let[e,a]=[n*48,(n+i)*48],o=this.pure(e-90,a+90);if(o&&f3[t].includes(o)&&!this.blend(e-20,`light`,o3).t&&!this.blend(a+20,`light`,o3).t){r.push({id:0,kind:t,from:e,to:a,s:(e+a)/2});return}}o=Math.max(o,c)}}}line(e){let t=this.lines.get(e.id);return t||this.lines.set(e.id,t=new h3(this.road,e)),t}},h3=class{points=[];y;leaves;constructor(e,t){this.y=e.y(t.s)-.6;let n=[];for(let r=t.from;r<t.s;r+=6){let a=e.at(r),o=i+23+92*(1-p3((r-t.from)/300));n.push([a.x+Math.cos(a.h)*o,a.z-Math.sin(a.h)*o])}let r=n.length,a=e.at(t.s),o=a.h+.12,[s,c]=[a.x+Math.cos(a.h)*(i+23),a.z-Math.sin(a.h)*(i+23)];for(let e=0;e<430;e+=6)n.push([s+Math.sin(o)*e,c+Math.cos(o)*e]);for(let e=0;e<12;e++)n=n.map((e,t)=>t&&t<n.length-1?[(n[t-1][0]+e[0]*2+n[t+1][0])/4,(n[t-1][1]+e[1]*2+n[t+1][1])/4]:e);let l=0;n.forEach(([e,t],r)=>{r&&(l+=Math.hypot(e-n[r-1][0],t-n[r-1][1])),this.points.push({x:e,z:t,u:l})}),this.leaves=this.points[Math.min(r,this.points.length-1)].u}get long(){return this.points.at(-1).u}at(e){let{points:t}=this,n=1;for(;n<t.length-1&&t[n].u<e;)n++;let[r,i]=[t[n-1],t[n]],a=(e-r.u)/(i.u-r.u);return{x:r.x+(i.x-r.x)*a,z:r.z+(i.z-r.z)*a,h:Math.atan2(i.x-r.x,i.z-r.z)}}away(e,t){let n=1/0;for(let r of this.points)n=Math.min(n,(r.x-e)**2+(r.z-t)**2);return Math.sqrt(n)}},g3={aurora:0,sun:[.42,.74,.52],sunC:`#fff1d2`,sunI:3.1,hemi:[`#a9c8ff`,`#b98a92`],hemiI:1.35,env:.8,high:`#1766d1`,mid:`#4fa3ee`,low:`#d3ecfa`,glow:`#ffeebf`,glowI:0,glowAt:[.2,.3,-1],glowWide:20,disc:0,range:`#ffffff`,rangeMix:0,cloud:`#ffffff`,cloudA:1,stars:0,haze:`#aed0e9`,hazeFrom:110,hazeLong:520,hazeMax:.75,leaf:[1,1,1],water:[1,1,1],sea:[`#1f74bc`,`#4cc4cc`,`#d6f0fb`],fog:[`#8d7cc0`,`#ee9fa8`,`#ffe2bd`],lamps:0,heads:0},_3={day:g3,golden:{...g3,sun:[.72,.36,.45],sunC:`#ffb765`,sunI:3.6,hemi:[`#b7a4d8`,`#c07a68`],hemiI:1.25,high:`#3f6fc0`,mid:`#f0a878`,low:`#ffdf9c`,glow:`#ffc25e`,glowI:.7,glowAt:[.16,.12,-1],glowWide:9,disc:1,range:`#b77f8e`,rangeMix:.5,cloud:`#ffd3a8`,haze:`#f3b27c`,hazeLong:430,leaf:[1.1,.92,.74],water:[1.35,.95,.72]},dusk:{...g3,sun:[.3,.6,.6],sunC:`#a99cff`,sunI:1.35,hemi:[`#7d7fe0`,`#a0607e`],hemiI:1.2,env:.4,high:`#232a74`,mid:`#8a5aa8`,low:`#ff9d7c`,glow:`#ff8a5c`,glowI:.55,glowAt:[-.1,.05,-1],glowWide:7,range:`#5a4a8c`,rangeMix:.72,cloud:`#c98ab8`,haze:`#8a66a6`,hazeLong:400,leaf:[.4,.27,.46],water:[.75,.55,.85],stars:.5,sea:[`#3a3a78`,`#6a5a98`,`#ffb09a`],lamps:1,heads:.6},night:{...g3,sun:[-.3,.7,.4],sunC:`#9db8ff`,sunI:.95,hemi:[`#4a63b8`,`#2c3260`],hemiI:.95,env:.22,high:`#070d2e`,mid:`#142456`,low:`#35508c`,glow:`#cfe0ff`,glowI:.5,glowAt:[.2,.42,-1],glowWide:60,disc:2,range:`#1c2c5c`,rangeMix:.86,cloud:`#3c5088`,cloudA:.7,haze:`#1e3468`,hazeLong:380,leaf:[.11,.13,.27],water:[.4,.5,.8],stars:1,sea:[`#142452`,`#24406e`,`#5a78b0`],lamps:1.2,heads:1},dawn:{...g3,sun:[.6,.42,.55],sunC:`#ffd0c0`,sunI:2.5,hemi:[`#b9b6f0`,`#c890a0`],hemiI:1.45,high:`#6d9ae0`,mid:`#e8b8d4`,low:`#ffe3cf`,glow:`#ffd9b0`,glowI:.6,glowAt:[-.2,.08,-1],glowWide:10,disc:1,range:`#b7a3d0`,rangeMix:.5,cloud:`#ffd8dc`,haze:`#eec9d8`,hazeFrom:45,hazeLong:230,hazeMax:.92,leaf:[1,.86,.9],water:[1.3,1.05,1.15]},bamboo:{...g3,haze:`#a9d0b0`,hazeFrom:60,hazeLong:330,hazeMax:.8,sunC:`#f4ffd0`,hemi:[`#c0e8c8`,`#7c9460`],range:`#7fb09a`,rangeMix:.35},snow:{...g3,sunC:`#fff0e0`,sunI:2.5,hemi:[`#c4dcff`,`#a9b8dc`],hemiI:1.6,high:`#3f86d8`,mid:`#8fc0ee`,low:`#e8f4fc`,range:`#d4e6fa`,rangeMix:.72,haze:`#cfe2f4`,hazeFrom:70,hazeLong:340,hazeMax:.85,water:[1.05,1.12,1.2]},cherry:{...g3,high:`#1f78dc`,mid:`#6cb8f4`,low:`#e4f4fc`,haze:`#a4cdec`},bigsur:{...g3,sun:[.62,.4,.5],sunC:`#ffd2a6`,sunI:2.9,hemi:[`#b4b8ec`,`#c09484`],hemiI:1.35,high:`#5f8fd6`,mid:`#e4b4c4`,low:`#ffe0bc`,glow:`#ffcf9a`,glowI:.55,glowAt:[-.3,.1,-1],glowWide:9,disc:1,range:`#a890b8`,rangeMix:.55,cloud:`#ffd6cc`,haze:`#e6c0c4`,hazeFrom:80,hazeLong:330,hazeMax:.85,water:[1,.9,1],sea:[`#3a6a96`,`#7fb4b8`,`#ffd2b8`]},clouds:{...g3,sun:[.62,.42,.42],sunC:`#ffd3a8`,sunI:3,hemi:[`#bdb8f4`,`#d09aa0`],hemiI:1.4,high:`#4a7fd6`,mid:`#f0b8b4`,low:`#ffe6bc`,glow:`#ffd894`,glowI:.75,glowAt:[.22,.07,-1],glowWide:12,disc:1,range:`#a98fc0`,rangeMix:.6,cloud:`#ffd9cc`,cloudA:.8,haze:`#f6cfc4`,hazeFrom:90,hazeLong:420,hazeMax:.8,leaf:[1.04,.9,.86],sea:[`#6a78b0`,`#b0a0c0`,`#ffe0cc`]},torii:{...g3,sun:[.62,.52,-.35],sunC:`#ffe0a0`,sunI:3,hemi:[`#a8c89a`,`#a0603c`],hemiI:1.15,env:.6,high:`#6fb0d8`,mid:`#c8e4c0`,low:`#fff2c0`,glow:`#fff0b0`,glowI:.8,glowAt:[.05,.12,-1],glowWide:5,cloudA:0,range:`#8fbf8a`,rangeMix:.8,haze:`#ffe49c`,hazeFrom:45,hazeLong:230,hazeMax:.8,leaf:[1.05,.95,.8]},flowers:{...g3,sun:[.55,.5,.45],sunC:`#ffdfae`,sunI:3.1,hemi:[`#b4c4ff`,`#b88ab0`],hemiI:1.35,high:`#2f7bd8`,mid:`#86c0f4`,low:`#ffe9d2`,glow:`#fff0c8`,glowI:.35,glowAt:[-.3,.12,-1],glowWide:7,range:`#9a94d6`,rangeMix:.6,cloud:`#fff2ea`,haze:`#d3c4ec`,hazeFrom:130,hazeLong:620,hazeMax:.8},palm:{...g3,sun:[.75,.34,-.28],sunC:`#ffb25c`,sunI:3.3,hemi:[`#b8b0ea`,`#d08a68`],hemiI:1.35,high:`#3e78cc`,mid:`#f7a98c`,low:`#ffe29a`,glow:`#ffc860`,glowI:.85,glowAt:[.3,.085,-1],glowWide:9,disc:1,range:`#c08aa0`,rangeMix:.7,cloud:`#ffc6a4`,haze:`#ffc490`,hazeFrom:110,hazeLong:520,hazeMax:.7,sea:[`#1f86a6`,`#4fd0c4`,`#ffd89a`],leaf:[1,.9,.7],water:[1.1,1,.85]},desert:{...g3,sun:[.86,.3,.2],sunC:`#ffb070`,sunI:3.5,hemi:[`#8f9cf0`,`#c0684a`],hemiI:1.3,high:`#2f66c4`,mid:`#8fb4e4`,low:`#ffd3a0`,glow:`#ffd090`,glowI:.3,glowAt:[.4,.08,-1],glowWide:6,range:`#c87a62`,rangeMix:1,cloud:`#ffd9c0`,cloudA:.8,haze:`#f0a878`,hazeFrom:120,hazeLong:560,hazeMax:.75},festival:{...g3,sun:[-.3,.6,.5],sunC:`#ffb27c`,sunI:1.15,hemi:[`#5a5cb8`,`#b0563c`],hemiI:1.15,env:.3,high:`#0b1040`,mid:`#141c60`,low:`#4a3a90`,glow:`#ff9a6a`,glowI:.08,glowAt:[0,.02,-1],glowWide:6,range:`#2a2860`,rangeMix:.9,cloudA:0,haze:`#6a4080`,hazeFrom:70,hazeLong:420,hazeMax:.6,leaf:[.6,.35,.4],stars:.9,lamps:1.2,heads:.5},neon:{...g3,sun:[-.4,.6,.4],sunC:`#ff8ad8`,sunI:1.3,hemi:[`#5a6cff`,`#c03a9a`],hemiI:1.1,env:.35,high:`#080a2c`,mid:`#2a1a66`,low:`#8a3aa8`,fog:[`#241a6a`,`#6a3aa8`,`#c878d0`],glow:`#ff6ab0`,glowI:.2,glowAt:[.05,.03,-1],glowWide:5,range:`#241a58`,rangeMix:1,cloud:`#8a4aa8`,cloudA:.55,haze:`#7a3aa8`,hazeFrom:70,hazeLong:360,hazeMax:.72,leaf:[.5,.35,.7],stars:.5,lamps:1.2,heads:.45},star:{...g3,sun:[-.2,.7,-.5],sunC:`#c8c4ff`,sunI:1.5,hemi:[`#7a78f0`,`#d070b0`],hemiI:1.25,env:.35,high:`#070a38`,mid:`#151468`,low:`#c860b8`,glow:`#ffd8f0`,glowI:.5,disc:2,glowAt:[-.12,.3,-1],glowWide:60,range:`#4a3a90`,rangeMix:1,cloud:`#b070c0`,cloudA:0,haze:`#8a62c4`,hazeFrom:130,hazeLong:620,hazeMax:.35,leaf:[.6,.5,.9],stars:1,lamps:1,heads:.2,fog:[`#4a4192`,`#9a68b8`,`#f7b9d6`]},islands:{...g3,sun:[.5,.65,.5],sunC:`#fff0cc`,sunI:3.1,hemi:[`#a9ccff`,`#c89ab0`],hemiI:1.4,high:`#1a6ad8`,mid:`#5fb2f4`,low:`#ffe6dc`,glow:`#fff0d0`,glowI:.3,glowAt:[.2,.1,-1],glowWide:6,range:`#b8b4e8`,rangeMix:.9,cloud:`#ffffff`,haze:`#bcdcf6`,hazeFrom:130,hazeLong:560,hazeMax:.8,fog:[`#8ea6de`,`#e2e9ff`,`#fffaf0`]},ice:{...g3,aurora:1,sun:[-.35,.6,.4],sunC:`#c4e6ff`,sunI:2.5,hemi:[`#6fa6f4`,`#5a70cc`],hemiI:1.35,env:.45,high:`#060c3c`,mid:`#142f80`,low:`#7fd8e8`,glow:`#a8f0ff`,glowI:.25,glowAt:[.1,.02,-1],glowWide:5,range:`#3a66b4`,rangeMix:1,cloudA:0,haze:`#5fa8dc`,hazeFrom:90,hazeLong:460,hazeMax:.75,leaf:[.5,.7,.95],water:[.35,.7,1.05],stars:1,sea:[`#123f8c`,`#2a86c0`,`#8fe0f0`],lamps:.6,heads:.35},jungle:{...g3,sun:[.45,.66,-.3],sunC:`#ffe9a0`,sunI:2.9,hemi:[`#94d8c8`,`#3c6a50`],hemiI:1.05,env:.5,high:`#2c8cd0`,mid:`#8fd4d8`,low:`#fdf2bc`,glow:`#fff4b0`,glowI:.7,glowAt:[.08,.16,-1],glowWide:6,range:`#5fae9c`,rangeMix:.85,cloudA:0,haze:`#b4dca4`,hazeFrom:50,hazeLong:270,hazeMax:.75,leaf:[.86,.92,.82],water:[.9,1.15,.9]},lava:{...g3,sun:[.5,.5,.3],sunC:`#ff8a4a`,sunI:1.7,hemi:[`#6a4a78`,`#ff5a1e`],hemiI:1.1,env:.25,high:`#1a0c1c`,mid:`#5a1c1c`,low:`#ff8a3c`,glow:`#ffb050`,glowI:.4,glowAt:[0,.1,-1],glowWide:6,range:`#3a1418`,rangeMix:1,cloudA:0,haze:`#c8441e`,hazeFrom:60,hazeLong:300,hazeMax:.6,leaf:[1,.6,.4],lamps:.6,heads:.35},temple:{...g3,sun:[-.25,.8,-.1],sunC:`#ffd9a0`,sunI:1.9,hemi:[`#ffdfae`,`#a8653a`],hemiI:1.25,env:.5,high:`#8ec6e8`,mid:`#dff0e6`,low:`#fff6dc`,cloudA:0,haze:`#ffdf9e`,hazeFrom:30,hazeLong:260,hazeMax:.42,leaf:[1,.95,.9]},reef:{...g3,sun:[.1,.95,.15],sunC:`#c8f6ff`,sunI:2,hemi:[`#6ad4ee`,`#1a5a8a`],hemiI:1.3,env:.4,high:`#7fe6f4`,mid:`#1f9cc8`,low:`#0b4f8e`,glow:`#c8fbff`,glowI:0,cloudA:0,range:`#0d4f86`,rangeMix:1,haze:`#1479b0`,hazeFrom:22,hazeLong:125,hazeMax:.95,leaf:[.6,.9,1],lamps:.2,heads:.15}},v3=e=>Object.fromEntries(Object.entries(e).map(([e,t])=>[e,typeof t==`string`?new U(t):typeof t==`number`?t:typeof t[0]==`string`?t.map(e=>new U(e)):new B(...t)])),y3=Object.fromEntries(Object.entries(_3).map(([e,t])=>{let n=v3(t);return n.sun.normalize(),n.glowAt.normalize(),[e,n]})),Q=v3(g3),$={sun:{value:Q.sun},leaf:{value:Q.leaf},water:{value:Q.water},lamps:{value:0},sunlight:{value:new U},skylight:{value:new U},haze:{value:Q.haze},hazing:{value:new B},aurora:{value:0},high:{value:Q.high},mid:{value:Q.mid},low:{value:Q.low},stars:{value:0},range:{value:Q.range},rangeMix:{value:0},deep:{value:Q.sea[0]},shoal:{value:Q.sea[1]},shine:{value:Q.sea[2]},fog:Q.fog.map(e=>({value:e})),open:{value:0},misty:{value:0},inside:{value:0},suns:[0,1].map(()=>({at:{value:new B(0,0,-1)},color:{value:new U},look:{value:new B}}))};function b3({a:e,b:t,t:n}){let[r,i]=[y3[e],y3[t]];for(let e of Object.keys(Q)){let[t,a]=[r[e],i[e]],o=Q[e];typeof t==`number`?Q[e]=t+(a-t)*n:Array.isArray(t)?t.forEach((e,t)=>o[t].copy(e).lerp(a[t],n)):o.copy(t).lerp(a,n)}Q.sun.normalize(),[r,i].forEach((e,t)=>{let r=$.suns[t],i=t?n:1-n;r.at.value.copy(e.glowAt),r.color.value.copy(e.glow),r.look.value.set(e.glowWide,e.glowI*i,e.disc*i)}),$.lamps.value=Q.lamps,$.stars.value=Q.stars,$.aurora.value=Q.aurora,$.rangeMix.value=Q.rangeMix,$.hazing.value.set(Q.hazeFrom,Q.hazeLong,Q.hazeMax),$.sunlight.value.copy(Q.sunC).lerp(new U(`#fff`),.28).multiplyScalar(Q.sunI*.85),$.skylight.value.copy(Q.hemi[0]).lerp(new U(`#fff`),.2).multiplyScalar(Q.hemiI*.5)}b3({a:`day`,b:`day`,t:0});var x3=new B;function S3(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;x3.copy(t),x3[r]=0,x3.normalize();let l=.5*o/(o+s),u=1-x3.angleTo(e)/c;return Math.sign(x3[n])===1?u*l:s/(o+s)+l+l*(1-u)}var C3=class e extends vu{constructor(e=1,t=1,n=1,r=2,i=.1){let a=r*2+1;if(i=Math.min(e/2,t/2,n/2,i),super(1,1,1,a,a,a),this.type=`RoundedBoxGeometry`,this.parameters={width:e,height:t,depth:n,segments:r,radius:i},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let s=new B,c=new B,l=new B(e,t,n).divideScalar(2).subScalar(i),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,m=new B,h=.5/a;for(let r=0,a=0;r<u.length;r+=3,a+=2)switch(s.fromArray(u,r),c.copy(s),c.x-=Math.sign(c.x)*h,c.y-=Math.sign(c.y)*h,c.z-=Math.sign(c.z)*h,c.normalize(),u[r+0]=l.x*Math.sign(s.x)+c.x*i,u[r+1]=l.y*Math.sign(s.y)+c.y*i,u[r+2]=l.z*Math.sign(s.z)+c.z*i,d[r+0]=c.x,d[r+1]=c.y,d[r+2]=c.z,Math.floor(r/p)){case 0:m.set(1,0,0),f[a+0]=S3(m,c,`z`,`y`,i,n),f[a+1]=1-S3(m,c,`y`,`z`,i,t);break;case 1:m.set(-1,0,0),f[a+0]=1-S3(m,c,`z`,`y`,i,n),f[a+1]=1-S3(m,c,`y`,`z`,i,t);break;case 2:m.set(0,1,0),f[a+0]=1-S3(m,c,`x`,`z`,i,e),f[a+1]=S3(m,c,`z`,`x`,i,n);break;case 3:m.set(0,-1,0),f[a+0]=1-S3(m,c,`x`,`z`,i,e),f[a+1]=1-S3(m,c,`z`,`x`,i,n);break;case 4:m.set(0,0,1),f[a+0]=1-S3(m,c,`x`,`y`,i,e),f[a+1]=1-S3(m,c,`y`,`x`,i,t);break;case 5:m.set(0,0,-1),f[a+0]=S3(m,c,`x`,`y`,i,e),f[a+1]=1-S3(m,c,`y`,`x`,i,t)}}static fromJSON(t){return new e(t.width,t.height,t.depth,t.segments,t.radius)}},w3=()=>i4(Object.assign(new bp({transparent:!0,depthWrite:!1,blending:2,side:2,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3,uniforms:{lamps:$.lamps},vertexShader:`attribute vec3 corner; attribute vec4 color; attribute vec2 look; uniform float lamps; varying vec2 q; varying vec3 c; varying float k;
    void main(){ q=corner.xy; vec4 p=viewMatrix*vec4(position,1.); float far=length(p.xyz); p.xy+=corner.xy*look.x*.5;
      c=color.rgb; k=look.y*mix(1.,min(lamps,1.2),corner.z)*(1.-smoothstep(${p4[0]}.,${p4[1]}.,far)); gl_Position=k>.004?projectionMatrix*p:vec4(0.,0.,2.,1.); }`,fragmentShader:`varying vec2 q; varying vec3 c; varying float k;
    void main(){ float r=length(q); float a=r<.18?mix(1.,.56,r/.18):r<.45?mix(.56,.19,(r-.18)/.27):mix(.19,0.,min((r-.45)/.55,1.)); gl_FragColor=vec4(c,a*k);
    #include <colorspace_fragment>
    }`}),{userData:{order:1}})),T3=[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]],E3=new U,e6=class{at=[];corner=[];color=[];look=[];disc(e,t,n,r,i=!1){E3.set(n);for(let[n,a]of T3)this.push(e,n,a,t,r,i)}pool(e,t,n,r=!1){E3.set(t);for(let[t,i]of T3)this.push(e(t,i),t,i,0,n,r)}push(e,t,n,r,i,a){this.at.push(e.x,e.y,e.z),this.corner.push(t,n,+!!a),this.color.push(E3.r,E3.g,E3.b),this.look.push(r,i)}get any(){return this.at.length>0}fill(e,t){for(let[n,r,i]of[[`position`,this.at,3],[`corner`,this.corner,3],[`color`,this.color,3],[`look`,this.look,2]]){e.attributes[n]||e.setAttribute(n,new is(new Float32Array(t*6*i),i).setUsage(bn));let a=e.attributes[n];r.length>a.array.length&&(r.length=a.array.length),a.array.set(r),a.needsUpdate=!0,e.setDrawRange(0,r.length/i),r.length=0}}shape(e=new G){return e.setAttribute(`position`,new W(this.at,3)),e.setAttribute(`corner`,new W(this.corner,3)),e.setAttribute(`color`,new W(this.color,3)),e.setAttribute(`look`,new W(this.look,2)),e}};new B(.42,.74,.52).normalize();var t6={value:1},n6=[[`#8d2226`,`#d8372c`,`#f9693c`],[`#96301f`,`#e65a2a`,`#fb9147`],[`#a4481a`,`#ee7f28`,`#fdb352`],[`#a8690f`,`#eda52a`,`#fbd86a`],[`#7f2139`,`#c43045`,`#ee6a56`]],r6=[[`#1b4a34`,`#34714a`,`#76a455`],[`#214a40`,`#3a6b50`,`#86a65c`]],i6=[[`#3a5a2f`,`#68893a`,`#a9ac4c`],[`#5a5a2a`,`#96933a`,`#cfb755`]],a6=[`#d8402f`,`#e2602f`,`#ec8a38`,`#edb244`,`#b8383f`,`#a8532c`],o6={trees:n6,pines:r6,bushes:[...i6,...n6.slice(0,4)],leaves:a6,leaf:0,pinewood:.62,grass:[`#66863a`,`#a3a045`],litter:[`#a8602f`,`#c98a3a`],littered:1,rock:[`#7d6d63`,`#b8a48a`],dirt:`#a9814f`},s6={maple:o6,village:o6,clouds:o6,bamboo:{...o6,leaf:2,trees:[[`#2c5a34`,`#5f9a48`,`#a9c866`],[`#2a5a3e`,`#549455`,`#9cc474`],[`#3a6432`,`#76a648`,`#c0d272`],[`#28543a`,`#4e8c50`,`#90bc6c`],[`#34602f`,`#6a9f45`,`#b4cc6a`]],pines:[[`#1f5038`,`#3f8052`,`#7fb060`],[`#245540`,`#48885a`,`#8cba68`]],bushes:[[`#2f5a34`,`#5c8f45`,`#a4c468`],[`#3b6438`,`#77a550`,`#bccf74`]],leaves:[`#a9bf58`,`#c8cc68`,`#7fa648`,`#dcd27c`],grass:[`#4c7f3c`,`#87a848`],litter:[`#8a8a48`,`#b9ac5c`],littered:.6,dirt:`#a39a62`},snow:{...o6,pinewood:.3,trees:[[`#3c5668`,`#7d96a4`,`#eef6fc`],[`#345160`,`#6f8c98`,`#eaf3fa`],[`#4a5c70`,`#8c9fb0`,`#f4f9fd`],[`#8d2a2e`,`#c8453a`,`#fbe4e0`],[`#3c5668`,`#7d96a4`,`#eef6fc`]],pines:[[`#1c4240`,`#3a6a62`,`#dcebf0`],[`#1f4648`,`#40706c`,`#e2eff4`]],bushes:[[`#4a6a78`,`#93aab8`,`#f2f8fc`],[`#566f70`,`#9db0b4`,`#f4f9fc`]],leaves:[`#ffffff`,`#f4faff`,`#e6f1fb`],littered:.15,rock:[`#6b7484`,`#9aa6b6`],dirt:`#ffffff`},cherry:{...o6,leaf:1,pinewood:.7,trees:[[`#b8557c`,`#f29abb`,`#ffd9e6`],[`#c4688c`,`#f7b0ca`,`#ffe6ee`],[`#a84a74`,`#ea88ae`,`#ffc8dc`],[`#c27a94`,`#f9c3d4`,`#fff1f4`],[`#b8557c`,`#f4a4c0`,`#ffdfe9`]],pines:[[`#1f5a44`,`#3f8a5c`,`#8cc070`],[`#1f5a44`,`#3f8a5c`,`#8cc070`]],bushes:[[`#4a7a3c`,`#7fae4c`,`#c4d670`],[`#a84a74`,`#ea88ae`,`#ffc8dc`]],leaves:[`#ffc8da`,`#ffdbe6`,`#f7a8c4`,`#fff0f4`],grass:[`#5c9a40`,`#a0c24e`],litter:[`#f0a8c0`,`#ffd0de`],littered:.75,dirt:`#e8a4bc`},bigsur:{...o6,pinewood:.5,trees:[[`#24483a`,`#487450`,`#a0a860`],[`#2a4c38`,`#527a4c`,`#b0ac64`],[`#24483a`,`#446e4e`,`#98a45e`],[`#30503a`,`#5c8050`,`#b8b068`],[`#24483a`,`#487450`,`#a0a860`]],pines:[[`#1c4238`,`#386650`,`#8c9c5c`],[`#1c4238`,`#386650`,`#8c9c5c`]],bushes:[[`#6a7a40`,`#a8a858`,`#e4d084`],[`#9a5a3a`,`#e0903c`,`#ffc45c`]],leaves:[`#e8d49a`,`#d8b878`,`#f0dcb0`],grass:[`#a89a4c`,`#dcc070`],litter:[`#c09a50`,`#e4c47c`],littered:.4,rock:[`#7c6a64`,`#c4a68c`],dirt:`#a39a62`},torii:{...o6,pinewood:.6,trees:[[`#3f6a34`,`#76a548`,`#c4d86a`],n6[1],[`#3a6432`,`#76a648`,`#c0d272`],n6[3],[`#4a7038`,`#88ad4c`,`#d4dc78`]],bushes:[[`#2f5a34`,`#5c8f45`,`#a4c468`],[`#3b6438`,`#77a550`,`#bccf74`],...n6.slice(0,4)],leaves:[`#ec8a38`,`#edb244`,`#a9bf58`,`#d8402f`],grass:[`#558a3c`,`#b8c45a`],litter:[`#b8803c`,`#dca850`],littered:.7,dirt:`#b09058`},flowers:{...o6,wooded:.13,open:!0,lush:.5,pinewood:1,trees:[[`#3f7a3c`,`#6fae48`,`#b8dc6a`],[`#3a7440`,`#66a64a`,`#aed668`],[`#467f3a`,`#7cb648`,`#c6e06e`],[`#3f7a3c`,`#6fae48`,`#b8dc6a`],[`#a8558c`,`#e08abc`,`#ffd0e6`]],bushes:[[`#6a9a3c`,`#a4cc5a`,`#fff2b0`],[`#7a9a4c`,`#e8a0c0`,`#fff6fa`]],leaves:[`#d8b0ff`,`#ffc8e4`,`#ffe48a`,`#fff4fa`],grass:[`#74a848`,`#b8d468`],litter:[`#9ac058`,`#d0dc80`],littered:.4,dirt:`#c8bc78`},palm:{...o6,wooded:.75,open:!0,lush:.35,pinewood:.9,trees:[[`#1f6a44`,`#4ca04c`,`#b4dc62`],[`#26704a`,`#5cae4c`,`#c8e068`],[`#2f7a4a`,`#5cae4c`,`#c0e068`],[`#1c6048`,`#3f9454`,`#98cc5c`],[`#3a7a3e`,`#78b448`,`#dce878`]],bushes:[[`#2f7a4a`,`#5cae4c`,`#c0e068`],[`#26704a`,`#4f9f50`,`#a8d860`],[`#b8385c`,`#f0607c`,`#ffb0a8`]],leaves:[`#ffd9a0`,`#fff0c8`,`#ff9ab0`,`#c0e068`],grass:[`#5f9c44`,`#c0cc5c`],litter:[`#f0cc94`,`#ffe4b4`],littered:1,rock:[`#8a6a5c`,`#c8a084`],dirt:`#f4d4a0`},desert:{...o6,wooded:0,open:!0,lush:.12,bushes:[[`#7a7a3c`,`#b8a850`,`#f4d880`],[`#8a5a4c`,`#d88a5a`,`#ffc890`]],leaves:[`#ffc684`,`#f0a060`,`#ffe0a8`],grass:[`#ec8c4c`,`#ffc47e`],litter:[`#f8b070`,`#ffd49a`],littered:.6,rock:[`#b8482e`,`#f0905a`],dirt:`#f0a868`},festival:{...o6,open:!0,dirt:`#8a7466`},neon:{...o6,wooded:0,open:!0,lush:0,bushes:[],leaves:[`#ff8ad8`,`#6ae0ff`,`#ffe08a`],grass:[`#1c1a4c`,`#2c2868`],litter:[`#241f58`,`#38307c`],rock:[`#5a5298`,`#8880c8`],dirt:`#6a64a4`},ice:{...o6,wooded:0,open:!0,lush:0,bushes:[],leaves:[`#ffffff`,`#e8f6ff`],grass:[`#dff2fc`,`#ffffff`],litter:[`#cfeaf8`,`#f4fbff`],littered:.3,rock:[`#3aa4e4`,`#a8e4fa`],dirt:`#ffffff`},jungle:{...o6,wooded:.75,open:!0,lush:1,pinewood:1,trees:[[`#0f5238`,`#2f8f45`,`#9fd84e`],[`#12583c`,`#3a9c48`,`#b4e052`],[`#0d4a3c`,`#2a8450`,`#86cc58`],[`#1a6034`,`#4aa63e`,`#cbe858`],[`#0f5238`,`#268a4c`,`#94d45a`]],bushes:[[`#12603a`,`#36a04a`,`#b0e45a`],[`#0f5440`,`#2c9058`,`#8ad868`],[`#1c6a34`,`#5ab43e`,`#d8f060`],[`#a01c4c`,`#f0406c`,`#ffa090`]],leaves:[`#8acc48`,`#c8e05a`,`#5aa848`,`#ff9ac0`],grass:[`#1f7038`,`#5aa83e`],litter:[`#4a6a34`,`#6f8a3c`],littered:.6,rock:[`#4c5f50`,`#98a884`],dirt:`#6f7a40`},star:{...o6,wooded:0,open:!0,lush:0,bushes:[],leaves:[`#ffffff`,`#bfe0ff`,`#ffc8ee`],grass:[`#3a3490`,`#7a62c8`],litter:[`#4a3fa4`,`#9a80e0`],rock:[`#4a3fa4`,`#a890f0`],dirt:`#8a78d8`},islands:{...o6,wooded:0,open:!0,lush:.9,leaf:1,trees:[[`#b8557c`,`#f29abb`,`#ffd9e6`],[`#c4688c`,`#f7b0ca`,`#ffe6ee`],[`#a84a74`,`#ea88ae`,`#ffc8dc`],[`#4a8a44`,`#7cbc50`,`#c0e070`],[`#b8557c`,`#f4a4c0`,`#ffdfe9`]],bushes:[[`#4a8a44`,`#7cbc50`,`#c0e070`],[`#a84a74`,`#ea88ae`,`#ffc8dc`]],leaves:[`#ffc8da`,`#ffdbe6`,`#f7a8c4`,`#fff0f4`],grass:[`#6cb444`,`#c4e064`],litter:[`#f0b8cc`,`#ffdce6`],littered:.5,rock:[`#a07c78`,`#d8b09c`],dirt:`#dcc49c`}},c6=[[0,5.6,0,2.5],[1.9,4.6,.6,1.9],[-1.9,4.7,-.5,2],[.3,4.5,1.9,1.8],[-.4,4.4,-1.9,1.9],[.9,6.9,-.4,1.6],[-1.1,6.5,.7,1.5]];function l6(e,t,n){return c6.flatMap(([r,i,a,o])=>Array.from({length:Math.round(t*o*.5)},()=>{let t=new B(e()*2-1,e()*2-.75,e()*2-1).normalize(),s=.62+e()*.42+e()**6*.22,c=new B(r,i,a).addScaledVector(t,o*s),l=new B(c.x,c.y-4.8,c.z).normalize();return{p:c,n:t.lerp(l,.6).normalize(),size:n*(.75+e()*.5)*(s>1?.7:1),shade:(.6+.4*_r.smoothstep(c.y,2.6,7.4))*(.82+.18*_r.smoothstep(s,.65,1)),spin:e()*7}}))}var u6=(e,t,n)=>Array.from({length:t},(r,i)=>{let a=(i+e())/t,[o,s]=[(1-a)*2.3+.15,e()*7],c=new B(Math.cos(s),.45,Math.sin(s)).normalize();return{p:new B(c.x*o,1.4+a*8.6,c.z*o),n:c,size:n*(1.5-a*.8),shade:.6+a*.4,spin:e()*.6-.3}}),d6=(e,t,n)=>Array.from({length:t},()=>{let t=new B(e()*2-1,e()*1.6-.6,e()*2-1).normalize();return{p:new B(t.x*1.2,t.y*.75,t.z*1.2).multiplyScalar(.7+e()*.45),n:t,size:n*(.7+e()*.5),shade:.68+t.y*.3,spin:e()*7}}),f6=Array.from({length:6},(e,t)=>{let[n,r]=[t*2.4,.3+t%3*.55];return{x:Math.cos(n)*r,z:Math.sin(n)*r,high:9.5+t*37%10*.42,bow:.5+t*53%10*.16,a:n+.6}}),p6=(e,t)=>{let n=e.bow*t**2.6*1.5;return new B(e.x+Math.cos(e.a)*n,t*e.high-.4-t**5*e.bow*.7,e.z+Math.sin(e.a)*n)},m6=(e,t,n)=>f6.flatMap(r=>Array.from({length:t},()=>{let t=.42+.6*e()**.8,[i,a]=[e()*7,.25+e()*.75*(1.25-t*.6)],o=p6(r,t).add(new B(Math.cos(i)*a,e()*.3,Math.sin(i)*a));return{p:o,n:new B(o.x,(o.y-7)*.5+.9,o.z).normalize(),size:n*(.7+e()*.5),shade:.55+t*.45,spin:e()*1.2-.6}}));function h6(){let e=new t4,t=new B(0,1,0),n=[0,.2,.4,.66,1];return f6.forEach((r,i)=>{let a=[`#7fae4e`,`#9cbc58`,`#6a9c4a`][i%3];for(let i=0;i<4;i++){let[o,s]=[p6(r,n[i]),p6(r,n[i+1])];e.add(new q(.075-i*.008,.085-i*.008,o.distanceTo(s),3,1,!0),(e,t)=>new U(a).multiplyScalar(t>0?1.1:.78),new H().compose(o.clone().lerp(s,.5),new vr().setFromUnitVectors(t,s.clone().sub(o).normalize()),new B(1,1,1)))}}),e.merge()}function g6(e){let t=b(3);for(let n=e.length-1;n>0;n--){let r=Math.floor(t()*(n+1));[e[n],e[r]]=[e[r],e[n]]}let n=new G,[r,i,a,o,s]=[[],[],[],[],[]];e.forEach(({p:e,n:t,size:n,shade:c,spin:l},u)=>{for(let[s,u]of[[-1,-1],[1,-1],[1,1],[-1,1]])r.push(s,u,0),i.push(e.x,e.y,e.z),a.push(t.x,t.y,t.z),o.push(n,c,l);s.push(u*4,u*4+1,u*4+2,u*4,u*4+2,u*4+3)});for(let[e,t]of[[`position`,r],[`middle`,i],[`facing`,a],[`info`,o]])n.setAttribute(e,new W(t,3));return n.setIndex(s),i4(n)}function _6(e,t,n,r,i,a=!1){for(let o=a?7:0;o<=14;o++){let s=o/14*Math.PI*1.7-Math.PI*.85,c=r*(o%2?1-Math.abs(s)*.19:.46),[l,u]=[t+Math.sin(i+s)*c,n-Math.cos(i+s)*c];o>(a?7:0)?e.lineTo(l,u):e.moveTo(l,u)}}function v6(){let e=b(21),t=o4([768,256],(t,n,r)=>{for(let n=0;n<230;n++){let[i,a]=[e()*7,(.1+.9*Math.sqrt(e()))*r*.41],o=Math.round(100+n/230*80+e()*60),[s,c,l]=[r*1.5+Math.cos(i)*a,r/2+Math.sin(i)*a,5+e()*3];for(let e=0;e<5;e++)t.fillStyle=`rgb(${o},${110+e*14},0)`,t.beginPath(),t.arc(s+Math.cos(e*1.257+i)*l*.75,c+Math.sin(e*1.257+i)*l*.75,l*.62,0,7),t.fill()}for(let n=0;n<120;n++){let[i,a]=[e()*7,.95*Math.sqrt(e())*r*.36],o=Math.round(90+n/120*80+e()*60);t.save(),t.translate(r*2.5+Math.cos(i)*a,r/2+Math.sin(i)*a),t.rotate((e()-.5)*2.2);for(let e of[0,1])t.fillStyle=`rgb(${o},${e?170:90},0)`,t.beginPath(),t.ellipse(e*1.2,0,4.2-e*2,21,0,0,7),t.fill();t.restore()}for(let n=0;n<190;n++){let[i,a]=[e()*7,(.1+.9*Math.sqrt(e()))*r*.41],o=Math.round(90+n/190*80+e()*60),s=[r/2+Math.cos(i)*a,r/2+Math.sin(i)*a,r*(.05+e()*.03)*(1.15-a/r),e()*7];for(let e of[!1,!0])t.fillStyle=`rgb(${o},${e?170:90},0)`,t.beginPath(),_6(t,...s,e),t.closePath(),t.fill()}});return t.colorSpace=``,t}function y6(e,t){let n=[],r=(e,t)=>void n.push([e,t]);_6({moveTo:r,lineTo:r},0,0,1,0);let i=[],a=[],o=(n,r)=>i.push(n,-r,Math.abs(n)*e+(n*n+r*r)*t);o(0,0);for(let[e,t]of n)o(e,t);for(let e=1;e<n.length;e++)a.push(0,e+1,e);let s=i.length/3;i.push(-.03,-.1,0,.03,-.1,0,.06,-.85,.16),a.push(s,s+2,s+1);let c=new G;return c.setAttribute(`position`,new W(i,3)),c.setIndex(a),c.computeVertexNormals(),c}function b6(e,t,n){let r=[],i=[],a=[],o=[];for(let s=0;s<t;s++){let[t,s,c,l,u]=[e()*7,e()*.6,.15+e()*.6,.45+e()*.7,.045+e()*.035],[d,f]=[Math.cos(t),Math.sin(t)],p=r.length/3;for(let e=0;e<=n;e++){let t=e/n,[m,h,g]=[s+c*t*t*l,l*t*(1-.22*c*t),u*(1-t*t)];for(let o of e===n?[0]:[-1,1]){r.push(d*m-f*g*o,h-.06,f*m+d*g*o),i.push(0,1,0);let e=.94+.36*t*t;a.push(e*(1+t*.12),e*(1+t*.05),e*(1-t*.1))}if(!e)continue;let _=p+e*2;e===n?o.push(_-2,_-1,_):o.push(_-2,_-1,_,_-1,_+1,_)}}let s=new G;for(let[e,t]of[[`position`,r],[`normal`,i],[`color`,a]])s.setAttribute(e,new W(t,3));return s.setIndex(o),s}function x6(e,t){let n=new t4,r=new B(0,1,0),[i,a]=[new U(`#75523f`),new U(`#5f5a33`)],o=(o,s,c,l)=>{let[u,d]=[new B(...o),new B(...s)],f=e=>i.clone().lerp(a,o[1]<0?_r.smoothstep(-e,-.4,1.2):0);n.add(new q(l,c,u.distanceTo(d),e,o[1]<0&&t?3:1,!0),(e,t)=>f(t),new H().compose(u.clone().lerp(d,.5),new vr().setFromUnitVectors(r,d.clone().sub(u).normalize()),new B(1,1,1)))};return o([0,-1,0],[.15,t?2.4:4.4,0],.42,t?.24:.16),t&&(o([.15,2.3,0],[1.6,4.6,.5],.2,.09),o([.15,2.2,0],[-1.6,4.7,-.4],.2,.09)),t&&o([.15,2.3,0],[.1,5.4,-.2],.22,.08),n.merge()}function S6(){let e=b(5),t={near:g6(l6(e,30,1.05)),mid:g6(l6(e,10,1.6)),far:g6(l6(e,3.4,2.5)),pine:g6(u6(e,22,1.5)),bush:g6(d6(e,15,.62)),cane:g6(m6(e,9,1.12)),sprig:g6(d6(e,4,1.15))},n={value:.05},r=i4(new bp({uniforms:{map:{value:v6()},sun:$.sun,tint:$.leaf,wind:y4,fewer:t6,least:n},alphaToCoverage:!0,vertexShader:`
      attribute vec3 middle, facing, info; attribute vec4 plant; attribute vec3 turn; attribute vec3 dark, body, lit;
      uniform float wind, fewer;
      varying vec2 vUv; varying vec3 vDark, vBody, vLit, vFacing; varying float vShade, vPlain, vSnow, vKind, far;
      void main() {
        vUv = position.xy * .5 + .5;
        vKind = turn.y; vSnow = turn.z;
        float st = sin(turn.x), ct = cos(turn.x);
        mat3 spin = mat3(ct, 0., -st, 0., 1., 0., st, 0., ct);
        vec3 at = spin * middle * plant.w + plant.xyz;
        at.xz += sin(wind * 1.4 + at.x * .3 + at.z * .2 + middle.y) * .05 * middle.y * .3;
        vec4 p = viewMatrix * vec4(at, 1.);
        vFacing = (viewMatrix * vec4(spin * facing, 0.)).xyz;
        // Leaves on the far side of the tree are behind the rest, and aren't drawn
        float turned = dot(normalize(vFacing), -normalize(p.xyz));
        if (turned < -.5) { gl_Position = vec4(0., 0., 2., 1.); return; }
        far = length(p.xyz);
        // Further off, single leaves count for less than the whole
        vPlain = smoothstep(25., 150., -p.z);
        float a = info.z + sin(wind * 1.3 + middle.x * 3. + plant.x) * .07, s = sin(a), c = cos(a);
        float seen = smoothstep(-.5, -.12, turned);
        p.xy += mat2(c, s, -s, c) * position.xy * info.x * plant.w * seen * fewer;
        vDark = dark; vBody = body; vLit = lit; vShade = info.y;
        gl_Position = projectionMatrix * p;
      }`,fragmentShader:`
      uniform sampler2D map; uniform vec3 sun, tint; uniform float least;
      varying vec2 vUv; varying vec3 vDark, vBody, vLit, vFacing; varying float vShade, vPlain, vSnow, vKind, far;
      void main() {
        ${m4}
        vec4 t = texture2D(map, vec2((vUv.x + floor(vKind + .5)) / 3., vUv.y));
        float cover = clamp((t.a - .5) / max(fwidth(t.a), .001) * .7 + .5, 0., 1.);
        if (cover < least) discard;
        vec2 q = vUv * 2. - 1.;
        float light = dot(normalize(vFacing + vec3(q * .2, .1)), normalize((viewMatrix * vec4(sun, 0.)).xyz));
        float leaves = ((t.r - .5) * .55 + (t.g - .5) * .55) * (1. - .75 * vPlain);
        float l = light * .8 + leaves + (vShade - .8) * 1.2;
        vec3 color = mix(vDark, vBody, smoothstep(-.8, .12, l));
        color = mix(color, vLit, smoothstep(.12, 1.05, l) * .9);
        color += vBody * vLit * .3 * smoothstep(.1, -.7, light);
        if (vSnow > 0.) {
          float up = (vec4(normalize(vFacing), 0.) * viewMatrix).y + (t.r - .5) * .7 + q.y * .25;
          color = mix(color, vec3(.83, .9, 1.) * (.86 + .2 * smoothstep(-.4, .8, light)), smoothstep(-.05, .5, up) * .95 * vSnow);
        }
        gl_FragColor = vec4(color * tint, cover);
        #include <colorspace_fragment>
      }`})),i=new U,a=l4({brush:.2,many:!0}),o=new H,s=new vr,c=new B(0,1,0),l=(e,t,n)=>{let r=new El(e,t,n.length);return n.forEach((e,t)=>r.setMatrixAt(t,o.compose(new B(e.x,e.y,e.z),s.setFromAxisAngle(c,e.turn),new B(e.size,e.size,e.size)))),r},u={near:i4(x6(6,!0)),far:i4(x6(3,!1)),cane:i4(h6())};return{wood:a,crown(e,n){let a=t[e],o=new uh;for(let e of[`position`,`middle`,`facing`,`info`])o.setAttribute(e,a.attributes[e]);o.setIndex(a.index),o.instanceCount=n.length;let s=(e,t,r)=>o.setAttribute(e,new vl(new Float32Array(n.flatMap(r)),t));s(`plant`,4,e=>[e.x,e.y,e.z,e.size]),s(`turn`,3,e=>[-e.turn,e.leaf??0,e.snow??0]),[`dark`,`body`,`lit`].forEach((e,t)=>s(e,3,e=>i.set(e.tones[t]).toArray()));let c=new fo;for(let e of n)c.expandByPoint(new B(e.x,e.y,e.z));o.boundingSphere=c.getBoundingSphere(new us),o.boundingSphere.radius+=12;let l=new K(o,r);return l.userData.template=a,l},trunks:(e,t)=>l(u[e],a,t),least:n,thin(e){for(let n of Object.values(t))n.setDrawRange(0,Math.ceil(n.index.count/6*e)*6);t6.value=e**-.4},tufts:[b6(e,6,2),b6(e,5,2)].map(i4),grass:l4({soft:!0,brush:.1,thin:380}),leaves:[y6(.35,.12),y6(.6,-.15),y6(.15,.3)].map(i4),litter:l4({vertex:!1,double:!0,brush:0,thin:160})}}var C6={tile:`#4f6680`,ridge:`#39495f`,wood:`#d63c22`,under:`#8f2c1c`,wall:`#fff3dc`,timber:`#8a5636`,gold:`#f2c14e`,stone:`#b9b0a6`},w6=C6,T6={...C6,tile:`#454b5e`,ridge:`#2c3040`,gold:`#5a4438`,under:`#5a3428`};function E6(e,t,n,r,i,a,o=0,s=!0,[c,l]=[24,5]){let u=[],d=[];for(let f=0;f<4;f++){let p=u.length/3;for(let m=0;m<=l;m++){let h=m/l,[g,_]=[e+(n-e)*h,t+(r-t)*h];for(let e=0;e<=c;e++){let t=e/c*2-1,n=i*h**1.6+a*Math.abs(t)**3.2*(1-h)**2+(s?e%2*.09:0)-o,r=1+.045*Math.abs(t)**4*(1-h),[l,v]=f===0?[t*g,_]:f===1?[g,-t*_]:f===2?[-t*g,-_]:[-g,t*_];if(u.push(l*r,n,v*r),e&&m){let t=p+m*(c+1)+e;d.push(t-c-2,t-c-1,t,t-c-2,t,t-1)}}}}let f=new G;return f.setAttribute(`position`,new W(u,3)),f.setIndex(d),f.computeVertexNormals(),f}function eb(e,t,n,r,i,a,o,s,c=.32,l=C6,u=[24,5]){let d=u[0]<20,f=d?6:12;e.add(E6(n,r,i,a,o,s,0,!0,u),l.tile,Z(0,t,0));let p=E6(n*.985,r*.985,i,a,o*.55,s,c,!1,d?[6,1]:[10,2]);p.index.array.reverse(),p.computeVertexNormals(),e.add(p,l.under,Z(0,t,0));let m=[];for(let e=0;e<4;e++)for(let t=0;t<f;t++){let i=(t,i)=>{let a=t/f*2-1,o=1+.045*Math.abs(a)**4,[c,l]=e===0?[a*n,r]:e===1?[n,-a*r]:e===2?[-a*n,-r]:[-n,a*r];return[c*o,s*Math.abs(a)**3.2-i,l*o]},[a,o,l,u]=[i(t,-.1),i(t+1,-.1),i(t+1,c),i(t,c)];m.push(...u,...l,...o,...u,...o,...a)}let h=new G;h.setAttribute(`position`,new W(m,3)),h.computeVertexNormals(),e.add(h,l.gold,Z(0,t,0));for(let[c,u]of[[1,1],[1,-1],[-1,1],[-1,-1]]){let f=new rd([0,.2,.45,.7,1].map(e=>{let t=1+.045*(1-e);return new B(c*(n+(i-n)*e)*t,o*e**1.6+s*(1-e)**2+.12,u*(r+(a-r)*e)*t)}));e.add(new dp(f,d?5:8,.17,d?3:4),l.ridge,Z(0,t,0))}}function tb(e,t,n,r,i,a){e.box(n*2-.3,i,r*2-.3,0,t+i/2,0,w6.wall);for(let o=0;o<=a;o++){let s=o/a*2-1;for(let a of[-1,1])e.add(new q(.17,.17,i,5,1,!0),w6.wood,Z(s*n,t+i/2,a*r)),e.add(new q(.17,.17,i,5,1,!0),w6.wood,Z(a*n,t+i/2,s*r))}for(let a of[.06,.62,.94])e.box(n*2+.2,.18,r*2+.2,0,t+i*a,0,w6.wood);let o=n*2/a;for(let a of[-1,1])e.box(o*.86,i*.54,.1,0,t+i*.34,a*(r-.08),w6.timber),e.box(.1,i*.54,o*.86,a*(n-.08),t+i*.34,0,w6.timber);for(let o=0;o<=a*2;o++){let s=o/(a*2)*2-1;for(let a of[-1,1])e.box(.3,.3,.9,s*n,t+i+.12,a*(r+.3),w6.wood),e.box(.9,.3,.3,a*(n+.3),t+i+.12,s*r,w6.wood)}}function nb(e,t,n,r){e.box(n*2,.16,r*2,0,t,0,w6.under);for(let i of[.35,.68])for(let a of[-1,1])e.box(n*2,.09,.09,0,t+i,a*r,w6.wood),e.box(.09,.09,r*2,a*n,t+i,0,w6.wood);for(let i=0;i<=8;i++)for(let a of[-1,1]){let o=i/8*2-1;e.box(.1,.75,.1,o*n,t+.38,a*r,w6.wood),e.box(.1,.75,.1,a*n,t+.38,o*r,w6.wood)}}function rb(){let e=new t4;e.box(11,1.6,11,0,0,0,w6.stone).box(9.6,.5,9.6,0,1,0,w6.stone);let t=1.2;for(let n=0;n<5;n++){let r=3.5-n*.36,i=n?2.05:3;n&&nb(e,t+.05,r+.75,r+.75),tb(e,t,r,r,i,3);let a=3.5-(n+1)*.36,o=r+2.9,s=n===4?.35:a-.1;eb(e,t+i+.35,o,o,s,s,n===4?2.7:1.75,.85),t+=i+(n===4?3:1.95)}e.box(.9,.5,.9,0,t+.2,0,w6.gold),e.add(new q(.07,.12,7.4,8),w6.gold,Z(0,t+3.6,0));for(let n=0;n<9;n++)e.add(new up(.62-n*.045,.075,4,12).rotateX(Math.PI/2),w6.gold,Z(0,t+1.4+n*.48,0));return e.add(new cp(.26,12,10),w6.gold,Z(0,t+7.2,0)).add(new cp(.18,12,10),w6.gold,Z(0,t+6.6,0)),e.mesh(l4({brush:.1,double:!0,single:!0}))}function ib(e=15){let t=new t4,[n,r]=[8.4,5.2];tb(t,.6,n,r,3.9,7),nb(t,.45,n+2.6,r+2.8),eb(t,5,n+3.7,r+3.7,n-1.6,1.6,3.5,1);let i=new G,[a,o,s]=[n-1.2,2.5,2.9],c=[],l=e=>{for(let t=0;t<36;t++)for(let n=0;n<6;n++){let r=(t,n)=>{let[r,i]=[t/36*2-1,n/6];return[r*(a+.7),s*i**1.45+t%2*.08+.35*Math.abs(r)**4,e*o*(1-i)]},i=[r(t,n),r(t+1,n),r(t+1,n+1),r(t,n+1)];for(let t of e>0?[0,1,2,0,2,3]:[0,2,1,0,3,2])c.push(...i[t])}};l(1),l(-1),i.setAttribute(`position`,new W(c,3)),i.computeVertexNormals(),t.add(i,w6.tile,Z(0,7.9,0));let u=new _d([new z(-o+.3,0),new z(o-.3,0),new z(.9,.9),new z(0,s-.2),new z(-.9,.9)]);for(let e of[-1,1])t.add(new np(u,{depth:.2,bevelEnabled:!1}),w6.wall,Z(e*a-.1,7.9,0,Math.PI/2));t.box(a*2+1.8,.55,.6,0,7.9+s+.25,0,w6.ridge);for(let e of[-1,1])t.box(.4,1,.75,e*(a+.95),7.9+s+.5,0,w6.gold);for(let i=0;i<=8;i++)for(let a of[r+2.4,r-.4,1.5,-2]){let r=i/8*2*(n+2.2)-n-2.2;t.box(.42,e,.42,r,.4-e/2,a,w6.timber)}for(let i=-2.2;i>-e;i-=2.6)for(let e of[r+2.4,r-.4,1.5])t.box((n+2.6)*2,.3,.26,0,i,e,w6.timber);for(let i=-2.2;i>-e;i-=2.6)for(let e=0;e<=8;e+=2)t.box(.26,.3,r+5.4,e/8*2*(n+2.2)-n-2.2,i-.5,2.7,w6.timber);return t.mesh(l4({brush:.1,double:!0,single:!0}))}function ab(){let e=new t4;return e.box(.8,.25,.8,0,.12,0,w6.stone),e.add(new q(.14,.18,.95,6),w6.stone,Z(0,.7,0)),e.box(.6,.14,.6,0,1.22,0,w6.stone).box(.42,.4,.42,0,1.46,0,`#ffd98a`),e.add(E6(.55,.55,.08,.08,.35,.12,0,!1,[4,2]),w6.stone,Z(0,1.66,0)),e.add(new cp(.1,6,4),w6.stone,Z(0,2.08,0)),e.mesh(l4({brush:.15,double:!0}))}var ob=20,[sb,cb,lb]=[48,5,5],ub=class{root=new ha;sea;cloud;snow;much=[{value:0},{value:0},{value:0}];eye={value:new B};top={value:0};road={value:Array.from({length:ob},()=>new z)};cuts={value:Array.from({length:ob},()=>new B)};cut={value:0};high={value:800};time={value:0};constructor(){let e={value:c4()};this.sea=new K(new sp(4600,4600).rotateX(-Math.PI/2),new bp({transparent:!0,uniforms:{grain:e,much:this.much[0],deep:$.deep,shoal:$.shoal,shine:$.shine,misty:$.misty,mist:$.fog[1],time:this.time,cuts:this.cuts,cut:this.cut},vertexShader:`varying vec3 p, eye; void main(){ vec4 w=modelMatrix*vec4(position,1.); p=w.xyz; vec4 q=viewMatrix*w; eye=q.xyz; gl_Position=projectionMatrix*q; }`,fragmentShader:`uniform sampler2D grain; uniform vec3 deep,shoal,shine,mist,cuts[${ob}]; uniform float much,time,cut,misty; varying vec3 p, eye;
        void main(){
          if(cut>0.) for(int i=0;i<19;i++) if(cuts[i].z>.5){ vec2 a=cuts[i].xy,b=cuts[i+1].xy-a,d=p.xz-a-b*clamp(dot(p.xz-a,b)/dot(b,b),0.,1.); if(dot(d,d)<1300.) discard; }
          float far=length(eye);
          float r=texture2D(grain,p.xz*vec2(.006,.017)+time*.006).b*.6+texture2D(grain,p.xz*vec2(.021,.05)-time*.009).b*.4;
          vec3 c=mix(shoal,deep,smoothstep(40.,190.,far+(r-.5)*70.));
          c=mix(c,shine,smoothstep(.6,.76,r)*.55*smoothstep(1400.,60.,far));
          c=mix(c,shine,smoothstep(350.,1900.,far)*.72);
          // Lost in the mist where there's cloud over it
          gl_FragColor=vec4(mix(c,mist*(.92+.16*r),misty),much);
          #include <colorspace_fragment>
        }`}));let t=[],n=[],r=sb/2;for(let e=0;e<lb;e++){let i=t.length/3,a=e?r/2-1:0;for(let o=0;o<=sb;o++)for(let s=0;s<=sb;s++){if(t.push(s-r,cb*2**e,o-r),!o||!s||Math.max(Math.abs(o-r-.5),Math.abs(s-r-.5))<a)continue;let c=i+o*(sb+1)+s;n.push(c-sb-2,c-1,c,c-sb-2,c,c-sb-1)}}let i=new G().setAttribute(`position`,new W(t,3));i.setIndex(n);let a=`
      float ridge(float n){ return sqrt(1. - abs(n * 2. - 1.)); }
      float big(vec2 p){ return ridge(texture2D(grain, p * .0015).g) * 15. + ridge(texture2D(grain, p * .0019 + .3).b) * 8.; }`;this.cloud=new K(i,new bp({side:2,transparent:!0,forceSinglePass:!0,uniforms:{grain:e,much:this.much[1],eye:this.eye,top:this.top,road:this.road,sun:$.sun,dark:$.fog[0],mild:$.fog[1],lit:$.fog[2]},vertexShader:`uniform sampler2D grain; uniform vec3 eye; uniform float top; uniform vec2 road[${ob}]; varying vec3 p; varying float off;
        ${a}
        void main(){ float cell=position.y; vec2 at=(floor(eye.xz/(cell*2.))*2.+position.xz)*cell;
          float out1=max(abs(at.x-eye.x),abs(at.y-eye.z))/cell; at-=fract(at/(cell*2.))*cell*2.*smoothstep(16.,21.,out1);
          vec3 w=vec3(at.x,0.,at.y); float near=1e9;
          for(int i=0;i<19;i++){ vec2 a=road[i],b=road[i+1]-a; vec2 d=w.xz-a-b*clamp(dot(w.xz-a,b)/dot(b,b),0.,1.); near=min(near,dot(d,d)); }
          off=sqrt(near)-6.; w.y=top+mix(-26.,(big(w.xz)-15.)*mix(.35,1.1,smoothstep(25.,120.,off)),smoothstep(5.,17.,off)); p=w;
          gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }`,fragmentShader:`uniform sampler2D grain; uniform vec3 sun,dark,mild,lit; uniform float top,much; varying vec3 p; varying float off;
        ${a}
        float heap(vec2 p){ return big(p)+ridge(texture2D(grain,p*.0047+.6).b)*3.6+ridge(texture2D(grain,p*.0106).b)*1.5; }
        void main(){
          const float e=2.2; float h=heap(p.xz); vec3 n=normalize(vec3(h-heap(p.xz+vec2(e,0.)),e*.9,h-heap(p.xz+vec2(0.,e))));
          float up=h-17., l=dot(n,sun)*.9+.1;
          vec3 c=mix(dark,mild,smoothstep(.1,.62,l+up*.02));
          c=mix(c,lit,smoothstep(.55,1.02,l+up*.025));
          // It thins to mist where it lies on the water or the ground, until there's nothing under it
          float thin=smoothstep(-1.,9.,p.y-(${(-19).toFixed(1)})+(texture2D(grain,p.xz*.012).r-.5)*7.);
          gl_FragColor=vec4(c,mix(thin,1.,smoothstep(.7,1.,much))*smoothstep(0.,.2,much));
          #include <colorspace_fragment>
        }`}));let o=b(61),s=new Float32Array(3e3).map(()=>o());this.snow=new du(new G().setAttribute(`position`,new is(s,3)),new bp({transparent:!0,depthWrite:!1,uniforms:{much:this.much[2],eye:this.eye,time:this.time,high:this.high},vertexShader:`uniform vec3 eye; uniform float time,high,much; varying float k;
        void main(){ vec3 box=vec3(70.,26.,96.); vec3 w=position*box+vec3(sin(time*.9+position.x*40.)*.8-time*1.6,-time*(2.4+position.x*1.6),time*.8);
          w=mod(w-eye+box*.5,box)-box*.5+eye+vec3(0.,4.,0.); w.xz+=vec2(0.); vec4 q=viewMatrix*vec4(w,1.); k=much*smoothstep(2.,7.,-q.z)*smoothstep(48.,30.,-q.z)*.95;
          gl_Position=projectionMatrix*q; gl_PointSize=k>0.?(.16+position.y*.16)*high*projectionMatrix[1][1]/max(-q.z,.5)*.5:0.; }`,fragmentShader:`varying float k; void main(){ gl_FragColor=vec4(vec3(1.),k*smoothstep(1.,.2,length(gl_PointCoord*2.-1.)));
#include <colorspace_fragment>
}`}));for(let e of[this.sea,this.cloud,this.snow])e.frustumCulled=!1;[this.sea.renderOrder,this.cloud.renderOrder]=[-3,-2],this.root.add(this.sea,this.cloud,this.snow)}resize(e){this.high.value=e}update(e,t,n,r,i,a,o,s){this.time.value=i,this.eye.value.copy(e),this.sea.position.set(e.x,-19.15,e.z),[this.much[0].value,this.much[1].value,this.much[2].value]=[o>.995?0:X(a,.05,.9),o,s],$.open.value=this.much[0].value,$.misty.value=X(o,0,.3),this.sea.visible=$.open.value>0,this.cloud.visible=o>0,this.snow.visible=s>0,this.top.value=-9-34*(1-X(o,0,1)),this.cut.value=0,this.road.value.forEach((e,i)=>{let a=(Math.floor(r/26)-2+i)*26,o=t.at(a),s=n.dip(a)+n.dip(a+26)>0;e.set(o.x,-o.z),this.cuts.value[i].set(o.x,-o.z,Number(s)),s&&(this.cut.value=1)})}},[db,fb]=[-i,i];{let[e,t,n]=[db-1.15,fb+1.4,22],[r,i]=[(e+t)/2,(t-e)/2],a=[-.4,.4,1.2,2,2.8];[...a.map(t=>[e,t]),...Array.from({length:n+1},(e,t)=>[r+Math.cos(Math.PI*(1-t/n))*i,3.6+Math.sin(Math.PI*(1-t/n))*6.2]),...a.reverse().map(e=>[t,e])]}function pb(e,t){return i4(new bp({side:2,transparent:e===`road`&&!t,uniforms:{grain:{value:c4()},sun:$.sun,sunlight:$.sunlight,skylight:$.skylight,..._4},vertexShader:`attribute vec3 loc; attribute vec4 color; attribute vec2 more; varying vec3 l, n, t, w, o; varying vec2 m; varying float far; void main(){ o=position; l=loc; n=normal; t=color.rgb; m=more; vec4 q=viewMatrix*vec4(position,1.); w=q.xyz; far=length(w); gl_Position=projectionMatrix*q; }`,fragmentShader:`
      #define LINING ${+(e===`lining`)}
      #define ROAD ${+(e===`road`)}
      #define GALLERY ${+!!t}
      const vec2 edge = vec2(${db.toFixed(3)}, ${fb.toFixed(3)});
      uniform sampler2D grain; uniform vec3 sun, sunlight, skylight; varying vec3 l, n, t, w, o; varying vec2 m; varying float far;
      ${v4}
      float line(float x, float at, float wide){ float f=fwidth(x)*.8; return 1.-smoothstep(wide-f, wide+f, abs(x-at)); }
      float every(float x, float gap, float wide){ return line(mod(x+gap*.5, gap), gap*.5, wide)*smoothstep(gap*.45, gap*.12, fwidth(x)); }
      // Long lamps along both haunches, every 10 m
      float lamps(vec3 p, vec3 nn, float side){
        float sum=0., k=floor(p.x/10.);
        for(int i=-1;i<=1;i++){ float s=(k+float(i))*10.+5.; vec3 v=vec3(clamp(p.x,s-1.5,s+1.5),side*4.35,7.75)-p; float r=dot(v,v); sum+=max(dot(nn,v)/sqrt(r),0.)/(r*.11+.75); }
        return sum;
      }
      void main(){
        ${m4}
        vec3 nn=normalize(n), c=t;
        float g1=texture2D(grain, vec2(l.x*.05, (l.y+l.z)*.09)).r, g3=texture2D(grain, vec2(l.x*.31,(l.y+l.z)*.37)).r;
        #if LINING
        // Tiles to shoulder height under a red band, cast panels over them
        if (l.z < 3.05) {
          float row=floor(l.z/.3), off=mod(row,2.)*.3;
          float id=fract(sin(dot(vec2(floor((l.x+off)/.6),row),vec2(12.99,78.2)))*43758.5);
          c=mix(vec3(.83,.78,.68),vec3(.93,.90,.82),id)*(1.-.42*max(every(l.x+off,.6,.012),every(l.z,.3,.012)));
          c*=mix(.62,1.,smoothstep(.0,.9,l.z+(g1-.5)*.6));
          if (l.z>2.45) c=vec3(.86,.13,.06)*(1.-.35*max(every(l.x,.6,.012),line(l.z,2.75,.012)));
        } else {
          c=vec3(.52,.47,.52)*(.86+.28*g1)*(.9+.2*texture2D(grain, vec2(l.x*.014, (l.y-l.z)*.03)).g);
          c*=1.-.5*every(l.x,5.,.035);
          c*=1.-.28*smoothstep(.62,.8,texture2D(grain,vec2(l.x*.09,l.z*.008)).r);
        }
        #elif ROAD
        c=vec3(.19,.19,.27)*(.8+.4*g3)*(.9+.2*g1);
        float lane=${r.toFixed(2)};
        c*=mix(.84,1.,smoothstep(.0,.5,min(abs(abs(mod(l.y+lane*1.5,lane)-lane*.5)-.82),1.)));
        float mark=line(l.y,edge.x+.22,.09)+line(l.y,edge.y-.22,.09)+line(abs(l.y),lane*.5,.075)*(1.-smoothstep(3.1,3.2,mod(l.x,8.)));
        c=mix(c,vec3(.93,.90,.80),clamp(mark,0.,1.)*(.8+.2*g1));
        #else
        c*=.88+.24*g1;
        #endif
        vec3 lit;
        #if GALLERY
          // Sun through the open side and the creepers overhead, cut into bars by the posts, the beams and the parapet
          float sh=sin(m.y), ch=cos(m.y);
          vec3 sd=vec3(sh*sun.x-ch*sun.z, ch*sun.x+sh*sun.z, sun.y);
          float reach=(edge.y+1.45-l.y)/max(sd.y,.05), hs=l.x+sd.x*reach, hz=l.z+sd.z*reach, soft=.05+abs(reach)*.012;
          float post=abs(mod(hs+4.,8.)-4.);
          float bar=smoothstep(.36-soft,.36+soft,post)*smoothstep(.95-soft,.95+soft,hz)*(1.-.75*(smoothstep(6.45-soft*2.,6.45+soft*2.,hz)-smoothstep(6.95-soft*2.,6.95+soft*2.,hz)));
          float r2=(7.45-l.z)/max(sd.z,.05), s2=l.x+sd.x*r2, d2=l.y+sd.y*r2, so=.04+max(r2,0.)*.012;
          float roof=(1.-smoothstep(edge.y-1.6,edge.y+1.2,d2))*step(.3,r2), beam=abs(mod(s2+2.,4.)-2.);
          float leaf=smoothstep(.46,.54,texture2D(grain,vec2(s2,d2)*.034).r+smoothstep(edge.y-5.,edge.y+1.,d2)*.12-.03);
          bar*=1.-roof*(1.-smoothstep(.2-so,.2+so,beam)*(1.-.8*leaf));
          if (l.y>edge.y+.9) bar=l.y>edge.y+1.4?1.:0.;
          float day=max(dot(nn,sd),0.), open=1.-smoothstep(0.,15.,edge.y+2.-l.y);
          lit=sunlight*bar*(ROAD==1?max(day,.62):day)+skylight*(.5+.6*open)*(.72+.28*abs(nn.y))+sunlight*vec3(.2,.16,.17)*smoothstep(11.,1.,l.z)*(.55-.45*nn.z)*.8;
          lit+=skylight*(exp(-l.x/5.)+exp(-m.x/5.))*.4;
          if (ROAD==1) c*=1.25;
        #else
          lit=vec3(.085,.09,.21)+(lamps(l,nn,-1.)+lamps(l,nn,1.))*vec3(1.75,1.155,.525);
          lit+=vec3(.26,.15,.10)*(.55-.45*nn.z)*smoothstep(9.8,0.,l.z);
          float way=exp(-l.x/7.)+exp(-m.x/11.);
          lit+=skylight*way*(ROAD==1?1.5:1.);
          #if ROAD
            // The lamps, and the daylight ahead, again in the shine of the road
            float up=clamp(-normalize(w).y,.03,1.), sh=0., along=mod(l.x,10.)-5.;
            for(int i=0;i<2;i++){ float dy=(l.y-(i==0?-2.7:2.7))/(.75+.45*g1); sh+=exp(-dy*dy)*(.35+.65*exp(-along*along/9.)); }
            c+=vec3(1.,.66,.30)*sh*.13*(1.-up*.6)*(.55+.9*g3)+skylight*smoothstep(46.,4.,m.x)*.4*(1.-up)*(.6+.6*g3);
          #elif LINING
            if (l.z<3.05) { float along=mod(l.x,10.)-5.; c+=vec3(1.,.66,.30)*exp(-along*along/3.2)*exp(-pow((l.z-1.9)/1.1,2.))*.12; }
          #endif
        #endif
        lit*=mix(.45,1.,ROAD==1?smoothstep(edge.x-1.15,edge.x-.2,l.y)*(GALLERY==1?1.:smoothstep(edge.y+1.4,edge.y+.4,l.y)):smoothstep(-.3,.7,l.z));
        #if !ROAD
        lit+=beams(o,nn);
        #endif
        c*=lit;
        gl_FragColor=vec4(c/(1.+c*.18),1.);
        #if ROAD && !GALLERY
        // It gives way to the road outside
        gl_FragColor.a=smoothstep(2.,20.,min(l.x,m.x)+(g1-.5)*9.);
        #endif
        #include <colorspace_fragment>
      }`}))}function mb(){let e=o4(512,(e,t,n)=>{let r=b(5);e.fillStyle=`#6d675c`,e.fillRect(0,0,t,n);for(let i=0;i<16;i++)for(let a=-r()*30;a<t;){let[t,o]=[30+r()*35,128+r()*52];e.fillStyle=`rgb(${o},${o*.96},${o*.87})`,e.beginPath(),e.rect(a+1.5,i*n/16+1.5,t-3,n/16-3),e.fill(),r()<.35&&(e.fillStyle=`rgba(110,130,60,${.2+r()*.4})`,e.beginPath(),e.ellipse(a+t/2,i*n/16+6,t*.45,8,0,0,7),e.fill()),a+=t}});return e.wrapS=e.wrapT=D,e.repeat.set(1/13,1/13),{tunnel:{lining:pb(`lining`,!1),road:pb(`road`,!1),plain:pb(`plain`,!1)},gallery:{road:pb(`road`,!0),plain:pb(`plain`,!0)},solid:l4({brush:.13,double:!0}),face:l4({map:e,brush:.16,double:!0}),bright:g4({bright:1.2}),plain:g4(),foam:g4({clear:!0}),water:hb(),mist:gb(),houses:Array.from({length:6},(e,t)=>yb(t))}}var hb=()=>i4(new bp({transparent:!0,depthWrite:!1,side:2,uniforms:{grain:{value:c4()},tint:$.water,wind:y4},vertexShader:`attribute vec4 flow; varying vec4 f; varying float far; void main(){ f=flow; vec4 q=modelViewMatrix*vec4(position,1.); far=length(q.xyz); gl_Position=projectionMatrix*q; }`,fragmentShader:`uniform sampler2D grain; uniform vec3 tint; uniform float wind; varying vec4 f; varying float far;
    void main(){ ${m4}
      float loose=step(1.5,f.w), v=f.w-loose*2., x=f.y, m=f.z;
      // Strands: broad ones, fine ones, and clumps, each falling at its own pace
      float a=texture2D(grain,vec2(x*.052,m*.0065-wind*.1)).r, b=texture2D(grain,vec2(x*.11+.4,m*.012-wind*.21)).r, c=texture2D(grain,vec2(x*.03+.7,m*.009-wind*.075)).b;
      float n=a*.45+b*.3+c*.25, edge=min(f.x,1.-f.x)*2.;
      // White where it strikes a ledge
      float hit=exp(-pow((v-.36)*22.,2.))+exp(-pow((v-.68)*20.,2.))+smoothstep(.86,1.,v);
      float k=smoothstep(.1,.42,edge*1.25+(n-.5)*2.4)*mix(1.,smoothstep(.33,.47,n+hit*.12),smoothstep(.08,.7,v)*.75);
      k=mix(k,smoothstep(.52,.64,n+hit*.07)*smoothstep(0.,.5,edge+(c-.5))*.85,loose)*smoothstep(0.,.03,v);
      vec3 deep=mix(vec3(.12,.27,.38),vec3(.3,.52,.64),smoothstep(.3,.5,a));
      vec3 col=mix(deep,vec3(.93,.97,1.),smoothstep(.4,.6,n+hit*.16+loose*.1));
      gl_FragColor=vec4(col*tint,k);
      #include <colorspace_fragment>
    }`})),gb=()=>i4(new bp({transparent:!0,depthWrite:!1,uniforms:{grain:{value:c4()},tint:$.water,wind:y4},vertexShader:`attribute vec2 corner; attribute vec4 puff; uniform float wind; varying vec2 c; varying float k, seed, far;
    void main(){ float t=fract(puff.y+wind*(.07+puff.y*.05)); vec4 q=modelViewMatrix*vec4(position+vec3(sin(puff.y*40.)*t*3.,puff.w*t,cos(puff.y*40.)*t*3.),1.); far=length(q.xyz);
      q.xy+=corner*puff.x*(.55+t*.75); c=corner; k=puff.z*smoothstep(0.,.25,t)*smoothstep(1.,.45,t)*smoothstep(4.,16.,far); seed=puff.y; gl_Position=projectionMatrix*q; }`,fragmentShader:`uniform sampler2D grain; uniform vec3 tint; uniform float wind; varying vec2 c; varying float k, seed, far;
    void main(){ ${m4}
      float n=texture2D(grain,c*.07+seed*7.+vec2(0.,-wind*.012)).b*.6+texture2D(grain,c*.16+seed*3.-vec2(0.,wind*.02)).b*.4;
      float a=smoothstep(1.,.1,length(c)+(.5-n)*.9)*smoothstep(1.,.65,length(c))*k;
      gl_FragColor=vec4(vec3(.8,.89,.95)*tint,a);
      #include <colorspace_fragment>
    }`})),_b=16.9;function vb(){let[e,t,n]=[2.8,2.75,16.2],r=l4({brush:.05}),i=g4({bright:1.1}),a=(a,o)=>{let s=new t4,c=new t4,l=(e,t,n,r,i,a,o)=>s.add(new C3(e,t,n,2,r),o,Z(0,i,a));l(e,t,n,.3,1+t/2,0,`#f8eedb`),l(e+.05,1.12,n+.02,.16,1.5,0,`#d23a26`),s.box(e+.08,.1,n-.3,0,2.12,0,`#f2c14e`),l(e-.5,.34,n-.8,.14,1+t+.06,0,`#8d929c`);for(let e of[-4.6,0,4.6])l(1.5,.34,2.5,.1,1+t+.32,e,`#a9adb5`);s.box(e-.5,.5,n-1.4,0,.82,0,`#3a3c45`);for(let t of[-5.2,5.2]){s.box(e-.5,.36,3,0,.5,t,`#2c2e36`);for(let e of[-.95,.95])for(let n of[-1,1])s.add(new q(.4,.4,.16,10).rotateZ(Math.PI/2),`#1f2026`,Z(e,.42,t+n))}for(let t of[-1,1]){s.box(.05,.86,n-1.3,t*(e/2+.012),2.72,0,`#38566b`);for(let r=0;r<=9;r++)s.box(.09,.92,.17,t*(e/2+.012),2.72,-n/2+.7+r*(n-1.4)/9,`#f8eedb`);for(let n of[-5.6,5.6]){s.box(.1,1.95,1.3,t*(e/2+.02),2.12,n,`#e4d8c2`);for(let r of[-.3,.3])s.box(.12,.8,.44,t*(e/2+.025),2.68,n+r,`#38566b`)}}for(let[t,r]of[[a,-1],[o,1]])if(t){let t=r*n/2;s.box(e-.55,.92,.07,0,2.78,t+r*.012,`#2f4a5e`).box(.1,.96,.1,0,2.78,t+r*.03,`#f8eedb`);for(let e of[-.9,.9])c.add(new q(.17,.17,.1,12).rotateX(Math.PI/2),r>0?`#ff4a32`:`#fff3c4`,Z(e,1.62,t+r*.04))}let u=new ha().add(s.mesh(r));return(a||o)&&u.add(c.mesh(i)),u},o=()=>{let n=new t4;for(let r of[-.32,-.11,.11,.32])n.add(new C3(e-.36,t-.3,.17,1,.05),`#33363f`,Z(0,1+t/2,r));return n.box(e-.5,t-.42,1.5,0,1+t/2,0,`#23252c`).box(.4,.3,1.8,0,.72,0,`#23252c`).mesh(r)},s=new ha,c=Array.from({length:5},(e,t)=>a(t===4,t===0)),l=Array.from({length:4},o);s.add(...c,...l);let u=(e,t,n,r)=>{let[i,a]=[t.at(n),t.at(r)];e.position.set((i.x+a.x)/2,t.y,-(i.z+a.z)/2),e.rotation.y=-Math.atan2(a.x-i.x,a.z-i.z)};return{root:s,at(e,t){c.forEach((n,r)=>u(n,e,t+r*_b+2.9,t+r*_b+13.3)),l.forEach((n,r)=>u(n,e,t+(r+1)*_b-1.4,t+(r+1)*_b+.7))}}}function yb(e){let t=new t4,n=new t4,r=b(e*77+3),i=e%3!=1,[a,o,s]=[3.6+r()*1.3,3.3+r()*.8,3.1],[c,l]=[[`#5b3b2c`,`#6a4632`,`#4c342c`][e%3],[`#e6d6ba`,`#d9c4a2`,`#8a5a40`][e%3]];t.box(a*2+.5,.5,o*2+.5,0,.1,0,`#8d867c`);let u=(e,i,a,o)=>{t.box(i*2,o,a*2,0,e+o/2,0,l);for(let n of[.02,.5,.97])t.box(i*2+.14,.16,a*2+.14,0,e+o*n,0,c);let s=e+o*(e>1?.42:.3);for(let n=0;n<=5;n++)for(let r of[-1,1]){let s=n/5*2-1;t.box(.17,o,.17,s*i,e+o/2,r*a,c),n&&n<5&&t.box(.17,o,.17,r*i,e+o/2,s*a,c)}for(let e=0;e<5;e++)for(let l of[-1,1]){let u=(e+.5)/5*2-1,d=r()<.34?`#ffdc94`:`#ffc068`;r()<.78&&(n.box(i*2/5-.22,o*.44,.06,u*i,s,l*(a+.02),d),t.box(.05,o*.44,.05,u*i,s,l*(a+.07),c)),r()<.78&&(n.box(.06,o*.44,a*2/5-.22,l*(i+.02),s,u*a,d),t.box(.05,o*.44,.05,l*(i+.07),s,u*a,c))}};return u(.3,a,o,s),eb(t,.3+s,a+1.1,o+1.1,i?a-.6:a*.55,i?o-.6:.2,i?.9:2.3,.18,.2,T6,[8,2]),i&&(u(.3+s+.8,a-.7,o-.7,2.6),eb(t,.3+s+3.4,a+.5,o+.5,a*.5,.2,2.2,.25,.22,T6,[8,2])),{body:bb(t.merge()),warm:bb(n.merge())}}function bb(e){let t=e.index?e.toNonIndexed():e,n=t.attributes.position,[r,i,a]=[new B,new B,new B],o=[];for(let e=0;e<n.count;e+=3){[r,i,a].forEach((t,r)=>t.fromBufferAttribute(n,e+r));let t=i.sub(r).cross(a.sub(r)),s=t.length()/2;t.normalize(),t.z>.3||t.y<-.9||t.y>.9&&s<.03||s<1e-5||o.push(e,e+1,e+2)}let s=new G;for(let[e,n]of Object.entries(t.attributes)){let{itemSize:t}=n;s.setAttribute(e,new W(o.flatMap(e=>Array.from({length:t},(r,i)=>n.array[e*t+i])),t))}return s}var xb=1,Sb=1.34,Cb=.47,[wb,Tb,Eb]=[1.08,1.64,.3];function e8(e){let t=new _d,n=e.length;return e.forEach(([r,i,a=0],o)=>{let[s,c]=e[(o+n-1)%n],[l,u]=e[(o+1)%n],[d,f]=[Math.hypot(s-r,c-i),Math.hypot(l-r,u-i)],[p,m]=[r+(s-r)/d*a,i+(c-i)/d*a];o?t.lineTo(p,m):t.moveTo(p,m),a&&t.quadraticCurveTo(r,i,r+(l-r)/f*a,i+(u-i)/f*a)}),t.closePath(),t}function t8(e,t=4){let n=e.extractPoints(6).shape,r=n.map(e=>e.y),[i,a]=[Math.min(...r),Math.max(...r)],o=[...r,...Array.from({length:9},(e,t)=>i+(a-i)*t/8)].sort((e,t)=>e-t).filter((e,t,n)=>!t||e-n[t-1]>(a-i)*.001),s=[],c=[];o.forEach((e,r)=>{let o=[];n.forEach((t,r)=>{let s=n[(r+1)%n.length],[c,l]=[Math.min(t.y,s.y),Math.max(t.y,s.y)],u=(a-i)*.0011;e<c-u||e>l+u||(l-c<u?o.push(t.x,s.x):o.push(t.x+(s.x-t.x)*Math.min(Math.max((e-t.y)/(s.y-t.y),0),1)))});let[l,u]=[Math.min(...o),Math.max(...o)];for(let n=0;n<=t;n++)s.push(l+(u-l)*n/t,e,0);if(r)for(let e=0;e<t;e++){let n=r*(t+1)+e,i=n-t-1;c.push(i,i+1,n+1,i,n+1,n)}});let l=new G;return l.setAttribute(`position`,new W(s,3)),l.setAttribute(`uv`,new W(new Float32Array(s.length/3*2),2)),l.setIndex(c),l}function n8(){let e=new ha,t=new ha;e.add(t);let n=new Cp({roughness:.5,clearcoat:.25,clearcoatRoughness:.2,specularIntensity:.35,envMapIntensity:.16});n.onBeforeCompile=e=>{e.uniforms.inside=$.inside,e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform float inside;`).replace(`#include <color_fragment>`,`#include <color_fragment>
      float glance = pow(1. - abs(dot(normalize(vNormal), normalize(vViewPosition))), 1.35);
      float up = normalize(vNormal).y * .5 + .5;
      diffuseColor.rgb = mix(vec3(.0, .06, .165), vec3(.0, .2, .165), clamp(glance * 1.1 + up * .35, 0., 1.));
      diffuseColor.rgb *= mix(vec3(1.), vec3(.8, .65, .63), inside);`)};let r=(e,t)=>new Sp({color:e,roughness:t,envMapIntensity:.4}),i=(e,t=1)=>new wc({color:new U(e).multiplyScalar(t)}),[a,o,s]=[r(`#1b1f26`,.85),r(`#d9d2c2`,.6),r(`#7f888f`,.48)],[c,l,u,d]=[i(`#0a0c10`),i(`#ff2329`,1.45),i(`#ff9a2a`,1.1),i(`#fffaf0`,1.35)],f=e=>new Cp({color:e,roughness:.35,specularIntensity:.25,envMapIntensity:.25}),[p,m]=[f(`#0a1a26`),f(`#112936`)],h=new wc({color:`#04202e`,transparent:!0,opacity:.34,depthWrite:!1}),g=(e,n,r=0,i=0,a=0)=>{let o=new K(e,n);return o.position.set(r,i,a),t.add(o),o},_=(e,t,n,r,i,a,o,s,c=0)=>{let l=g(new C3(e,t,n,3,r),i,a,o,s);return l.rotation.x=c,l},v=(e,t,n,r,i,a,o=28)=>g(new q(e,e,t,o).rotateX(Math.PI/2),n,r,i,a),y=(e,t,n,r)=>{let i=new np(e,{depth:(t-n)*2,bevelEnabled:!0,bevelSize:n,bevelOffset:-n,bevelThickness:n,bevelSegments:5,curveSegments:20});i.translate(0,0,-(t-n)).rotateY(Math.PI/2);let a=i.attributes.position;for(let e=0;e<a.count;e++)a.setX(e,a.getX(e)*(1-Math.max(a.getY(e)-wb,0)*Eb));return i.computeVertexNormals(),g(i,r)},b=(e,t,r,i)=>{let a=new _d;e.forEach(([t,n,r=0],i)=>{if(!i)return void a.moveTo(t,n);let[o,s]=e[i-1],c=e[i+1];if(!r||!c)return void a.lineTo(t,n);let l=Math.hypot(o-t,s-n),u=Math.hypot(c[0]-t,c[1]-n);a.lineTo(t+(o-t)/l*r,n+(s-n)/l*r),a.quadraticCurveTo(t,n,t+(c[0]-t)/u*r,n+(c[1]-n)/u*r)});let o=Math.asin((t-Cb)/r);for(let e of[Sb,-1.34])a.lineTo(e+r*Math.cos(o),t),a.absarc(e,Cb,r,o,Math.PI-o,!1);a.closePath();let s=y(a,xb,i,n),l=s.geometry.attributes.position;for(let e=0;e<l.count;e++)for(let t of[-1.34,Sb])Math.hypot(l.getZ(e)-t,l.getY(e)-Cb)<r+i+.002&&l.setX(e,Math.sign(l.getX(e))*(Math.abs(l.getX(e))>xb-i-.005?xb:Math.abs(l.getX(e))));s.geometry.computeVertexNormals();for(let e of[-1.34,Sb])g(new q(r+.01,r+.01,1.9,28,1,!1,0,Math.PI).rotateZ(Math.PI/2),c,0,Cb,e);return s},x=(e,t)=>{let n=(e.geometry.index?e.geometry.toNonIndexed():e.geometry).attributes.position,[r,i,a]=[new B,new B,new B],o=[];for(let e=0;e<n.count;e+=3)[r,i,a].forEach((t,r)=>t.fromBufferAttribute(n,e+r)),i.clone().sub(r).cross(a.clone().sub(r)).normalize().dot(t)>.35&&o.push(...r.toArray(),...i.toArray(),...a.toArray());return new K(new G().setAttribute(`position`,new W(o,3)))},S=e=>{let t=x(e,new B(0,1,0)),r=new eg,i=new B(0,-1,0),[a,o]=[{x:.06,bend:.24,run:-1.485},{x:-1.36,bend:.18,run:.7576}],s=({x:e,bend:t,run:n},r)=>{let i=Tb-t/Math.hypot(1,n);if(r<=i)return e+(r-Tb)*n;let a=Math.sqrt(Math.max((Tb-r)/(Tb-i),0));return e+(i-Tb)*n*a*a-Math.sign(-n)*t*(1-a)*(1-a)},c=e=>.9*(1-(e-wb)*Eb)-.08*(1-Math.sqrt(1-Math.min(Math.max((e-Tb)/.08+1,0),1)**2)),l=.13,u=[...Array.from({length:9},(e,t)=>({foot:t/8})),...Array.from({length:5},(e,t)=>({y:(t+1)/5})),...Array.from({length:9},(e,t)=>({top:1-(t+1)/9}))],d=[],f=[],p=Tb-.15,m=0,h=[],_=(e,t)=>{let[n,r,i,l]=[c(e)+.05*t,s(a,e)+.3*t,s(o,e)-.12*t,.09+.09*t],u=[],d=[[n-l,r-l,0],[-(n-l),r-l,1],[-(n-l),i+l,2],[n-l,i+l,3]];return d.forEach(([e,t,n],r)=>{for(let r=0;r<=6;r++)u.push([e+l*Math.cos((n+r/6)*Math.PI/2),t+l*Math.sin((n+r/6)*Math.PI/2)]);let i=u.at(-1),[a,o,s]=d[(r+1)%4],c=[a+l*Math.cos(s*Math.PI/2),o+l*Math.sin(s*Math.PI/2)];for(let e=1;e<6;e++)u.push([i[0]+(c[0]-i[0])*e/6,i[1]+(c[1]-i[1])*e/6])}),u};u.forEach(({foot:e,y:n=0,top:a},o)=>{let s=e===void 0?0:1-Math.sqrt(1-(1-e)**2),c=a===void 0?wb+l+(p-wb-l)*n:Tb-(Tb-p)*a*a,u=_(e===void 0?c:wb+.01+.12000000000000001*e,s);if(o||(h=u.map(([e,n])=>(r.set(new B(e,wb+.5,-n),i),(r.intersectObject(t)[0]?.point.y??wb)-.002))),m=u.length,u.forEach(([t,n],r)=>d.push(t,e===void 0?c:h[r]+(wb+l-h[r])*e,-n)),o)for(let e=0;e<m;e++){let[t,n]=[o*m,(o-1)*m],r=(e+1)%m;f.push(n+e,n+r,t+r,n+e,t+r,t+e)}});let v=(u.length-1)*m;d.push(0,Tb,.65);for(let e=0;e<m;e++)f.push(v+e,v+(e+1)%m,d.length/3-1);let y=new G;return y.setAttribute(`position`,new W(d,3)),y.setIndex(f),y.computeVertexNormals(),g(y,n)},C=(e,t)=>[-1,1].map(n=>{let r=t8(e8(e)).rotateY(Math.PI/2),i=r.attributes.position;for(let e=0;e<i.count;e++)i.setX(e,n*(.9*(1-Math.max(i.getY(e)-wb,0)*Eb)+.006));return n<0&&r.index.array.reverse(),r.computeVertexNormals(),g(r,t)}),w=.08,T=.012,E=(e,t,n,r)=>{let i=t8(e8([[-n,0,w],[n,0,w],[r,1,w],[-r,1,w]])),a=i.attributes.position,o=Math.hypot(t[0]-e[0],t[1]-e[1]),s=t[0]<e[0]?1:-1,c=(t[1]-e[1])/o*s,l=(e[0]-t[0])/o*s;for(let n=0;n<a.count;n++){let r=a.getY(n),i=e[0]+(t[0]-e[0])*r+c*T,o=e[1]+(t[1]-e[1])*r+l*T;a.setXYZ(n,a.getX(n)*(s>0?-1:1),o,-i)}return i.computeVertexNormals(),g(i,p)},D=(e,t,n=.004)=>{let r=e.geometry,i=r.attributes.position,a=new eg(new B,new B,0,.3),o=new B().fromBufferAttribute(r.attributes.normal,Math.floor(i.count/2)),s=new B,c=x(t,o);for(let e=0;e<i.count;e++)for(let t of[0,.001,-.001]){a.set(s.fromBufferAttribute(i,e).addScaledVector(o,.2).add(new B(t,t*.7,t*1.3)),o.clone().negate());let r=a.intersectObject(c)[0];if(!r)continue;let l=r.distance-.2-n;i.setXYZ(e,i.getX(e)-o.x*l,i.getY(e)-o.y*l,i.getZ(e)-o.z*l);break}r.computeVertexNormals()},O=S(b([[-1.98,.36],[-2.02,.7,.1],[-1.96,wb,.16],[.95,wb+.01,.25],[2.06,1.02,.14],[2.1,.36]],.36,.505,.045));for(let e of C([[-1.628,wb+.065,.06],[.642,wb+.065,.05],[.034,1.555,.1],[-1.317,1.555,.08]],p))D(e,O,.005);for(let e of C([[-.29,wb+.065],[-.255,wb+.065],[-.255,1.555],[-.29,1.555]],m))D(e,O,.01);D(E([.82,wb+.048],[.143,1.584],.8,.664),O),D(E([-1.731,wb+.068],[-1.424,1.56],.795,.67),O);for(let e=0;e<4;e++){let t=.16+e*.235;_(1.5-t*.17,.026,.13,.01,a,0,wb+.085+t*.4,1.755-t*.303,.1)}_(1.8,.12,3.7,.05,a,0,.36,0);for(let e of[-1,1])_(.05,.09,1.6,.02,a,e*.99,.37,0);_(1.72,.27,.07,.033,o,0,.82,-2.085);for(let e of[-1,1])v(.123,.05,a,e*.68,.82,-2.11,36),v(.1,.05,d,e*.68,.82,-2.122,36),v(.036,.05,u,e*.495,.82,-2.11,20);for(let e of[-.18,-.06,.06,.18])_(.045,.14,.03,.012,a,e,.82,-2.115);_(1.94,.15,.17,.06,a,0,.52,-2.08),_(1.84,.04,.14,.015,a,0,.37,-2.07),_(1.82,.2,.05,.03,a,0,.83,2);for(let e of[-1,1])for(let t=0;t<3;t++)_(.17,.13,.05,.025,t<2?l:u,e*(.78-t*.205),.83,2.013);_(1.94,.17,.17,.06,a,0,.5,1.97);for(let e of[-.62,-.48,.48,.62])v(.052,.34,s,e,.315,1.9,20),v(.037,.01,a,e,.315,2.068,20);for(let e of[-1,1]){for(let t of[-.7,.27])_(.008,.52,.014,.003,h,e*1.001,.75,t);_(.18,.13,.1,.035,n,e*.95,wb+.1,-.7)}let k=[-1.34,Sb].flatMap(e=>[-1,1].map(t=>{let n=new ma;return n.rotation.order=`YXZ`,n.position.set(t*.88,Cb,e),n})),A=new ha,j=new wc({color:`#0b0c0f`});A.add(new K(new op([[.3,-.14],[.42,-.15],[Cb,-.1],[Cb,.1],[.42,.15],[.3,.14]].map(([e,t])=>new z(e,t)),44).rotateZ(Math.PI/2),j)),A.add(new K(new q(.31,.31,.25,40).rotateZ(Math.PI/2),a));let ee=new _d([[-.05,.03],[.05,.03],[.038,.296],[-.038,.296]].map(([e,t])=>new z(e,t))),M=(e,t=0)=>{let n=new K(e,s);n.rotation.x=t,A.add(n)};for(let e of[-1,1]){M(new up(.298,.022,8,48).rotateY(Math.PI/2).translate(e*.132,0,0));for(let t=0;t<5;t++)M(new np(ee,{depth:.014,bevelEnabled:!0,bevelSize:.006,bevelThickness:.006,bevelSegments:1}).translate(0,0,-.007).rotateY(Math.PI/2).translate(e*.134,0,0),t/5*Math.PI*2+.3);M(new q(.078,.086,.035,28).rotateZ(-e*Math.PI/2).translate(e*.135,0,0))}a4(A);let te=A.children.map(e=>new El(e.geometry,e.material,4));for(let e of te)e.frustumCulled=!1;e.add(...te);let ne=()=>k.forEach((e,t)=>{e.updateMatrix();for(let n of te)n.setMatrixAt(t,e.matrix),n.instanceMatrix.needsUpdate=!0}),re=k.map(e=>e.position.clone());return ne(),a4(t),{root:e,body:t,wheels:k,turn:ne,reset:()=>k.forEach((e,t)=>{e.position.copy(re[t]),e.rotation.set(0,0,0)})}}var r8=new sh(-1,1,1,-1,0,1),i8=new class extends G{constructor(){super(),this.setAttribute(`position`,new W([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new W([0,2,0,0,2,0],2))}},a8=class{constructor(e){this._mesh=new K(i8,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,r8)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},o8=`varying vec2 v; void main(){ v=uv; gl_Position=vec4(position.xy,0.,1.); }`;function s8(e,t,n,r){let i={type:re,colorSpace:mn},a=new ui(4,4,{...i,samples:4,depthTexture:new hu(4,4,ce)}),o=new ui(4,4,{...i,depthBuffer:!1}),s=new ui(4,4,{...i,depthBuffer:!1}),c={value:new H},l={depth:{value:a.depthTexture},near:{value:n.near},far:{value:n.far},slope:{value:new z},back:c,haze:$.haze,hazing:$.hazing},u=`
    uniform sampler2D depth; uniform float near, far; uniform vec2 slope; uniform mat4 back; uniform vec3 haze, hazing; varying vec2 v;
    float away(vec2 p){ float z = texture2D(depth, p).r * 2. - 1.; return 2. * near * far / (far + near - z * (far - near)); }
    vec3 place(float d){ return (back * vec4((v * 2. - 1.) * slope * d, -d, 1.)).xyz; }
    vec3 hazed(vec3 c, float d, float y){
      float much = d > 1500. ? 0. : (1. - exp(-max(d - hazing.x, 0.) / hazing.y)) * mix(1., .72, smoothstep(-10., 90., y));
      return mix(c, haze, much * hazing.z);
    }`,d={value:new z},f={value:new H},p=new bp({uniforms:{...l,image:{value:a.texture},car:f,focus:{value:new z(r.from,r.to)}},vertexShader:o8,fragmentShader:`${u}
      uniform sampler2D image; uniform mat4 car; uniform vec2 focus;
      void main(){
        float d = away(v);
        vec3 world = place(d);
        vec3 q = abs((car * vec4(world, 1.)).xyz - vec3(0., .12, 0.));
        float a = q.x < 1.3 && q.y < 1.08 && q.z < 2.5 ? 0. : .25 + .75 * smoothstep(focus.x, focus.y, d);
        gl_FragColor = vec4(hazed(texture2D(image, v).rgb, d, world.y), a);
      }`}),m=new H,h=new bp({uniforms:{...l,image:{value:o.texture},px:d,reach:{value:1},last:{value:m},smear:{value:0}},vertexShader:o8,fragmentShader:`${u}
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
      }`}),g=new bp({uniforms:{...l,image:{value:a.texture},soft:{value:s.texture},fine:{value:new z},rush:{value:0},grey:{value:0},flash:{value:0}},vertexShader:o8,fragmentShader:`${u}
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
      }`});for(let e of[p,h,g])e.depthTest=e.depthWrite=!1;let _=new a8,v=(t,n)=>{e.setRenderTarget(n),_.material=t,_.render(e)};return{prepare(){let t=new sp(2,2).deleteAttribute(`normal`);for(let[r,i]of[[p,o],[h,s],[g,null]])e.setRenderTarget(i),e.compile(new K(t,r),n)},raw:a,resize(e,t,n){a.samples!==n&&(a.samples=n,a.dispose()),[e,t]=[Math.round(e),Math.round(t)],a.setSize(e,t),g.uniforms.fine.value.set(n?0:1/e,n?0:1/t),o.setSize(e>>1,t>>1),s.setSize(e>>1,t>>1),d.value.set(1/(e>>1),1/(t>>1)),h.uniforms.reach.value=Math.min(e,t)*.0045},draw(r,i,u,d=0,_=0){let y=Math.tan(_r.degToRad(n.fov/2));l.slope.value.set(y*n.aspect,y),e.setRenderTarget(a),e.render(t,n),c.value.copy(n.matrixWorld),f.value.copy(u),h.uniforms.smear.value=r,g.uniforms.rush.value=i,g.uniforms.grey.value=d,g.uniforms.flash.value=_,v(p,o),v(h,s),v(g,null),m.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse)}}}var c8=(e,t,n)=>l4({vertex:!1,brush:0,double:!0,map:o4([t,n],e)}),l8=`#d8452b`;function u8(){let e=l4({brush:.1}),n=new wc({vertexColors:!0}),r=(t,n=e)=>{let r=new t4;t(r);let i=r.merge();return()=>new K(i,n)},i=(e,t,n,r,i,a,o,s,c)=>e.add(new C3(t,n,r,2,i),c,Z(a,o,s)),{length:a,height:o,width:s}=t.ramp,c=Math.atan(o/a),l=new np(new _d([[-.95,-.42],[0,.26],[.95,-.42],[.95,0],[0,.68],[-.95,0]].map(([e,t])=>new z(e,t-.13))),{depth:.03,bevelEnabled:!1}).rotateX(-Math.PI/2),u=r(e=>{let t=Math.hypot(a,o),n=new H().makeRotationX(c).setPosition(0,o/2,-a/2);for(let r=0;r<13;r++)e.add(new vu(s,.12,t/13-.05),r%2?`#b98250`:`#a87344`,n.clone().multiply(Z(0,-.06,t/2-(r+.5)*t/13)));for(let r of[-1,1]){e.add(new vu(.16,.2,t),l8,n.clone().multiply(Z(s/2*r,0,0)));for(let t of[.35,.65,.97])e.box(.2,o*t,.2,r*(s/2-.15),o*t/2,-a*t,`#7d5233`)}for(let r of[.24,-.02,-.28])e.add(l,`#fff3d8`,n.clone().multiply(Z(0,.03,r*t)))}),d=new sp(1.5,1.5),f=e=>c8((t,n,r)=>{t.fillStyle=e?`#d8402f`:`#f3bd3a`,t.fillRect(0,0,n,r),t.strokeStyle=e?`#fff8ea`:`#23252c`,t.lineWidth=26,t.lineJoin=`miter`;for(let e of[40,82])t.beginPath(),t.moveTo(e-20,14),t.lineTo(e+18,r/2),t.lineTo(e-20,r-14),t.stroke()},128,128),p=[f(!1),f(!0)],m=c8((e,t,n)=>{e.fillStyle=`#f3bd3a`,e.fillRect(0,0,t,n),e.strokeStyle=`#23252c`,e.lineWidth=8,e.strokeRect(8,8,t-16,n-16),e.lineWidth=12,e.lineCap=`round`,e.beginPath(),e.moveTo(42,108),e.lineTo(42,22),e.moveTo(94,108),e.lineTo(94,78),e.lineTo(66,48),e.lineTo(66,22),e.stroke()},128,128),h=r(e=>void e.add(new q(.06,.06,3,6),`#d9d4cc`,Z(0,1.1,0))),g=(e,t,n=1.9)=>{let r=new ha,i=new K(d,e);return i.position.set(0,n,.08),t&&(i.rotation.z=Math.PI),r.add(h(),i),r},_=r(e=>{e.add(new q(.08,.08,3.4,8),`#e2702a`,Z(0,1.7,0)),e.add(new q(.75,.75,.12,24).rotateX(Math.PI/2),`#e2702a`,Z(0,3.1,.1)),e.add(new cp(1.3,20,8,0,7,0,.52).rotateX(Math.PI/2),(e,t)=>new U(`#5f8f6a`).lerp(new U(`#cfe9f8`),E2(t+.5,0,1)),Z(0,3.1,-.93))}),v=r(e=>{e.box(.5,.06,.5,0,.03,0,`#c9512a`),e.add(new q(.05,.2,.8,10,4),(e,t)=>new U(Math.abs(t)<.18?`#fff6ea`:`#ea6a2c`),Z(0,.44,0))}),y=r(e=>{for(let t of[-1,1])e.box(.1,.95,.4,t*.75,.47,0,`#d9d4cc`);for(let t=0;t<8;t++)for(let n of[.55,.9])e.box(.235,.2,.08,-.82+t*.235,n,.1,(t+ +(n>.6))%2?`#23252c`:`#f3bd3a`)}),x=r(e=>{e.add(new q(.17,.2,.06,12),`#c9512a`,Z(0,.03,0)),e.add(new q(.055,.065,.8,8,10),(e,t)=>new U(Math.abs(t-.12)<.07||Math.abs(t-.3)<.05?`#fff6ea`:`#f0662a`),Z(0,.43,0))}),S=r(e=>i(e,.32,.22,.08,.04,0,0,0,`#fff4d8`),n),C=[`#f4ede0`,`#e8b84a`,`#8fc3d8`,`#e9e6e2`,`#a9cbb0`,`#d9d3c8`,`#e58f7a`],w=(e,t,n,r)=>{for(let i of n)for(let n of[-1,1])e.add(new q(r,r,.24,14).rotateZ(Math.PI/2),`#24262c`,Z(n*(t-.1),r,i)),e.add(new q(r*.55,r*.55,.26,10).rotateZ(Math.PI/2),`#b9bdc0`,Z(n*(t-.1),r,i))},T=(e,t,n,r)=>{for(let a of[-1,1])i(e,.2,.24,.08,.03,a*(t-.36),r,n,`#e23a32`),i(e,.22,.24,.14,.03,a*(t-.13),r,n-.03,`#a8621c`);e.box(.5,.2,.05,0,r-.22,n+.02,`#f3efdf`)},E=C.flatMap(e=>[r(t=>{i(t,1.7,.66,4.1,.16,0,.66,0,e),i(t,1.52,.6,2.5,.14,0,1.17,.35,`#26343f`),i(t,1.44,.1,2.1,.05,0,1.47,.4,e),T(t,.85,2.05,.8),w(t,.85,[-1.28,1.28],.34)}),r(t=>{i(t,1.66,1.3,3.9,.17,0,1,.05,e),i(t,1.7,.46,3.3,.06,0,1.3,.15,`#26343f`),i(t,1.4,.46,3.96,.06,0,1.3,.05,`#26343f`),T(t,.83,2.01,.8),w(t,.83,[-1.25,1.25],.33)})]),D=[`#f2efe8`,`#d9583c`,`#4f8aa8`].map(e=>r(t=>{i(t,2.26,2.95,6.7,.09,0,2.25,1.12,`#f5f1e8`),t.box(2.29,.5,6.5,0,1.7,1.12,e).box(2.29,.12,6.5,0,2.2,1.12,`#e8b84a`);for(let e of[-1,1])t.box(.04,2.6,.05,e*.03,2.25,4.48,`#8f8f92`);i(t,2.1,2.1,1.9,.14,0,1.6,-3.4,e),i(t,1.9,.8,1.94,.08,0,2,-3.42,`#26343f`),t.box(2.1,.3,8.6,0,.62,0,`#3a3c44`),T(t,1.1,4.5,.86),w(t,1.1,[-3.3,1.9,3.2],.46)})),O=[`#f2b32c`,`#e4572e`,`#2f8fc4`].map(e=>[r(n=>{let{length:r,height:a,whole:o}=t.haul,s=o/2,c=Math.hypot(r,a),u=Math.atan(a/r),d=2.3,f=new H().makeRotationX(u).setPosition(0,a/2,s-r/2),p=(e,t,r,i,a)=>n.add(e,t,f.clone().multiply(Z(r,i,a)));for(let e=0;e<7;e++)p(new vu(d,.14,c/7-.05),e%2?`#5d6675`:`#687283`,0,-.07,c/2-(e+.5)*c/7);for(let t of[-1,1])p(new C3(.16,.34,c-.5,2,.05),`#e9ecef`,t*1.17,.03,-.25),p(new vu(.17,.12,c-.6),e,t*1.18,.03,-.25);for(let e=0;e<8;e++)p(new vu(d/8,.02,.42),e%2?`#22252d`:`#ffc933`,-1.15+(e+.5)*d/8,.012,c/2-.24);for(let e of[.25,0,-.25])n.add(l,`#ffd23e`,f.clone().multiply(Z(0,.012,e*c,0,1.06)));for(let e of[-1,1])n.box(.22,.34,o-4.2,e*.55,.66,-1.7,`#2b2e37`),n.add(new q(.1,.1,2.1,8).rotateX(-.75),`#d5d9de`,Z(e*.8,1.15,-1.5));n.box(2,.12,.5,0,.9,-2.6,`#3a3f4b`);let m=(e,t,r,i)=>{n.add(new q(r,r,i,18).rotateZ(Math.PI/2),`#1d1f25`,Z(e,r,t)),n.add(new q(r*.58,r*.58,i+.03,12).rotateZ(Math.PI/2),`#cfd3d8`,Z(e,r,t)),n.add(new q(r*.2,r*.2,i+.08,8).rotateZ(Math.PI/2),`#7a808a`,Z(e,r,t))};for(let t of[-1,1]){for(let e of[.55,1.75])m(t*1.33,e,.52,.42);for(let[r,i,a,o]of[[1.13,1.15,1.9,0],[.98,2.27,.62,.62],[.98,.03,.62,-.62]])n.add(new C3(.52,.1,a,1,.04),e,new H().makeRotationX(o).setPosition(t*1.33,r,i));n.box(.46,.62,.05,t*1.33,.44,2.52,`#23262e`).box(.46,.1,.06,t*1.33,.2,2.53,`#f4f4f0`),i(n,.5,.3,.12,.04,t*1.33,.92,2.6,`#f3f1ea`),i(n,.26,.22,.1,.04,t*1.41,.92,2.67,`#ff2d24`),i(n,.14,.22,.1,.03,t*1.18,.92,2.67,`#ffa51e`),n.add(new q(.34,.34,1.6,14).rotateX(Math.PI/2),`#dfe3e7`,Z(t*1.08,.72,-1.35));for(let e of[-1.85,-.85])n.add(new q(.355,.355,.08,14).rotateX(Math.PI/2),`#8a919c`,Z(t*1.08,.72,e))}let h=-s;for(let e of[-1,1])m(e*1.22,h+1.1,.52,.36);n.box(2.5,.34,.3,0,.5,h+.12,`#dfe3e7`)}),r(n=>{let{length:r,whole:a}=t.haul,o=-a/2,s=a/2-r-.1,c=(o+s)/2,l=s-o;i(n,2.62,1.75,l,.16,0,.9,c,e),n.box(2.66,.18,l-.1,0,.5,c,`#fff4df`),i(n,2.46,1.42,l-.3,.2,0,2.3,c-.02,e),i(n,1.86,.72,l-.26,.08,0,2.3,c,`#22303b`),n.add(new sp(.5,.95),`#4d6b7c`,new H().makeRotationZ(-.5).setPosition(-.42,2.3,s-.14)),i(n,2.5,.72,l-1.1,.06,0,2.3,c-.1,`#22303b`),n.box(2.3,.1,.05,0,1.78,s-.13,`#fff4df`),i(n,2.2,.16,l-.5,.06,0,3.04,c,e),n.box(2.1,.09,.34,0,3.14,s-.55,`#2b2e37`);for(let e of[-.84,-.42,0,.42,.84])i(n,.3,.2,.3,.06,e,3.26,s-.55,e?`#ffa51e`:`#fff1c4`);for(let t of[-1,1])n.add(new q(.115,.115,3.3,12),`#eef1f4`,Z(t*1.44,1.95,s+.2)),n.add(new q(.16,.16,1.2,12),`#aab1bb`,Z(t*1.44,1.7,s+.2)),n.add(new q(.075,.075,.05,10),`#1c1d22`,Z(t*1.44,3.61,s+.2)),n.box(.42,.06,.06,t*1.46,2.56,o+.5,`#2b2e37`).box(.42,.06,.06,t*1.46,2.02,o+.5,`#2b2e37`),i(n,.2,.8,.3,.05,t*1.72,2.3,o+.52,e),i(n,.15,.66,.04,.015,t*1.72,2.3,o+.69,`#bfe0ee`)})]),k=r(e=>i(e,.27,.29,.18,.04,0,0,0,`#ffb02e`),n),A=new rc({transparent:!0,depthWrite:!1,blending:2,map:o4(128,(e,t)=>{let n=e.createRadialGradient(t/2,t/2,0,t/2,t/2,t/2);for(let[e,t]of[[0,`#fff2c8`],[.12,`#ffc04a`],[.3,`#ff8a10a0`],[.6,`#ff6a0030`],[1,`#ff600000`]])n.addColorStop(e,t);e.fillStyle=n,e.fillRect(0,0,t,t)})});function j(e){let t=new ha,n=Math.floor(Math.abs(Math.sin(e.meet*7.3))*1e3);if(e.haul){let[e,r]=O[n%O.length].map(e=>e());return r.position.y=.5,t.add(e,r),{group:t,signals:[new ha,new ha],cab:r}}let r=e.height>2,i=(r?D[n%D.length]:E[n%E.length])();return t.add(i),{group:t,signals:[-1,1].map(e=>{let n=new ha;n.position.set(e*((r?1.1:.84)-.13),r?.86:.8,r?4.48:2);let i=new _c(A);return i.position.z=.2,n.add(k(),i),n.visible=!1,t.add(n),n}),cab:null}}return{ramp:u,chevron:(e,t)=>g(p[+!!e],t<0,1.95),narrow:e=>{let t=g(m,!1,2);return e<0&&(t.children[1].scale.x=-1),t},mirror:_,cone:v,barrier:y,log:function(t,n,r){let i=new t4,a=(e,t,n)=>new U(`#6f4c38`).lerp(new U(t>.15?`#7f8a45`:`#4d352b`),w2(e*1.4+r,t*3+n*2)*(t>.15?.75:.6)),o=new q(.4,.54,t,12,10).rotateZ(n*Math.PI/2),s=o.attributes.position;for(let e=0;e<s.count;e++)s.setY(e,s.getY(e)*(.9+w2(s.getX(e)*2+r,e%13)*.2)+Math.sin(s.getX(e)*.9+r)*.06);o.computeVertexNormals(),i.add(o,a,Z(0,.5,0));for(let e=0;e<6;e++){let r=e/6*Math.PI*2;i.add(new q(.03,.15,.95,5).translate(0,.45,0),`#5b4030`,new H().makeRotationX(r).setPosition(n*(t/2-.1),.55,0))}for(let[e,r,a]of[[-.25,.7,1.3],[.1,-.9,1.1],[-.05,.25,.9]])i.add(new q(.04,.12,a,6).translate(0,a/2,0),`#6f4c38`,new H().makeRotationFromEuler(new Si(r,0,-n*.7)).setPosition(-n*t*(.2-e),.75,0));return i.mesh(e)},vehicle:j,facing:function(e){let t=j(e),n=e.height>2;for(let e of[-1,1]){let r=S();r.position.set(e*(n?.78:.56),n?.95:.76,n?-4.38:-2.06),t.group.add(r)}return t},wand:x,slide:function(t,n){let r=new t4,i=b(n),a=(e,t,n,a)=>{let o=new ap(a,2),s=o.attributes.position,c=i()*50;for(let e=0;e<s.count;e++){let[t,n,r]=[s.getX(e)/a,s.getY(e)/a,s.getZ(e)/a],i=.78+w2(t*1.3+c,n*1.3+r*1.1)*.42,o=e=>Math.sign(e)*Math.min(Math.abs(e),.74)*1.15;s.setXYZ(e,o(t)*i*a,o(n)*i*a*.82,o(r)*i*a)}o.computeVertexNormals();let l=i();r.add(o,(e,t,n)=>new U(`#6d655f`).lerp(new U(`#b0a290`),E2(.35+t/a*.5+l*.3+w2(e*2+c,n*2)*.3-.15,0,1)).lerp(new U(`#7f8a45`),t/a>.35&&w2(e*1.5,n*1.5+c)>.6?.5:0),new H().makeRotationY(i()*7).setPosition(e,t,n))},o=new sp(1,1,44,30).rotateX(-Math.PI/2),s=o.attributes.position,c=(e,r)=>{let i=E2(e/t+.5,0,1),a=1-Math.abs(i-.55)*1.7,o=e4(2.4,4.6,a)*(.72+w2(i*5+n,r>0?3:8)*.6),s=E2(1-Math.abs(r)/o,0,1);return(e4(.7,2.5,X(a,0,.9))*X(s,0,.8)+(w2(e*.9+n,r*.9)-.5)*1.1*X(s,0,.4))*X(i,0,.14)*(1-X(i,.88,1))};for(let e=0;e<s.count;e++){let[n,r]=[s.getX(e)*t*1.04,s.getZ(e)*14];s.setXYZ(e,n,c(n,r)-.07,r)}o.computeVertexNormals(),r.add(o,(e,t,n)=>new U(`#5f4633`).lerp(new U(`#a47c50`),E2(w2(e*1.7,n*1.7)*.8+t*.12,0,1)));for(let e=0;e<46;e++){let e=i(),n=(i()-.5)*e4(4.5,8,1-Math.abs(e-.55)*1.7),r=.32+i()**2.2*1.35,o=(e-.5)*t*.98;a(o,Math.max(c(o,n),0)+r*.18,n,r)}for(let[e,t,n]of[[-3.2,-1,1.7],[.4,.5,1.45],[3.1,-.4,1.2],[-1.4,2.4,1.1],[4.9,1.1,.8]])a(e,Math.max(c(e,t),0)+n*.25,t,n);return r.mesh(e)},fallen:function(t,n){let r=new t4,i=b(n),a=(e,t,r)=>new U(`#6f4c38`).lerp(new U(t>.4?`#7f8a45`:`#46302a`),w2(e*1.1+n,t*2.4+r*2)*(t>.4?.8:.65)),o=new q(.5,1.02,t-.9,16,14).rotateZ(-Math.PI/2).rotateZ(Math.PI),s=o.attributes.position;for(let e=0;e<s.count;e++)s.setY(e,s.getY(e)*(.9+w2(s.getX(e)*1.6+n,e%17%16)*.22));o.computeVertexNormals(),r.add(o,a,new H().makeRotationZ(-.02).setPosition(-.2,1,0));let c=new ap(1,3),l=c.attributes.position;for(let e=0;e<l.count;e++){let t=.8+w2(l.getY(e)*1.9+n,l.getZ(e)*1.9+l.getX(e))*.45;l.setXYZ(e,l.getX(e)*.5*t,l.getY(e)*1.7*t,l.getZ(e)*1.85*t)}c.computeVertexNormals(),r.add(c,(e,t,n)=>new U(`#5f4633`).lerp(new U(`#94704a`),w2(t*2.2+e,n*2.2)),Z(t/2-.65,1.15,0));let u=(e,t,n,i,a,o,s=`#5b4030`)=>r.add(new q(a*.25,a,i,6,2).translate(0,i/2,0),s,new H().makeRotationFromEuler(o).setPosition(e,t,n));for(let e=0;e<11;e++)u(t/2-.5,1.15,0,1.7+i()*.8,.17,new Si(e/11*Math.PI*2+i()*.3,0,-.25-i()*.3));for(let e=0;e<9;e++)u(-t*(.02+i()*.42),1.1,0,1.5+i()*1.3,.2,new Si((i()-.5)*2.6,0,.35+i()*.6),`#6f4c38`);for(let e=0;e<6;e++)r.add(new q(.05,.11,.9+i()*1.1,6).rotateZ(Math.PI/2),`#7a5640`,Z((i()-.5)*t*.85,.1,(i()<.5?-1:1)*(1.3+i()*.9),i()*3));return r.mesh(e)}}}var d8=3.9,f8=110,p8=220,m8=class{root=new ha;chunks=[];sparks=[];solid;hot;m=new H;q=new vr;nextChunk=0;nextSpark=0;constructor(){let e=new lp(.75,1);e.scale(1,.55,.8),e.computeVertexNormals(),this.solid=new El(e,new Sp({roughness:.6,envMapIntensity:.5}),f8),this.hot=new El(new sp(1,1),new bp({transparent:!0,depthWrite:!1,blending:2,side:2,vertexShader:`varying vec2 v; varying vec3 c; void main(){ v=uv; c=instanceColor; gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.); }`,fragmentShader:`varying vec2 v; varying vec3 c; void main(){ float x=1.-abs(v.x*2.-1.); gl_FragColor=vec4(mix(c,vec3(1.),x*x*.6)*smoothstep(0.,.5,x)*smoothstep(0.,.9,v.y)*smoothstep(1.,.93,v.y)*1.5,1.);
#include <colorspace_fragment>
}`}),p8);let t=new U(`#fff`);for(let e=0;e<f8;e++)this.solid.setColorAt(e,t);for(let e=0;e<p8;e++)this.hot.setColorAt(e,t);for(let e of[this.solid,this.hot])e.frustumCulled=!1,this.root.add(e);this.clear()}chunk(e,t,n,r,i){let a=this.nextChunk=(this.nextChunk+1)%f8;this.chunks[a]={p:e.clone(),v:t.clone(),axis:new B(i()-.5,i()-.5,i()-.5).normalize(),turn:i()*7,spin:(i()-.5)*34,size:new B(r*(.6+i()*.8),r*(.3+i()*.5),r*(.6+i()*.8)),life:1},this.solid.setColorAt(a,n),this.solid.instanceColor.needsUpdate=!0}spark(e,t,n,r,i){let a=this.nextSpark=(this.nextSpark+1)%p8;this.sparks[a]={p:e.clone(),v:t.clone(),life:r,long:r,wide:.05+r*.05,ground:i},this.hot.setColorAt(a,n),this.hot.instanceColor.needsUpdate=!0}get busy(){return this.chunks.length>0||this.sparks.length>0}step(e,t,n){if(this.solid.count=this.chunks.length,this.hot.count=this.sparks.length,!this.busy)return;let{m:r,q:i}=this;this.chunks.forEach((t,a)=>{if(t.life&&e){t.v.y-=17*e,t.p.addScaledVector(t.v,e),t.turn+=t.spin*e;let r=n(t.p)+t.size.y*.3-t.p.y;r>0&&(t.p.y+=r,t.v.y=Math.abs(t.v.y)*.36,t.v.x*=.68,t.v.z*=.68,t.spin*=.6,t.v.lengthSq()<.5&&(t.life=0))}this.solid.setMatrixAt(a,r.compose(t.p,i.setFromAxisAngle(t.axis,t.turn),t.size))});let[a,o,s]=[new B,new B,new B];this.sparks.forEach((n,i)=>{n.life-=e;let c=X(n.life/n.long,0,.6);n.v.y-=15*e,n.v.multiplyScalar(1-.9*e),n.p.addScaledVector(n.v,e),n.p.y<n.ground&&(n.p.y=n.ground,n.v.y=Math.abs(n.v.y)*.5),o.copy(n.v);let l=o.length()||1;o.divideScalar(l),a.crossVectors(o,s.copy(t).sub(n.p)).normalize(),s.crossVectors(a,o),r.makeBasis(a.multiplyScalar(n.wide*c),o.multiplyScalar(Math.min(.12+l*.055,1.7)*c),s).setPosition(n.p),this.hot.setMatrixAt(i,r)}),this.solid.instanceMatrix.needsUpdate=this.hot.instanceMatrix.needsUpdate=!0}clear(){this.chunks=[],this.sparks=[],this.nextChunk=this.nextSpark=-1,this.m.makeTranslation(0,-500,0),this.solid.setMatrixAt(0,this.m),this.hot.setMatrixAt(0,this.m),this.solid.count=this.hot.count=1}},h8=72,g8=14,_8=.62,v8=.34,y8=[1,1.12,1.26],[b8,x8,S8]=[.36,.24,.3],C8=420,w8=`vec3 kindTint(float k,float t){
  vec3 g=mix(vec3(.72,.24,.005),vec3(1.,.66,.1),t), o=mix(vec3(.74,.1,.012),vec3(1.,.31,.07),t), b=mix(vec3(.04,.29,.66),vec3(.24,.66,.95),t);
  return k<.5?mix(g,o,k*2.):mix(o,b,k*2.-1.);
}`;function T8(){let e=new op([[.47,-.05],[.49,-.085],[.59,-.085],[_8,-.055],[_8,.055],[.59,.085],[.49,.085],[.47,.05]].map(([e,t])=>new z(e,t)),30).rotateX(Math.PI/2),t=new q(.48,.48,.09,30).rotateX(Math.PI/2),n=Array.from({length:10},(e,t)=>new z(0,t%2?.2:.4).rotateAround(new z,t/10*Math.PI*2)),r=new _d;n.forEach((e,t)=>{let i=n=>e.clone().lerp(n,t%2?0:.16),[a,o]=[i(n[(t+9)%10]),i(n[(t+1)%10])];t?r.lineTo(a.x,a.y):r.moveTo(a.x,a.y),t%2||r.quadraticCurveTo(e.x,e.y,o.x,o.y)}),r.closePath();let i=[e,t,new np(r,{depth:.15,bevelEnabled:!1,curveSegments:3}).translate(0,0,-.075)].map(e=>e.index?e.toNonIndexed():e),a=[new U(`#ffc02e`),new U(`#e08a12`),new U(`#ffd65c`)];return i.forEach((e,t)=>{e.deleteAttribute(`uv`),e.setAttribute(`color`,new W(Array.from({length:e.attributes.position.count},()=>a[t].toArray()).flat(),3))}),_2(i)}var E8=class{root=new ha;gold;dark;rings;taken=[];kinds=new WeakMap;turning={to:0,s:0,time:-1/0};m=new H;q=new vr;spin=new vr;p=new B;size=new B;up=new B(0,1,0);constructor(){let e=new Sp({vertexColors:!0,metalness:.35,roughness:.3,emissive:`#b86a00`,emissiveIntensity:.45,envMapIntensity:1.1});e.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vKind;`).replace(`#include <color_vertex>`,`vColor.rgb=color.rgb; vKind=vec3(instanceColor.rg,smoothstep(.25,.67,color.g));`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vKind;
${w8}`).replace(`#include <color_fragment>`,`float kinder=min(vKind.x*2.,1.); vec3 tint=mix(vColor.rgb,kindTint(vKind.x,vKind.z),kinder); diffuseColor.rgb=mix(tint,vec3(1.),vKind.y*.55);`).replace(`#include <emissivemap_fragment>`,`totalEmissiveRadiance=mix(totalEmissiveRadiance,tint*.3,kinder)+vKind.y*.28;`)},this.gold=new El(T8(),e,h8);let t=(e,t,n)=>new El(new sp(2,2),new bp({transparent:!0,depthWrite:!1,...t,vertexShader:`varying vec2 q; varying vec3 k; void main(){ q=position.xy; k=instanceColor; gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.); }`,fragmentShader:`varying vec2 q; varying vec3 k; ${w8} void main(){ float r=length(q); ${e}
#include <colorspace_fragment>
}`}),n);this.dark=t(`gl_FragColor=vec4(.01,.013,.05,smoothstep(1.,.15,r)*.55*k.r);`,{polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2},h8),this.rings=t(`float a=mix(smoothstep(.62,.86,r)*smoothstep(1.,.88,r)+smoothstep(.9,0.,r)*.35,pow(max(1.-r,0.),1.6)*1.5,k.b);
      vec3 c=k.g<.01?mix(vec3(1.,.62,.12),vec3(1.,.93,.62),a):mix(kindTint(k.g,.8),mix(kindTint(k.g,1.),vec3(1.),.4),a); gl_FragColor=vec4(c*a*k.r,1.);`,{blending:2},h8);let n=new U(0,0,0);for(let e of[this.dark,this.gold,this.rings]){for(let t=0;t<e.count;t++)e.setColorAt(t,n);e.instanceColor.setUsage(bn),e.frustumCulled=!1,e.instanceMatrix.setUsage(bn),this.root.add(e)}}take({s:e,x:t,y:n},r){this.taken.unshift({s:e,x:t,up:n,age:0,kind:r-1}),this.taken.length=Math.min(this.taken.length,g8)}clear(){this.taken=[],this.turning={to:0,s:0,time:-1/0}}kind(e,t){let{to:n,s:r,time:i}=this.turning,a=t>=i+Math.max(e.s-r,0)/C8,o=this.kinds.get(e);o||this.kinds.set(e,o={now:n,was:n,since:-1/0});let s=a?n:o.now;return s!==o.now&&([o.was,o.now,o.since]=[o.now,s,t]),o}step(e,t,n,r,i,a,o,s,c,l,u){let{m:d,q:f,spin:p,p:m,size:h,up:g,gold:_,dark:v,rings:y}=this,b=new U,x=new vr().setFromAxisAngle(new B(1,0,0),-Math.PI/2),S=l.left>x8*S8?l.worth-1:0;S!==this.turning.to&&(this.turning={to:S,s:n,time:t});let[C,w,T]=[0,0,0];for(let e of r){if(C>=58)break;if(e.s<n-14||e.s>n+230)continue;let r=this.kind(e,t),s=r.now>r.was,l=X(n+230-e.s,0,60)*o(e);if(l<.01)continue;let S=Math.min((t-r.since)/(s?b8:x8),1),E=e4(y8[r.was],y8[r.now],X(S,0,.6))*(1+(s?.38:-.12)*Math.sin(Math.PI*S)),D=s&&!u?Math.max(1-Math.abs(S-S8)/S8,0):0,O=S<S8?r.was:r.now,k=t*3.6-e.s*.11+(1-(1-S)**3)*Math.PI*(s?2:1),A=e.y+.98+Math.sin(k*.8)*.07;f.setFromAxisAngle(g,-a(e.s)).multiply(p.setFromAxisAngle(g,k)),_.setMatrixAt(C,d.compose(i(e.s,e.x,A,m),f,h.setScalar(l*E+.001))),_.setColorAt(C++,b.setRGB(O/2,D,0)),(O||D)&&(y.setMatrixAt(T,d.compose(m,c,h.setScalar(l*.97))),y.setColorAt(T++,b.setRGB((.3+.15*O+D*.4)*l,O/2,1))),e.y>.3||(f.setFromAxisAngle(g,-a(e.s)).multiply(p).multiply(x),v.setMatrixAt(w,d.compose(i(e.s,e.x,.05,m),f,h.set(.68*l,.26*l,1))),v.setColorAt(w++,b.setScalar(l)))}for(let t of this.taken){t.age+=e;let n=t.age/v8;if(n>=1)continue;let r=Math.sin(Math.min(n*1.2,1)*Math.PI)*.75;m.copy(s),m.y+=.2+r,_.setColorAt(C,b.setRGB(t.kind/2,0,0)),_.setMatrixAt(C++,d.compose(m,f.setFromAxisAngle(g,t.age*25),h.setScalar(y8[t.kind]*e4(.8,0,X(n,.35,.95))))),m.y=s.y+.1,y.setMatrixAt(T,d.compose(m,c,h.setScalar(.5+1.05*(1-(1-n)**3)))),y.setColorAt(T++,b.setRGB((1-n)**2*.45,t.kind/2,0))}this.taken=this.taken.filter(e=>e.age<v8),[_.count,v.count,y.count]=[C,w,T];for(let e of[_,v,y])e.instanceMatrix.needsUpdate=!0,e.instanceColor&&(e.instanceColor.needsUpdate=!0)}warm(){this.m.makeTranslation(0,-500,0);for(let e of[this.gold,this.dark,this.rings])e.count||(e.count=1,e.setMatrixAt(0,this.m))}},ex=10,tx=9,nx=new B(-.85,0,-.5).normalize(),rx=new B(0,1,0);function ix(e,t){let n=new ap(1,t),r=n.attributes.position,i=new B,a=Array.from({length:15},()=>({n:new B(e()-.5,e()-.5,e()-.5).normalize(),d:.72+e()*.18}));for(let e=0;e<r.count;e++){i.fromBufferAttribute(r,e);for(let e of a)i.addScaledVector(e.n,-Math.max(i.dot(e.n)-e.d,0));r.setXYZ(e,i.x*1.06,i.y,i.z)}n.computeVertexNormals();let o=n.attributes.normal,s=new Float32Array(r.count*3),c=new U,[l,u,d]=[`#8f8074`,`#cbb9a1`,`#8a9a4c`].map(e=>new U(e));for(let e=0;e<r.count;e++){let t=e-e%3;c.copy(l).lerp(u,E2(o.getY(t)*.5+.5,0,1)).multiplyScalar(.92+.16*w2(r.getX(t)*4,r.getY(t)*4)),o.getY(t)>.5&&w2(r.getX(t)*3+5,r.getZ(t)*3)>.5&&c.lerp(d,.7),c.toArray(s,e*3)}return n.setAttribute(`color`,new is(s,3)),n.deleteAttribute(`uv`),n}var ax=class{root=new ha;stone=l4({brush:.2,many:!0});big;bits;dark;since=new Map;m=new H;q=new vr;roll=new vr;own=new vr;e=new Si;faint=1;p=new B;size=new B;constructor(){let e=b(23),{stone:t}=this;this.big=new El(ix(e,3),t,ex),this.bits=new El(ix(e,1),t,90),this.dark=new El(new sp(2,2).rotateX(-Math.PI/2),new bp({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,vertexShader:`varying vec2 q; varying vec2 k; void main(){ q=position.xz; k=instanceColor.rg; gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.); }`,fragmentShader:`varying vec2 q; varying vec2 k; void main(){ float r=length(q); gl_FragColor=vec4(.008,.011,.05,smoothstep(1.,mix(.72,.1,k.g),r)*k.r);
#include <colorspace_fragment>
}`}),ex),this.dark.setColorAt(0,new U);for(let e of[this.dark,this.big,this.bits])e.frustumCulled=!1,e.instanceMatrix.setUsage(bn),this.root.add(e)}set night(e){this.stone.emissive.setRGB(.1,.056,.03).multiplyScalar(e),this.faint=1-.75*e}clear(){this.since.clear()}step(e,n,r,i,a,o){let{m:s,q:c,roll:u,own:d,e:f,p:m,size:h,big:g,bits:_,dark:v,since:y}=this,b=new U,{fall:x,high:S}=t.rocks,[C,w]=[0,0];for(let t of e){if(t.flat)continue;if(C>=ex)break;let e=(t.s-n)/l(t.s)-r,T=p(t,e);if(!T||T.s<n-20||T.s>n+300)continue;let E=y.get(t);E===void 0&&o(T.s,T.x,t.size,!1),(E??0)<0&&T.since>=0&&o(T.s,T.x,t.size,!0),y.set(t,T.since),c.setFromAxisAngle(rx,-a(T.s));let D=X(T.since+x,0,.3),O=t.s*7.13%6.28;d.setFromEuler(f.set(O,O*2.3,O*1.7)),g.setMatrixAt(C,s.compose(i(T.s,T.x,T.y+t.size*.84,m),u.setFromAxisAngle(nx,T.turn).premultiply(c).multiply(d),h.setScalar(t.size*D+.001)));let k=E2(T.y/S,0,1),A=t.size*e4(1.12,1.75,k);v.setMatrixAt(C,s.compose(i(T.s,T.since<0?t.land:T.x,.06,m),c,h.set(A,1,A*1.1))),v.setColorAt(C++,b.setRGB(e4(.88,.42,k)*D*this.faint,k,0));for(let n=0;n<tx;n++){let r=e=>{let t=Math.sin(O*91.7+n*12.99+e*78.23)*43758.5;return t-Math.floor(t)},a=(r(0)-.5)*6,o=p({s:t.s+(r(4)-.5)*7,land:t.land+a,x:t.land+a+1.5*r(1)},e+.04+r(2)*.32);if(!o)continue;let c=.13+.3*r(3)**2;_.setMatrixAt(w++,s.compose(i(o.s,o.x,o.y+c*.7,m),u.setFromAxisAngle(nx,o.turn*1.6).multiply(d),h.setScalar(c*X(o.since+x,0,.3)+.001)))}}for(let t of y.keys())e.includes(t)||y.delete(t);[g.count,v.count,_.count]=[C,C,w];for(let e of[g,v,_])e.visible=!!e.count,e.instanceMatrix.needsUpdate=!0;v.instanceColor.needsUpdate=!0}warm(){this.m.makeTranslation(0,-500,0);for(let e of[this.big,this.bits,this.dark])e.count||(e.count=1,e.visible=!0,e.setMatrixAt(0,this.m))}},[ox,sx,cx]=[30.765625,2,256];function lx(){let e=Uint8Array.from(atob(ux),e=>e.charCodeAt(0)),t=0,n=n=>{let i=cx>>n;return Array.from({length:6},()=>{let a=new Uint16Array(i*i*4).fill(og.toHalfFloat(1));if(n>=sx&&n<sx+4)for(let n=0;n<i*i;n++)for(let o=0;o<3;o++)a[(n-n%i+i-1-n%i)*4+o]=r[e[t++]];return new _l(a,i,i,ve,ue)})},r=Array.from({length:256},(e,t)=>og.toHalfFloat((t/255)**2*ox)),i=([e,t,...n])=>[t,e,...n],a=Array.from({length:7},(e,t)=>i(n(t))),o=new pu(a[0]);return o.mipmaps=a.slice(1).map(e=>({image:e})),Object.assign(o,{type:ue,format:ve,colorSpace:hn,minFilter:ne,magFilter:M,generateMipmaps:!1,isPMREMTexture:!0,needsUpdate:!0}),o}var ux=`HR0dHR0dHR0dHh4eHh4eHh4eHx8fHx8fICAgISEhIiIiIyMjJCQkJCQkJSUlJiYmJycnKCgoKSkpKysrLCwsLS0tLi4uMDAwMTExMzMzNDQ0NjY2Nzc3OTk5Ojo6Ozs7PDw8PDw8PT09PT09PT09PDw8PDw8Ozs7Ojo6OTk5ODg4NjY2NTU1MzMzMTExLy8vLS0tKysrKioqKCgoJiYmJSUlJCQkIyMjIiIiISEhISEhICAgICAgICAgICAgICAgHR0dHR0dHR0dHh4eHh4eHh4eHx8fICAgICAgISEhIiIiIyMjJCQkJSUlJiYmJycnKCgoKSkpKioqKysrLCwsLi4uLy8vMTExMjIyNDQ0NjY2ODg4Ojo6Ozs7PT09Pj4+Pz8/QEBAQEBAQUFBQUFBQEBAQEBAPz8/Pj4+PT09Ozs7OTk5Nzc3NTU1MzMzMDAwLi4uLCwsKioqKSkpJycnJiYmJCQkIyMjIiIiIiIiISEhISEhICAgICAgICAgICAgHR0dHR0dHR0dHh4eHh4eHh4eHx8fICAgICAgISEhIiIiIyMjJCQkJSUlJiYmJycnKCgoKSkpKioqLCwsLS0tLi4uMDAwMjIyMzMzNjY2ODg4Ojo6PDw8Pz8/QUFBQkJCRERERUVFRUVFRkZGRkZGRUVFRUVFREREQ0NDQUFBPz8/PT09Ojo6Nzc3NTU1MjIyMDAwLS0tKysrKSkpKCgoJiYmJSUlIyMjIiIiIiIiISEhISEhICAgICAgICAgICAgHR0dHR0dHR0dHh4eHh4eHh4eHx8fICAgICAgISEhIiIiIyMjJCQkJSUlJiYmJycnKCgoKSkpKysrLCwsLS0tLy8vMTExMzMzNTU1Nzc3Ojo6PT09QEBAQ0NDRUVFSEhISUlJSkpKS0tLTExMTExMS0tLS0tLSkpKSEhIRkZGREREQUFBPj4+Ozs7Nzc3NDQ0MTExLy8vLCwsKioqKCgoJiYmJSUlJCQkIyMjIiIiISEhISEhICAgICAgICAgICAgHR0dHR0dHR0dHh4eHh4eHh4eHx8fICAgICAgISEhIiIiIyMjJCQkJSUlJiYmJycnKCgoKSkpKysrLCwsLi4uMDAwMTExNDQ0NjY2OTk5PT09QUFBRERESEhIS0tLTk5OUFBQUlJSU1NTU1NTU1NTU1NTUlJSUVFRT09PTExMSUlJRkZGQkJCPj4+Ojo6NjY2MzMzMDAwLS0tKysrKCgoJycnJSUlJCQkIyMjIiIiISEhISEhICAgICAgICAgICAgHR0dHR0dHR0dHh4eHh4eHh4eHx8fICAgICAgISEhIiIiIyMjJCQkJSUlJiYmJycnKCgoKioqKysrLS0tLi4uMDAwMjIyNTU1ODg4Ozs7QEBARERESUlJTk5OUlJSVVVVWFhYWlpaW1tbW1tbXFxcW1tbWlpaWVlZVlZWU1NTUFBQS0tLRkZGQkJCPT09ODg4NDQ0MTExLi4uKysrKSkpJycnJSUlJCQkIyMjIiIiISEhICAgICAgICAgICAgICAgHR0dHR0dHR0dHR0dHh4eHh4eHx8fICAgICAgISEhIiIiIyMjJCQkJSUlJiYmJycnKCgoKioqKysrLS0tLi4uMTExMzMzNjY2OTk5Pj4+Q0NDSUlJT09PVFRUWVlZXl5eYWFhY2NjZGRkZWVlZWVlZWVlY2NjYmJiX19fW1tbV1dXUVFRS0tLRUVFQEBAOjo6NjY2MjIyLi4uKysrKSkpJycnJSUlJCQkIiIiISEhISEhICAgICAgICAgICAgICAgHR0dHR0dHR0dHR0dHh4eHh4eHx8fICAgICAgISEhIiIiIyMjJCQkJSUlJiYmJycnKCgoKioqKysrLS0tLy8vMTExNDQ0Nzc3Ozs7QEBARkZGTU1NVVVVXFxcYmJiZ2dna2trbW1tb29vb29vcHBwb29vbW1ta2traGhoZGRkXl5eV1dXUFBQSUlJQkJCPDw8Nzc3MzMzLy8vLCwsKSkpJycnJSUlIyMjIiIiISEhISEhICAgICAgHx8fHx8fHx8fHR0dHR0dHR0dHR0dHh4eHh4eHx8fHx8fICAgISEhIiIiIyMjJCQkJSUlJiYmJycnKCgoKioqKysrLS0tLy8vMTExNDQ0ODg4PDw8QkJCSkpKUlJSW1tbY2NjampqcHBwdHR0d3d3eXl5enp6enp6eXl5eHh4dXV1cXFxbGxsZWVlXV1dVVVVTU1NRUVFPj4+ODg4MzMzLy8vLCwsKSkpJycnJSUlIyMjIiIiISEhICAgICAgHx8fHx8fHx8fHx8fHBwcHBwcHR0dHR0dHR0dHh4eHh4eHx8fICAgISEhIiIiIyMjJCQkJSUlJiYmJycnKCgoKSkpKysrLS0tLy8vMTExNDQ0ODg4Pj4+RERETU1NVlZWYGBgampqc3NzeXl5fn5+gYGBg4ODhISEhISEg4ODgYGBfn5+enp6dHR0bGxsY2NjWVlZUFBQR0dHPz8/OTk5NDQ0Ly8vLCwsKSkpJycnJSUlIyMjIiIiISEhICAgICAgHx8fHx8fHx8fHx8fHBwcHBwcHBwcHR0dHR0dHh4eHh4eHx8fICAgISEhISEhIiIiIyMjJCQkJSUlJycnKCgoKSkpKysrLS0tLy8vMTExNTU1OTk5Pz8/RkZGT09PWlpaZWVlcHBwenp6gYGBhoaGioqKjIyMjY2NjY2NjIyMioqKhoaGgYGBenp6cXFxZ2dnXV1dUlJSSUlJQEBAOjo6NDQ0Ly8vLCwsKSkpJiYmJCQkIyMjIiIiISEhICAgHx8fHx8fHx8fHh4eHx8fHBwcHBwcHBwcHBwcHR0dHR0dHh4eHx8fHx8fICAgISEhIiIiIyMjJCQkJSUlJiYmJycnKSkpKioqLCwsLi4uMTExNTU1OTk5Pz8/R0dHUVFRXV1daWlpdXV1f39/h4eHjY2NkZGRk5OTlJSUlJSUk5OTkJCQjIyMh4eHf39/dnZ2a2trX19fVFRUSkpKQUFBOjo6NDQ0Ly8vLCwsKSkpJiYmJCQkIyMjISEhICAgICAgHx8fHh4eHh4eHh4eHh4eHBwcHBwcHBwcHBwcHR0dHR0dHh4eHh4eHx8fICAgISEhIiIiIyMjJCQkJSUlJiYmJycnKCgoKioqLCwsLi4uMTExNDQ0OTk5Pz8/SEhIUlJSX19fbGxseHh4g4ODi4uLkZGRlZWVl5eXmJiYmJiYl5eXlZWVkJCQioqKgoKCeHh4bGxsYGBgVFRUSkpKQEBAOTk5MzMzLy8vKysrKCgoJiYmJCQkIiIiISEhICAgHx8fHh4eHh4eHh4eHh4eHh4eGxsbGxsbHBwcHBwcHBwcHR0dHR0dHh4eHx8fICAgISEhISEhIiIiIyMjJCQkJSUlJycnKCgoKSkpKysrLS0tMDAwNDQ0ODg4Pz8/R0dHUlJSX19fbW1tenp6hYWFjY2Nk5OTl5eXmpqampqampqamZmZlpaWkpKSjIyMg4ODeHh4bGxsYGBgU1NTSUlJQEBAODg4MjIyLi4uKioqJycnJSUlIyMjIiIiICAgHx8fHx8fHh4eHh4eHR0dHR0dHR0dGxsbGxsbGxsbHBwcHBwcHBwcHR0dHh4eHh4eHx8fICAgISEhIiIiIyMjJCQkJSUlJiYmJycnKSkpKysrLS0tLy8vMzMzODg4Pj4+RkZGUVFRXl5ebGxseXl5hISEjY2Nk5OTl5eXmZmZmpqamZmZmJiYlZWVkZGRioqKgoKCd3d3ampqXl5eUlJSR0dHPj4+Nzc3MTExLS0tKioqJycnJCQkIyMjISEhICAgHx8fHh4eHh4eHR0dHR0dHR0dHR0dGxsbGxsbGxsbGxsbHBwcHBwcHR0dHR0dHh4eHx8fICAgISEhIiIiIiIiIyMjJSUlJiYmJycnKCgoKioqLCwsLy8vMjIyNjY2PDw8RUVFT09PXFxcaWlpdnZ2gYGBiYmJj4+Pk5OTlZWVlpaWlZWVlJSUkZGRjY2NhoaGfn5+c3NzZ2dnWlpaT09PREREPDw8NTU1MDAwLCwsKSkpJiYmJCQkIiIiISEhICAgHx8fHh4eHR0dHR0dHR0dHR0dHBwcGhoaGhoaGxsbGxsbGxsbHBwcHBwcHR0dHh4eHh4eHx8fICAgISEhIiIiIyMjJCQkJSUlJiYmKCgoKSkpKysrLi4uMTExNTU1Ojo6QkJCTExMWFhYZGRkcHBwe3t7g4ODiIiIjIyMjo6Oj4+Pjo6OjY2NioqKhoaGgICAd3d3bW1tYWFhVlZWS0tLQUFBOTk5MzMzLi4uKioqJycnJSUlIyMjISEhICAgHx8fHh4eHR0dHR0dHBwcHBwcHBwcHBwcGhoaGhoaGhoaGhoaGxsbGxsbHBwcHBwcHR0dHh4eHx8fICAgICAgISEhIiIiIyMjJCQkJiYmJycnKCgoKioqLCwsLy8vMzMzODg4Pz8/SEhIUlJSXl5eaWlpcnJyeXl5fn5+goKCg4ODhISEhISEgoKCgICAfHx8dnZ2bm5uZGRkWlpaT09PRUVFPT09NjY2MDAwLCwsKSkpJiYmJCQkIiIiICAgHx8fHh4eHR0dHR0dHBwcHBwcHBwcGxsbGxsbGhoaGhoaGhoaGhoaGhoaGxsbGxsbHBwcHR0dHR0dHh4eHx8fICAgISEhIiIiIyMjJCQkJSUlJiYmJycnKSkpKysrLi4uMTExNTU1Ozs7Q0NDTExMVVVVX19fZ2dnbW1tcnJydXV1dnZ2d3d3d3d3dXV1c3Nzb29vampqY2NjWlpaUVFRSEhIQEBAOTk5MzMzLi4uKioqJycnJSUlIyMjISEhICAgHh4eHR0dHR0dHBwcHBwcGxsbGxsbGxsbGxsbGRkZGRkZGRkZGhoaGhoaGhoaGxsbHBwcHBwcHR0dHh4eHh4eHx8fICAgISEhIiIiIyMjJCQkJSUlJiYmKCgoKioqLCwsLy8vMjIyNzc3PT09RUVFTExMVFRUW1tbYGBgZGRkZmZmZ2dnaGhoaGhoZmZmZGRkYWFhXV1dV1dXUFBQSEhIQUFBOjo6NDQ0Ly8vKysrKCgoJSUlIyMjIiIiICAgHx8fHh4eHR0dHBwcGxsbGxsbGxsbGhoaGhoaGhoaGRkZGRkZGRkZGRkZGhoaGhoaGhoaGxsbHBwcHBwcHR0dHh4eHx8fHx8fICAgISEhIiIiIyMjJCQkJSUlJycnKCgoKioqLS0tMDAwMzMzODg4Pj4+RERESUlJT09PU1NTVlZWWFhYWVlZWVlZWVlZWFhYVlZWU1NTUFBQS0tLRUVFPz8/Ojo6NDQ0MDAwLCwsKSkpJiYmJCQkIiIiICAgHx8fHh4eHR0dHBwcGxsbGxsbGhoaGhoaGhoaGhoaGhoaGRkZGRkZGRkZGRkZGRkZGhoaGhoaGxsbGxsbHBwcHBwcHR0dHh4eHx8fICAgICAgISEhIiIiIyMjJCQkJSUlJycnKCgoKioqLS0tMDAwMzMzNzc3PDw8QEBARERER0dHSUlJS0tLS0tLTExMTExMS0tLSUlJR0dHREREQEBAPDw8ODg4NDQ0Ly8vLCwsKSkpJiYmJCQkIiIiISEhHx8fHh4eHR0dHBwcGxsbGhoaGhoaGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGhoaGhoaGxsbGxsbHBwcHR0dHR0dHh4eHx8fICAgICAgISEhIiIiIyMjJCQkJSUlJycnKCgoKioqLS0tLy8vMjIyNTU1ODg4Ozs7PT09Pj4+QEBAQEBAQUFBQEBAQEBAPj4+PT09Ozs7ODg4NTU1MjIyLi4uKysrKSkpJiYmJCQkIiIiISEhHx8fHh4eHR0dHBwcGxsbGhoaGhoaGRkZGRkZGBgYGBgYGBgYGBgYGBgYGBgYGBgYGRkZGRkZGRkZGRkZGhoaGhoaGxsbGxsbHBwcHR0dHR0dHh4eHx8fHx8fICAgISEhIiIiIyMjJCQkJSUlJycnKCgoKioqLCwsLS0tMDAwMjIyNDQ0NTU1NjY2Nzc3ODg4ODg4ODg4Nzc3NjY2NTU1MzMzMTExLy8vLCwsKioqKCgoJiYmJCQkIiIiISEhHx8fHh4eHR0dHBwcGxsbGhoaGhoaGRkZGRkZGBgYGBgYGBgYGBgYGBgYGRkZGBgYGBgYGBgYGRkZGRkZGRkZGRkZGhoaGhoaGxsbGxsbHBwcHBwcHR0dHh4eHx8fHx8fICAgISEhIiIiIyMjJCQkJSUlJiYmJycnKSkpKioqLCwsLS0tLi4uLy8vMDAwMTExMTExMTExMTExMTExMDAwLy8vLi4uLCwsKioqKSkpJycnJSUlIyMjIiIiISEhHx8fHh4eHR0dHBwcGxsbGhoaGhoaGRkZGBgYGBgYFxcXFxcXFxcXFxcXFxcXGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGhoaGhoaGxsbGxsbHBwcHBwcHR0dHh4eHh4eHx8fICAgISEhISEhIiIiIyMjJCQkJSUlJiYmJycnKCgoKSkpKioqKysrLCwsLCwsLCwsLCwsLCwsLCwsKysrKioqKSkpKCgoJycnJSUlJCQkIyMjISEhICAgHx8fHh4eHR0dHBwcGxsbGhoaGRkZGRkZGBgYGBgYFxcXFxcXFhYWFhYWFhYWFhYWGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGhoaGhoaGhoaGxsbGxsbHBwcHBwcHR0dHR0dHh4eHx8fICAgICAgISEhIiIiIiIiIyMjJCQkJSUlJiYmJycnJycnKCgoKCgoKCgoKSkpKSkpKCgoKCgoJycnJycnJiYmJSUlJCQkIyMjIiIiISEhICAgHx8fHh4eHR0dHBwcGxsbGhoaGRkZGRkZGBgYFxcXFxcXFhYWFhYWFhYWFhYWFhYWFhYWGhoaGhoaGhoaGhoaGhoaGRkZGRkZGRkZGRkZGRkZGRkZGhoaGhoaGhoaGxsbGxsbHBwcHBwcHR0dHh4eHh4eHx8fICAgICAgISEhIiIiIiIiIyMjIyMjJCQkJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJCQkJCQkIyMjIiIiIiIiISEhICAgHx8fHh4eHR0dHBwcGxsbGxsbGhoaGRkZGBgYGBgYFxcXFxcXFhYWFhYWFRUVFRUVFRUVFRUVFRUVGxsbGxsbGxsbGxsbGhoaGhoaGhoaGhoaGRkZGRkZGRkZGRkZGRkZGhoaGhoaGxsbGxsbHBwcHBwcHR0dHR0dHh4eHh4eHx8fHx8fICAgISEhISEhISEhIiIiIiIiIiIiIyMjIyMjIyMjIyMjIiIiIiIiIiIiISEhISEhICAgICAgHx8fHh4eHR0dHBwcHBwcGxsbGhoaGRkZGRkZGBgYFxcXFxcXFhYWFhYWFRUVFRUVFRUVFBQUFBQUFBQUFBQUHBwcHBwcHBwcHBwcGxsbGxsbGhoaGhoaGhoaGRkZGRkZGRkZGRkZGRkZGRkZGhoaGhoaGxsbGxsbHBwcHBwcHR0dHR0dHh4eHh4eHx8fHx8fICAgICAgICAgICAgISEhISEhISEhISEhISEhICAgICAgICAgHx8fHx8fHx8fHh4eHR0dHR0dHBwcGxsbGhoaGhoaGRkZGBgYGBgYFxcXFxcXFhYWFRUVFRUVFBQUFBQUFBQUFBQUFBQUFBQUFBQUHR0dHR0dHR0dHBwcHBwcGxsbGxsbGhoaGhoaGRkZGRkZGRkZGBgYGBgYGRkZGRkZGRkZGhoaGhoaGxsbGxsbHBwcHBwcHR0dHR0dHR0dHh4eHh4eHh4eHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHh4eHh4eHh4eHR0dHR0dHBwcHBwcGxsbGxsbGhoaGRkZGRkZGBgYFxcXFxcXFhYWFhYWFRUVFRUVFBQUFBQUExMTExMTExMTExMTExMTExMTHh4eHh4eHR0dHR0dHR0dHBwcGxsbGxsbGhoaGRkZGRkZGBgYGBgYGBgYGBgYGBgYGBgYGRkZGRkZGhoaGhoaGxsbGxsbGxsbHBwcHBwcHR0dHR0dHR0dHR0dHh4eHh4eHh4eHh4eHh4eHR0dHR0dHR0dHR0dHBwcHBwcHBwcGxsbGxsbGhoaGRkZGRkZGBgYGBgYFxcXFhYWFhYWFRUVFRUVFBQUFBQUExMTExMTExMTEhISEhISEhISEhISEhISHh4eHh4eHh4eHR0dHR0dHBwcHBwcGxsbGhoaGRkZGBgYGBgYFxcXFxcXFxcXFxcXGBgYGBgYGBgYGRkZGRkZGhoaGhoaGhoaGxsbGxsbGxsbHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcGxsbGxsbGxsbGhoaGhoaGRkZGRkZGBgYGBgYFxcXFxcXFhYWFhYWFRUVFRUVFBQUFBQUExMTExMTEhISEhISEhISEhISEhISEhISEhISHx8fHh4eHh4eHh4eHR0dHBwcHBwcGxsbGhoaGRkZGBgYFxcXFxcXFhYWFhYWFxcXFxcXFxcXFxcXGBgYGBgYGRkZGRkZGRkZGhoaGhoaGhoaGhoaGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGhoaGhoaGhoaGhoaGRkZGRkZGBgYGBgYFxcXFxcXFhYWFhYWFRUVFRUVFBQUFBQUExMTExMTEhISEhISEhISERERERERERERERERERERERERHx8fHh4eHh4eHh4eHR0dHBwcGxsbGhoaGRkZGBgYFxcXFxcXFhYWFhYWFhYWFhYWFhYWFhYWFxcXFxcXFxcXGBgYGBgYGBgYGBgYGRkZGRkZGRkZGRkZGhoaGhoaGhoaGhoaGhoaGhoaGhoaGRkZGRkZGRkZGRkZGBgYGBgYGBgYFxcXFxcXFhYWFhYWFRUVFRUVFBQUFBQUExMTExMTExMTEhISEhISERERERERERERERERERERERERERERERERHx8fHh4eHh4eHR0dHR0dHBwcGxsbGhoaGRkZGBgYFxcXFhYWFhYWFRUVFRUVFRUVFRUVFhYWFhYWFhYWFhYWFxcXFxcXFxcXGBgYGBgYGBgYGBgYGBgYGRkZGRkZGRkZGRkZGRkZGRkZGRkZGBgYGBgYGBgYGBgYFxcXFxcXFxcXFhYWFhYWFhYWFRUVFRUVFBQUFBQUExMTExMTEhISEhISEREREREREREREREREBAQEBAQEBAQEBAQEBAQEBAQHh4eHh4eHh4eHR0dHBwcHBwcGxsbGhoaGRkZFxcXFhYWFhYWFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFhYWFhYWFhYWFhYWFxcXFxcXFxcXFxcXFxcXGBgYGBgYGBgYGBgYGBgYGBgYFxcXFxcXFxcXFxcXFxcXFhYWFhYWFhYWFRUVFRUVFRUVFBQUFBQUExMTExMTExMTEhISEhISEREREREREREREBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQHh4eHh4eHR0dHR0dHBwcGxsbGhoaGRkZGBgYFxcXFhYWFRUVFRUVFBQUFBQUFBQUFBQUFBQUFRUVFRUVFRUVFRUVFhYWFhYWFhYWFhYWFhYWFxcXFxcXFxcXFxcXFxcXFxcXFxcXFxcXFxcXFxcXFhYWFhYWFhYWFhYWFRUVFRUVFRUVFRUVFBQUFBQUExMTExMTExMTEhISEhISEREREREREREREBAQEBAQEBAQEBAQDw8PDw8PDw8PDw8PEBAQHh4eHR0dHR0dHBwcHBwcGxsbGhoaGRkZGBgYFxcXFhYWFRUVFBQUFBQUFBQUFBQUFBQUFBQUFBQUFRUVFRUVFRUVFRUVFRUVFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFRUVFRUVFRUVFBQUFBQUFBQUExMTExMTExMTEhISEhISEhISEREREREREREREBAQEBAQEBAQEBAQDw8PDw8PDw8PDw8PDw8PHR0dHR0dHBwcHBwcGxsbGhoaGhoaGRkZGBgYFxcXFhYWFRUVFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFRUVFRUVFRUVFRUVFRUVFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFRUVFRUVFRUVFRUVFRUVFBQUFBQUFBQUExMTExMTExMTEhISEhISEhISEREREREREREREBAQEBAQEBAQEBAQEBAQDw8PDw8PDw8PEBAQHR0dHBwcHBwcGxsbGxsbGhoaGRkZGBgYFxcXFhYWFhYWFRUVFRUVFBQUFBQUFBQUFBQUFBQUFRUVFRUVFRUVFRUVFRUVFRUVFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFRUVFRUVFRUVFRUVFRUVFBQUFBQUFBQUExMTExMTExMTEhISEhISEhISEREREREREREREREREBAQEBAQEBAQEBAQEBAQEBAQEBAQHBwcHBwcHBwcGxsbGhoaGhoaGRkZGBgYFxcXFxcXFhYWFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFhYWFhYWFhYWFhYWFhYWFhYWFhYWFxcXFxcXFxcXFxcXFxcXFxcXFxcXFxcXFxcXFhYWFhYWFhYWFhYWFhYWFhYWFRUVFRUVFRUVFRUVFBQUFBQUFBQUExMTExMTExMTEhISEhISEhISEhISEREREREREREREREREBAQEBAQEBAQEBAQHBwcHBwcGxsbGxsbGhoaGhoaGRkZGBgYFxcXFxcXFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFxcXFxcXFxcXFxcXFxcXFxcXFxcXGBgYGBgYGBgYGBgYGBgYGBgYGBgYFxcXFxcXFxcXFxcXFxcXFxcXFxcXFhYWFhYWFhYWFhYWFRUVFRUVFRUVFBQUFBQUFBQUExMTExMTExMTExMTEhISEhISEhISEhISERERERERERERERERHBwcGxsbGxsbGhoaGhoaGRkZGRkZGBgYGBgYFxcXFxcXFxcXFhYWFhYWFxcXFxcXFxcXFxcXFxcXFxcXGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGBgYGBgYGBgYGBgYGBgYGBgYFxcXFxcXFxcXFxcXFhYWFhYWFhYWFhYWFRUVFRUVFRUVFBQUFBQUFBQUExMTExMTExMTExMTEhISEhISEhISEhISGxsbGxsbGxsbGhoaGhoaGRkZGRkZGRkZGBgYGBgYGBgYFxcXFxcXGBgYGBgYGBgYGBgYGBgYGBgYGRkZGRkZGRkZGRkZGRkZGRkZGRkZGhoaGhoaGhoaGhoaGhoaGhoaGhoaGhoaGhoaGhoaGhoaGRkZGRkZGRkZGRkZGRkZGRkZGBgYGBgYGBgYGBgYFxcXFxcXFxcXFhYWFhYWFhYWFhYWFRUVFRUVFRUVFBQUFBQUFBQUFBQUExMTExMTExMTGxsbGxsbGhoaGhoaGhoaGRkZGRkZGRkZGRkZGBgYGBgYGBgYGBgYGRkZGRkZGRkZGRkZGRkZGhoaGhoaGhoaGhoaGhoaGhoaGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGhoaGhoaGhoaGhoaGhoaGhoaGRkZGRkZGRkZGRkZGBgYGBgYGBgYFxcXFxcXFxcXFxcXFhYWFhYWFhYWFRUVFRUVFRUVFRUVFBQUFBQUGxsbGhoaGhoaGhoaGhoaGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGhoaGhoaGhoaGhoaGhoaGxsbGxsbGxsbGxsbGxsbGxsbHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcGxsbGxsbGxsbGxsbGxsbGxsbGhoaGhoaGhoaGhoaGRkZGRkZGRkZGBgYGBgYGBgYFxcXFxcXFxcXFxcXFhYWFhYWFhYWFRUVFRUVGhoaGhoaGhoaGhoaGhoaGhoaGhoaGhoaGhoaGhoaGhoaGhoaGhoaGxsbGxsbGxsbGxsbHBwcHBwcHBwcHBwcHBwcHBwcHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHBwcHBwcHBwcHBwcHBwcHBwcGxsbGxsbGxsbGxsbGhoaGhoaGhoaGhoaGRkZGRkZGRkZGBgYGBgYGBgYFxcXFxcXFxcXFxcXFhYWGhoaGhoaGhoaGhoaGhoaGhoaGhoaGhoaGhoaGxsbGxsbGxsbGxsbHBwcHBwcHBwcHBwcHR0dHR0dHR0dHR0dHR0dHR0dHR0dHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHR0dHR0dHR0dHR0dHR0dHR0dHR0dHBwcHBwcHBwcHBwcGxsbGxsbGxsbGxsbGhoaGhoaGhoaGRkZGRkZGRkZGRkZGBgYGBgYGBgYFxcXGhoaGhoaGhoaGhoaGhoaGhoaGhoaGxsbGxsbGxsbHBwcHBwcHBwcHR0dHR0dHR0dHR0dHR0dHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHR0dHR0dHR0dHR0dHR0dHBwcHBwcHBwcHBwcGxsbGxsbGxsbGxsbGhoaGhoaGhoaGRkZGRkZGRkZGBgYGhoaGhoaGhoaGhoaGxsbGxsbGxsbGxsbHBwcHBwcHBwcHR0dHR0dHR0dHh4eHh4eHh4eHh4eHh4eHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHh4eHh4eHh4eHh4eHh4eHR0dHR0dHR0dHR0dHBwcHBwcHBwcHBwcGxsbGxsbGxsbGxsbGhoaGhoaGhoaGRkZGhoaGhoaGxsbGxsbGxsbGxsbHBwcHBwcHBwcHR0dHR0dHR0dHh4eHh4eHh4eHx8fHx8fHx8fHx8fHx8fHx8fHx8fICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgHx8fHx8fHx8fHx8fHx8fHx8fHx8fHh4eHh4eHh4eHh4eHh4eHR0dHR0dHR0dHR0dHBwcHBwcHBwcHBwcGxsbGxsbGxsbGhoaGxsbGxsbGxsbGxsbHBwcHBwcHBwcHR0dHR0dHh4eHh4eHh4eHx8fHx8fHx8fHx8fHx8fICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgISEhISEhISEhISEhISEhISEhICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgHx8fHx8fHx8fHx8fHx8fHx8fHh4eHh4eHh4eHh4eHh4eHR0dHR0dHR0dHR0dHBwcHBwcHBwcHBwcGxsbGxsbGxsbHBwcHBwcHBwcHR0dHR0dHR0dHh4eHh4eHx8fHx8fHx8fHx8fICAgICAgICAgICAgICAgICAgICAgISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhICAgICAgICAgICAgICAgICAgICAgHx8fHx8fHx8fHx8fHx8fHh4eHh4eHh4eHh4eHh4eHR0dHR0dHR0dHR0dHBwcHBwcHBwcHBwcHBwcHR0dHR0dHR0dHh4eHh4eHx8fHx8fHx8fHx8fICAgICAgICAgICAgICAgISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhICAgICAgICAgICAgICAgICAgHx8fHx8fHx8fHx8fHx8fHh4eHh4eHh4eHh4eHR0dHR0dHR0dHR0dHBwcHR0dHR0dHR0dHh4eHh4eHx8fHx8fHx8fICAgICAgICAgICAgICAgISEhISEhISEhISEhISEhISEhISEhISEhIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiISEhISEhISEhISEhISEhISEhISEhISEhISEhICAgICAgICAgICAgICAgICAgHx8fHx8fHx8fHx8fHx8fHh4eHh4eHh4eHh4eHR0dHR0dHR0dHh4eHh4eHh4eHx8fHx8fHx8fICAgICAgICAgISEhISEhISEhISEhISEhISEhISEhIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiISEhISEhISEhISEhISEhISEhISEhISEhICAgICAgICAgICAgICAgICAgHx8fHx8fHx8fHx8fHx8fHh4eHh4eHh4eHh4eHh4eHx8fHx8fHx8fICAgICAgICAgISEhISEhISEhISEhISEhISEhIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiISEhISEhISEhISEhISEhISEhISEhISEhICAgICAgICAgICAgICAgHx8fHx8fHx8fHx8fHx8fHh4eHx8fHx8fHx8fICAgICAgICAgISEhISEhISEhISEhISEhIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiISEhISEhISEhISEhISEhISEhISEhISEhICAgICAgICAgICAgICAgHx8fHx8fHx8fHx8fICAgICAgICAgISEhISEhISEhISEhISEhIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiISEhISEhISEhISEhISEhISEhISEhICAgICAgICAgICAgICAgICAgICAgICAgISEhISEhISEhISEhISEhIiIiIiIiIiIiIiIiIiIiIiIiIiIiIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiISEhISEhISEhISEhISEhISEhICAgICAgICAgISEhISEhISEhISEhISEhIiIiIiIiIiIiIiIiIiIiIiIiIiIiIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiISEhISEhISEhISEhISEhISEhISEhISEhISEhIiIiIiIiIiIiIiIiIiIiIiIiIiIiIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiISEhISEhISEhISEhISEhIiIiIiIiIiIiIiIiIiIiIiIiIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIiIiIiIiIiIiIiIiIiIiIiIiIiIiJiYmKCgoKysrLy8vNDQ0Ojo6QEBASEhIUFBQWVlZY2Nja2trc3NzeXl5fHx8fHx8enp6dHR0bGxsYmJiV1dXTU1NQ0NDOzs7NTU1MDAwLS0tKysrKSkpKCgoJycnJycnJycnJycnJycnJycnKCgoKCgoKSkpKioqKysrLS0tLy8vMTExNDQ0NjY2OTk5Ozs7PT09Pj4+Pz8/Pz8/Pj4+PDw8Ojo6Nzc3NDQ0MTExLy8vLCwsKioqKCgoJiYmJCQkJSUlJycnKioqLi4uMzMzODg4Pz8/R0dHUFBQWlpaZGRkbW1tdnZ2fX19gYGBgoKCgICAenp6cnJyZ2dnW1tbUFBQRkZGPT09NjY2MTExLi4uKysrKioqKCgoKCgoJycnJycnJycnJycnKCgoKCgoKSkpKioqKysrLS0tLy8vMjIyNTU1ODg4PDw8Pz8/QkJCRERERkZGRkZGRkZGREREQkJCPz8/Ozs7ODg4NDQ0MTExLi4uKysrKSkpJycnJSUlJCQkJiYmKSkpLS0tMTExNzc3PT09RUVFTk5OWFhYY2NjbW1td3d3f39/hISEhoaGhISEf39/dnZ2a2trX19fU1NTSEhIPz8/ODg4MjIyLy8vLCwsKioqKSkpKCgoKCgoKCgoJycnKCgoKCgoKSkpKioqKysrLS0tLy8vMjIyNjY2OTk5Pj4+QkJCRkZGSkpKTU1NTk5OTk5OTU1NS0tLSEhIREREQEBAOzs7Nzc3MzMzLy8vLCwsKSkpJycnJSUlIyMjJSUlKCgoKysrLy8vNDQ0Ozs7Q0NDTExMVlZWYGBga2trdXV1fn5+hISEhoaGhYWFgYGBeHh4bW1tYWFhVVVVSkpKQEBAOTk5MzMzLy8vLS0tKysrKSkpKSkpKCgoKCgoKCgoKCgoKSkpKioqKysrLS0tLy8vMjIyNjY2Ojo6Pz8/RUVFSkpKT09PVFRUV1dXWFhYWFhYVlZWU1NTT09PSUlJREREPj4+OTk5NDQ0MDAwLCwsKioqJycnJSUlIyMjJCQkJycnKioqLS0tMjIyODg4Pz8/SEhIUVFRXFxcZ2dncXFxenp6gYGBhISEhISEgICAeHh4bm5uYmJiVVVVSkpKQEBAOTk5MzMzLy8vLS0tKysrKioqKSkpKCgoKCgoKCgoKSkpKSkpKysrLCwsLi4uMTExNDQ0OTk5Pz8/RkZGTExMU1NTWVlZX19fYmJiY2NjYmJiX19fW1tbVVVVT09PSEhIQkJCOzs7NjY2MTExLS0tKioqJycnJSUlIiIiIyMjJSUlKCgoKysrMDAwNTU1PDw8Q0NDTExMVlZWYWFha2trdHR0e3t7f39/f39/fHx8dXV1a2trYGBgVFRUSUlJQEBAOTk5MzMzLy8vLS0tKysrKioqKSkpKSkpKSkpKSkpKSkpKioqKysrLS0tMDAwMzMzNzc3PT09RUVFTU1NVVVVXl5eZWVla2trbm5ubm5ubW1taWlpY2NjW1tbVFRUTExMREREPT09Nzc3MjIyLS0tKioqJycnJSUlISEhIiIiIyMjJiYmKSkpLCwsMTExNzc3Pj4+RkZGT09PWVlZY2Nja2trcnJyd3d3eHh4dXV1b29vZ2dnXFxcUlJSR0dHPz8/ODg4MzMzLy8vLS0tKysrKioqKSkpKSkpKSkpKSkpKSkpKysrLCwsLi4uMTExNTU1Ozs7QkJCS0tLVVVVX19faWlpcXFxd3d3enp6enp6d3d3cXFxampqYWFhV1dXTk5ORkZGPj4+Nzc3MjIyLS0tKioqJycnJSUlHx8fICAgIiIiJCQkJiYmKSkpLS0tMzMzOTk5QEBASEhIUVFRWVlZYWFhaGhobGxsbm5ubGxsaGhoYGBgV1dXTk5ORUVFPT09Nzc3MjIyLy8vLCwsKysrKioqKSkpKSkpKSkpKSkpKioqKysrLS0tLy8vMzMzODg4Pj4+R0dHUVFRXV1daGhoc3NzfHx8g4ODhYWFhISEgICAeXl5b29vZWVlWlpaUFBQRkZGPj4+Nzc3MTExLS0tKSkpJiYmJCQkHh4eHx8fICAgIiIiJCQkJycnKioqLi4uMzMzOjo6QUFBSEhIT09PV1dXXV1dYWFhY2NjYmJiXl5eWVlZUVFRSUlJQUFBOzs7NTU1MTExLi4uLCwsKysrKioqKSkpKSkpKSkpKioqKioqKysrLS0tMDAwNDQ0Ojo6QUFBS0tLV1dXZGRkcXFxfX19h4eHjY2Nj4+PjIyMhoaGfX19cnJyZ2dnW1tbT09PRUVFPT09NjY2MDAwLCwsKCgoJSUlIyMjHh4eHh4eHx8fICAgIiIiJCQkJycnKysrLy8vNDQ0Ojo6QEBARkZGTExMUVFRVVVVV1dXV1dXVFRUUFBQSkpKQ0NDPT09ODg4MzMzMDAwLS0tKysrKioqKSkpKSkpKSkpKSkpKSkpKioqKysrLS0tMDAwNTU1Ozs7RERET09PXFxcampqeHh4hYWFjo6OlJSUlZWVkZGRioqKf39/c3NzZmZmWlpaTk5OREREOzs7NDQ0Ly8vKioqJycnJCQkIiIiHR0dHR0dHh4eHx8fISEhIiIiJSUlJycnKysrLy8vMzMzODg4PT09QkJCR0dHSkpKTExMTExMSkpKR0dHQ0NDPj4+OTk5NDQ0MTExLi4uLCwsKysrKioqKSkpKSkpKSkpKSkpKSkpKioqKysrLi4uMTExNjY2PDw8RUVFUVFRX19fbm5ufHx8iYmJkpKSl5eXl5eXkpKSiYmJfn5+cXFxZGRkV1dXS0tLQUFBOTk5MzMzLS0tKSkpJiYmIyMjIiIiHBwcHR0dHR0dHh4eHx8fICAgIiIiJCQkJycnKioqLi4uMTExNjY2Ojo6PT09QEBAQkJCQkJCQUFBPz8/PDw8OTk5NTU1MjIyLy8vLS0tKysrKioqKSkpKCgoKCgoKCgoKCgoKSkpKioqKysrLi4uMTExNjY2PT09RkZGUlJSYGBgbm5ufX19iYmJkZGRlZWVlJSUjo6OhYWFeXl5bGxsXl5eUlJSR0dHPT09NjY2MDAwKysrJycnJCQkIiIiISEhHBwcHBwcHBwcHR0dHR0dHh4eICAgISEhJCQkJiYmKSkpLCwsMDAwMzMzNjY2ODg4OTk5Ojo6OTk5ODg4NjY2NDQ0MTExLy8vLS0tKysrKioqKSkpKCgoKCgoKCgoKCgoKCgoKSkpKioqKysrLS0tMTExNTU1PDw8RUVFUVFRXl5ebGxseXl5hISEjIyMj4+PjY2NhoaGfX19cXFxZGRkWFhYTExMQkJCOTk5MzMzLS0tKSkpJiYmIyMjISEhICAgGxsbGxsbGxsbHBwcHBwcHR0dHh4eICAgISEhIyMjJiYmKCgoKioqLS0tLy8vMTExMjIyMzMzMzMzMjIyMTExLy8vLi4uLCwsKioqKSkpKCgoKCgoKCgoJycnJycnJycnKCgoKCgoKSkpKioqLS0tMDAwNDQ0Ojo6Q0NDTk5OWlpaZmZmcnJyfHx8goKChISEgYGBe3t7cnJyZ2dnW1tbUFBQRUVFPT09NTU1Ly8vKysrJycnJCQkIiIiICAgHh4eGhoaGhoaGhoaGxsbGxsbHBwcHR0dHh4eHx8fISEhIiIiJCQkJiYmKCgoKioqKysrLCwsLS0tLi4uLS0tLS0tLCwsKysrKioqKSkpKCgoJycnJycnJycnJycnJycnJycnJycnKCgoKCgoKioqLCwsLi4uMzMzODg4QEBASUlJVFRUXl5eaGhocHBwdXV1dnZ2c3NzbW1tZWVlW1tbUVFRR0dHPz8/Nzc3MTExLCwsKCgoJCQkIiIiICAgHx8fHR0dGhoaGhoaGhoaGhoaGhoaGxsbGxsbHBwcHR0dHx8fICAgISEhIyMjJSUlJiYmJycnKCgoKSkpKioqKioqKSkpKSkpKCgoKCgoJycnJiYmJiYmJiYmJiYmJiYmJiYmJiYmJycnJycnJycnKSkpKioqLS0tMDAwNTU1Ozs7Q0NDTExMVVVVXV1dY2NjZmZmZmZmZGRkXl5eV1dXT09PR0dHPz8/ODg4MjIyLS0tKCgoJiYmIyMjISEhHx8fHh4eHBwcGRkZGRkZGRkZGRkZGRkZGhoaGhoaGxsbHBwcHR0dHh4eHx8fICAgIiIiIyMjJCQkJSUlJiYmJycnJycnJycnJycnJiYmJiYmJiYmJSUlJSUlJSUlJSUlJiYmJiYmJiYmJiYmJiYmJycnKCgoKSkpKysrLi4uMjIyNzc3PT09RERES0tLUVFRVVVVV1dXV1dXVVVVUFBQSkpKREREPT09Nzc3MTExLS0tKCgoJSUlIyMjICAgHx8fHh4eHR0dHBwcGBgYGBgYGBgYGBgYGBgYGBgYGRkZGRkZGhoaGxsbHBwcHR0dHh4eHx8fICAgISEhIiIiIyMjJCQkJCQkJCQkJSUlJSUlJSUlJCQkJCQkJCQkJSUlJSUlJSUlJSUlJSUlJiYmJiYmJiYmJycnKCgoKioqLCwsLy8vMzMzODg4PDw8QUFBRkZGSUlJSkpKSkpKR0dHREREPz8/Ojo6NTU1MDAwLCwsKCgoJSUlIiIiISEhHx8fHR0dHBwcHBwcGxsbFxcXFxcXFxcXFxcXFxcXFxcXGBgYGBgYGRkZGhoaGhoaGxsbHBwcHR0dHh4eHx8fICAgISEhIiIiIiIiIyMjIyMjIyMjIyMjIyMjIyMjIyMjJCQkJCQkJCQkJCQkJSUlJSUlJSUlJiYmJiYmJycnKCgoKioqLCwsLy8vMzMzNjY2OTk5PDw8Pj4+Pj4+Pj4+PDw8Ojo6NjY2MzMzLy8vKysrKCgoJSUlIiIiICAgHx8fHR0dHBwcGxsbGxsbGhoaFxcXFhYWFhYWFhYWFhYWFhYWFxcXFxcXGBgYGBgYGRkZGhoaGxsbHBwcHR0dHR0dHh4eHx8fICAgICAgISEhISEhIiIiIiIiIiIiIiIiIiIiIyMjIyMjIyMjJCQkJCQkJCQkJSUlJSUlJiYmJiYmJycnKCgoKioqLCwsLi4uMDAwMjIyNDQ0NTU1NTU1NTU1MzMzMTExLy8vLCwsKSkpJiYmJCQkIiIiICAgHh4eHR0dHBwcGxsbGhoaGhoaGRkZFhYWFhYWFhYWFRUVFRUVFhYWFhYWFhYWFxcXGBgYGBgYGRkZGhoaGxsbHBwcHBwcHR0dHh4eHx8fHx8fICAgICAgICAgISEhISEhISEhIiIiIiIiIiIiIyMjIyMjIyMjJCQkJCQkJCQkJSUlJSUlJiYmJycnKCgoKSkpKysrLCwsLS0tLi4uLi4uLi4uLS0tLCwsKioqKSkpJycnJCQkIiIiICAgHx8fHR0dHBwcGxsbGhoaGhoaGRkZGRkZGRkZFRUVFRUVFRUVFRUVFRUVFRUVFRUVFhYWFhYWFxcXGBgYGBgYGRkZGhoaGhoaGxsbHBwcHBwcHR0dHh4eHh4eHx8fHx8fICAgICAgICAgISEhISEhISEhIiIiIiIiIyMjIyMjJCQkJCQkJSUlJSUlJSUlJiYmJiYmJycnKCgoKSkpKSkpKioqKioqKioqKSkpKCgoJiYmJSUlIyMjISEhHx8fHh4eHR0dHBwcGxsbGhoaGRkZGBgYGBgYGBgYGBgYFRUVFRUVFBQUFBQUFBQUFBQUFRUVFRUVFRUVFhYWFxcXFxcXGBgYGBgYGRkZGhoaGxsbGxsbHBwcHR0dHR0dHh4eHh4eHx8fHx8fHx8fICAgICAgISEhISEhIiIiIiIiIyMjJCQkJCQkJCQkJSUlJSUlJSUlJiYmJiYmJiYmJycnJycnJycnJiYmJiYmJSUlJCQkIyMjIiIiICAgHx8fHR0dHBwcGxsbGhoaGRkZGRkZGBgYFxcXFxcXFxcXFxcXFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFRUVFRUVFhYWFhYWFxcXGBgYGBgYGRkZGhoaGhoaGxsbHBwcHBwcHR0dHR0dHR0dHh4eHh4eHx8fHx8fICAgICAgISEhIiIiIyMjIyMjJCQkJCQkJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJCQkJCQkIyMjIiIiICAgHx8fHh4eHR0dHBwcGxsbGhoaGRkZGBgYGBgYFxcXFxcXFxcXFhYWFhYWFBQUFBQUExMTExMTExMTExMTExMTFBQUFBQUFRUVFRUVFhYWFhYWFxcXFxcXGBgYGRkZGRkZGhoaGxsbGxsbHBwcHBwcHR0dHR0dHR0dHh4eHh4eHx8fICAgISEhIiIiIyMjIyMjJCQkJCQkJSUlJSUlJSUlJSUlJCQkJCQkJCQkJCQkIyMjIiIiISEhICAgHx8fHh4eHR0dHBwcGxsbGhoaGRkZGBgYGBgYFxcXFxcXFhYWFhYWFhYWFhYWFhYWExMTExMTExMTExMTExMTExMTExMTExMTExMTFBQUFBQUFRUVFRUVFhYWFhYWFxcXGBgYGBgYGRkZGhoaGhoaGxsbGxsbHBwcHBwcHR0dHR0dHh4eHh4eHx8fICAgISEhIiIiIyMjJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkIyMjIiIiIiIiISEhICAgHx8fHR0dHBwcGxsbGhoaGRkZGBgYGBgYFxcXFhYWFhYWFhYWFhYWFRUVFRUVFRUVFRUVExMTExMTEhISEhISEhISEhISEhISEhISExMTExMTExMTFBQUFBQUFRUVFhYWFhYWFxcXFxcXGBgYGRkZGRkZGhoaGhoaGxsbGxsbHBwcHBwcHR0dHR0dHh4eHx8fISEhIiIiIyMjIyMjJCQkJCQkJCQkJCQkJCQkIyMjIyMjIiIiIiIiISEhICAgHx8fHR0dHBwcGxsbGhoaGRkZGBgYFxcXFxcXFhYWFRUVFRUVFRUVFRUVFBQUFBQUFBQUFBQUEhISEhISEhISEhISEREREREREREREREREhISEhISExMTExMTFBQUFBQUFRUVFRUVFhYWFxcXFxcXGBgYGBgYGRkZGRkZGhoaGhoaGxsbGxsbHBwcHBwcHR0dHx8fICAgISEhIiIiIyMjIyMjIyMjIyMjIyMjIyMjIyMjIiIiIiIiISEhICAgHx8fHR0dHBwcGxsbGhoaGRkZGBgYFxcXFhYWFhYWFRUVFRUVFBQUFBQUFBQUFBQUFBQUFBQUFBQUEhISEREREREREREREREREREREREREREREREREREREhISEhISExMTExMTFBQUFBQUFRUVFhYWFhYWFxcXFxcXGBgYGBgYGRkZGRkZGhoaGhoaGxsbGxsbHBwcHh4eHx8fICAgIiIiIiIiIyMjIyMjIyMjIyMjIiIiIiIiISEhISEhICAgHx8fHR0dHBwcGxsbGRkZGBgYFxcXFhYWFhYWFRUVFBQUFBQUFBQUExMTExMTExMTExMTExMTExMTExMTEREREREREREREBAQEBAQEBAQEBAQEBAQEBAQEREREREREhISEhISExMTExMTFBQUFBQUFRUVFRUVFhYWFhYWFxcXFxcXGBgYGBgYGRkZGRkZGhoaGxsbHBwcHR0dHh4eICAgISEhISEhIiIiIiIiIiIiIiIiISEhISEhICAgICAgHx8fHh4eHBwcGxsbGRkZGBgYFxcXFhYWFRUVFRUVFBQUExMTExMTExMTEhISEhISEhISEhISEhISEhISEhISEREREBAQEBAQEBAQEBAQDw8PDw8PEBAQEBAQEBAQEBAQEREREREREhISEhISExMTExMTFBQUFBQUFRUVFRUVFhYWFhYWFxcXFxcXGBgYGBgYGRkZGhoaGxsbHBwcHR0dHx8fICAgISEhISEhISEhISEhISEhISEhICAgICAgHx8fHh4eHR0dGxsbGhoaGBgYFxcXFhYWFRUVFBQUExMTExMTEhISEhISEhISEREREREREREREREREREREREREhISEBAQEBAQEBAQDw8PDw8PDw8PDw8PDw8PDw8PDw8PEBAQEBAQEREREREREhISEhISExMTExMTFBQUFBQUFRUVFRUVFhYWFhYWFhYWFxcXFxcXGBgYGRkZGhoaGxsbHR0dHh4eHx8fICAgICAgICAgICAgICAgICAgHx8fHx8fHh4eHR0dHBwcGhoaGRkZFxcXFhYWFRUVFBQUExMTExMTEhISEhISEREREREREREREBAQEBAQEBAQEREREREREREREBAQDw8PDw8PDw8PDg4ODg4ODg4ODg4ODw8PDw8PDw8PEBAQEBAQEBAQEREREREREhISEhISExMTExMTFBQUFBQUFRUVFRUVFRUVFhYWFhYWFxcXGBgYGRkZGhoaHBwcHR0dHh4eHx8fHx8fHx8fHx8fHx8fHx8fHh4eHh4eHR0dHBwcGxsbGRkZGBgYFhYWFRUVFBQUExMTEhISEhISEREREREREBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQDw8PDw8PDw8PDg4ODg4ODg4ODg4ODg4ODg4ODg4ODw8PDw8PDw8PEBAQEBAQEREREREREhISEhISEhISExMTExMTFBQUFBQUFRUVFRUVFhYWFhYWFxcXGBgYGRkZGxsbHBwcHR0dHh4eHh4eHx8fHh4eHh4eHh4eHh4eHR0dHBwcGxsbGhoaGRkZFxcXFhYWFBQUExMTEhISEhISEREREBAQEBAQEBAQDw8PDw8PDw8PDw8PDw8PDw8PDw8PEBAQDw8PDg4ODg4ODg4ODg4ODQ0NDQ0NDQ0NDQ0NDg4ODg4ODg4ODw8PDw8PDw8PEBAQEBAQEREREREREhISEhISEhISExMTExMTFBQUFBQUFRUVFRUVFhYWFxcXGRkZGhoaHBwcHR0dHR0dHh4eHh4eHh4eHR0dHR0dHR0dHBwcGxsbGhoaGRkZGBgYFhYWFRUVFBQUEhISEhISEREREBAQEBAQDw8PDw8PDw8PDw8PDg4ODg4ODg4ODw8PDw8PDw8PDg4ODg4ODg4ODQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDg4ODg4ODg4ODw8PDw8PDw8PEBAQEBAQEREREREREREREhISEhISExMTExMTExMTFBQUFRUVFRUVFhYWGBgYGRkZGxsbHBwcHBwcHR0dHR0dHR0dHR0dHBwcHBwcGxsbGxsbGhoaGBgYFxcXFhYWFBQUExMTEhISEREREBAQEBAQDw8PDw8PDw8PDg4ODg4ODg4ODg4ODg4ODg4ODg4ODw8PDg4ODg4ODg4ODQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDg4ODg4ODg4ODw8PDw8PDw8PEBAQEBAQEBAQEREREREREhISEhISEhISExMTExMTFBQUFRUVFhYWFxcXGRkZGhoaGxsbHBwcHBwcHBwcHBwcHBwcHBwcGxsbGxsbGhoaGRkZGBgYFhYWFRUVFBQUEhISEREREREREBAQDw8PDw8PDw8PDg4ODg4ODg4ODg4ODg4ODg4ODg4ODg4ODg4ODg4ODg4ODQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDg4ODg4ODg4ODw8PDw8PDw8PEBAQEBAQEBAQEREREREREREREhISEhISExMTExMTFBQUFRUVFxcXGBgYGRkZGhoaGxsbGxsbGxsbGxsbGxsbGxsbGhoaGhoaGRkZGBgYFxcXFhYWFRUVExMTEhISEREREBAQEBAQDw8PDw8PDw8PDg4ODg4ODg4ODg4ODg4ODg4ODg4ODg4ODg4ODg4ODg4ODg4ODQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDg4ODg4ODg4ODg4ODw8PDw8PDw8PEBAQEBAQEBAQEREREREREREREhISEhISExMTExMTFBQUFRUVFhYWGBgYGRkZGhoaGhoaGxsbGxsbGxsbGhoaGhoaGhoaGRkZGRkZGBgYFxcXFhYWFBQUExMTEhISEREREBAQEBAQDw8PDw8PDw8PDg4ODg4ODg4ODg4ODg4ODg4ODg4ODg4ODg4ODg4ODg4ODg4ODg4ODg4ODg4ODQ0NDQ0NDg4ODg4ODg4ODg4ODg4ODw8PDw8PDw8PEBAQEBAQEBAQEBAQEREREREREREREhISEhISEhISExMTExMTFBQUFRUVFhYWFxcXGBgYGRkZGhoaGhoaGhoaGhoaGhoaGhoaGRkZGRkZGBgYFxcXFhYWFRUVFBQUExMTEhISEREREREREBAQEBAQDw8PDw8PDw8PDw8PDw8PDg4ODg4ODg4ODg4ODg4ODw8PDw8PDw8PDw8PDg4ODg4ODg4ODg4ODg4ODg4ODw8PDw8PDw8PDw8PDw8PEBAQEBAQEBAQEREREREREREREhISEhISEhISEhISExMTExMTExMTFBQUFBQUFRUVFhYWFxcXGBgYGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGBgYGBgYFxcXFhYWFRUVFBQUExMTExMTEhISEREREREREBAQEBAQEBAQEBAQDw8PDw8PDw8PDw8PDw8PDw8PDw8PDw8PEBAQEBAQDw8PDw8PDw8PDw8PDw8PDw8PEBAQEBAQEBAQEBAQEBAQEREREREREREREREREhISEhISEhISExMTExMTExMTFBQUFBQUFBQUFBQUFRUVFRUVFhYWFhYWFxcXGBgYGRkZGRkZGRkZGRkZGRkZGRkZGRkZGBgYGBgYGBgYFxcXFhYWFhYWFRUVFBQUExMTExMTEhISEhISEREREREREREREREREBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEREREREREREREREREBAQEBAQEREREREREREREREREREREREREhISEhISEhISExMTExMTExMTExMTFBQUFBQUFBQUFRUVFRUVFRUVFRUVFhYWFhYWFhYWFxcXFxcXFxcXGBgYGBgYGRkZGRkZGRkZGRkZGRkZGRkZGBgYGBgYGBgYFxcXFxcXFhYWFRUVFRUVFBQUFBQUExMTExMTExMTEhISEhISEhISEhISEREREREREREREREREREREREREREREhISEhISEhISEhISEhISEhISEhISEhISEhISEhISExMTExMTExMTExMTFBQUFBQUFBQUFRUVFRUVFRUVFRUVFhYWFhYWFhYWFxcXFxcXFxcXFxcXFxcXGBgYGBgYGBgYGBgYGRkZGRkZGRkZGRkZGRkZGRkZGRkZGBgYGBgYGBgYGBgYFxcXFxcXFhYWFhYWFRUVFRUVFRUVFBQUFBQUFBQUExMTExMTExMTExMTEhISEhISEhISEhISEhISEhISFBQUExMTExMTExMTExMTExMTExMTExMTFBQUFBQUFBQUFBQUFRUVFRUVFRUVFRUVFhYWFhYWFhYWFxcXFxcXFxcXGBgYGBgYGBgYGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGBgYGBgYGBgYGBgYFxcXFxcXFxcXFhYWFhYWFhYWFRUVFRUVFRUVFBQUFBQUFBQUFBQUFBQUExMTExMTExMTExMTFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFhYWFhYWFhYWFhYWFxcXFxcXFxcXGBgYGBgYGBgYGRkZGRkZGhoaGhoaGhoaGhoaGxsbGhoaGhoaGhoaGhoaGhoaGhoaGhoaGhoaGhoaGhoaGhoaGhoaGRkZGRkZGRkZGRkZGRkZGRkZGBgYGBgYGBgYFxcXFxcXFxcXFxcXFhYWFhYWFhYWFhYWFRUVFRUVFRUVFRUVFBQUFBQUFBQUFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFxcXFxcXFxcXFxcXFxcXGBgYGBgYGBgYGRkZGRkZGRkZGhoaGhoaGxsbGxsbHBwcHBwcHBwcHBwcHBwcHBwcHBwcGxsbGxsbGxsbGxsbGxsbGxsbGxsbGhoaGhoaGhoaGhoaGhoaGhoaGhoaGRkZGRkZGRkZGRkZGRkZGBgYGBgYGBgYFxcXFxcXFxcXFxcXFxcXFhYWFhYWFhYWFhYWFRUVFRUVGBgYFxcXFxcXFxcXFxcXFxcXFxcXFxcXGBgYGBgYGBgYGBgYGBgYGRkZGRkZGRkZGRkZGhoaGhoaGxsbGxsbHBwcHBwcHR0dHR0dHR0dHh4eHh4eHh4eHR0dHR0dHR0dHBwcHBwcHBwcHBwcHBwcHBwcGxsbGxsbGxsbGxsbGxsbGxsbGxsbGhoaGhoaGhoaGhoaGhoaGRkZGRkZGRkZGRkZGBgYGBgYGBgYGBgYFxcXFxcXFxcXFxcXFxcXFhYWGRkZGBgYGBgYGBgYGBgYGBgYGBgYGBgYGRkZGRkZGRkZGRkZGhoaGhoaGhoaGhoaGhoaGxsbGxsbHBwcHBwcHR0dHR0dHh4eHh4eHx8fHx8fHx8fHx8fHx8fHh4eHh4eHh4eHR0dHR0dHR0dHR0dHR0dHBwcHBwcHBwcHBwcHBwcHBwcHBwcGxsbGxsbGxsbGxsbGxsbGhoaGhoaGhoaGhoaGhoaGRkZGRkZGRkZGRkZGBgYGBgYGBgYGBgYFxcXGhoaGRkZGRkZGRkZGRkZGRkZGRkZGRkZGhoaGhoaGhoaGhoaGhoaGxsbGxsbGxsbGxsbHBwcHBwcHBwcHR0dHR0dHh4eHx8fHx8fICAgICAgICAgICAgICAgICAgHx8fHx8fHx8fHh4eHh4eHh4eHR0dHR0dHR0dHR0dHR0dHR0dHR0dHBwcHBwcHBwcHBwcHBwcHBwcGxsbGxsbGxsbGxsbGxsbGhoaGhoaGhoaGhoaGRkZGRkZGRkZGRkZGBgYGhoaGhoaGhoaGhoaGhoaGhoaGhoaGhoaGxsbGxsbGxsbGxsbGxsbHBwcHBwcHBwcHBwcHBwcHR0dHR0dHR0dHh4eHx8fHx8fICAgICAgISEhISEhISEhISEhISEhICAgICAgICAgHx8fHx8fHx8fHh4eHh4eHh4eHh4eHh4eHR0dHR0dHR0dHR0dHR0dHR0dHR0dHBwcHBwcHBwcHBwcHBwcGxsbGxsbGxsbGxsbGxsbGhoaGhoaGhoaGhoaGRkZGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbHBwcHBwcHBwcHBwcHBwcHBwcHR0dHR0dHR0dHR0dHR0dHh4eHh4eHx8fICAgICAgISEhISEhIiIiIiIiIiIiISEhISEhISEhISEhICAgICAgHx8fHx8fHx8fHx8fHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHR0dHR0dHR0dHR0dHR0dHBwcHBwcHBwcHBwcHBwcGxsbGxsbGxsbGxsbGhoaGhoaHBwcGxsbGxsbGxsbGxsbGxsbHBwcHBwcHBwcHBwcHBwcHR0dHR0dHR0dHR0dHR0dHR0dHR0dHh4eHh4eHh4eHx8fHx8fICAgISEhISEhIiIiIiIiIiIiIiIiIiIiIiIiIiIiISEhISEhICAgICAgICAgHx8fHx8fHx8fHx8fHx8fHx8fHx8fHh4eHh4eHh4eHh4eHh4eHh4eHh4eHR0dHR0dHR0dHR0dHR0dHBwcHBwcHBwcHBwcHBwcGxsbGxsbHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHR0dHR0dHR0dHR0dHR0dHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHx8fHx8fICAgISEhISEhIiIiIiIiIyMjIyMjIyMjIiIiIiIiIiIiISEhISEhISEhICAgICAgICAgHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHh4eHh4eHh4eHh4eHh4eHR0dHR0dHR0dHR0dHR0dHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHR0dHR0dHR0dHR0dHR0dHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHx8fHx8fICAgICAgISEhIiIiIiIiIiIiIyMjIyMjIyMjIyMjIiIiIiIiIiIiISEhISEhICAgICAgICAgICAgICAgICAgICAgICAgICAgHx8fHx8fHx8fHx8fHx8fHx8fHx8fHh4eHh4eHh4eHh4eHh4eHh4eHR0dHR0dHR0dHR0dHBwcHBwcHBwcHBwcHR0dHR0dHR0dHR0dHh4eHh4eHh4eHh4eHh4eHh4eHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fICAgICAgISEhISEhIiIiIiIiIyMjIyMjIyMjIyMjIyMjIiIiIiIiISEhISEhISEhICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgHx8fHx8fHx8fHx8fHx8fHx8fHh4eHh4eHh4eHh4eHh4eHh4eHR0dHR0dHBwcHR0dHR0dHR0dHR0dHR0dHh4eHh4eHh4eHh4eHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fICAgICAgISEhISEhIiIiIiIiIyMjIyMjIyMjIyMjIiIiIiIiIiIiISEhISEhICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgHx8fHx8fHx8fHx8fHx8fHx8fHh4eHh4eHh4eHh4eHh4eHR0dHR0dHR0dHR0dHh4eHh4eHh4eHh4eHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fICAgICAgISEhISEhIiIiIiIiIiIiIyMjIyMjIiIiIiIiIiIiISEhISEhICAgICAgICAgICAgICAgICAgICAgISEhISEhISEhISEhISEhICAgICAgICAgICAgICAgICAgICAgICAgHx8fHx8fHx8fHx8fHx8fHx8fHh4eHh4eHR0dHR0dHR0dHh4eHh4eHh4eHh4eHx8fHx8fHx8fHx8fICAgICAgICAgICAgICAgICAgICAgICAgHx8fHx8fHx8fICAgICAgICAgISEhISEhIiIiIiIiIiIiIiIiIiIiIiIiISEhISEhICAgICAgICAgICAgICAgICAgICAgISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhICAgICAgICAgICAgICAgICAgICAgHx8fHx8fHx8fHx8fHx8fHR0dHR0dHR0dHh4eHh4eHx8fHx8fHx8fHx8fICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgHx8fICAgICAgICAgISEhISEhISEhIiIiIiIiIiIiISEhISEhISEhICAgICAgICAgHx8fICAgICAgICAgICAgISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhICAgICAgICAgICAgICAgICAgHx8fHx8fHx8fHR0dHR0dHh4eHh4eHh4eHx8fHx8fHx8fICAgICAgICAgICAgICAgICAgISEhISEhICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgISEhISEhISEhISEhISEhISEhICAgICAgICAgHx8fHx8fHx8fHx8fICAgICAgICAgISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhICAgICAgICAgICAgICAgICAgHR0dHh4eHh4eHh4eHx8fHx8fHx8fICAgICAgICAgICAgISEhISEhISEhISEhISEhISEhISEhICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgHx8fHx8fHx8fHx8fHx8fHx8fICAgICAgISEhISEhISEhIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiISEhISEhISEhISEhISEhISEhISEhISEhICAgICAgICAgICAgHR0dHh4eHh4eHx8fHx8fHx8fICAgICAgICAgICAgISEhISEhISEhISEhISEhISEhISEhISEhISEhICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fICAgICAgISEhISEhISEhIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiISEhISEhISEhISEhISEhISEhISEhISEhICAgICAgHR0dHh4eHh4eHx8fHx8fICAgICAgICAgISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhICAgICAgICAgICAgHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHh4eHh4eHx8fHx8fHx8fHx8fICAgICAgISEhISEhIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiISEhISEhISEhISEhISEhISEhISEhJiYmJSUlJCQkIyMjIyMjIyMjIyMjIyMjJCQkJCQkJCQkJSUlJiYmJiYmJycnKCgoKSkpKSkpKioqKysrLCwsLCwsLS0tLi4uLy8vLy8vMDAwMDAwMTExMTExMjIyMzMzMzMzNDQ0NDQ0NTU1NTU1NTU1NjY2NjY2NjY2NjY2NTU1NDQ0MzMzMjIyMTExMDAwLi4uLS0tLCwsKioqKSkpKCgoJycnJSUlJCQkJCQkIyMjIiIiIiIiISEhISEhISEhKCgoJycnJSUlJCQkIyMjIyMjIyMjIyMjIyMjJCQkJCQkJSUlJSUlJiYmJycnJycnKCgoKSkpKioqKioqKysrLCwsLS0tLS0tLi4uLy8vLy8vMDAwMDAwMTExMTExMjIyMjIyMzMzMzMzNDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0MzMzMjIyMTExMDAwLy8vLi4uLS0tLCwsKioqKSkpKCgoJycnJSUlJCQkJCQkIyMjIiIiISEhISEhISEhICAgICAgKysrKSkpJycnJSUlJCQkJCQkIyMjIyMjIyMjIyMjJCQkJCQkJSUlJSUlJiYmJycnKCgoKCgoKSkpKioqKysrKysrLCwsLS0tLS0tLi4uLy8vLy8vMDAwMDAwMTExMTExMjIyMjIyMjIyMjIyMzMzMzMzMzMzMzMzMjIyMjIyMTExMTExMDAwLy8vLS0tLCwsKysrKioqKSkpKCgoJycnJSUlJCQkJCQkIyMjIiIiISEhISEhISEhICAgICAgICAgLi4uKysrKSkpJycnJiYmJCQkIyMjIyMjIyMjIyMjIyMjJCQkJCQkJSUlJSUlJiYmJycnKCgoKCgoKSkpKioqKysrKysrLCwsLS0tLS0tLi4uLy8vLy8vMDAwMDAwMDAwMTExMTExMTExMTExMTExMTExMTExMTExMTExMDAwMDAwLy8vLi4uLS0tLCwsKysrKioqKSkpKCgoJiYmJSUlJCQkIyMjIyMjIiIiISEhISEhICAgICAgICAgICAgICAgMjIyLy8vLCwsKSkpJycnJiYmJCQkIyMjIyMjIyMjIyMjIyMjIyMjJCQkJSUlJSUlJiYmJycnKCgoKCgoKSkpKioqKysrKysrLCwsLS0tLS0tLi4uLi4uLy8vLy8vMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwLy8vLy8vLi4uLS0tLCwsLCwsKysrKioqKSkpJycnJiYmJSUlJCQkIyMjIiIiIiIiISEhISEhICAgICAgICAgICAgICAgICAgNzc3MzMzLy8vLCwsKSkpJycnJSUlIyMjIyMjIiIiIiIiIiIiIyMjIyMjJCQkJCQkJSUlJiYmJycnKCgoKCgoKSkpKioqKysrKysrLCwsLS0tLS0tLi4uLi4uLi4uLy8vLy8vLy8vLy8vLy8vLy8vLy8vLy8vLi4uLi4uLS0tLCwsLCwsKysrKioqKSkpKCgoJycnJiYmJSUlJCQkIyMjIiIiIiIiISEhICAgICAgICAgICAgICAgICAgICAgISEhPj4+ODg4MzMzLy8vLCwsKSkpJiYmJCQkIyMjIiIiIiIiIiIiIiIiIiIiIyMjJCQkJCQkJSUlJiYmJycnJycnKCgoKSkpKioqKioqKysrLCwsLCwsLS0tLS0tLi4uLi4uLi4uLi4uLi4uLi4uLi4uLi4uLS0tLS0tLCwsLCwsKysrKioqKioqKSkpKCgoJycnJiYmJSUlJCQkIyMjIiIiISEhISEhICAgICAgHx8fHx8fHx8fHx8fICAgICAgISEhRUVFPz8/OTk5MzMzLy8vKysrKCgoJSUlJCQkIiIiIiIiISEhISEhIiIiIiIiIyMjIyMjJCQkJSUlJiYmJiYmJycnKCgoKSkpKSkpKioqKysrKysrLCwsLCwsLS0tLS0tLS0tLS0tLS0tLS0tLS0tLCwsLCwsLCwsKysrKioqKioqKSkpKCgoJycnJiYmJSUlJCQkIyMjIyMjIiIiISEhICAgICAgHx8fHx8fHx8fHx8fHx8fICAgICAgISEhIiIiTExMRUVFPz8/ODg4MzMzLi4uKioqJycnJCQkIyMjIiIiISEhISEhISEhISEhIiIiIiIiIyMjJCQkJSUlJSUlJiYmJycnKCgoKCgoKSkpKioqKioqKysrKysrKysrLCwsLCwsLCwsLCwsLCwsKysrKysrKysrKioqKioqKSkpKCgoJycnJycnJiYmJSUlJCQkIyMjIiIiISEhISEhICAgHx8fHx8fHx8fHh4eHh4eHx8fHx8fICAgISEhISEhIiIiVVVVTU1NRUVFPj4+Nzc3MjIyLCwsKCgoJiYmIyMjIiIiISEhICAgICAgICAgISEhISEhIiIiIyMjIyMjJCQkJSUlJiYmJiYmJycnKCgoKSkpKSkpKioqKioqKioqKioqKysrKysrKysrKioqKioqKioqKSkpKSkpKCgoJycnJycnJiYmJSUlJCQkJCQkIyMjIiIiISEhICAgHx8fHx8fHh4eHh4eHh4eHh4eHh4eHx8fICAgICAgISEhIiIiIyMjXV1dVVVVTExMQ0NDPDw8NTU1Ly8vKioqJycnJCQkIiIiISEhICAgHx8fHx8fICAgICAgISEhISEhIiIiIyMjJCQkJSUlJSUlJiYmJycnJycnKCgoKCgoKSkpKSkpKSkpKSkpKSkpKSkpKSkpKSkpKCgoKCgoJycnJycnJiYmJSUlJSUlJCQkIyMjIiIiISEhISEhICAgHx8fHh4eHh4eHh4eHh4eHh4eHh4eHh4eHx8fICAgISEhIiIiIyMjJCQkZWVlXFxcU1NTSUlJQUFBOTk5MjIyLS0tKSkpJSUlIyMjISEhICAgHx8fHx8fHx8fHx8fICAgICAgISEhIiIiIyMjIyMjJCQkJSUlJiYmJiYmJycnJycnKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoJycnJycnJiYmJiYmJSUlJCQkIyMjIyMjIiIiISEhICAgHx8fHx8fHh4eHh4eHR0dHR0dHR0dHh4eHh4eHx8fICAgISEhIiIiIyMjJCQkJiYmbGxsY2NjWVlZT09PRUVFPT09NTU1Ly8vKioqJiYmIyMjISEhICAgHx8fHh4eHh4eHh4eHx8fHx8fICAgISEhIiIiIiIiIyMjJCQkJSUlJSUlJiYmJycnJycnJycnJycnJycnJycnJycnJycnJycnJiYmJiYmJSUlJSUlJCQkIyMjIiIiIiIiISEhICAgHx8fHh4eHh4eHR0dHR0dHR0dHR0dHR0dHh4eHh4eHx8fICAgISEhIyMjJCQkJSUlJycncnJyaGhoXl5eVFRUSkpKQEBAODg4MTExLCwsJycnJCQkISEhICAgHx8fHh4eHh4eHh4eHh4eHx8fHx8fICAgISEhIiIiIyMjIyMjJCQkJSUlJSUlJiYmJiYmJycnJycnJycnJycnJycnJiYmJiYmJiYmJSUlJCQkJCQkIyMjIiIiIiIiISEhICAgHx8fHh4eHh4eHR0dHR0dHBwcHBwcHR0dHR0dHh4eHx8fICAgISEhIiIiJCQkJSUlJycnKCgodXV1bGxsYWFhV1dXTU1NQ0NDOzs7MzMzLS0tKCgoJCQkIiIiICAgHx8fHh4eHR0dHR0dHh4eHh4eHx8fICAgISEhISEhIiIiIyMjJCQkJCQkJSUlJiYmJiYmJiYmJiYmJycnJycnJiYmJiYmJiYmJSUlJSUlJCQkIyMjIyMjIiIiISEhICAgHx8fHx8fHh4eHR0dHR0dHBwcHBwcHBwcHR0dHR0dHh4eHx8fICAgIiIiIyMjJSUlJiYmKCgoKioqdXV1bW1tY2NjWVlZT09PRUVFPDw8NTU1Ly8vKioqJSUlIiIiICAgHx8fHh4eHR0dHR0dHh4eHh4eHx8fICAgICAgISEhIiIiIyMjJCQkJSUlJSUlJiYmJiYmJiYmJycnJycnJycnJycnJiYmJiYmJSUlJSUlJCQkIyMjIyMjIiIiISEhICAgHx8fHh4eHh4eHR0dHR0dHBwcHBwcHR0dHR0dHh4eHx8fICAgISEhIyMjJCQkJiYmKCgoKioqKysrc3Nza2trY2NjWVlZT09PRkZGPT09NTU1Ly8vKioqJiYmIiIiICAgHx8fHh4eHR0dHR0dHh4eHh4eHx8fICAgISEhIiIiIyMjIyMjJCQkJSUlJiYmJiYmJycnJycnJycnJycnJycnJycnJycnJiYmJiYmJSUlJCQkJCQkIyMjIiIiISEhICAgHx8fHx8fHh4eHR0dHR0dHR0dHR0dHR0dHh4eHh4eICAgISEhIiIiJCQkJSUlJycnKSkpKysrLS0tbm5uZ2dnYGBgV1dXTk5ORUVFPT09NjY2Ly8vKioqJiYmIyMjISEhHx8fHh4eHh4eHh4eHh4eHx8fICAgICAgISEhIiIiIyMjJCQkJSUlJiYmJycnJycnKCgoKCgoKCgoKSkpKCgoKCgoKCgoJycnJycnJiYmJSUlJCQkJCQkIyMjIiIiISEhICAgHx8fHh4eHh4eHR0dHR0dHR0dHR0dHh4eHx8fICAgIiIiIyMjJSUlJiYmKCgoKioqLCwsLy8vZmZmYWFhW1tbU1NTS0tLQ0NDPDw8NTU1Ly8vKioqJiYmIyMjISEhHx8fHh4eHh4eHh4eHx8fHx8fICAgISEhIiIiIyMjJCQkJSUlJiYmJycnKCgoKSkpKSkpKioqKioqKioqKioqKioqKSkpKSkpKCgoJycnJiYmJiYmJSUlJCQkIyMjIiIiISEhICAgHx8fHh4eHh4eHh4eHh4eHh4eHx8fICAgISEhIyMjJCQkJiYmKCgoKioqLCwsLi4uMDAwXV1dWVlZVFRUTk5OR0dHQEBAOTk5MzMzLi4uKioqJiYmIyMjISEhHx8fHx8fHh4eHx8fHx8fICAgISEhIiIiIyMjJCQkJiYmJycnKCgoKSkpKioqKysrKysrLCwsLCwsLCwsLCwsLCwsKysrKysrKioqKSkpKCgoJycnJiYmJSUlJCQkIiIiISEhICAgICAgHx8fHh4eHh4eHh4eHx8fICAgISEhIiIiJCQkJSUlJycnKSkpKysrLS0tLy8vMjIyU1NTUFBQTExMSEhIQkJCPDw8Nzc3MTExLCwsKSkpJSUlIyMjISEhICAgHx8fHx8fHx8fICAgISEhIiIiIyMjJCQkJiYmJycnKCgoKSkpKysrLCwsLS0tLS0tLi4uLi4uLi4uLi4uLi4uLS0tLS0tLCwsKysrKioqKCgoJycnJiYmJSUlJCQkIiIiISEhICAgICAgHx8fHx8fHx8fICAgISEhIiIiIyMjJSUlJiYmKCgoKioqLCwsLi4uMTExNDQ0SkpKSEhIREREQUFBPDw8ODg4MzMzLy8vKysrKCgoJSUlIyMjISEhICAgHx8fHx8fICAgISEhIiIiIyMjJCQkJiYmJycnKCgoKioqKysrLS0tLi4uLy8vMDAwMTExMTExMTExMTExMDAwMDAwLy8vLi4uLS0tKysrKioqKSkpJycnJiYmJSUlIyMjIiIiISEhISEhICAgICAgICAgISEhISEhIyMjJCQkJiYmJycnKSkpKysrLS0tLy8vMjIyNTU1QUFBQEBAPT09Ozs7Nzc3MzMzMDAwLCwsKSkpJiYmJCQkIiIiISEhICAgICAgICAgISEhIiIiIyMjJCQkJSUlJycnKSkpKioqLCwsLS0tLy8vMDAwMTExMzMzMzMzNDQ0NDQ0NDQ0MzMzMjIyMTExMDAwLy8vLS0tLCwsKioqKSkpJycnJiYmJSUlIyMjIiIiISEhISEhISEhISEhISEhIiIiIyMjJSUlJycnKCgoKioqLCwsLi4uMTExMzMzNjY2Ojo6OTk5Nzc3NTU1MjIyMDAwLS0tKioqJycnJSUlIyMjIiIiISEhICAgICAgICAgISEhIiIiJCQkJSUlJycnKCgoKioqLCwsLi4uLy8vMTExMzMzNDQ0NjY2Nzc3Nzc3Nzc3Nzc3NjY2NTU1NDQ0MjIyMTExLy8vLi4uLCwsKioqKSkpJycnJiYmJCQkIyMjIiIiIiIiISEhIiIiIiIiIyMjJCQkJiYmJycnKSkpKysrLS0tLy8vMTExNDQ0Nzc3NDQ0MzMzMjIyMDAwLi4uLCwsKioqKCgoJiYmJCQkIiIiISEhICAgICAgICAgISEhIiIiIyMjJSUlJiYmKCgoKioqLCwsLS0tLy8vMTExMzMzNTU1Nzc3OTk5Ozs7PDw8PDw8Ozs7Ojo6ODg4Nzc3NTU1MzMzMTExLy8vLi4uLCwsKioqKCgoJycnJSUlJCQkIyMjIiIiIiIiIiIiIyMjJCQkJSUlJiYmKCgoKioqKysrLi4uMDAwMjIyNTU1ODg4MDAwLy8vLi4uLS0tKysrKSkpKCgoJiYmJCQkIyMjIiIiISEhICAgICAgISEhISEhIyMjJCQkJSUlJycnKSkpKysrLS0tLy8vMTExNDQ0NjY2OTk5Ozs7Pj4+QEBAQkJCQkJCQUFBPz8/PDw8Ojo6Nzc3NTU1MzMzMTExLy8vLS0tKysrKSkpKCgoJiYmJSUlJCQkIyMjIyMjIyMjIyMjJCQkJSUlJycnKSkpKioqLCwsLi4uMDAwMzMzNjY2OTk5LS0tLCwsKysrKioqKSkpJycnJiYmJSUlIyMjIiIiISEhISEhICAgICAgISEhIiIiIyMjJSUlJiYmKCgoKioqLCwsLi4uMTExMzMzNjY2OTk5PT09QUFBRUVFSEhISkpKSkpKSEhIRUVFQUFBPj4+Ojo6ODg4NTU1MzMzMTExLi4uLCwsKioqKSkpJycnJiYmJCQkJCQkIyMjIyMjJCQkJSUlJiYmKCgoKSkpKysrLS0tLy8vMTExMzMzNjY2OTk5KioqKioqKSkpKCgoJycnJiYmJSUlJCQkIiIiISEhISEhICAgICAgICAgISEhIiIiJCQkJSUlJycnKSkpKysrLS0tMDAwMjIyNTU1ODg4PDw8QUFBR0dHTU1NUlJSVVVVVlZWU1NTTU1NSEhIQkJCPj4+Ojo6Nzc3NDQ0MjIyMDAwLS0tKysrKSkpKCgoJiYmJSUlJCQkJCQkJCQkJCQkJSUlJiYmKCgoKioqKysrLS0tLy8vMTExNDQ0NjY2OTk5KSkpKCgoKCgoJycnJiYmJSUlJCQkIyMjIiIiISEhICAgICAgICAgISEhISEhIyMjJCQkJiYmJycnKioqLCwsLi4uMTExNDQ0Nzc3Ojo6QEBARkZGTk5OV1dXX19fZGRkZGRkX19fV1dXT09PR0dHQUFBPDw8OTk5NjY2MzMzMTExLi4uLCwsKioqKCgoJycnJiYmJSUlJCQkJCQkJSUlJiYmJycnKCgoKioqLCwsLS0tLy8vMjIyNDQ0NjY2OTk5JycnJycnJiYmJiYmJSUlJCQkIyMjIiIiISEhICAgICAgICAgICAgISEhIiIiIyMjJCQkJiYmKCgoKioqLCwsLy8vMjIyNTU1ODg4PT09Q0NDS0tLVlZWYmJibW1tdHR0dHR0bm5uYmJiV1dXTExMREREPz8/Ojo6Nzc3NDQ0MTExLy8vLS0tKysrKSkpJycnJiYmJSUlJSUlJSUlJSUlJiYmJycnKSkpKioqLCwsLS0tLy8vMjIyNDQ0NjY2OTk5JycnJiYmJiYmJSUlJCQkIyMjIyMjIiIiISEhICAgICAgICAgICAgISEhIiIiIyMjJCQkJiYmKCgoKioqLS0tMDAwMjIyNTU1OTk5Pj4+RkZGUFBQXV1dbGxsenp6goKCg4ODenp6bGxsXV1dUVFRR0dHQEBAOzs7ODg4NTU1MjIyMDAwLS0tKysrKSkpKCgoJiYmJSUlJSUlJSUlJSUlJiYmJycnKSkpKioqLCwsLi4uLy8vMjIyNDQ0NjY2OTk5JiYmJiYmJSUlJSUlJCQkIyMjIiIiIiIiISEhICAgICAgICAgICAgISEhIiIiIyMjJSUlJiYmKCgoKysrLS0tMDAwMzMzNjY2Ojo6Pz8/R0dHUlJSYGBgcXFxgYGBioqKi4uLgoKCcnJyYWFhU1NTSUlJQUFBPDw8ODg4NTU1MjIyMDAwLS0tKysrKSkpKCgoJiYmJiYmJSUlJSUlJSUlJiYmJycnKSkpKioqLCwsLi4uLy8vMTExNDQ0NjY2OTk5JiYmJiYmJSUlJSUlJCQkIyMjIiIiIiIiISEhICAgICAgICAgICAgISEhIiIiIyMjJSUlJiYmKCgoKysrLS0tMDAwMzMzNjY2Ojo6Pz8/R0dHUlJSYGBgcHBwgICAiYmJioqKgYGBcnJyYmJiU1NTSUlJQUFBPDw8ODg4NTU1MjIyMDAwLS0tKysrKSkpKCgoJiYmJiYmJSUlJSUlJSUlJiYmJycnKSkpKioqLCwsLS0tLy8vMTExMzMzNTU1ODg4JiYmJiYmJSUlJCQkJCQkIyMjIiIiISEhISEhICAgICAgICAgICAgISEhIiIiIyMjJCQkJiYmKCgoKioqLS0tMDAwMjIyNjY2OTk5Pj4+RUVFT09PW1tbaWlpd3d3gICAgICAeXl5bGxsXl5eUVFRR0dHQEBAPDw8ODg4NTU1MjIyMDAwLS0tKysrKSkpKCgoJiYmJSUlJSUlJSUlJSUlJiYmJycnKSkpKioqLCwsLS0tLy8vMTExMzMzNTU1Nzc3JiYmJiYmJSUlJCQkJCQkIyMjIiIiISEhICAgICAgHx8fHx8fICAgICAgISEhIyMjJCQkJiYmKCgoKioqLS0tLy8vMjIyNTU1ODg4PT09QkJCSkpKVFRUX19faWlpcHBwcXFxbGxsYmJiV1dXTU1NRUVFPz8/Ozs7Nzc3NDQ0MjIyLy8vLS0tKysrKSkpJycnJiYmJSUlJSUlJSUlJSUlJiYmJycnKCgoKioqKysrLS0tLi4uMDAwMjIyNDQ0NjY2JiYmJiYmJSUlJCQkIyMjIyMjIiIiISEhICAgICAgHx8fHx8fHx8fICAgISEhIiIiJCQkJiYmKCgoKioqLCwsLi4uMTExNDQ0Nzc3Ozs7Pz8/RUVFTExMVFRUW1tbYGBgYWFhXV1dV1dXT09PSEhIQkJCPT09OTk5NjY2MzMzMTExLy8vLCwsKioqKSkpJycnJiYmJSUlJCQkJCQkJSUlJiYmJycnKCgoKSkpKysrLCwsLi4uMDAwMTExMzMzNTU1JycnJiYmJSUlJCQkIyMjIyMjIiIiISEhICAgHx8fHx8fHx8fHx8fICAgISEhIiIiJCQkJSUlJycnKSkpKysrLi4uMDAwMzMzNTU1ODg4PDw8QEBARUVFSkpKT09PUlJSUlJSUVFRTU1NSEhIQ0NDPj4+Ojo6Nzc3NTU1MjIyMDAwLi4uLCwsKioqKCgoJiYmJSUlJCQkJCQkJCQkJCQkJSUlJiYmKCgoKSkpKioqLCwsLS0tLy8vMDAwMjIyNDQ0JycnJiYmJiYmJSUlJCQkIyMjIiIiISEhICAgHx8fHx8fHx8fHx8fHx8fICAgIiIiIyMjJSUlJiYmKCgoKioqLCwsLy8vMTExMzMzNjY2OTk5PDw8QEBAQ0NDRkZGSEhISEhIR0dHREREQUFBPj4+Ozs7ODg4NjY2MzMzMTExLy8vLS0tKysrKSkpJycnJiYmJSUlJCQkIyMjIyMjJCQkJSUlJiYmJycnKCgoKioqKysrLCwsLi4uLy8vMTExMjIyKCgoJycnJiYmJSUlJCQkIyMjIiIiISEhICAgHx8fHh4eHh4eHh4eHx8fICAgISEhIiIiJCQkJiYmJycnKSkpKysrLS0tMDAwMjIyNDQ0NjY2OTk5Ozs7PT09Pz8/QEBAQUFBQEBAPj4+PT09Ojo6ODg4NjY2NDQ0MjIyMDAwLi4uLCwsKioqKCgoJiYmJSUlJCQkIyMjIyMjIyMjIyMjJCQkJSUlJiYmKCgoKSkpKioqKysrLS0tLi4uMDAwMTExKSkpKCgoJiYmJSUlJCQkIiIiISEhICAgHx8fHh4eHh4eHh4eHh4eHx8fHx8fICAgIiIiIyMjJSUlJiYmKCgoKioqLCwsLi4uMDAwMjIyNDQ0NjY2Nzc3OTk5Ojo6Ozs7Ozs7Ozs7Ojo6OTk5Nzc3NTU1NDQ0MjIyMDAwLi4uLCwsKioqKSkpJycnJiYmJCQkIyMjIyMjIiIiIiIiIyMjIyMjJCQkJiYmJycnKCgoKSkpKysrLCwsLS0tLy8vMDAwKioqKCgoJycnJiYmJCQkIiIiISEhICAgHx8fHh4eHh4eHR0dHh4eHh4eHx8fICAgISEhIiIiJCQkJSUlJycnKSkpKysrLCwsLi4uMDAwMjIyMzMzNTU1NjY2Nzc3Nzc3ODg4Nzc3Nzc3NjY2NTU1MzMzMjIyMDAwLi4uLS0tKysrKSkpKCgoJiYmJSUlIyMjIiIiIiIiISEhISEhIiIiIyMjJCQkJSUlJiYmJycnKCgoKioqKysrLCwsLS0tLy8vKysrKioqKCgoJiYmJCQkIyMjISEhICAgHx8fHh4eHR0dHR0dHR0dHR0dHh4eHx8fICAgISEhIyMjJCQkJiYmJycnKSkpKysrLCwsLi4uLy8vMTExMjIyMzMzNDQ0NDQ0NDQ0NDQ0NDQ0MzMzMjIyMTExLy8vLi4uLCwsKysrKSkpKCgoJiYmJSUlJCQkIiIiIiIiISEhISEhISEhISEhIiIiIyMjJCQkJSUlJiYmKCgoKSkpKioqKysrLCwsLS0tLS0tKysrKSkpJycnJSUlIyMjIiIiICAgHx8fHh4eHR0dHR0dHR0dHR0dHR0dHh4eHx8fISEhIiIiIyMjJSUlJiYmKCgoKSkpKysrLCwsLS0tLy8vMDAwMTExMTExMjIyMjIyMjIyMTExMTExMDAwLy8vLS0tLCwsKysrKSkpKCgoJiYmJSUlJCQkIyMjISEhISEhICAgICAgICAgICAgISEhIiIiIyMjJCQkJiYmJycnKCgoKSkpKioqKysrLCwsLi4uLCwsKioqKCgoJiYmJCQkIiIiICAgHx8fHR0dHR0dHBwcHBwcHBwcHR0dHh4eHh4eICAgISEhIiIiIyMjJSUlJiYmJycnKSkpKioqKysrLCwsLS0tLi4uLy8vLy8vLy8vLy8vLy8vLi4uLS0tLCwsKysrKioqKSkpKCgoJiYmJSUlJCQkIyMjIiIiICAgICAgHx8fHx8fHx8fICAgICAgISEhIiIiIyMjJSUlJiYmJycnKCgoKSkpKioqKysrMDAwLi4uKysrKSkpJiYmJCQkIiIiICAgHh4eHR0dHBwcHBwcGxsbHBwcHBwcHR0dHh4eHx8fICAgISEhIiIiIyMjJSUlJiYmJycnKCgoKSkpKioqKysrLCwsLCwsLS0tLS0tLS0tLCwsLCwsKysrKioqKSkpKCgoJycnJiYmJSUlJCQkIyMjIiIiICAgICAgHx8fHh4eHh4eHh4eHx8fHx8fICAgISEhIyMjJCQkJSUlJiYmJycnKCgoKSkpKioqMzMzMDAwLCwsKSkpJycnJCQkIiIiICAgHh4eHR0dHBwcGxsbGxsbGxsbGxsbHBwcHR0dHh4eHx8fICAgISEhIiIiIyMjJSUlJiYmJycnKCgoKCgoKSkpKioqKioqKioqKysrKysrKioqKioqKSkpKSkpKCgoJycnJiYmJSUlJCQkIyMjIiIiICAgHx8fHx8fHh4eHR0dHR0dHR0dHh4eHx8fHx8fISEhIiIiIyMjJCQkJSUlJiYmJycnKCgoKSkpNTU1MTExLS0tKioqJycnJCQkIiIiICAgHh4eHBwcGxsbGxsbGhoaGhoaGxsbGxsbHBwcHR0dHh4eHx8fICAgISEhIiIiIyMjJCQkJSUlJiYmJycnJycnKCgoKCgoKSkpKSkpKSkpKSkpKCgoKCgoJycnJiYmJSUlJSUlJCQkIyMjIiIiISEhICAgHx8fHh4eHR0dHR0dHBwcHR0dHR0dHh4eHx8fICAgISEhIiIiIyMjJCQkJSUlJiYmJycnKCgoNjY2MjIyLi4uKioqJycnJCQkIiIiICAgHh4eHBwcGxsbGhoaGhoaGhoaGhoaGxsbHBwcHBwcHR0dHh4eHx8fICAgISEhIiIiIyMjJCQkJSUlJSUlJiYmJiYmJycnJycnJycnJycnJycnJycnJiYmJiYmJSUlJCQkIyMjIiIiIiIiISEhICAgHx8fHh4eHR0dHBwcHBwcHBwcHBwcHBwcHR0dHh4eHx8fICAgISEhIiIiIyMjJCQkJSUlJiYmJycnODg4MzMzLy8vKysrJycnJSUlIiIiICAgHh4eHBwcGxsbGhoaGhoaGhoaGhoaGhoaGxsbHBwcHR0dHh4eHx8fHx8fICAgISEhIiIiIyMjJCQkJCQkJSUlJSUlJiYmJiYmJiYmJiYmJiYmJSUlJSUlJSUlJCQkIyMjIiIiIiIiISEhICAgHx8fHh4eHR0dHBwcHBwcGxsbGxsbGxsbHBwcHBwcHR0dHh4eHx8fICAgISEhIiIiIyMjJCQkJSUlJiYmOTk5NDQ0Ly8vKysrJycnJSUlIiIiHx8fHR0dGxsbGhoaGhoaGRkZGRkZGhoaGhoaGxsbHBwcHBwcHR0dHh4eHx8fICAgISEhIiIiIiIiIyMjJCQkJCQkJSUlJSUlJSUlJSUlJSUlJSUlJSUlJCQkJCQkIyMjIyMjIiIiISEhICAgHx8fHx8fHh4eHR0dHBwcGxsbGxsbGxsbGxsbGxsbHBwcHBwcHR0dHh4eHx8fICAgISEhIiIiIyMjJCQkJSUlOTk5NDQ0Ly8vKysrJycnJCQkISEhHx8fHR0dGxsbGhoaGhoaGRkZGRkZGhoaGhoaGxsbHBwcHBwcHR0dHh4eHx8fICAgISEhISEhIiIiIyMjIyMjJCQkJCQkJSUlJSUlJSUlJSUlJSUlJCQkJCQkJCQkIyMjIiIiIiIiISEhICAgHx8fHh4eHh4eHR0dHBwcGxsbGxsbGxsbGxsbGxsbGxsbHBwcHR0dHR0dHh4eHx8fICAgISEhIiIiIyMjJCQkOTk5NDQ0Ly8vKioqJiYmIyMjICAgHh4eHR0dGxsbGhoaGhoaGRkZGhoaGhoaGxsbGxsbHBwcHR0dHh4eHh4eHx8fICAgISEhIiIiIiIiIyMjJCQkJCQkJSUlJSUlJSUlJSUlJSUlJSUlJSUlJCQkJCQkIyMjIyMjIiIiISEhICAgICAgHx8fHh4eHR0dHBwcHBwcGxsbGxsbGxsbGxsbGxsbGxsbHBwcHR0dHh4eHx8fICAgISEhISEhIiIiIyMjODg4MzMzLi4uKSkpJSUlIyMjICAgHh4eHBwcGxsbGhoaGhoaGhoaGhoaGxsbGxsbHBwcHR0dHR0dHh4eHx8fICAgISEhIiIiIiIiIyMjJCQkJCQkJSUlJSUlJSUlJiYmJiYmJiYmJSUlJSUlJSUlJCQkJCQkIyMjIiIiIiIiISEhICAgHx8fHh4eHh4eHR0dHBwcHBwcGxsbGxsbGxsbGxsbGxsbHBwcHBwcHR0dHh4eHx8fICAgISEhISEhIiIiNzc3MTExLS0tKCgoJSUlIiIiHx8fHh4eHBwcGxsbGhoaGhoaGhoaGxsbGxsbHBwcHR0dHh4eHh4eHx8fICAgISEhIiIiIiIiIyMjJCQkJSUlJSUlJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJSUlJSUlJCQkIyMjIyMjIiIiISEhICAgHx8fHh4eHh4eHR0dHBwcHBwcGxsbGxsbGxsbGxsbGxsbHBwcHR0dHR0dHh4eHx8fICAgISEhISEhNTU1MDAwKysrJycnJCQkISEhHx8fHR0dHBwcGxsbGxsbGxsbGxsbHBwcHBwcHR0dHh4eHx8fHx8fICAgISEhIiIiIyMjJCQkJCQkJSUlJiYmJiYmJycnJycnJycnKCgoKCgoJycnJycnJycnJycnJiYmJiYmJSUlJCQkJCQkIyMjIiIiISEhICAgHx8fHx8fHh4eHR0dHBwcHBwcGxsbGxsbGxsbGxsbHBwcHBwcHR0dHh4eHh4eHx8fICAgICAgMzMzLi4uKioqJiYmIyMjISEhHx8fHR0dHBwcHBwcGxsbHBwcHBwcHR0dHR0dHh4eHx8fICAgISEhISEhIiIiIyMjJCQkJSUlJiYmJiYmJycnKCgoKCgoKCgoKSkpKSkpKSkpKSkpKSkpKCgoKCgoJycnJycnJiYmJSUlJSUlJCQkIyMjIiIiISEhISEhICAgHx8fHh4eHR0dHR0dHBwcHBwcHBwcHBwcHBwcHBwcHR0dHR0dHh4eHh4eHx8fICAgMDAwLCwsKCgoJSUlIiIiICAgHx8fHR0dHBwcHBwcHBwcHR0dHR0dHh4eHh4eHx8fICAgISEhIiIiIyMjJCQkJSUlJSUlJiYmJycnKCgoKCgoKSkpKSkpKioqKioqKioqKioqKioqKioqKioqKSkpKSkpKCgoJycnJycnJiYmJSUlJCQkIyMjIyMjIiIiISEhICAgHx8fHh4eHh4eHR0dHR0dHBwcHBwcHBwcHBwcHBwcHR0dHR0dHh4eHh4eHx8fLi4uKioqJycnJCQkIiIiICAgHh4eHR0dHR0dHR0dHR0dHh4eHh4eHx8fICAgISEhISEhIiIiIyMjJCQkJSUlJiYmJycnKCgoKCgoKSkpKioqKioqKysrKysrKysrKysrKysrKysrKysrKysrKioqKioqKSkpKSkpKCgoJycnJiYmJiYmJSUlJCQkIyMjIiIiISEhICAgHx8fHx8fHh4eHR0dHR0dHBwcHBwcHBwcHBwcHR0dHR0dHR0dHh4eHh4eLCwsKCgoJiYmIyMjISEhHx8fHh4eHh4eHh4eHh4eHh4eHx8fHx8fICAgISEhIiIiIyMjJCQkJSUlJiYmJiYmJycnKCgoKSkpKioqKioqKysrLCwsLCwsLCwsLS0tLS0tLS0tLS0tLCwsLCwsLCwsKysrKysrKioqKSkpKCgoKCgoJycnJiYmJSUlJCQkIyMjIiIiISEhICAgICAgHx8fHh4eHh4eHR0dHR0dHR0dHR0dHR0dHR0dHR0dHh4eHh4eKioqJycnJSUlIiIiICAgHx8fHh4eHh4eHh4eHx8fHx8fICAgICAgISEhIiIiIyMjJCQkJSUlJiYmJycnKCgoKSkpKioqKioqKysrLCwsLCwsLS0tLi4uLi4uLi4uLi4uLi4uLi4uLi4uLS0tLS0tLCwsLCwsKysrKioqKioqKSkpKCgoJycnJiYmJSUlJCQkIyMjIiIiIiIiISEhICAgHx8fHh4eHh4eHR0dHR0dHR0dHR0dHR0dHR0dHR0dHh4eKCgoJSUlIyMjISEhICAgHx8fHx8fHx8fHx8fHx8fICAgISEhISEhIiIiIyMjJCQkJSUlJiYmJycnKCgoKSkpKioqKysrLCwsLS0tLS0tLi4uLy8vLy8vLy8vMDAwMDAwMDAwLy8vLy8vLy8vLi4uLi4uLS0tLCwsLCwsKysrKioqKSkpKCgoJycnJiYmJSUlJCQkJCQkIyMjIiIiISEhICAgHx8fHx8fHh4eHh4eHR0dHR0dHR0dHR0dHR0dHR0dJiYmJCQkIiIiISEhICAgICAgHx8fHx8fICAgICAgISEhIiIiIiIiIyMjJCQkJSUlJiYmJycnKCgoKSkpKioqKysrLCwsLS0tLi4uLy8vLy8vMDAwMTExMTExMTExMTExMTExMTExMTExMDAwMDAwLy8vLi4uLi4uLS0tLCwsKysrKioqKSkpKCgoJycnJiYmJSUlJSUlJCQkIyMjIiIiISEhICAgHx8fHx8fHh4eHh4eHR0dHR0dHR0dHR0dHR0dJCQkIyMjIiIiISEhICAgICAgICAgICAgISEhISEhIiIiIyMjIyMjJCQkJSUlJiYmJycnKCgoKioqKysrLCwsLS0tLi4uLy8vLy8vMDAwMTExMjIyMjIyMjIyMzMzMzMzMzMzMjIyMjIyMjIyMTExMDAwMDAwLy8vLi4uLS0tLCwsKysrKioqKSkpKCgoJycnJiYmJiYmJSUlJCQkIyMjIiIiISEhICAgHx8fHx8fHh4eHh4eHh4eHR0dHR0dHR0dIyMjIiIiISEhICAgICAgICAgICAgISEhISEhIiIiIyMjJCQkJCQkJSUlJiYmKCgoKSkpKioqKysrLCwsLS0tLi4uLy8vMDAwMTExMjIyMzMzMzMzNDQ0NDQ0NDQ0NDQ0NDQ0NDQ0NDQ0MzMzMzMzMjIyMTExMDAwLy8vLi4uLS0tLCwsKysrKioqKSkpKCgoJycnJiYmJSUlJSUlJCQkIyMjIiIiISEhICAgICAgHx8fHh4eHh4eHh4eHR0dHR0dISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhIiIiIiIiIiIiIiIiIyMjIyMjIyMjIyMjJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIiIiIiIiIiIiIiIiIiIiIiIiIiIiISEhISEhISEhISEhISEhISEhIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIyMjIyMjIyMjIyMjIyMjJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIiIiIiIiIiIiIiIiIiIiIiIiISEhISEhISEhISEhIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIyMjIyMjIyMjIyMjIyMjJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIiIiIiIiIiIiIiIiIiIiISEhISEhIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIiIiIiIiIiIiIiIiISEhIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkIyMjIyMjIyMjIyMjIyMjIyMjIyMjIiIiIiIiIiIiIiIiIiIiIiIiIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkIyMjIyMjIyMjIyMjIyMjIyMjIyMjIiIiIiIiIiIiIiIiIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkIyMjIyMjIyMjIyMjIyMjIyMjIiIiIiIiIiIiIiIiIyMjIyMjIyMjIyMjIyMjIyMjIyMjJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkIyMjIyMjIyMjIyMjIyMjIiIiIiIiIiIiIyMjIyMjIyMjIyMjIyMjIyMjIyMjJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkIyMjIyMjIyMjIyMjIiIiIiIiIiIiIyMjIyMjIyMjIyMjIyMjIyMjJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkIyMjIyMjIyMjIyMjIiIiIiIiIyMjIyMjIyMjIyMjIyMjIyMjIyMjJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkIyMjIyMjIyMjIiIiIiIiIyMjIyMjIyMjIyMjIyMjIyMjJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJiYmJiYmJiYmJiYmJiYmJiYmJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkIyMjIyMjIiIiIyMjIyMjIyMjIyMjIyMjIyMjJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJCQkJCQkJCQkJCQkJCQkJCQkJCQkIyMjIyMjIiIiIyMjIyMjIyMjIyMjIyMjIyMjJCQkJCQkJCQkJCQkJCQkJCQkJCQkJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkIyMjIiIiIyMjIyMjIyMjIyMjIyMjIyMjJCQkJCQkJCQkJCQkJCQkJCQkJCQkJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJCQkJCQkJCQkJCQkJCQkJCQkJCQkIyMjIiIiIyMjIyMjIyMjIyMjIyMjJCQkJCQkJCQkJCQkJCQkJCQkJCQkJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJCQkJCQkJCQkJCQkJCQkJCQkJCQkIiIiIyMjIyMjIyMjIyMjIyMjJCQkJCQkJCQkJCQkJCQkJCQkJCQkJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJCQkJCQkJCQkJCQkJCQkJCQkJCQkIiIiIiIiIyMjIyMjIyMjIyMjJCQkJCQkJCQkJCQkJCQkJCQkJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJCQkJCQkJCQkJCQkJCQkJCQkIiIiIiIiIyMjIyMjIyMjIyMjJCQkJCQkJCQkJCQkJCQkJCQkJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJCQkJCQkJCQkJCQkJCQkJCQkIiIiIiIiIiIiIyMjIyMjIyMjIyMjJCQkJCQkJCQkJCQkJCQkJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJCQkJCQkJCQkJCQkJCQkJCQkISEhIiIiIiIiIiIiIyMjIyMjIyMjJCQkJCQkJCQkJCQkJCQkJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJCQkJCQkJCQkJCQkJCQkISEhISEhIiIiIiIiIyMjIyMjIyMjJCQkJCQkJCQkJCQkJCQkJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJCQkJCQkJCQkJCQkJCQkICAgISEhISEhIiIiIiIiIyMjIyMjIyMjJCQkJCQkJCQkJCQkJSUlJSUlJSUlJSUlJSUlJSUlJSUlJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJCQkJCQkJCQkJCQkJCQkICAgICAgISEhISEhIiIiIiIiIyMjIyMjJCQkJCQkJCQkJCQkJSUlJSUlJSUlJSUlJSUlJSUlJSUlJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJCQkJCQkJCQkJCQkJCQkHx8fICAgICAgISEhIiIiIiIiIyMjIyMjJCQkJCQkJCQkJCQkJSUlJSUlJSUlJSUlJSUlJSUlJSUlJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJCQkJCQkJCQkJCQkHx8fHx8fICAgICAgISEhIiIiIiIiIyMjIyMjJCQkJCQkJCQkJSUlJSUlJSUlJSUlJSUlJSUlJSUlJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJCQkJCQkJCQkJCQkHx8fHx8fHx8fICAgISEhISEhIiIiIyMjIyMjJCQkJCQkJCQkJSUlJSUlJSUlJSUlJSUlJSUlJSUlJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJCQkJCQkJCQkJCQkHh4eHx8fHx8fICAgICAgISEhIiIiIiIiIyMjIyMjJCQkJCQkJSUlJSUlJSUlJSUlJSUlJSUlJSUlJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJCQkJCQkJCQkJCQkHh4eHh4eHx8fHx8fICAgISEhISEhIiIiIyMjIyMjJCQkJCQkJCQkJSUlJSUlJSUlJSUlJSUlJSUlJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJCQkJCQkJCQkJCQkHh4eHh4eHh4eHx8fICAgICAgISEhIiIiIyMjIyMjJCQkJCQkJCQkJSUlJSUlJSUlJSUlJSUlJSUlJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJCQkJCQkJCQkJCQkHh4eHh4eHh4eHx8fHx8fICAgISEhIiIiIiIiIyMjJCQkJCQkJCQkJSUlJSUlJSUlJSUlJSUlJSUlJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJCQkJCQkJCQkJCQkHh4eHh4eHh4eHx8fHx8fICAgISEhISEhIiIiIyMjIyMjJCQkJCQkJSUlJSUlJSUlJSUlJSUlJSUlJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJCQkJCQkJCQkJCQkHx8fHh4eHh4eHx8fHx8fICAgICAgISEhIiIiIyMjIyMjJCQkJCQkJSUlJSUlJSUlJSUlJSUlJSUlJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJCQkJCQkJCQkJCQkJCQkHx8fHh4eHh4eHx8fHx8fICAgICAgISEhIiIiIyMjIyMjJCQkJCQkJSUlJSUlJSUlJSUlJSUlJSUlJSUlJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJCQkJCQkJCQkJCQkJCQkHx8fHx8fHx8fHx8fHx8fICAgISEhISEhIiIiIyMjIyMjJCQkJCQkJSUlJSUlJSUlJSUlJSUlJSUlJSUlJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJCQkJCQkJCQkJCQkJCQkHx8fHx8fHx8fHx8fICAgICAgISEhIiIiIiIiIyMjJCQkJCQkJCQkJSUlJSUlJSUlJSUlJSUlJSUlJSUlJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJCQkJCQkJCQkJCQkJCQkJCQkHx8fHx8fHx8fICAgICAgISEhISEhIiIiIyMjIyMjJCQkJCQkJCQkJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJCQkJCQkJCQkJCQkJCQkJCQkJCQkHx8fICAgICAgICAgISEhISEhIiIiIiIiIyMjIyMjJCQkJCQkJCQkJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkICAgICAgICAgISEhISEhIiIiIiIiIyMjIyMjIyMjJCQkJCQkJCQkJCQkJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkICAgICAgISEhISEhIiIiIiIiIyMjIyMjIyMjJCQkJCQkJCQkJCQkJCQkJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJSUlJSUlJSUlJSUlJSUlJSUlJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkICAgISEhISEhIiIiIiIiIiIiIyMjIyMjIyMjJCQkJCQkJCQkJCQkJCQkJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJSUlJSUlJSUlJSUlJSUlJCQkJCQkJCQkJCQkIyMjIyMjIyMjIyMjIyMjIyMjIyMjJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkIyMjISEhISEhISEhIiIiIiIiIyMjIyMjIyMjIyMjJCQkJCQkJCQkJCQkJCQkJCQkJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJSUlJSUlJSUlJSUlJCQkJCQkJCQkIyMjIyMjIyMjIyMjIiIiIiIiIiIiIiIiIyMjIyMjIyMjIyMjIyMjJCQkJCQkJCQkJCQkJCQkIyMjIyMjISEhISEhIiIiIiIiIiIiIyMjIyMjIyMjIyMjJCQkJCQkJCQkJCQkJCQkJCQkJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJSUlJSUlJSUlJSUlJCQkJCQkJCQkIyMjIyMjIiIiIiIiIiIiISEhISEhISEhIiIiIiIiIiIiIiIiIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjISEhIiIiIiIiIiIiIiIiIyMjIyMjIyMjIyMjJCQkJCQkJCQkJCQkJCQkJCQkJCQkJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJiYmJiYmJSUlJSUlJSUlJSUlJSUlJSUlJCQkJCQkIyMjIyMjIiIiIiIiISEhISEhISEhISEhISEhISEhISEhISEhIiIiIiIiIiIiIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjISEhIiIiIiIiIiIiIiIiIyMjIyMjIyMjIyMjIyMjJCQkJCQkJCQkJCQkJCQkJCQkJCQkJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJCQkJCQkIyMjIiIiIiIiISEhISEhICAgICAgICAgICAgICAgICAgISEhISEhIiIiIiIiIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIiIiIiIiIiIiIiIiIiIiIyMjIyMjIyMjIyMjIyMjIyMjJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJCQkJCQkIyMjIiIiIiIiISEhICAgICAgICAgICAgICAgICAgICAgICAgISEhISEhIiIiIiIiIiIiIyMjIyMjIyMjIyMjIyMjIyMjIyMjIiIiIiIiIiIiIiIiIiIiIyMjIyMjIyMjIyMjIyMjIyMjIyMjJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJCQkJCQkIyMjIiIiISEhISEhICAgICAgICAgICAgICAgICAgICAgISEhISEhIiIiIiIiIiIiIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIiIiIiIiIiIiIiIiIiIiIiIiIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJCQkJCQkIyMjIiIiISEhISEhICAgICAgICAgICAgICAgISEhISEhISEhIiIiIiIiIiIiIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjISEhIiIiIiIiIiIiIiIiIiIiIiIiIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJCQkJCQkJCQkIyMjIiIiISEhISEhICAgICAgISEhISEhISEhIiIiIiIiIiIiIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjISEhIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIyMjIyMjIyMjIyMjIyMjIyMjIyMjJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJCQkJCQkJCQkIyMjIiIiIiIiISEhISEhISEhISEhIiIiIiIiIiIiIyMjIyMjIyMjIyMjJCQkJCQkJCQkJCQkJCQkJCQkIyMjIyMjIyMjIyMjISEhISEhIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIyMjIyMjIyMjIyMjIyMjIyMjJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJCQkJCQkJCQkJCQkIyMjIyMjIiIiIiIiISEhIiIiIiIiIiIiIyMjIyMjIyMjJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkIyMjIyMjIyMjISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhIiIiIiIiIiIiIiIiIiIiIiIiIyMjIyMjIyMjIyMjIyMjJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJSUlJCQkJCQkJCQkJCQkJCQkJCQkIyMjIyMjIiIiIiIiIiIiIiIiIiIiIyMjIyMjJCQkJCQkJCQkJCQkJSUlJSUlJSUlJCQkJCQkJCQkJCQkJCQkIyMjIyMjIyMjISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhIiIiIiIiIiIiIyMjIyMjIyMjIyMjIyMjJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkIyMjIyMjIiIiIiIiIiIiIiIiIyMjIyMjJCQkJCQkJCQkJSUlJSUlJSUlJSUlJSUlJSUlJSUlJCQkJCQkJCQkIyMjIyMjIyMjISEhISEhISEhISEhISEhISEhICAgICAgICAgICAgICAgICAgICAgISEhISEhISEhISEhIiIiIiIiIiIiIyMjIyMjIyMjIyMjIyMjJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkIyMjIyMjIyMjIiIiIiIiIyMjIyMjJCQkJCQkJCQkJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJCQkJCQkJCQkIyMjIyMjIyMjICAgICAgICAgICAgICAgICAgICAgICAgHx8fHx8fHx8fHx8fHx8fICAgICAgICAgISEhISEhISEhIiIiIiIiIiIiIyMjIyMjIyMjIyMjIyMjIyMjJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkIyMjIyMjIyMjIyMjIyMjIyMjIyMjJCQkJCQkJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJCQkJCQkJCQkIyMjIyMjIyMjICAgICAgICAgICAgICAgHx8fHx8fHx8fHx8fHh4eHh4eHh4eHx8fHx8fHx8fICAgICAgICAgISEhISEhISEhIiIiIiIiIiIiIyMjIyMjIyMjIyMjIyMjIyMjJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkIyMjIyMjIyMjIyMjIyMjIyMjIyMjJCQkJCQkJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJCQkJCQkJCQkIyMjIyMjIyMjICAgICAgHx8fHx8fHx8fHx8fHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHx8fHx8fICAgICAgICAgISEhISEhISEhIiIiIiIiIiIiIyMjIyMjIyMjIyMjIyMjIyMjIyMjJCQkJCQkJCQkJCQkJCQkJCQkIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjJCQkJCQkJCQkJSUlJSUlJSUlJSUlJSUlJSUlJSUlJCQkJCQkJCQkJCQkIyMjIyMjIyMjHx8fHx8fHx8fHx8fHh4eHh4eHh4eHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHh4eHh4eHx8fHx8fICAgICAgICAgISEhISEhISEhIiIiIiIiIiIiIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjJCQkJCQkJCQkJSUlJSUlJSUlJSUlJSUlJSUlJCQkJCQkJCQkJCQkIyMjIyMjIyMjIyMjHx8fHx8fHh4eHh4eHh4eHR0dHR0dHBwcHBwcHBwcHBwcHBwcHBwcHBwcHR0dHR0dHR0dHh4eHh4eHx8fHx8fICAgICAgICAgISEhISEhIiIiIiIiIiIiIiIiIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjJCQkJCQkJCQkJCQkJSUlJSUlJSUlJCQkJCQkJCQkJCQkJCQkIyMjIyMjIyMjIiIiHh4eHh4eHh4eHR0dHR0dHBwcHBwcHBwcGxsbGxsbGxsbGxsbGxsbHBwcHBwcHBwcHR0dHR0dHR0dHh4eHh4eHx8fHx8fICAgICAgISEhISEhISEhIiIiIiIiIiIiIiIiIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkIyMjIyMjIyMjIyMjIiIiHh4eHR0dHR0dHR0dHBwcHBwcGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbHBwcHBwcHR0dHR0dHh4eHh4eHh4eHx8fHx8fICAgICAgISEhISEhISEhIiIiIiIiIiIiIiIiIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkIyMjIyMjIyMjIyMjIiIiIiIiHR0dHR0dHR0dHBwcHBwcGxsbGxsbGhoaGhoaGhoaGhoaGhoaGhoaGhoaGxsbGxsbGxsbGxsbHBwcHBwcHR0dHR0dHh4eHh4eHx8fHx8fHx8fICAgICAgISEhISEhISEhIiIiIiIiIiIiIiIiIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjJCQkJCQkJCQkJCQkIyMjIyMjIyMjIyMjIyMjIyMjIiIiIiIiIiIiIyMjIiIiISEhISEhISEhISEhISEhISEhIiIiIyMjIyMjJCQkJSUlJiYmJycnKCgoKSkpKysrLCwsLS0tLi4uLy8vMDAwMjIyMzMzNDQ0NDQ0NTU1NjY2NjY2NjY2NjY2NjY2NjY2NjY2NTU1NDQ0MzMzMjIyMTExMDAwLy8vLi4uLS0tLCwsKysrKioqKSkpKCgoJycnJiYmJSUlJCQkIyMjIiIiIiIiISEhICAgHx8fHx8fHh4eHh4eHR0dHR0dJCQkIiIiISEhISEhISEhISEhISEhIiIiIiIiIyMjJCQkJSUlJiYmJycnKCgoKSkpKioqKysrLS0tLi4uLy8vMTExMjIyMzMzNDQ0NjY2NjY2Nzc3ODg4ODg4OTk5OTk5OTk5ODg4ODg4Nzc3NjY2NTU1NDQ0MzMzMjIyMDAwLy8vLi4uLS0tLCwsKysrKioqKSkpJycnJiYmJSUlJCQkJCQkIyMjIiIiISEhICAgHx8fHx8fHh4eHh4eHh4eHR0dJCQkIyMjISEhISEhISEhISEhISEhIiIiIiIiIyMjJCQkJSUlJiYmJycnKCgoKioqKysrLCwsLi4uLy8vMDAwMjIyNDQ0NTU1NjY2ODg4OTk5Ojo6Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ojo6OTk5ODg4Nzc3NjY2NDQ0MzMzMjIyMDAwLy8vLi4uLCwsKysrKioqKSkpKCgoJycnJiYmJSUlJCQkIyMjIiIiISEhICAgHx8fHx8fHh4eHh4eHh4eHR0dJCQkIiIiIiIiISEhISEhISEhIiIiIiIiIyMjIyMjJCQkJSUlJiYmJycnKSkpKioqKysrLS0tLy8vMDAwMjIyNDQ0NTU1Nzc3OTk5Ozs7PDw8PT09Pj4+Pj4+Pz8/Pz8/Pj4+Pj4+PT09PDw8Ozs7OTk5ODg4NjY2NDQ0MzMzMTExMDAwLi4uLS0tLCwsKysrKSkpKCgoJycnJiYmJSUlJCQkIyMjIiIiISEhICAgICAgHx8fHh4eHh4eHh4eHR0dJCQkIiIiIiIiISEhISEhISEhIiIiIiIiIyMjJCQkJCQkJSUlJycnKCgoKSkpKysrLCwsLi4uMDAwMTExMzMzNTU1Nzc3Ojo6PDw8Pj4+Pz8/QUFBQkJCQkJCQ0NDQ0NDQkJCQkJCQUFBPz8/PT09PDw8Ojo6ODg4NjY2NDQ0MjIyMTExLy8vLi4uLCwsKysrKioqKCgoJycnJiYmJSUlJCQkIyMjIiIiISEhICAgICAgHx8fHh4eHh4eHR0dHR0dIyMjIiIiIiIiISEhISEhISEhIiIiIiIiIyMjJCQkJSUlJiYmJycnKCgoKioqKysrLS0tLy8vMTExMzMzNTU1Nzc3Ojo6PDw8Pz8/QUFBQ0NDRUVFRkZGR0dHSEhISEhIR0dHRkZGRUVFQ0NDQUFBPz8/PT09Ojo6ODg4NTU1MzMzMTExMDAwLi4uLS0tKysrKioqKSkpJycnJiYmJSUlJCQkIyMjIiIiISEhICAgICAgHx8fHh4eHh4eHR0dHR0dIyMjIiIiISEhISEhISEhISEhIiIiIiIiIyMjJCQkJSUlJiYmJycnKSkpKioqLCwsLi4uLy8vMjIyNDQ0NjY2OTk5PDw8QEBAQ0NDRkZGSUlJS0tLTU1NTk5OTk5OTk5OTk5OTExMS0tLSEhIRkZGQ0NDQEBAPT09Ojo6Nzc3NTU1MjIyMDAwLy8vLS0tLCwsKioqKSkpKCgoJiYmJSUlJCQkIyMjIiIiISEhICAgHx8fHx8fHh4eHh4eHR0dHR0dIyMjIiIiISEhISEhISEhISEhIiIiIiIiIyMjJCQkJSUlJiYmJycnKSkpKysrLCwsLi4uMDAwMzMzNTU1ODg4PDw8QEBARERESEhITExMT09PUlJSVFRUVlZWV1dXV1dXVlZWVFRUUlJST09PS0tLR0dHQ0NDQEBAPDw8OTk5NjY2NDQ0MTExLy8vLi4uLCwsKysrKSkpKCgoJycnJSUlJCQkIyMjIiIiISEhICAgHx8fHx8fHh4eHh4eHR0dHR0dIiIiIiIiISEhISEhISEhISEhIiIiIiIiIyMjJCQkJSUlJiYmKCgoKSkpKysrLS0tLy8vMTExNDQ0Nzc3Ojo6Pz8/Q0NDSEhITk5OU1NTWFhYW1tbXl5eYGBgYWFhYWFhYGBgXl5eW1tbV1dXUlJSTU1NSEhIQ0NDPz8/Ozs7Nzc3NDQ0MjIyMDAwLi4uLCwsKysrKSkpKCgoJycnJSUlJCQkIyMjIiIiISEhICAgHx8fHh4eHh4eHR0dHR0dHR0dISEhISEhISEhICAgICAgISEhISEhIiIiIyMjJCQkJSUlJiYmKCgoKSkpKysrLS0tMDAwMjIyNTU1OTk5PT09QkJCSEhITk5OVVVVXFxcYmJiZ2dna2trbW1tbm5ubm5ubW1tampqZmZmYWFhWlpaVFRUTU1NR0dHQUFBPT09OTk5NTU1MjIyMDAwLi4uLS0tKysrKioqKCgoJycnJSUlJCQkIyMjIiIiISEhICAgHx8fHh4eHh4eHR0dHR0dHR0dISEhICAgICAgICAgICAgISEhISEhIiIiIyMjJCQkJSUlJiYmKCgoKioqLCwsLi4uMDAwMzMzNjY2Ojo6Pz8/RUVFTU1NVVVVXV1dZmZmbm5udHR0eXl5fHx8fn5+fn5+fHx8eHh4c3NzbGxsZGRkXFxcU1NTS0tLREREPz8/Ojo6NjY2MzMzMDAwLi4uLS0tKysrKSkpKCgoJycnJSUlJCQkIyMjIiIiISEhICAgHx8fHh4eHR0dHR0dHR0dHBwcICAgICAgHx8fHx8fICAgICAgISEhIiIiIyMjJCQkJSUlJiYmKCgoKioqLCwsLi4uMTExNDQ0ODg4PDw8QkJCSUlJUlJSXFxcZ2dncXFxe3t7hISEioqKjo6OkJCQj4+PjY2NiYmJg4ODenp6cHBwZWVlWlpaUFBQSEhIQUFBPDw8Nzc3NDQ0MTExLy8vLS0tKysrKSkpKCgoJiYmJSUlJCQkIyMjIiIiISEhICAgHx8fHh4eHR0dHR0dHBwcHBwcHx8fHx8fHx8fHx8fHx8fICAgISEhISEhIiIiJCQkJSUlJiYmKCgoKioqLCwsLy8vMTExNTU1OTk5Pj4+RERETExMV1dXY2NjcHBwfX19ioqKlJSUnJycoaGho6Ojo6OjoaGhm5ubk5OTiIiIfHx8bm5uYWFhVVVVS0tLQ0NDPT09ODg4NDQ0MTExLy8vLS0tKysrKSkpKCgoJiYmJSUlJCQkIyMjISEhICAgHx8fHh4eHh4eHR0dHBwcHBwcHBwcHh4eHh4eHh4eHh4eHx8fHx8fICAgISEhIiIiIyMjJSUlJiYmKCgoKioqLCwsLy8vMjIyNTU1Ojo6Pz8/RkZGUFBQXFxcampqeXl5ioqKmZmZpaWlr6+vtbW1t7e3t7e3tLS0rq6upKSkl5eXiIiIeHh4aGhoWlpaTk5ORUVFPj4+OTk5NDQ0MTExLy8vLS0tKysrKSkpJycnJiYmJSUlIyMjIiIiISEhICAgHx8fHh4eHR0dHR0dHBwcHBwcGxsbHR0dHR0dHR0dHh4eHh4eHx8fICAgICAgISEhIyMjJCQkJiYmKCgoKioqLCwsLy8vMjIyNjY2Ojo6QEBASEhIU1NTYGBgcHBwgoKClZWVp6entbW1wMDAx8fHy8vLy8vLx8fHwMDAtbW1pqamk5OTgICAbm5uXl5eUVFRR0dHQEBAOTk5NTU1MTExLi4uLCwsKysrKSkpJycnJiYmJCQkIyMjIiIiISEhICAgHx8fHh4eHR0dHBwcHBwcGxsbGxsbHBwcHR0dHR0dHR0dHR0dHh4eHx8fICAgISEhIiIiJCQkJSUlJycnKSkpLCwsLy8vMjIyNjY2Ozs7QUFBSkpKVVVVZGRkdXV1ioqKn5+fs7OzxMTE0NDQ2NjY3Nzc3Nzc2NjY0NDQw8PDsrKynp6eiIiIdHR0YmJiVFRUSUlJQEBAOjo6NTU1MTExLi4uLCwsKioqKCgoJycnJSUlJCQkIyMjISEhICAgHx8fHh4eHR0dHR0dHBwcHBwcGxsbGxsbHBwcHBwcHBwcHBwcHR0dHh4eHx8fHx8fISEhIiIiIyMjJSUlJycnKSkpLCwsLy8vMjIyNjY2Ozs7QUFBSkpKV1dXZmZmeXl5j4+Pp6envLy8z8/P3Nzc5eXl6enp6enp5eXl3d3dz8/PvLy8pqamjo6OeHh4ZWVlVlZWSkpKQUFBOjo6NTU1MTExLi4uLCwsKioqKCgoJiYmJSUlJCQkIiIiISEhICAgHx8fHh4eHR0dHBwcHBwcGxsbGxsbGxsbGxsbGxsbGxsbHBwcHBwcHR0dHh4eHx8fICAgISEhIyMjJCQkJiYmKSkpKysrLi4uMjIyNTU1Ozs7QkJCS0tLWFhYaGhofHx8lJSUrKysw8PD19fX5eXl7+/v8/Pz8/Pz7+/v5ubm2NjYxMTErKysk5OTe3t7Z2dnV1dXS0tLQUFBOjo6NDQ0MDAwLi4uKysrKSkpKCgoJiYmJCQkIyMjIiIiISEhHx8fHh4eHR0dHR0dHBwcGxsbGxsbGhoaGhoaGhoaGhoaGxsbGxsbHBwcHR0dHh4eHx8fICAgISEhIiIiJCQkJiYmKCgoKioqLi4uMTExNTU1Ojo6QUFBS0tLWFhYaWlpfn5+lpaWr6+vyMjI3Nzc6+vr9fX1+vr6+vr69vb27Ozs3d3dycnJsLCwlpaWfX19aGhoV1dXS0tLQUFBOjo6NDQ0MDAwLS0tKysrKSkpJycnJSUlJCQkIyMjISEhICAgHx8fHh4eHR0dHBwcGxsbGxsbGhoaGhoaGhoaGRkZGhoaGhoaGxsbGxsbHBwcHR0dHh4eHx8fICAgIiIiIyMjJSUlJycnKioqLS0tMDAwNDQ0Ojo6QUFBS0tLWFhYaWlpfn5+l5eXsbGxysrK39/f7+/v+fn5/v7+/v7++vr68PDw4ODgy8vLsrKyl5eXfn5+aGhoV1dXSkpKQEBAOTk5MzMzLy8vLCwsKioqKCgoJiYmJSUlIyMjIiIiISEhICAgHh4eHR0dHR0dHBwcGxsbGxsbGhoaGhoaGRkZGRkZGRkZGRkZGhoaGxsbGxsbHBwcHR0dHh4eICAgISEhIyMjJCQkJiYmKSkpLCwsMDAwNDQ0OTk5QEBASkpKV1dXaGhofn5+l5eXsbGxysrK4ODg8PDw+vr6////////+/v78fHx4eHhzMzMsrKyl5eXfX19Z2dnVlZWSUlJQEBAODg4MjIyLy8vLCwsKioqKCgoJiYmJCQkIyMjIiIiICAgHx8fHh4eHR0dHBwcGxsbGxsbGhoaGhoaGRkZGRkZGBgYGBgYGRkZGRkZGhoaGxsbHBwcHR0dHh4eHx8fICAgIiIiJCQkJSUlKCgoKysrLy8vMzMzODg4Pz8/SEhIVVVVZmZmfHx8lZWVr6+vyMjI3t7e7u7u+Pj4/f39/f39+fn58PDw4ODgysrKsLCwlZWVe3t7ZmZmVVVVSEhIPj4+Nzc3MTExLi4uKysrKSkpJycnJSUlJCQkIiIiISEhICAgHx8fHR0dHBwcHBwcGxsbGhoaGhoaGRkZGRkZGRkZFxcXFxcXGBgYGBgYGRkZGhoaGxsbHBwcHR0dHh4eICAgISEhIyMjJSUlJycnKioqLS0tMTExNjY2PT09RkZGU1NTY2NjeHh4kZGRq6urxMTE2tra6urq9PT0+fn5+fn59PT06+vr3NzcxsbGrKyskZGReHh4Y2NjUlJSRkZGPT09NTU1MDAwLS0tKioqKCgoJiYmJCQkIyMjIiIiICAgHx8fHh4eHR0dHBwcGxsbGxsbGhoaGhoaGRkZGRkZGRkZFhYWFxcXFxcXGBgYGBgYGRkZGhoaGxsbHBwcHR0dHx8fICAgIiIiJCQkJiYmKSkpLCwsMDAwNTU1Ozs7Q0NDT09PX19fc3Nzi4uLpKSkvb290tLS4eHh6+vr8PDw8PDw7Ozs4+Pj1NTUv7+/pqami4uLc3NzX19fT09PQ0NDOjo6NDQ0Ly8vLCwsKSkpJycnJSUlJCQkIiIiISEhICAgHx8fHR0dHR0dHBwcGxsbGxsbGhoaGhoaGRkZGRkZGRkZFhYWFhYWFxcXFxcXGBgYGBgYGRkZGhoaGxsbHBwcHh4eHx8fISEhIyMjJSUlJycnKioqLi4uMjIyODg4QEBAS0tLWlpabW1tg4ODmpqasrKyxcXF1NTU3d3d4uLi4uLi3t7e1tbWx8fHtLS0nJycg4ODbGxsWlpaS0tLQEBAODg4MjIyLi4uKioqKCgoJiYmJCQkIyMjIiIiICAgHx8fHh4eHR0dHBwcHBwcGxsbGhoaGhoaGhoaGRkZGRkZGRkZFRUVFhYWFhYWFhYWFxcXGBgYGBgYGRkZGhoaHBwcHR0dHh4eICAgIiIiJCQkJiYmKSkpLCwsMDAwNTU1PDw8RkZGU1NTZGRkeHh4jY2NoqKitLS0wcHBysrKzs7Ozs7Oy8vLw8PDtra2pKSkj4+PeXl5ZGRkU1NTRkZGPT09NTU1MDAwLCwsKSkpJycnJSUlIyMjIiIiISEhICAgHx8fHh4eHR0dHBwcHBwcGxsbGxsbGhoaGhoaGhoaGRkZGRkZFRUVFRUVFRUVFhYWFhYWFxcXGBgYGRkZGhoaGxsbHBwcHR0dHx8fICAgIiIiJCQkJycnKioqLi4uMjIyODg4QUFBTExMWlpaa2trfX19j4+Pnp6eqampsbGxtbW1tbW1srKyq6uroKCgkZGRf39/bGxsW1tbTU1NQUFBOTk5MjIyLi4uKioqKCgoJiYmJCQkIyMjIiIiISEhICAgHx8fHh4eHR0dHBwcHBwcGxsbGxsbGxsbGhoaGhoaGhoaGhoaFBQUFBQUFRUVFRUVFhYWFhYWFxcXGBgYGRkZGhoaGxsbHBwcHh4eHx8fISEhIyMjJSUlKCgoKysrLy8vNDQ0Ozs7RERET09PXV1da2trenp6hoaGj4+PlZWVmJiYmZmZl5eXkZGRiIiIfHx8bW1tXl5eUFBQRUVFPDw8NTU1Ly8vKysrKSkpJiYmJSUlIyMjIiIiISEhICAgHx8fHh4eHh4eHR0dHR0dHBwcHBwcHBwcGxsbGxsbGxsbGxsbGxsbExMTFBQUFBQUFBQUFRUVFhYWFhYWFxcXGBgYGRkZGhoaGxsbHR0dHh4eICAgISEhIyMjJiYmKSkpLCwsMDAwNjY2PDw8RUVFT09PWlpaZWVlbm5udXV1enp6fX19fX19e3t7d3d3cXFxZ2dnXFxcUVFRR0dHPj4+NjY2MTExLCwsKSkpJycnJSUlJCQkIiIiIiIiISEhICAgHx8fHx8fHh4eHh4eHR0dHR0dHR0dHR0dHBwcHBwcHBwcHBwcGxsbExMTExMTExMTFBQUFBQUFRUVFhYWFhYWFxcXGBgYGRkZGhoaHBwcHR0dHh4eICAgIiIiJCQkJiYmKSkpLS0tMTExNjY2PDw8RERES0tLU1NTWlpaX19fYmJiZGRkZWVlY2NjYGBgXFxcVVVVTU1NRUVFPj4+Nzc3MjIyLS0tKioqJycnJSUlJCQkIyMjIiIiISEhISEhICAgICAgHx8fHx8fHx8fHh4eHh4eHh4eHh4eHR0dHR0dHR0dHR0dHR0dEhISEhISExMTExMTFBQUFBQUFRUVFhYWFxcXFxcXGBgYGRkZGhoaHBwcHR0dHh4eICAgIiIiJCQkJiYmKSkpLCwsMDAwNTU1Ojo6Pz8/RUVFSUlJTU1NT09PUVFRUVFRUFBQTk5OS0tLRkZGQUFBPDw8NjY2MTExLS0tKioqJycnJSUlJCQkIiIiIiIiISEhISEhISEhICAgICAgICAgICAgHx8fHx8fHx8fHx8fHh4eHh4eHh4eHh4eHh4eHR0dEREREhISEhISExMTExMTFBQUFBQUFRUVFhYWFxcXGBgYGRkZGRkZGxsbHBwcHR0dHh4eICAgIiIiJCQkJiYmKSkpLCwsLy8vMjIyNjY2Ojo6PT09QEBAQkJCQ0NDQ0NDQkJCQEBAPj4+Ozs7ODg4NDQ0MDAwLCwsKSkpJycnJSUlIyMjIiIiISEhISEhISEhISEhICAgICAgICAgICAgICAgICAgICAgICAgHx8fHx8fHx8fHx8fHx8fHh4eHh4eEREREREREREREhISEhISExMTFBQUFBQUFRUVFhYWFxcXGBgYGRkZGhoaGxsbHBwcHR0dHx8fICAgIiIiJCQkJiYmKCgoKioqLS0tLy8vMjIyNDQ0NjY2Nzc3ODg4ODg4ODg4Nzc3NTU1MzMzMDAwLi4uKysrKCgoJiYmJCQkIyMjISEhISEhICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgHx8fHx8fHx8fHx8fEBAQEBAQEREREREREhISEhISExMTFBQUFBQUFRUVFhYWFxcXGBgYGRkZGhoaGxsbHBwcHh4eHx8fICAgIiIiIyMjJSUlJycnKCgoKioqLCwsLS0tLy8vMDAwMDAwMTExMDAwLy8vLi4uLS0tKysrKSkpJycnJSUlIyMjIiIiISEhICAgHx8fHx8fHx8fHx8fHx8fICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgHx8fHx8fHx8fEBAQEBAQEBAQEREREREREhISExMTExMTFBQUFRUVFRUVFhYWFxcXGBgYGRkZGhoaHBwcHR0dHh4eHx8fISEhIiIiIyMjJCQkJSUlJiYmKCgoKSkpKSkpKioqKioqKysrKioqKSkpKSkpKCgoJiYmJSUlIyMjIiIiISEhICAgHx8fHh4eHh4eHh4eHh4eHh4eHx8fHx8fICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgHx8fHx8fHx8fDw8PDw8PEBAQEBAQEREREREREhISExMTExMTFBQUFRUVFhYWFxcXGBgYGRkZGhoaGxsbHR0dHh4eHx8fICAgISEhIiIiIyMjIyMjJCQkJCQkJSUlJSUlJSUlJiYmJiYmJSUlJSUlJCQkJCQkIyMjIiIiISEhHx8fHx8fHh4eHR0dHR0dHR0dHR0dHR0dHh4eHh4eHx8fHx8fICAgICAgICAgICAgICAgICAgICAgICAgHx8fHx8fHx8fHx8fHx8fDw8PDw8PEBAQEBAQEBAQEREREhISEhISExMTFBQUFRUVFhYWFxcXGBgYGRkZGhoaHBwcHR0dHh4eHx8fICAgISEhISEhIiIiIiIiIiIiIiIiIiIiIiIiIiIiIyMjIiIiIiIiISEhISEhICAgICAgHx8fHh4eHR0dHR0dHBwcHBwcHBwcGxsbHBwcHBwcHR0dHh4eHh4eHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fDw8PDw8PDw8PEBAQEBAQEREREREREhISExMTFBQUFBQUFhYWFxcXGBgYGRkZGxsbHBwcHR0dHh4eHx8fICAgISEhISEhIiIiISEhISEhISEhISEhICAgICAgICAgICAgHx8fHx8fHh4eHh4eHR0dHR0dHBwcHBwcGxsbGxsbGxsbGhoaGxsbGxsbGxsbHBwcHR0dHh4eHh4eHh4eHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHh4eHh4eDw8PDw8PDw8PEBAQEBAQEREREREREhISExMTFBQUFBQUFhYWFxcXGBgYGhoaGxsbHBwcHh4eHx8fICAgICAgISEhISEhISEhISEhICAgICAgHx8fHx8fHh4eHh4eHh4eHR0dHR0dHR0dHBwcHBwcHBwcGxsbGxsbGhoaGhoaGhoaGhoaGhoaGhoaGxsbHBwcHBwcHR0dHR0dHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eDw8PDw8PDw8PEBAQEBAQEREREREREhISExMTFBQUFRUVFhYWFxcXGBgYGhoaGxsbHBwcHR0dHh4eHx8fICAgICAgISEhICAgICAgHx8fHx8fHh4eHh4eHR0dHR0dHR0dHBwcHBwcHBwcGxsbGxsbGxsbGhoaGhoaGhoaGRkZGRkZGRkZGRkZGhoaGhoaGxsbHBwcHBwcHR0dHR0dHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHR0dDw8PEBAQEBAQEBAQEREREREREhISEhISExMTFBQUFRUVFhYWFxcXGBgYGhoaGxsbHBwcHR0dHh4eHh4eHx8fHx8fHx8fHx8fHx8fHh4eHh4eHR0dHBwcHBwcHBwcHBwcGxsbGxsbGxsbGxsbGxsbGhoaGhoaGhoaGRkZGRkZGRkZGRkZGRkZGRkZGhoaGxsbGxsbHBwcHBwcHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dEBAQEBAQEREREREREREREhISEhISExMTFBQUFBQUFRUVFhYWFxcXGBgYGRkZGhoaGxsbHBwcHR0dHR0dHh4eHh4eHh4eHR0dHR0dHR0dHBwcHBwcHBwcGxsbGxsbGxsbGxsbGxsbGxsbGxsbGhoaGhoaGhoaGhoaGRkZGRkZGRkZGRkZGRkZGRkZGhoaGhoaGxsbGxsbHBwcHBwcHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dEREREREREREREhISEhISExMTExMTFBQUFBQUFRUVFhYWFhYWFxcXGBgYGRkZGhoaGhoaGxsbGxsbHBwcHBwcHBwcHBwcHBwcHBwcGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGhoaGhoaGhoaGhoaGhoaGRkZGRkZGRkZGRkZGRkZGhoaGhoaGxsbGxsbHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcEhISEhISEhISExMTExMTFBQUFBQUFBQUFRUVFhYWFhYWFxcXFxcXGBgYGRkZGRkZGhoaGhoaGhoaGxsbGxsbGxsbGxsbGxsbGhoaGhoaGhoaGhoaGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGhoaGhoaGhoaGhoaGhoaGhoaGhoaGhoaGhoaGxsbGxsbGxsbGxsbHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcExMTExMTFBQUFBQUFBQUFRUVFRUVFRUVFhYWFhYWFxcXFxcXGBgYGBgYGBgYGRkZGRkZGRkZGRkZGhoaGhoaGhoaGhoaGhoaGRkZGhoaGhoaGhoaGhoaGxsbGxsbGxsbGxsbHBwcGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGhoaGhoaGhoaGhoaGhoaGxsbGxsbGxsbGxsbGxsbGxsbGxsbHBwcHBwcHBwcHBwcHBwcHBwcHBwcGxsbGxsbFBQUFBQUFRUVFRUVFRUVFhYWFhYWFhYWFxcXFxcXFxcXGBgYGBgYGBgYGBgYGBgYGBgYGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGhoaGhoaGxsbGxsbHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbFRUVFhYWFhYWFhYWFhYWFxcXFxcXFxcXGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGRkZGRkZGhoaGxsbHBwcHBwcHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHBwcHBwcHBwcHBwcHBwcGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbFhYWFxcXFxcXFxcXGBgYGBgYGBgYGBgYGBgYGRkZGRkZGRkZGRkZGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGRkZGRkZGhoaGxsbHBwcHR0dHR0dHR0dHh4eHh4eHh4eHh4eHR0dHR0dHR0dHR0dHR0dHR0dHBwcHBwcHBwcGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbFxcXGBgYGBgYGBgYGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGBgYGBgYGBgYGBgYFxcXFxcXFxcXFxcXFxcXFxcXGBgYGBgYGRkZGhoaGxsbHBwcHR0dHR0dHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHR0dHR0dHR0dHBwcHBwcHBwcGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGhoaGhoaGhoaGhoaGBgYGRkZGRkZGRkZGhoaGhoaGhoaGhoaGhoaGhoaGhoaGhoaGRkZGRkZGBgYGBgYGBgYFxcXFxcXFxcXFxcXFxcXFxcXFxcXGBgYGBgYGRkZGhoaGxsbHBwcHR0dHh4eHh4eHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHh4eHh4eHh4eHh4eHR0dHR0dHR0dHBwcHBwcHBwcGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGhoaGhoaGhoaGhoaGhoaGRkZGhoaGhoaGhoaGhoaGxsbGxsbGxsbGxsbGxsbGhoaGhoaGhoaGRkZGRkZGBgYGBgYFxcXFxcXFxcXFxcXFxcXFxcXFxcXGBgYGBgYGRkZGhoaGxsbHR0dHh4eHh4eHx8fHx8fHx8fHx8fICAgHx8fHx8fHx8fHx8fHx8fHx8fHx8fHh4eHh4eHh4eHR0dHR0dHR0dHBwcHBwcHBwcGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGhoaGhoaGhoaGhoaGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGhoaGRkZGRkZGBgYGBgYFxcXFxcXFxcXFxcXFxcXFxcXFxcXGBgYGRkZGhoaGxsbHBwcHR0dHh4eHx8fHx8fICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgHx8fHx8fHx8fHh4eHh4eHh4eHR0dHR0dHBwcHBwcHBwcHBwcGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGhoaGxsbGxsbHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcGxsbGhoaGhoaGRkZGRkZGBgYGBgYFxcXFxcXFxcXFxcXFxcXGBgYGBgYGRkZGhoaGxsbHR0dHh4eHx8fHx8fICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgHx8fHx8fHx8fHh4eHh4eHh4eHR0dHR0dHR0dHBwcHBwcHBwcHBwcGxsbGxsbGxsbGxsbGxsbGxsbHBwcHBwcHBwcHBwcHR0dHR0dHR0dHR0dHR0dHBwcHBwcGxsbGxsbGhoaGhoaGRkZGBgYGBgYGBgYGBgYFxcXGBgYGBgYGBgYGRkZGhoaGxsbHBwcHR0dHh4eHx8fICAgICAgISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhICAgICAgICAgICAgHx8fHx8fHx8fHh4eHh4eHh4eHR0dHR0dHR0dHR0dHBwcHBwcHBwcHBwcGxsbGxsbGxsbHBwcHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHBwcHBwcGxsbGxsbGhoaGRkZGRkZGBgYGBgYGBgYGBgYGBgYGBgYGRkZGRkZGhoaHBwcHR0dHh4eHx8fICAgICAgISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhICAgICAgICAgHx8fHx8fHx8fHh4eHh4eHh4eHh4eHR0dHR0dHR0dHR0dHBwcHBwcHBwcHBwcHR0dHR0dHR0dHh4eHh4eHh4eHh4eHh4eHh4eHR0dHR0dHBwcHBwcGxsbGxsbGhoaGRkZGRkZGRkZGRkZGRkZGRkZGRkZGhoaGhoaGxsbHBwcHh4eHx8fICAgICAgISEhISEhISEhIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiISEhISEhISEhISEhISEhISEhICAgICAgICAgICAgHx8fHx8fHx8fHh4eHh4eHh4eHh4eHR0dHR0dHR0dHR0dHBwcHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHR0dHR0dHBwcHBwcGxsbGxsbGhoaGhoaGhoaGRkZGRkZGhoaGhoaGxsbGxsbHBwcHR0dHh4eHx8fICAgISEhISEhISEhIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiISEhISEhISEhISEhISEhICAgICAgICAgICAgHx8fHx8fHx8fHx8fHh4eHh4eHh4eHh4eHR0dHR0dHh4eHh4eHh4eHx8fHx8fHx8fHx8fHx8fHx8fHh4eHh4eHh4eHR0dHR0dHBwcHBwcGxsbGxsbGxsbGhoaGhoaGxsbGxsbHBwcHBwcHR0dHh4eHx8fICAgISEhISEhIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiISEhISEhISEhISEhISEhICAgICAgICAgICAgHx8fHx8fHx8fHx8fHh4eHh4eHh4eHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHh4eHh4eHh4eHR0dHR0dHBwcHBwcHBwcHBwcGxsbGxsbHBwcHBwcHR0dHR0dHh4eHx8fICAgISEhISEhIiIiIiIiIiIiIiIiIiIiIiIiIyMjIyMjIyMjIyMjIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiISEhISEhISEhISEhISEhICAgICAgICAgICAgHx8fHx8fHx8fHx8fHh4eHx8fHx8fHx8fHx8fICAgICAgICAgICAgHx8fHx8fHx8fHx8fHh4eHh4eHh4eHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHh4eHh4eHx8fICAgISEhISEhIiIiIiIiIiIiIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIiIiIiIiIiIiIiIiIiIiIiIiIiIiISEhISEhISEhISEhISEhICAgICAgICAgICAgICAgHx8fHx8fHx8fICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgHx8fHx8fHx8fHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHx8fHx8fICAgISEhISEhIiIiIiIiIiIiIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiISEhISEhISEhISEhISEhICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fICAgICAgISEhISEhIiIiIiIiIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIiIiIiIiIiIiIiIiIiIiIiIiIiIiISEhISEhISEhISEhISEhICAgICAgICAgICAgICAgISEhISEhISEhISEhISEhISEhISEhICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgISEhISEhISEhIiIiIiIiIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIiIiIiIiIiIiIiIiIiIiIiIiIiIiISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhICAgICAgICAgICAgISEhISEhISEhISEhIiIiIiIiIiIiIyMjIyMjIyMjIyMjIyMjIyMjJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIiIiIiIiIiIiIiIiIiIiIiIiISEhISEhISEhISEhISEhISEhIiIiIiIiIyMjJCQkJSUlJiYmJycnKCgoKioqKysrLS0tLi4uMDAwMTExMzMzNDQ0NjY2NjY2Nzc3ODg4ODg4ODg4Nzc3Nzc3NjY2NjY2NTU1NDQ0NDQ0MzMzMzMzMjIyMTExMTExMDAwMDAwLy8vLi4uLi4uLS0tLCwsKysrKioqKioqKSkpKCgoJycnJycnJiYmJSUlJSUlJCQkJCQkIyMjIyMjIyMjIyMjIyMjIyMjJCQkJSUlISEhISEhISEhIiIiIyMjIyMjJCQkJSUlJiYmJycnKSkpKioqLCwsLS0tLy8vMTExMzMzNTU1NjY2ODg4OTk5Ojo6Ojo6Ojo6Ojo6Ojo6OTk5ODg4Nzc3NjY2NTU1NDQ0NDQ0MzMzMjIyMjIyMTExMDAwMDAwLy8vLi4uLi4uLS0tLCwsKysrKysrKioqKSkpKCgoJycnJycnJiYmJSUlJSUlJCQkJCQkIyMjIyMjIiIiIiIiIyMjIyMjJCQkJCQkISEhISEhISEhIiIiIyMjIyMjJCQkJSUlJiYmKCgoKSkpKysrLCwsLi4uMDAwMjIyNDQ0NjY2OTk5Ozs7PDw8PT09Pj4+Pj4+PT09PDw8Ozs7Ojo6OTk5Nzc3NjY2NTU1NDQ0MzMzMzMzMjIyMTExMTExMDAwLy8vLy8vLi4uLS0tLCwsKysrKysrKioqKSkpKCgoJycnJycnJiYmJSUlJSUlJCQkJCQkIyMjIyMjIiIiIiIiIiIiIyMjIyMjIyMjISEhISEhISEhIiIiIyMjIyMjJCQkJSUlJiYmKCgoKSkpKysrLS0tLy8vMTExMzMzNjY2OTk5Ozs7Pj4+QEBAQUFBQkJCQkJCQUFBQEBAPz8/PT09Ozs7OTk5Nzc3NjY2NTU1NDQ0MzMzMjIyMTExMTExMDAwLy8vLy8vLi4uLS0tLCwsLCwsKysrKioqKSkpKCgoJycnJycnJiYmJSUlJSUlJCQkIyMjIyMjIiIiIiIiIiIiIiIiIiIiIiIiIyMjICAgISEhISEhIiIiIiIiIyMjJCQkJSUlJiYmKCgoKSkpKysrLS0tLy8vMjIyNTU1ODg4Ozs7Pz8/QkJCRERERkZGR0dHR0dHR0dHRUVFQ0NDQEBAPT09Ozs7OTk5Nzc3NTU1NDQ0MzMzMjIyMTExMTExMDAwLy8vLy8vLi4uLS0tLCwsKysrKysrKioqKSkpKCgoJycnJiYmJiYmJSUlJSUlJCQkIyMjIyMjIiIiIiIiIiIiISEhIiIiIiIiIiIiICAgISEhISEhIiIiIiIiIyMjJCQkJSUlJiYmKCgoKSkpKysrLS0tMDAwMzMzNjY2Ojo6Pj4+Q0NDR0dHSkpKTExMTk5OTk5OTU1NS0tLSEhIREREQEBAPT09Ojo6ODg4NjY2NTU1MzMzMjIyMTExMTExMDAwLy8vLy8vLi4uLS0tLCwsKysrKysrKioqKSkpKCgoJycnJiYmJiYmJSUlJCQkJCQkIyMjIiIiIiIiIiIiISEhISEhISEhISEhISEhICAgICAgISEhIiIiIiIiIyMjJCQkJSUlJiYmKCgoKSkpKysrLi4uMDAwNDQ0ODg4PDw8QUFBRkZGTExMUFBQU1NTVVVVVlZWVFRUUlJSTk5OSUlJREREQEBAPDw8OTk5Nzc3NTU1MzMzMjIyMTExMTExMDAwLy8vLi4uLi4uLS0tLCwsKysrKioqKioqKSkpKCgoJycnJiYmJiYmJSUlJCQkJCQkIyMjIiIiIiIiISEhISEhICAgICAgICAgICAgICAgICAgISEhISEhIiIiIyMjJCQkJSUlJiYmJycnKSkpKysrLi4uMTExNDQ0OTk5Pj4+RERESkpKUFBQVlZWWlpaXV1dXl5eXFxcWVlZVFRUTk5OSEhIQ0NDPj4+Ojo6Nzc3NTU1NDQ0MjIyMTExMDAwMDAwLy8vLi4uLi4uLS0tLCwsKysrKioqKSkpKSkpKCgoJycnJiYmJSUlJSUlJCQkIyMjIyMjIiIiISEhISEhICAgICAgICAgICAgHx8fHx8fICAgICAgISEhIiIiIiIiIyMjJCQkJiYmJycnKSkpKysrLi4uMTExNTU1OTk5Pz8/RkZGTk5OVVVVXFxcYWFhZWVlZmZmZWVlYWFhW1tbVFRUTExMRUVFPz8/Ozs7ODg4NTU1NDQ0MjIyMTExMDAwLy8vLy8vLi4uLS0tLS0tLCwsKysrKioqKSkpKCgoJycnJycnJiYmJSUlJCQkJCQkIyMjIiIiISEhISEhICAgICAgICAgHx8fHx8fHh4eHx8fHx8fICAgISEhISEhIiIiIyMjJCQkJSUlJycnKSkpKysrLS0tMTExNTU1Ojo6QEBASEhIUFBQWVlZYGBgZ2dna2trbW1tbGxsaGhoYWFhWVlZUFBQSEhIQUFBPDw8ODg4NTU1MzMzMjIyMTExMDAwLy8vLi4uLi4uLS0tLCwsKysrKysrKioqKSkpKCgoJycnJiYmJiYmJSUlJCQkIyMjIyMjIiIiISEhICAgICAgHx8fHx8fHh4eHh4eHh4eHx8fHx8fICAgICAgISEhIiIiIyMjJCQkJSUlJiYmKCgoKioqLS0tMDAwNDQ0OTk5QEBASEhIUVFRWlpaY2Nja2trcHBwcnJycXFxbW1tZmZmXV1dVFRUSkpKQkJCPDw8ODg4NTU1MzMzMjIyMDAwLy8vLy8vLi4uLS0tLS0tLCwsKysrKioqKSkpKSkpKCgoJycnJiYmJSUlJSUlJCQkIyMjIiIiISEhISEhICAgHx8fHx8fHh4eHh4eHR0dHR0dHh4eHx8fHx8fICAgISEhISEhIiIiIyMjJCQkJiYmKCgoKioqLCwsLy8vMzMzODg4Pz8/R0dHUFBQWlpaZGRkbGxscnJydXV1dHR0cHBwaWlpYGBgVVVVS0tLQ0NDPDw8ODg4NTU1MzMzMTExMDAwLy8vLi4uLS0tLS0tLCwsKysrKysrKioqKSkpKCgoJycnJiYmJiYmJSUlJCQkIyMjIiIiIiIiISEhICAgHx8fHx8fHh4eHh4eHR0dHR0dHR0dHh4eHh4eHx8fHx8fICAgISEhIiIiIyMjJCQkJSUlJycnKSkpKysrLi4uMjIyNzc3PT09RUVFTk5OWFhYYmJia2trcXFxdHR0dHR0cHBwaWlpYGBgVVVVS0tLQ0NDPDw8Nzc3NDQ0MjIyMTExLy8vLi4uLi4uLS0tLCwsLCwsKysrKioqKSkpKCgoKCgoJycnJiYmJSUlJCQkJCQkIyMjIiIiISEhICAgICAgHx8fHh4eHh4eHR0dHR0dHBwcHBwcHR0dHh4eHh4eHx8fICAgICAgISEhIiIiIyMjJSUlJiYmKCgoKioqLS0tMDAwNDQ0Ojo6QUFBSkpKVFRUXV1dZmZmbGxscHBwcHBwbW1tZmZmXl5eU1NTSkpKQUFBOzs7Nzc3NDQ0MTExMDAwLy8vLi4uLS0tLCwsLCwsKysrKioqKioqKSkpKCgoJycnJiYmJSUlJSUlJCQkIyMjIiIiISEhICAgICAgHx8fHh4eHh4eHR0dHR0dHBwcHBwcHBwcHR0dHR0dHh4eHx8fHx8fICAgISEhIiIiIyMjJCQkJSUlJycnKSkpKysrLi4uMjIyNzc3Pj4+RUVFTk5OV1dXX19fZWVlaWlpaWlpZmZmYWFhWVlZUFBQR0dHPz8/OTk5NTU1MjIyMDAwLy8vLi4uLS0tLCwsLCwsKysrKioqKioqKSkpKCgoJycnJycnJiYmJSUlJCQkIyMjIiIiIiIiISEhICAgHx8fHx8fHh4eHR0dHR0dHBwcHBwcGxsbGxsbHR0dHR0dHh4eHh4eHx8fHx8fICAgISEhIiIiIyMjJCQkJiYmKCgoKioqLCwsMDAwNDQ0OTk5QEBAR0dHT09PVlZWW1tbX19fYGBgXl5eWVlZUlJSS0tLQ0NDPDw8Nzc3NDQ0MTExLy8vLi4uLS0tLCwsLCwsKysrKioqKioqKSkpKCgoKCgoJycnJiYmJSUlJCQkIyMjIyMjIiIiISEhICAgHx8fHx8fHh4eHh4eHR0dHBwcHBwcGxsbGxsbGhoaHBwcHR0dHR0dHh4eHh4eHx8fICAgICAgISEhIiIiIyMjJSUlJiYmKCgoKioqLS0tMTExNTU1Ojo6QEBARkZGTExMUVFRVFRUVVVVU1NTUFBQS0tLRUVFPj4+OTk5NTU1MjIyMDAwLi4uLS0tLCwsKysrKysrKioqKioqKSkpKCgoKCgoJycnJiYmJSUlJCQkJCQkIyMjIiIiISEhICAgICAgHx8fHh4eHh4eHR0dHBwcHBwcGxsbGhoaGhoaGRkZHBwcHBwcHR0dHR0dHh4eHh4eHx8fICAgISEhIiIiIyMjJCQkJSUlJycnKSkpKysrLi4uMTExNTU1Ojo6Pj4+Q0NDR0dHSUlJSkpKSUlJR0dHQ0NDPz8/Ojo6NjY2MzMzMDAwLi4uLS0tLCwsKysrKysrKioqKSkpKSkpKCgoJycnJycnJiYmJSUlJSUlJCQkIyMjIiIiISEhISEhICAgHx8fHh4eHh4eHR0dHR0dHBwcGxsbGhoaGhoaGRkZGRkZGxsbGxsbHBwcHBwcHR0dHh4eHh4eHx8fICAgISEhIiIiIyMjJCQkJiYmJycnKSkpKysrLi4uMTExNDQ0Nzc3Ozs7Pj4+QEBAQEBAQEBAPj4+PDw8OTk5NjY2MzMzMDAwLi4uLS0tLCwsKysrKioqKioqKSkpKCgoKCgoJycnJycnJiYmJSUlJSUlJCQkIyMjIiIiISEhISEhICAgHx8fHx8fHh4eHR0dHR0dHBwcGxsbGhoaGhoaGRkZGBgYGBgYGhoaGxsbGxsbHBwcHBwcHR0dHh4eHh4eHx8fICAgISEhIiIiIyMjJCQkJiYmJycnKSkpKysrLS0tLy8vMjIyNDQ0NjY2ODg4OTk5OTk5ODg4NjY2NDQ0MjIyMDAwLi4uLS0tLCwsKysrKioqKSkpKSkpKCgoKCgoJycnJiYmJiYmJSUlJCQkJCQkIyMjIiIiIiIiISEhICAgHx8fHx8fHh4eHR0dHBwcHBwcGxsbGhoaGhoaGRkZGBgYGBgYFxcXGhoaGhoaGxsbGxsbHBwcHBwcHR0dHh4eHh4eHx8fICAgISEhIiIiIyMjJCQkJSUlJycnKCgoKioqLCwsLi4uLy8vMTExMjIyMzMzMzMzMjIyMTExMDAwLy8vLS0tLCwsKysrKioqKioqKSkpKCgoKCgoJycnJycnJiYmJiYmJSUlJCQkJCQkIyMjIiIiIiIiISEhICAgHx8fHx8fHh4eHR0dHR0dHBwcGxsbGhoaGhoaGRkZGBgYFxcXFxcXFhYWGRkZGRkZGhoaGhoaGxsbHBwcHBwcHR0dHh4eHh4eHx8fICAgISEhIiIiIyMjJCQkJSUlJiYmKCgoKSkpKioqLCwsLS0tLi4uLi4uLi4uLi4uLi4uLS0tLCwsKysrKioqKSkpKSkpKCgoKCgoJycnJycnJiYmJiYmJSUlJSUlJCQkIyMjIyMjIiIiISEhISEhICAgHx8fHx8fHh4eHR0dHR0dHBwcGxsbGhoaGhoaGRkZGBgYFxcXFxcXFhYWFhYWGBgYGRkZGRkZGhoaGhoaGxsbHBwcHBwcHR0dHh4eHh4eHx8fICAgISEhIiIiIyMjJCQkJSUlJiYmJycnKCgoKSkpKioqKysrKysrKysrKysrKysrKioqKioqKSkpKSkpKCgoKCgoJycnJycnJiYmJiYmJSUlJSUlJCQkJCQkIyMjIiIiIiIiISEhISEhICAgHx8fHx8fHh4eHR0dHR0dHBwcGxsbGhoaGhoaGRkZGBgYGBgYFxcXFhYWFhYWFRUVGBgYGBgYGRkZGRkZGhoaGhoaGxsbHBwcHBwcHR0dHh4eHh4eHx8fICAgISEhISEhIiIiIyMjJCQkJSUlJiYmJycnJycnKCgoKCgoKSkpKSkpKCgoKCgoKCgoJycnJycnJycnJiYmJiYmJSUlJSUlJSUlJCQkJCQkIyMjIyMjIiIiIiIiISEhICAgICAgHx8fHx8fHh4eHR0dHR0dHBwcGxsbGhoaGhoaGRkZGBgYGBgYFxcXFhYWFhYWFRUVFRUVFxcXGBgYGBgYGBgYGRkZGhoaGhoaGxsbGxsbHBwcHR0dHR0dHh4eHx8fICAgICAgISEhIiIiIyMjIyMjJCQkJSUlJSUlJiYmJiYmJiYmJycnJiYmJiYmJiYmJiYmJSUlJSUlJSUlJSUlJCQkJCQkJCQkIyMjIyMjIiIiIiIiISEhISEhICAgICAgHx8fHh4eHh4eHR0dHBwcHBwcGxsbGhoaGhoaGRkZGBgYGBgYFxcXFxcXFhYWFRUVFRUVFBQUFxcXFxcXFxcXGBgYGBgYGRkZGRkZGhoaGxsbGxsbHBwcHR0dHR0dHh4eHh4eHx8fICAgISEhISEhIiIiIiIiIyMjJCQkJCQkJCQkJSUlJSUlJSUlJSUlJSUlJSUlJCQkJCQkJCQkIyMjIyMjIyMjIiIiIiIiIiIiISEhISEhICAgICAgHx8fHx8fHh4eHh4eHR0dHBwcHBwcGxsbGhoaGhoaGRkZGRkZGBgYFxcXFxcXFhYWFRUVFRUVFBQUFBQUFhYWFhYWFxcXFxcXGBgYGBgYGRkZGRkZGhoaGhoaGxsbHBwcHBwcHR0dHR0dHh4eHx8fHx8fICAgISEhISEhIiIiIiIiIiIiIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIiIiIiIiIiIiISEhISEhISEhICAgICAgHx8fHx8fHh4eHh4eHR0dHR0dHBwcHBwcGxsbGhoaGhoaGRkZGBgYGBgYFxcXFxcXFhYWFRUVFRUVFBQUFBQUExMTFRUVFhYWFhYWFhYWFxcXFxcXGBgYGBgYGRkZGhoaGhoaGxsbGxsbHBwcHBwcHR0dHh4eHh4eHx8fHx8fICAgICAgISEhISEhISEhIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiISEhISEhISEhISEhICAgICAgICAgHx8fHx8fHh4eHh4eHR0dHR0dHBwcHBwcGxsbGxsbGhoaGhoaGRkZGBgYGBgYFxcXFxcXFhYWFRUVFRUVFBQUFBQUExMTExMTFRUVFRUVFRUVFhYWFhYWFxcXFxcXGBgYGBgYGRkZGRkZGhoaGhoaGxsbHBwcHBwcHR0dHR0dHh4eHh4eHx8fHx8fHx8fICAgICAgICAgICAgISEhISEhISEhISEhICAgICAgICAgICAgICAgICAgHx8fHx8fHx8fHh4eHh4eHR0dHR0dHR0dHBwcHBwcGxsbGxsbGhoaGRkZGRkZGBgYGBgYFxcXFxcXFhYWFRUVFRUVFBQUFBQUExMTExMTEhISFBQUFBQUFRUVFRUVFRUVFhYWFhYWFxcXFxcXGBgYGRkZGRkZGhoaGhoaGxsbGxsbHBwcHBwcHR0dHR0dHR0dHh4eHh4eHh4eHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHh4eHh4eHh4eHR0dHR0dHR0dHBwcHBwcGxsbGxsbGhoaGhoaGRkZGRkZGBgYGBgYFxcXFxcXFhYWFRUVFRUVFBQUFBQUExMTExMTEhISEhISExMTFBQUFBQUFBQUFRUVFRUVFhYWFhYWFxcXFxcXGBgYGBgYGRkZGRkZGhoaGhoaGxsbGxsbHBwcHBwcHBwcHR0dHR0dHR0dHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHR0dHR0dHR0dHR0dHBwcHBwcHBwcGxsbGxsbGhoaGhoaGRkZGRkZGBgYGBgYFxcXFxcXFhYWFhYWFRUVFRUVFBQUFBQUExMTExMTEhISEhISERERExMTExMTExMTFBQUFBQUFRUVFRUVFRUVFhYWFhYWFxcXFxcXGBgYGBgYGRkZGRkZGhoaGhoaGxsbGxsbGxsbHBwcHBwcHBwcHBwcHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHBwcHBwcHBwcHBwcGxsbGxsbGhoaGhoaGhoaGRkZGRkZGBgYGBgYFxcXFxcXFhYWFhYWFRUVFRUVFBQUFBQUExMTExMTEhISEhISEREREREREhISEhISExMTExMTExMTFBQUFBQUFRUVFRUVFhYWFhYWFxcXFxcXGBgYGBgYGBgYGRkZGRkZGhoaGhoaGhoaGxsbGxsbGxsbGxsbHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcGxsbGxsbGxsbGxsbGhoaGhoaGhoaGRkZGRkZGBgYGBgYGBgYFxcXFxcXFhYWFhYWFRUVFRUVFBQUFBQUExMTEhISEhISEREREREREREREBAQEREREhISEhISEhISExMTExMTFBQUFBQUFBQUFRUVFRUVFhYWFhYWFxcXFxcXGBgYGBgYGBgYGRkZGRkZGRkZGhoaGhoaGhoaGhoaGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGhoaGhoaGhoaGhoaGRkZGRkZGRkZGBgYGBgYFxcXFxcXFhYWFhYWFhYWFRUVFRUVFBQUFBQUExMTEhISEhISEREREREREBAQEBAQEBAQEREREREREREREhISEhISExMTExMTExMTFBQUFBQUFRUVFRUVFhYWFhYWFhYWFxcXFxcXFxcXGBgYGBgYGRkZGRkZGRkZGRkZGRkZGhoaGhoaGhoaGhoaGhoaGhoaGhoaGhoaGhoaGhoaGhoaGhoaGhoaGhoaGhoaGRkZGRkZGRkZGBgYGBgYGBgYFxcXFxcXFhYWFhYWFRUVFRUVFRUVFBQUFBQUExMTExMTEhISEREREREREBAQEBAQEBAQDw8PEBAQEREREREREREREhISEhISEhISExMTExMTFBQUFBQUFBQUFRUVFRUVFhYWFhYWFhYWFxcXFxcXFxcXGBgYGBgYGBgYGBgYGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGhoaGhoaGRkZGRkZGRkZGRkZGRkZGBgYGBgYGBgYGBgYFxcXFxcXFhYWFhYWFhYWFRUVFRUVFBQUFBQUExMTExMTEhISEhISEREREREREBAQEBAQDw8PDw8PEBAQEBAQEREREREREREREhISEhISEhISExMTExMTExMTFBQUFBQUFRUVFRUVFRUVFhYWFhYWFhYWFxcXFxcXFxcXFxcXGBgYGBgYGBgYGBgYGBgYGBgYGBgYGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGBgYGBgYGBgYFxcXFxcXFxcXFhYWFhYWFRUVFRUVFBQUFBQUExMTExMTEhISEhISEREREREREBAQEBAQDw8PDw8PDw8PEBAQEBAQEBAQEBAQEREREREREREREhISEhISExMTExMTExMTFBQUFBQUFBQUFRUVFRUVFRUVFhYWFhYWFhYWFhYWFxcXFxcXFxcXFxcXFxcXGBgYGBgYGBgYGBgYGBgYGBgYGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGBgYGBgYGBgYFxcXFxcXFhYWFhYWFRUVFRUVFRUVFBQUFBQUExMTEhISEhISEREREREREBAQEBAQDw8PDw8PDg4OEBAQEBAQEBAQEBAQEREREREREREREhISEhISEhISExMTExMTExMTFBQUFBQUFBQUFRUVFRUVFRUVFRUVFhYWFhYWFhYWFhYWFxcXFxcXFxcXFxcXFxcXFxcXGBgYGBgYGBgYGRkZGRkZGRkZGhoaGhoaGhoaGhoaGhoaGRkZGRkZGRkZGBgYGBgYFxcXFxcXFxcXFhYWFhYWFRUVFRUVFBQUExMTExMTEhISEhISEREREBAQEBAQDw8PDw8PDw8PEBAQEBAQEBAQEBAQEREREREREREREhISEhISEhISExMTExMTExMTExMTFBQUFBQUFBQUFRUVFRUVFRUVFRUVFhYWFhYWFhYWFhYWFhYWFhYWFxcXFxcXFxcXFxcXGBgYGBgYGRkZGhoaGhoaGxsbGxsbGxsbGxsbGxsbGxsbGhoaGhoaGhoaGRkZGRkZGBgYGBgYFxcXFxcXFhYWFhYWFRUVFBQUFBQUExMTEhISEhISEREREBAQEBAQDw8PDw8PEBAQEBAQEBAQEREREREREREREREREhISEhISEhISExMTExMTExMTFBQUFBQUFBQUFBQUFRUVFRUVFRUVFRUVFhYWFhYWFhYWFhYWFhYWFhYWFxcXFxcXFxcXGBgYGBgYGRkZGhoaGxsbHBwcHBwcHR0dHR0dHR0dHR0dHR0dHBwcHBwcHBwcGxsbGxsbGhoaGhoaGRkZGRkZGBgYFxcXFxcXFhYWFRUVFBQUExMTExMTEhISEREREREREBAQDw8PEBAQEREREREREREREREREhISEhISEhISEhISExMTExMTExMTFBQUFBQUFBQUFBQUFRUVFRUVFRUVFRUVFhYWFhYWFhYWFhYWFhYWFxcXFxcXFxcXFxcXGBgYGBgYGRkZGhoaGxsbHBwcHR0dHh4eHx8fHx8fHx8fHx8fHx8fHh4eHh4eHh4eHR0dHR0dHBwcHBwcGxsbGxsbGhoaGRkZGRkZGBgYFxcXFhYWFRUVFBQUExMTEhISEhISEREREBAQEREREREREREREhISEhISEhISExMTExMTExMTExMTFBQUFBQUFBQUFRUVFRUVFRUVFRUVFhYWFhYWFhYWFhYWFhYWFxcXFxcXFxcXFxcXFxcXFxcXGBgYGBgYGRkZGhoaGxsbHBwcHR0dHx8fHx8fICAgISEhISEhISEhISEhICAgICAgICAgHx8fHx8fHx8fHh4eHh4eHR0dHBwcHBwcGxsbGhoaGRkZGBgYFxcXFhYWFRUVFBQUExMTEhISEREREhISEhISEhISExMTExMTExMTExMTFBQUFBQUFBQUFRUVFRUVFRUVFRUVFhYWFhYWFhYWFhYWFxcXFxcXFxcXFxcXFxcXGBgYGBgYGBgYGBgYGBgYGRkZGRkZGhoaGxsbHBwcHR0dHh4eICAgICAgISEhIiIiIiIiIiIiIiIiIiIiIiIiISEhISEhISEhISEhICAgICAgHx8fHx8fHh4eHR0dHBwcGxsbGhoaGRkZGBgYFhYWFRUVFBQUExMTExMTExMTExMTExMTFBQUFBQUFBQUFRUVFRUVFRUVFRUVFhYWFhYWFhYWFhYWFxcXFxcXFxcXFxcXGBgYGBgYGBgYGBgYGBgYGRkZGRkZGRkZGRkZGRkZGRkZGhoaGhoaGxsbHBwcHh4eHx8fICAgISEhISEhIiIiIiIiIiIiIiIiIyMjIyMjIiIiIiIiIiIiIiIiIiIiISEhISEhICAgICAgHx8fHh4eHR0dHBwcGxsbGRkZGBgYFxcXFhYWFRUVFBQUFBQUFBQUFRUVFRUVFRUVFRUVFhYWFhYWFhYWFxcXFxcXFxcXFxcXGBgYGBgYGBgYGBgYGRkZGRkZGRkZGRkZGRkZGRkZGhoaGhoaGhoaGhoaGhoaGhoaGhoaGxsbHBwcHBwcHR0dHh4eHx8fICAgISEhISEhIiIiIiIiIiIiIyMjIyMjIyMjIyMjIyMjIyMjIiIiIiIiIiIiIiIiISEhICAgICAgHx8fHh4eHBwcGxsbGhoaGRkZFxcXFhYWFRUVFRUVFRUVFhYWFhYWFhYWFxcXFxcXFxcXFxcXGBgYGBgYGBgYGBgYGRkZGRkZGRkZGRkZGhoaGhoaGhoaGhoaGhoaGhoaGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbHBwcHBwcHR0dHh4eHh4eHx8fICAgICAgISEhISEhIiIiIiIiIiIiIiIiIyMjIyMjIyMjIyMjIyMjIiIiIiIiIiIiISEhISEhICAgHx8fHh4eHR0dGxsbGhoaGRkZGBgYFxcXFhYWFxcXFxcXFxcXFxcXGBgYGBgYGBgYGRkZGRkZGRkZGRkZGhoaGhoaGhoaGhoaGhoaGxsbGxsbGxsbGxsbGxsbGxsbGxsbHBwcHBwcHBwcHBwcHBwcGxsbGxsbGxsbHBwcHBwcHR0dHR0dHh4eHh4eHx8fICAgICAgICAgISEhISEhISEhIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiISEhISEhICAgHx8fHh4eHR0dGxsbGhoaGRkZGBgYFxcXGBgYGBgYGBgYGRkZGRkZGRkZGRkZGhoaGhoaGhoaGhoaGxsbGxsbGxsbGxsbGxsbHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcGxsbGxsbGxsbHBwcHBwcHR0dHR0dHh4eHh4eHx8fHx8fHx8fICAgICAgICAgISEhISEhISEhISEhIiIiIiIiIiIiISEhISEhISEhICAgHx8fHh4eHR0dHBwcGxsbGhoaGRkZGBgYGRkZGRkZGRkZGhoaGhoaGhoaGhoaGxsbGxsbGxsbGxsbHBwcHBwcHBwcHBwcHBwcHBwcHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHBwcHBwcGxsbGxsbGxsbGxsbGxsbGxsbHBwcHBwcHR0dHR0dHR0dHh4eHh4eHx8fHx8fHx8fICAgICAgICAgISEhISEhISEhISEhISEhICAgICAgHx8fHx8fHh4eHR0dHBwcGxsbGhoaGRkZGhoaGhoaGhoaGxsbGxsbGxsbGxsbHBwcHBwcHBwcHBwcHBwcHR0dHR0dHR0dHR0dHR0dHR0dHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHR0dHR0dHBwcHBwcGxsbGxsbGhoaGhoaGhoaGhoaGxsbGxsbGxsbHBwcHBwcHBwcHR0dHR0dHh4eHh4eHh4eHx8fHx8fHx8fHx8fICAgICAgICAgICAgICAgHx8fHx8fHh4eHR0dHR0dHBwcGxsbGhoaGxsbGxsbGxsbGxsbHBwcHBwcHBwcHBwcHR0dHR0dHR0dHR0dHR0dHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHR0dHR0dHBwcGxsbGxsbGhoaGhoaGhoaGhoaGhoaGhoaGhoaGxsbGxsbGxsbHBwcHBwcHBwcHR0dHR0dHR0dHh4eHh4eHh4eHh4eHx8fHx8fHx8fHx8fHx8fHh4eHh4eHR0dHR0dHBwcHBwcGxsbGxsbHBwcHBwcHBwcHBwcHR0dHR0dHR0dHR0dHh4eHh4eHh4eHh4eHh4eHh4eHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHh4eHh4eHR0dHBwcGxsbGxsbGhoaGhoaGRkZGRkZGRkZGhoaGhoaGhoaGhoaGhoaGxsbGxsbGxsbGxsbHBwcHBwcHBwcHR0dHR0dHR0dHR0dHh4eHh4eHh4eHh4eHh4eHh4eHR0dHR0dHBwcHBwcHBwcHBwcHBwcHR0dHR0dHR0dHR0dHh4eHh4eHh4eHh4eHh4eHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fICAgICAgICAgICAgHx8fHx8fHx8fHh4eHR0dHR0dHBwcGxsbGhoaGhoaGRkZGRkZGRkZGRkZGRkZGRkZGRkZGhoaGhoaGhoaGhoaGhoaGxsbGxsbGxsbHBwcHBwcHBwcHBwcHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHBwcHBwcHR0dHR0dHR0dHR0dHh4eHh4eHh4eHh4eHh4eHx8fHx8fHx8fHx8fHx8fHx8fICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgHx8fHx8fHh4eHR0dHBwcGxsbGhoaGhoaGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGhoaGhoaGhoaGhoaGhoaGxsbGxsbGxsbGxsbHBwcHBwcHBwcHBwcHR0dHR0dHR0dHR0dHBwcHBwcHR0dHh4eHh4eHh4eHh4eHx8fHx8fHx8fHx8fHx8fHx8fICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgHx8fHh4eHR0dHBwcGxsbGxsbGhoaGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGhoaGhoaGhoaGhoaGhoaGxsbGxsbGxsbGxsbHBwcHBwcHBwcHBwcHBwcHBwcHBwcHh4eHh4eHh4eHx8fHx8fHx8fHx8fHx8fICAgICAgICAgICAgICAgICAgICAgISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhICAgICAgHx8fHx8fHh4eHR0dHBwcGxsbGhoaGhoaGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGhoaGhoaGhoaGhoaGxsbGxsbGxsbHBwcHBwcHBwcHBwcHBwcHBwcHx8fHx8fHx8fHx8fHx8fICAgICAgICAgICAgICAgICAgISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhICAgICAgHx8fHh4eHR0dHBwcHBwcGxsbGhoaGhoaGhoaGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGhoaGhoaGhoaGxsbGxsbGxsbHBwcHBwcHBwcHBwcHBwcHx8fHx8fICAgICAgICAgICAgICAgISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhICAgICAgHx8fHh4eHR0dHBwcHBwcGxsbGxsbGhoaGhoaGhoaGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGhoaGhoaGhoaGxsbGxsbGxsbHBwcHBwcHBwcHBwcICAgICAgICAgICAgICAgISEhISEhISEhISEhISEhISEhIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiISEhISEhISEhICAgHx8fHx8fHh4eHR0dHBwcHBwcGxsbGxsbGhoaGhoaGhoaGhoaGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGhoaGhoaGhoaGxsbGxsbHBwcHBwcHBwcHR0dICAgICAgISEhISEhISEhISEhISEhIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiISEhISEhISEhICAgHx8fHx8fHh4eHR0dHR0dHBwcHBwcGxsbGxsbGxsbGhoaGhoaGhoaGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGhoaGhoaGhoaGxsbGxsbHBwcHBwcHBwcHR0dISEhISEhISEhISEhISEhIiIiIiIiIiIiIiIiIiIiIiIiIiIiIyMjIyMjIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiISEhISEhISEhICAgHx8fHx8fHh4eHh4eHR0dHR0dHBwcHBwcGxsbGxsbGxsbGhoaGhoaGhoaGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGhoaGhoaGhoaGxsbGxsbHBwcHBwcHBwcHR0dISEhISEhIiIiIiIiIiIiIiIiIiIiIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiISEhISEhISEhICAgICAgHx8fHx8fHh4eHh4eHR0dHR0dHBwcHBwcGxsbGxsbGxsbGhoaGhoaGhoaGhoaGRkZGRkZGRkZGRkZGRkZGRkZGhoaGhoaGhoaGxsbGxsbHBwcHBwcHBwcHR0dIiIiIiIiIiIiIiIiIiIiIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIiIiIiIiIiIiIiIiIiIiISEhISEhICAgICAgHx8fHx8fHx8fHh4eHh4eHR0dHR0dHBwcHBwcGxsbGxsbGxsbGhoaGhoaGhoaGhoaGhoaGhoaGhoaGhoaGhoaGhoaGhoaGxsbGxsbHBwcHBwcHR0dHR0dKCgoKCgoKCgoKCgoKSkpKioqKysrLS0tLy8vMjIyNTU1ODg4Ozs7Pz8/QkJCRERERkZGR0dHR0dHR0dHRUVFQ0NDQEBAPT09OTk5NjY2MzMzMTExLy8vLS0tLCwsKysrKCgoKCgoKCgoKCgoKSkpKioqKysrLS0tMDAwMzMzNjY2Ojo6Pj4+QkJCRkZGSUlJS0tLTU1NTU1NTExMSkpKR0dHQ0NDPz8/Ozs7Nzc3NDQ0MTExLy8vLS0tLCwsKysrKCgoJycnJycnKCgoKSkpKioqKysrLi4uMDAwMzMzNzc3PDw8QEBARUVFSkpKTk5OUVFRU1NTU1NTUVFRT09PS0tLRkZGQkJCPT09OTk5NTU1MTExLy8vLS0tKysrKysrJycnJycnJycnKCgoKCgoKioqKysrLi4uMDAwNDQ0ODg4PT09Q0NDSUlJTk5OU1NTV1dXWVlZWVlZV1dXVFRUT09PSkpKREREPj4+OTk5NTU1MTExLy8vLCwsKysrKioqJycnJycnJycnJycnKCgoKSkpKysrLS0tMDAwNDQ0OTk5Pj4+RUVFTExMUlJSWFhYXFxcXl5eXl5eXFxcWFhYU1NTTExMRkZGPz8/Ojo6NTU1MTExLi4uLCwsKioqKSkpJiYmJiYmJiYmJycnJycnKSkpKioqLS0tMDAwNDQ0OTk5Pz8/RkZGTk5OVVVVXFxcYGBgYmJiYmJiYGBgW1tbVVVVTk5ORkZGPz8/OTk5NDQ0MDAwLS0tKysrKSkpKCgoJiYmJSUlJSUlJiYmJycnKCgoKioqLCwsLy8vMzMzODg4Pz8/RkZGT09PV1dXXl5eYmJiZWVlZWVlYmJiXFxcVlZWTk5ORkZGPz8/ODg4MzMzLy8vLCwsKioqKCgoJycnJSUlJSUlJSUlJSUlJiYmJycnKSkpKysrLi4uMjIyNzc3PT09RUVFTU1NVlZWXV1dYmJiZGRkZGRkYWFhW1tbVFRUTExMREREPT09Nzc3MjIyLi4uKysrKCgoJycnJiYmJCQkJCQkJCQkJCQkJSUlJiYmKCgoKioqLS0tMDAwNTU1Ozs7QkJCS0tLU1NTWVlZXl5eYGBgYGBgXV1dV1dXUFBQSUlJQUFBOjo6NDQ0Ly8vLCwsKSkpJycnJSUlJSUlJCQkIyMjIyMjIyMjJCQkJSUlJiYmKCgoKysrLi4uMjIyODg4Pj4+RkZGTU1NU1NTWFhYWlpaWVlZVlZWUVFRS0tLQ0NDPT09NjY2MTExLS0tKioqJycnJSUlJCQkIyMjIyMjIiIiIiIiIiIiIyMjJCQkJSUlJycnKSkpLCwsLy8vNDQ0Ojo6QEBARkZGS0tLT09PUFBQUFBQTU1NSUlJQ0NDPT09ODg4MjIyLi4uKioqJycnJSUlIyMjIiIiISEhIiIiIiIiISEhISEhIiIiIiIiIyMjJSUlJycnKSkpLCwsMDAwNDQ0OTk5Pj4+QkJCRUVFRkZGRkZGREREQEBAPDw8Nzc3MjIyLi4uKioqJycnJSUlIyMjIiIiISEhICAgIiIiISEhISEhISEhISEhISEhIiIiIyMjJSUlJycnKSkpLCwsLy8vMzMzNjY2OTk5Ozs7PDw8PDw8Ojo6ODg4NDQ0MTExLS0tKioqJycnJCQkIiIiISEhICAgHx8fHh4eISEhISEhICAgICAgICAgICAgICAgISEhIiIiJCQkJiYmKCgoKysrLS0tMDAwMjIyMzMzNDQ0MzMzMjIyMDAwLi4uKysrKCgoJiYmJCQkIiIiICAgHx8fHh4eHR0dHR0dISEhICAgICAgHx8fHx8fHx8fHx8fICAgISEhIiIiIyMjJSUlJiYmKCgoKioqKysrLCwsLS0tLCwsLCwsKioqKCgoJiYmJCQkIyMjISEhHx8fHh4eHR0dHBwcHBwcGxsbICAgICAgHx8fHx8fHh4eHh4eHh4eHh4eHx8fICAgISEhIiIiIyMjJCQkJSUlJiYmJycnJycnJycnJiYmJSUlJCQkIyMjISEhICAgHh4eHR0dHBwcGxsbGxsbGhoaGhoaICAgHx8fHx8fHh4eHR0dHR0dHR0dHR0dHR0dHh4eHh4eHx8fICAgISEhIiIiIiIiIyMjIyMjIyMjIiIiISEhISEhHx8fHh4eHR0dHBwcGxsbGxsbGhoaGRkZGRkZGRkZHx8fHx8fHh4eHR0dHR0dHBwcHBwcHBwcHBwcHBwcHR0dHR0dHh4eHh4eHx8fHx8fICAgICAgICAgHx8fHx8fHh4eHR0dHBwcGxsbGxsbGhoaGRkZGRkZGBgYGBgYGBgYHx8fHh4eHh4eHR0dHBwcHBwcGxsbGxsbGxsbGxsbGxsbHBwcHBwcHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHBwcGxsbGxsbGhoaGRkZGRkZGBgYGBgYGBgYGBgYGBgYHx8fHh4eHR0dHR0dHBwcGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbHBwcHBwcHBwcHBwcHBwcHBwcHBwcGxsbGxsbGhoaGhoaGRkZGRkZGBgYGBgYGBgYFxcXFxcXFxcXHh4eHh4eHR0dHBwcHBwcGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbHBwcHBwcHBwcGxsbGxsbGxsbGxsbGhoaGhoaGRkZGRkZGBgYGBgYGBgYGBgYFxcXFxcXHh4eHR0dHR0dHBwcHBwcGxsbGxsbGxsbGxsbGxsbGxsbGxsbGxsbHBwcHBwcHBwcHBwcHBwcHBwcGxsbGxsbGxsbGxsbGhoaGhoaGRkZGRkZGRkZGBgYGBgYGBgYGBgYHh4eHR0dHR0dHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcGxsbGxsbGhoaGhoaGhoaGRkZGRkZGRkZGRkZGBgYHR0dHR0dHR0dHR0dHBwcHBwcHBwcHBwcHBwcHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHBwcHBwcHBwcGxsbGxsbGxsbGhoaGhoaGhoaGRkZGRkZHh4eHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHR0dHR0dHR0dHBwcHBwcHBwcGxsbGxsbGxsbGhoaGhoaHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHh4eHh4eHh4eHR0dHR0dHR0dHBwcHBwcHBwcGxsbGxsbHh4eHh4eHh4eHh4eHh4eHx8fHx8fHx8fHx8fHx8fHx8fICAgICAgICAgICAgICAgICAgICAgICAgICAgHx8fHx8fHx8fHx8fHh4eHh4eHh4eHR0dHR0dHR0dHBwcHBwcHx8fHx8fHx8fHx8fHx8fHx8fICAgICAgICAgICAgICAgICAgICAgISEhISEhISEhISEhISEhICAgICAgICAgICAgICAgHx8fHx8fHx8fHx8fHh4eHh4eHh4eHR0dHR0dHx8fHx8fHx8fICAgICAgICAgICAgICAgISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhICAgICAgICAgICAgHx8fHx8fHx8fHh4eHh4eHh4eICAgICAgICAgICAgICAgISEhISEhISEhISEhISEhISEhIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiISEhISEhISEhISEhISEhICAgICAgICAgICAgICAgHx8fHx8fHx8fICAgICAgISEhISEhISEhISEhISEhIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiISEhISEhISEhISEhISEhICAgICAgICAgICAgHx8fISEhISEhISEhISEhISEhIiIiIiIiIiIiIiIiIiIiIiIiIiIiIyMjIyMjIyMjIyMjIyMjIyMjIiIiIiIiIiIiIiIiIiIiIiIiISEhISEhISEhISEhISEhICAgICAgICAgMDAwMzMzNzc3Ozs7Pz8/QkJCRUVFRkZGRUVFQ0NDQEBAPDw8ODg4NDQ0MTExMDAwLy8vMDAwMjIyNDQ0Nzc3Ojo6PT09Pz8/QEBAQUFBQEBAPj4+PDw8Ojo6ODg4NjY2Ly8vMjIyNjY2Ojo6Pj4+QkJCRUVFR0dHR0dHRUVFQUFBPT09ODg4NTU1MjIyMDAwMDAwMTExMzMzNjY2Ojo6PT09QUFBQ0NDRUVFRUVFQ0NDQUFBPj4+PDw8OTk5Nzc3LS0tMDAwNDQ0ODg4PDw8QEBARERERkZGRkZGRUVFQUFBPT09OTk5NTU1MjIyMTExMTExMjIyNTU1ODg4PT09QUFBRUVFSEhISUlJSEhIRkZGQ0NDQEBAPDw8OTk5Nzc3KysrLi4uMTExNTU1OTk5PT09QUFBREREREREQ0NDQEBAPDw8ODg4NTU1MjIyMTExMTExMzMzNjY2Ojo6QEBARUVFSUlJTExMTU1NS0tLSEhIREREQEBAPDw8OTk5NjY2KSkpKysrLi4uMjIyNjY2Ojo6PT09QEBAQUFBQEBAPj4+Ozs7Nzc3NDQ0MTExMTExMTExMzMzNzc3PDw8QkJCR0dHTExMT09PT09PTU1NSUlJRUVFQEBAPDw8ODg4NTU1JycnKSkpKysrLi4uMjIyNTU1OTk5Ozs7PDw8PDw8Ozs7ODg4NTU1MjIyMDAwMDAwMTExMzMzNzc3PT09Q0NDSUlJTU1NT09PT09PTExMSEhIQ0NDPj4+Ojo6NjY2NDQ0JSUlJiYmKCgoKysrLS0tMDAwMzMzNjY2Nzc3Nzc3NjY2NDQ0MjIyMDAwLy8vLy8vMDAwMzMzNzc3PDw8QkJCSEhITExMTk5OTU1NSkpKRUVFQEBAOzs7Nzc3NDQ0MjIyIiIiJCQkJSUlJycnKSkpLCwsLi4uMDAwMjIyMjIyMTExMDAwLy8vLi4uLS0tLS0tLi4uMTExNTU1Ojo6QEBARUVFSEhISkpKSEhIRUVFQUFBPDw8ODg4NDQ0MTExMDAwICAgISEhIiIiJCQkJiYmKCgoKSkpKysrLCwsLS0tLS0tLCwsLCwsKysrKysrKysrLS0tLy8vMzMzNzc3PDw8QEBAQ0NDREREQkJCPz8/Ozs7Nzc3NDQ0MTExLy8vLS0tHh4eHx8fICAgISEhIiIiJCQkJSUlJycnKCgoKCgoKSkpKSkpKCgoKCgoKCgoKSkpKysrLS0tMDAwNDQ0Nzc3Ojo6PDw8PDw8Ozs7OTk5NjY2MjIyMDAwLS0tLCwsKysrHR0dHR0dHh4eHh4eHx8fICAgIiIiIyMjJCQkJSUlJSUlJSUlJSUlJiYmJiYmJycnKSkpKioqLS0tLy8vMjIyNDQ0NTU1NTU1NDQ0MjIyMDAwLS0tKysrKioqKSkpKCgoGxsbGxsbHBwcHBwcHR0dHh4eHx8fICAgICAgISEhIiIiIiIiIyMjIyMjJCQkJSUlJiYmKCgoKioqLCwsLS0tLy8vLy8vLy8vLi4uLCwsKysrKSkpKCgoJycnJiYmJiYmGhoaGhoaGhoaGhoaGxsbGxsbHBwcHR0dHh4eHh4eHx8fICAgICAgISEhIiIiIyMjJCQkJiYmJycnKCgoKSkpKioqKioqKSkpKSkpKCgoJiYmJSUlJCQkJCQkIyMjJCQkGBgYGBgYGBgYGBgYGRkZGRkZGhoaGxsbGxsbHBwcHR0dHR0dHh4eHx8fICAgISEhIyMjJCQkJSUlJSUlJiYmJiYmJiYmJSUlJCQkIyMjIyMjIiIiISEhISEhISEhIiIiFxcXFxcXFxcXFxcXFxcXGBgYGBgYGRkZGRkZGhoaGxsbGxsbHBwcHR0dHh4eICAgISEhIiIiIiIiIyMjIyMjIyMjIiIiIiIiISEhICAgICAgHx8fHx8fHx8fHx8fICAgFhYWFhYWFhYWFhYWFhYWFhYWFxcXFxcXGBgYGBgYGRkZGhoaGxsbHBwcHR0dHh4eHx8fICAgISEhISEhISEhICAgICAgHx8fHh4eHh4eHR0dHR0dHR0dHR0dHR0dHh4eFhYWFRUVFRUVFRUVFRUVFRUVFhYWFhYWFhYWFxcXGBgYGBgYGRkZGhoaGxsbHBwcHh4eHh4eHx8fHx8fHx8fHh4eHh4eHR0dHBwcHBwcGxsbGxsbGxsbGxsbHBwcHBwcFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFhYWFhYWFxcXFxcXGBgYGRkZGhoaGxsbHBwcHR0dHR0dHR0dHR0dHR0dHBwcGxsbGxsbGhoaGhoaGhoaGhoaGhoaGxsbGxsbFRUVFRUVFRUVFBQUFBQUFBQUFRUVFRUVFRUVFhYWFhYWFxcXGBgYGBgYGRkZGhoaGxsbHBwcHBwcHBwcHBwcGxsbGxsbGhoaGhoaGRkZGRkZGRkZGRkZGRkZGhoaGhoaFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFhYWFhYWFhYWFxcXGBgYGBgYGRkZGhoaGxsbGxsbGxsbGxsbGxsbGxsbGhoaGhoaGRkZGRkZGRkZGBgYGRkZGRkZGRkZGhoaFhYWFhYWFhYWFRUVFRUVFRUVFhYWFhYWFhYWFxcXFxcXGBgYGBgYGRkZGRkZGhoaGxsbGxsbGxsbGxsbGxsbGhoaGhoaGhoaGRkZGRkZGRkZGRkZGRkZGRkZGRkZGhoaFxcXFxcXFhYWFhYWFhYWFhYWFxcXFxcXFxcXGBgYGBgYGRkZGRkZGhoaGhoaGxsbGxsbGxsbGxsbGxsbGxsbGxsbGhoaGhoaGhoaGRkZGRkZGRkZGRkZGRkZGRkZGhoaGBgYGBgYFxcXFxcXFxcXGBgYGBgYGBgYGBgYGRkZGRkZGhoaGhoaGxsbGxsbGxsbHBwcHBwcHBwcHBwcGxsbGxsbGxsbGxsbGhoaGhoaGhoaGhoaGhoaGhoaGhoaGhoaGRkZGRkZGRkZGRkZGRkZGRkZGRkZGRkZGhoaGhoaGxsbGxsbHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcGxsbGxsbGxsbGxsbGhoaGhoaGhoaGhoaGhoaGhoaGhoaGhoaGhoaGhoaGhoaGhoaGxsbGxsbGxsbHBwcHBwcHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHBwcHBwcHBwcHBwcHBwcGxsbGxsbGxsbGxsbGxsbGhoaGhoaGhoaGxsbGxsbGxsbGxsbHBwcHBwcHBwcHR0dHR0dHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHR0dHR0dHR0dHR0dHR0dHBwcHBwcHBwcHBwcHBwcHBwcGxsbGxsbGxsbGxsbHBwcHBwcHBwcHR0dHR0dHR0dHh4eHh4eHh4eHx8fHx8fHx8fHx8fHx8fHx8fHh4eHh4eHh4eHh4eHh4eHh4eHh4eHR0dHR0dHR0dHR0dHR0dHBwcHBwcHBwcHBwcHBwcHR0dHR0dHR0dHR0dHh4eHh4eHh4eHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHh4eHh4eHh4eHh4eHh4eHR0dHR0dHBwcHBwcHR0dHR0dHR0dHh4eHh4eHh4eHh4eHx8fHx8fHx8fHx8fICAgICAgICAgICAgICAgICAgICAgICAgHx8fHx8fHx8fHx8fHx8fHx8fHx8fHh4eHh4eHh4eHh4eHR0dHR0dHR0dHh4eHh4eHh4eHx8fHx8fHx8fHx8fHx8fICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgHx8fHx8fHx8fHx8fHh4eHR0dHR0dHh4eHh4eHh4eHx8fHx8fHx8fICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgHx8fHx8fHx8fHh4eHh4eHh4eHx8fHx8fHx8fICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhICAgICAgICAgICAgICAgMDAwLi4uLS0tLCwsKysrKioqKioqKioqKysrKysrLCwsLS0tLy8vMDAwMTExMzMzNDQ0NTU1NjY2Nzc3Nzc3NjY2NTU1NDQ0MjIyMDAwLy8vLS0tLCwsLCwsKysrKysrMzMzMTExLy8vLS0tLCwsKysrKioqKioqKioqKysrLCwsLS0tLi4uLy8vMDAwMTExMzMzNDQ0NDQ0NTU1NDQ0NDQ0MzMzMTExMDAwLy8vLS0tLCwsLCwsKysrKysrLCwsNjY2NDQ0MTExLy8vLS0tKysrKioqKioqKioqKioqKysrLCwsLS0tLi4uLy8vMDAwMTExMjIyMjIyMjIyMjIyMjIyMTExLy8vLi4uLS0tLCwsKysrKysrKysrLCwsLCwsOjo6Nzc3NDQ0MTExLi4uLCwsKysrKioqKioqKioqKysrKysrLCwsLS0tLi4uLy8vMDAwMDAwMTExMTExMDAwLy8vLi4uLS0tLCwsLCwsKysrKysrKysrKysrLCwsLi4uPj4+Ojo6Nzc3MzMzMDAwLS0tKysrKioqKioqKioqKioqKysrLCwsLS0tLS0tLi4uLy8vLy8vLy8vLy8vLi4uLi4uLS0tLCwsKysrKysrKioqKysrKysrLCwsLi4uLy8vQUFBPj4+Ojo6NjY2MjIyLy8vLCwsKysrKioqKSkpKioqKioqKysrLCwsLS0tLS0tLi4uLi4uLi4uLi4uLS0tLCwsKysrKysrKioqKioqKioqKysrLCwsLS0tLy8vMTExQ0NDQEBAPDw8ODg4NDQ0MDAwLS0tKysrKioqKSkpKioqKioqKysrLCwsLS0tLS0tLS0tLS0tLS0tLS0tLCwsKysrKysrKioqKioqKioqKioqKysrLS0tLy8vMTExNDQ0REREQUFBPj4+OTk5NTU1MTExLi4uKysrKioqKioqKioqKioqKysrLCwsLS0tLS0tLi4uLi4uLS0tLS0tLCwsKysrKioqKioqKioqKioqKysrLCwsLi4uMDAwMzMzNzc3REREQUFBPj4+Ojo6NjY2MjIyLi4uLCwsKysrKioqKioqKysrLCwsLS0tLi4uLy8vLy8vLy8vLi4uLS0tLCwsKysrKioqKioqKioqKioqLCwsLS0tMDAwMjIyNjY2OTk5QkJCQEBAPT09OTk5NTU1MjIyLi4uLCwsKysrKysrKysrLCwsLi4uLy8vMDAwMTExMTExMTExMDAwLy8vLS0tLCwsKysrKysrKysrKysrLS0tLy8vMTExNDQ0ODg4PDw8Pj4+PT09Ojo6Nzc3NDQ0MTExLi4uLCwsLCwsLCwsLS0tLi4uMDAwMjIyMzMzNDQ0NTU1NDQ0MzMzMTExLy8vLi4uLCwsLCwsLCwsLCwsLi4uMDAwMzMzNjY2Ojo6Pz8/Ozs7OTk5Nzc3NTU1MjIyMDAwLi4uLCwsLCwsLS0tLi4uMDAwMzMzNjY2ODg4OTk5OTk5ODg4NjY2NDQ0MjIyLy8vLi4uLS0tLS0tLS0tLy8vMTExNDQ0ODg4PDw8QUFBNzc3NjY2NDQ0MjIyMDAwLi4uLS0tLCwsLS0tLi4uMDAwMzMzNjY2Ojo6PT09Pj4+Pz8/PT09Ozs7Nzc3NDQ0MTExLy8vLi4uLi4uLi4uMDAwMjIyNTU1OTk5PT09QkJCMzMzMjIyMTExMDAwLi4uLS0tLCwsLCwsLS0tLy8vMjIyNTU1Ojo6Pj4+QkJCRUVFRUVFQ0NDPz8/Ozs7Nzc3MzMzMTExLy8vLy8vLy8vMTExMzMzNjY2Ojo6Pj4+Q0NDMTExMDAwLy8vLi4uLS0tLCwsKysrLCwsLS0tLy8vMzMzNzc3PDw8QkJCR0dHSkpKSkpKR0dHQ0NDPj4+OTk5NTU1MjIyMDAwLy8vLy8vMTExMzMzNjY2Ojo6Pj4+Q0NDLy8vLi4uLS0tLCwsKysrKysrKysrLCwsLS0tMDAwMzMzODg4Pj4+RERESUlJTU1NTU1NSkpKRUVFPz8/Ojo6NTU1MjIyMDAwLy8vMDAwMTExMzMzNjY2Ojo6Pj4+QkJCLy8vLi4uLS0tLCwsKysrKioqKysrKysrLS0tMDAwMzMzODg4Pj4+RERESUlJTU1NTU1NSkpKRUVFPz8/Ojo6NjY2MjIyMDAwLy8vLy8vMDAwMjIyNTU1OTk5PDw8QEBALy8vLi4uLS0tLCwsKysrKioqKioqKysrLS0tLy8vMzMzNzc3PDw8QkJCR0dHSkpKSkpKR0dHQ0NDPj4+OTk5NTU1MjIyMDAwLy8vLy8vMDAwMjIyNDQ0Nzc3Ojo6Pj4+MDAwLy8vLS0tLCwsKysrKioqKioqKysrLCwsLi4uMTExNTU1Ojo6Pj4+QkJCRERERUVFQ0NDPz8/Ozs7Nzc3MzMzMTExLy8vLi4uLi4uLy8vMDAwMjIyNTU1ODg4Ozs7MjIyMDAwLy8vLS0tKysrKioqKioqKioqLCwsLS0tMDAwMzMzNzc3Ojo6PT09Pz8/Pz8/Pj4+Ozs7ODg4NTU1MjIyLy8vLi4uLS0tLS0tLS0tLy8vMTExMzMzNjY2OTk5NDQ0MjIyMDAwLi4uLCwsKysrKioqKioqKysrLCwsLi4uMTExNDQ0NjY2ODg4Ojo6Ojo6OTk5Nzc3NTU1MjIyMDAwLi4uLCwsLCwsKysrLCwsLS0tLy8vMTExMzMzNjY2Nzc3NDQ0MjIyLy8vLS0tKysrKioqKioqKioqLCwsLS0tLy8vMTExMzMzNTU1NTU1NjY2NTU1NDQ0MjIyMDAwLi4uLCwsKysrKioqKioqKysrLCwsLS0tLy8vMTExMzMzOTk5NjY2MzMzMDAwLi4uLCwsKioqKioqKioqKysrLCwsLi4uLy8vMTExMjIyMzMzMzMzMjIyMTExMDAwLi4uLS0tKysrKioqKSkpKSkpKioqKioqLCwsLS0tLy8vMTExOzs7ODg4NDQ0MTExLi4uLCwsKysrKioqKioqKysrLCwsLS0tLi4uMDAwMDAwMTExMTExMTExMDAwLy8vLS0tLCwsKysrKSkpKSkpKSkpKSkpKSkpKioqKysrLS0tLi4uPDw8ODg4NTU1MTExLy8vLCwsKysrKysrKysrKysrLCwsLS0tLi4uLy8vMDAwMTExMTExMDAwLy8vLi4uLS0tLCwsKioqKSkpKSkpKCgoKCgoKCgoKSkpKioqKysrLCwsPT09OTk5NTU1MTExLy8vLS0tLCwsKysrKysrLCwsLS0tLi4uLy8vMDAwMTExMTExMTExMTExMDAwLy8vLi4uLCwsKysrKioqKSkpKCgoKCgoKCgoKCgoKSkpKioqKysrPDw8ODg4NDQ0MTExLy8vLS0tLS0tLCwsLS0tLi4uLy8vMDAwMTExMjIyMzMzMzMzMzMzMjIyMTExMDAwLy8vLi4uLCwsKysrKioqKSkpKCgoKCgoKCgoKCgoKSkpKioqOzs7Nzc3NDQ0MTExLy8vLi4uLi4uLi4uLy8vMDAwMTExMjIyNDQ0NTU1NTU1NjY2NTU1NTU1NDQ0MzMzMTExLy8vLi4uLCwsKysrKioqKSkpKCgoKCgoKCgoKCgoKSkpOTk5NjY2MzMzMTExMDAwLy8vLy8vMDAwMTExMjIyNDQ0NTU1Nzc3ODg4OTk5OTk5OTk5ODg4Nzc3NTU1NDQ0MjIyMDAwLi4uLCwsKysrKioqKSkpKCgoKCgoKCgoKCgoODg4NTU1MzMzMTExMDAwMDAwMTExMjIyMzMzNTU1Nzc3OTk5Ojo6PDw8PT09PT09PT09PDw8Ojo6OTk5Nzc3NTU1MjIyMDAwLi4uLS0tKysrKioqKSkpKCgoKCgoKCgoNjY2NDQ0MjIyMjIyMTExMjIyMzMzNDQ0NjY2ODg4Ozs7PT09Pz8/QEBAQUFBQUFBQUFBQEBAPj4+PDw8Ojo6ODg4NTU1MzMzMTExLy8vLS0tKysrKioqKSkpKCgoKCgoNTU1MzMzMzMzMjIyMzMzNDQ0NTU1Nzc3Ojo6PDw8Pz8/QUFBQ0NDRUVFRkZGRkZGRkZGRUVFQ0NDQUFBPj4+Ozs7ODg4NjY2MzMzMTExLy8vLS0tKysrKioqKSkpKCgoICAgICAgICAgISEhISEhISEhISEhISEhISEhISEhIiIiIiIiIiIiIiIiIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIiIiIiIiIiIiIiIiISEhISEhICAgICAgISEhISEhISEhISEhISEhISEhIiIiIiIiIiIiIiIiIyMjIyMjIyMjIyMjIyMjJCQkJCQkJCQkJCQkIyMjIyMjIyMjIyMjIyMjIyMjIiIiIiIiIiIiIiIiISEhICAgISEhISEhISEhISEhIiIiIiIiIiIiIiIiIiIiIiIiIyMjIyMjIyMjIyMjJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkIyMjIyMjIyMjIyMjIyMjIiIiIiIiIiIiISEhISEhISEhISEhISEhIiIiIiIiIiIiIiIiIyMjIyMjIyMjIyMjIyMjJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkIyMjIyMjIyMjIyMjIiIiIiIiIiIiIiIiISEhISEhISEhIiIiIiIiIiIiIiIiIyMjIyMjIyMjIyMjIyMjJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkIyMjIyMjIyMjIyMjIiIiIiIiIiIiISEhISEhIiIiIiIiIiIiIiIiIyMjIyMjIyMjIyMjJCQkJCQkJCQkJCQkJCQkJCQkJSUlJSUlJSUlJSUlJCQkJCQkJCQkJCQkJCQkJCQkIyMjIyMjIyMjIyMjIiIiIiIiISEhISEhIiIiIiIiIiIiIyMjIyMjIyMjIyMjJCQkJCQkJCQkJCQkJCQkJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJCQkJCQkJCQkJCQkJCQkIyMjIyMjIyMjIyMjIiIiISEhIiIiIiIiIiIiIyMjIyMjIyMjIyMjJCQkJCQkJCQkJCQkJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJCQkJCQkJCQkJCQkJCQkIyMjIyMjIyMjIiIiISEhIiIiIiIiIiIiIyMjIyMjIyMjJCQkJCQkJCQkJCQkJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJCQkJCQkJCQkJCQkIyMjIyMjIyMjIiIiISEhIiIiIiIiIiIiIyMjIyMjIyMjJCQkJCQkJCQkJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJCQkJCQkJCQkJCQkIyMjIyMjIyMjISEhIiIiIiIiIiIiIyMjIyMjJCQkJCQkJCQkJCQkJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJCQkJCQkJCQkJCQkIyMjIyMjIyMjISEhISEhIiIiIiIiIyMjIyMjJCQkJCQkJCQkJSUlJSUlJSUlJSUlJSUlJSUlJiYmJiYmJiYmJiYmJiYmJSUlJSUlJSUlJSUlJSUlJSUlJCQkJCQkJCQkIyMjIyMjIyMjISEhISEhIiIiIiIiIyMjIyMjJCQkJCQkJCQkJSUlJSUlJSUlJSUlJSUlJiYmJiYmJiYmJiYmJiYmJiYmJSUlJSUlJSUlJSUlJSUlJSUlJCQkJCQkJCQkJCQkIyMjIyMjISEhISEhIiIiIiIiIyMjIyMjJCQkJCQkJCQkJSUlJSUlJSUlJSUlJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJSUlJSUlJSUlJSUlJSUlJCQkJCQkJCQkJCQkIyMjIyMjISEhISEhIiIiIiIiIyMjIyMjJCQkJCQkJCQkJSUlJSUlJSUlJSUlJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJSUlJSUlJSUlJSUlJSUlJCQkJCQkJCQkJCQkIyMjIyMjISEhISEhISEhIiIiIiIiIyMjJCQkJCQkJCQkJSUlJSUlJSUlJSUlJiYmJiYmJiYmJiYmJiYmJiYmJiYmJiYmJSUlJSUlJSUlJSUlJSUlJCQkJCQkJCQkJCQkIyMjIyMjISEhISEhISEhIiIiIiIiIyMjIyMjJCQkJCQkJSUlJSUlJSUlJSUlJiYmJiYmJiYmJiYmJiYmJiYmJiYmJSUlJSUlJSUlJSUlJSUlJSUlJCQkJCQkJCQkJCQkIyMjIyMjISEhISEhISEhIiIiIiIiIyMjIyMjJCQkJCQkJSUlJSUlJSUlJSUlJSUlJiYmJiYmJiYmJiYmJiYmJSUlJSUlJSUlJSUlJSUlJSUlJCQkJCQkJCQkJCQkIyMjIyMjIyMjISEhISEhISEhIiIiIiIiIyMjIyMjJCQkJCQkJSUlJSUlJSUlJSUlJSUlJSUlJSUlJiYmJSUlJSUlJSUlJSUlJSUlJSUlJSUlJCQkJCQkJCQkJCQkJCQkIyMjIyMjIyMjISEhISEhISEhIiIiIiIiIyMjIyMjJCQkJCQkJCQkJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJCQkJCQkJCQkJCQkJCQkJCQkIyMjIyMjIyMjIyMjISEhISEhISEhIiIiIiIiIyMjIyMjJCQkJCQkJCQkJCQkJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJSUlJCQkJCQkJCQkJCQkJCQkIyMjIyMjIyMjIyMjIyMjIiIiISEhISEhISEhIiIiIiIiIyMjIyMjIyMjJCQkJCQkJCQkJCQkJSUlJSUlJSUlJSUlJSUlJSUlJSUlJCQkJCQkJCQkJCQkIyMjIyMjIyMjIyMjIyMjIyMjIyMjIiIiIiIiISEhISEhISEhIiIiIiIiIiIiIyMjIyMjIyMjJCQkJCQkJCQkJCQkJSUlJSUlJSUlJSUlJSUlJCQkJCQkJCQkIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIiIiIiIiIiIiICAgISEhISEhISEhIiIiIiIiIiIiIyMjIyMjIyMjJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkJCQkIyMjIyMjIyMjIyMjIyMjIyMjIyMjIiIiIiIiIiIiIiIiIiIiICAgISEhISEhISEhISEhIiIiIiIiIiIiIyMjIyMjIyMjIyMjJCQkJCQkJCQkJCQkJCQkJCQkJCQkIyMjIyMjIyMjIyMjIyMjIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiICAgICAgISEhISEhISEhISEhIiIiIiIiIiIiIiIiIyMjIyMjIyMjIyMjIyMjJCQkJCQkJCQkIyMjIyMjIyMjIyMjIyMjIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiICAgICAgICAgICAgISEhISEhISEhISEhIiIiIiIiIiIiIiIiIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiISEhHx8fICAgICAgICAgICAgICAgICAgISEhISEhISEhISEhIiIiIiIiIiIiIyMjIyMjIyMjIyMjIyMjIyMjIyMjIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiISEhISEhHx8fHx8fHx8fHx8fHx8fICAgICAgICAgICAgICAgISEhISEhISEhIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiISEhISEhHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fICAgICAgICAgICAgISEhISEhISEhIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiISEhISEhISEhHh4eHh4eHh4eHh4eHh4eHh4eHx8fHx8fHx8fHx8fHx8fICAgICAgICAgISEhISEhISEhIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiISEhISEhISEhISEhISEhHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHx8fHx8fHx8fICAgICAgICAgISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhICAgNTU1NDQ0MzMzMzMzNDQ0NTU1Nzc3Ojo6PT09QEBAQ0NDRkZGSEhISkpKTExMTExMS0tLSkpKSEhIRUVFQkJCPz8/Ozs7ODg4NTU1MjIyMDAwLi4uLCwsKysrKSkpKSkpNTU1NDQ0NDQ0NDQ0NTU1NjY2OTk5PDw8Pz8/Q0NDR0dHS0tLTk5OUVFRUlJSU1NTUlJSUFBQTU1NSkpKRkZGQkJCPj4+Ojo6NjY2MzMzMTExLi4uLCwsKysrKSkpKCgoNTU1NDQ0NDQ0NDQ0NTU1Nzc3Ojo6Pj4+QkJCRkZGS0tLUFBQVFRUWFhYWlpaW1tbWlpaV1dXVFRUT09PSkpKRUVFQEBAPDw8ODg4NDQ0MTExLy8vLCwsKysrKSkpKCgoNTU1NDQ0NDQ0NDQ0NjY2ODg4PDw8QEBARUVFSkpKUFBQVlZWXFxcYWFhZGRkZWVlY2NjYGBgW1tbVVVVT09PSUlJQ0NDPj4+OTk5NTU1MjIyLy8vLCwsKysrKSkpKCgoNDQ0MzMzMzMzNDQ0NjY2OTk5PT09QkJCR0dHTk5OVlZWXV1dZWVla2trb29vcHBwbm5uampqZGRkXFxcVFRUTU1NRkZGPz8/Ojo6NjY2MjIyLy8vLCwsKioqKSkpKCgoMzMzMjIyMzMzNDQ0NjY2OTk5Pj4+Q0NDSkpKUlJSW1tbZWVlbm5udnZ2e3t7fHx8enp6dXV1bW1tY2NjWlpaUFBQSEhIQUFBOzs7NjY2MjIyLy8vLCwsKioqKCgoJycnMTExMTExMjIyMzMzNjY2OTk5Pj4+RERETExMVlZWYGBgbGxsd3d3gYGBh4eHiYmJh4eHgICAdnZ2a2trX19fVFRUSkpKQkJCPDw8NjY2MjIyLy8vLCwsKioqKCgoJycnLy8vLy8vMTExMjIyNTU1OTk5Pj4+RUVFTk5OWFhYZWVlcnJyf39/i4uLk5OTlpaWk5OTi4uLf39/cXFxY2NjV1dXTExMQ0NDPDw8NjY2MjIyLi4uKysrKSkpJycnJiYmLS0tLi4uLy8vMTExNDQ0ODg4Pj4+RUVFTk5OWlpaZ2dnd3d3hoaGk5OTnJycoKCgnJyck5OThYWFdnZ2ZmZmWFhYTU1NQ0NDPDw8NjY2MTExLS0tKysrKCgoJycnJSUlKysrLCwsLS0tLy8vMzMzNzc3PT09RERETk5OWlpaaGhoeXl5iYmJmJiYoqKipqamoqKimJiYiYmJeHh4Z2dnWVlZTExMQ0NDOzs7NTU1MDAwLS0tKioqKCgoJiYmJSUlKSkpKioqKysrLi4uMTExNTU1Ozs7QkJCTExMWFhYZ2dneHh4iYmJmJiYo6Ojp6eno6OjmZmZiYmJd3d3ZmZmV1dXS0tLQUFBOjo6NDQ0Ly8vLCwsKSkpJycnJSUlJCQkJiYmKCgoKSkpLCwsLy8vMzMzOTk5QEBASUlJVVVVY2Njc3NzhISEk5OTnp6eoqKinp6elJSUhYWFc3NzY2NjVFRUSEhIPz8/ODg4MjIyLi4uKioqKCgoJiYmJCQkIyMjJCQkJiYmJycnKioqLS0tMTExNjY2PT09RUVFUFBQXV1dbGxsfHx8iYmJk5OTl5eXlJSUioqKfHx8bGxsXV1dT09PREREPDw8NTU1MDAwLCwsKSkpJycnJSUlJCQkIiIiIiIiIyMjJSUlJycnKioqLi4uMzMzOTk5QEBASkpKVVVVYmJicHBwe3t7hISEh4eHhISEfHx8cHBwYmJiVVVVSUlJQEBAODg4MzMzLi4uKysrKCgoJiYmJCQkIyMjIiIiICAgIiIiIyMjJSUlKCgoKysrLy8vNTU1Ozs7Q0NDTExMV1dXYmJia2trcnJydHR0cnJybGxsYmJiV1dXTExMQ0NDOzs7NTU1MDAwLCwsKSkpJycnJSUlJCQkIiIiISEhHx8fICAgISEhIyMjJSUlKCgoLCwsMDAwNjY2PDw8Q0NDS0tLU1NTWlpaX19fYWFhYGBgW1tbVFRUS0tLQ0NDPDw8NjY2MTExLS0tKioqKCgoJiYmJCQkIyMjIiIiISEhHR0dHh4eICAgISEhIyMjJiYmKSkpLCwsMTExNjY2Ozs7QUFBR0dHS0tLT09PUFBQT09PTExMR0dHQUFBOzs7NjY2MTExLS0tKioqKCgoJiYmJSUlIyMjIiIiISEhISEhHBwcHR0dHh4eHx8fISEhIyMjJiYmKSkpLCwsMDAwNDQ0ODg4PDw8Pz8/QUFBQkJCQUFBPz8/PDw8ODg4NDQ0MDAwLS0tKioqKCgoJiYmJSUlJCQkIyMjIiIiISEhICAgGxsbHBwcHR0dHh4eICAgISEhJCQkJiYmKSkpKysrLi4uMTExNDQ0NjY2Nzc3ODg4Nzc3NTU1MzMzMTExLi4uKysrKSkpJycnJiYmJCQkIyMjIiIiIiIiISEhICAgICAgGhoaGxsbHBwcHR0dHh4eICAgIiIiIyMjJiYmKCgoKioqLCwsLS0tLy8vLy8vMDAwLy8vLi4uLS0tKysrKSkpKCgoJiYmJSUlJCQkIyMjIiIiISEhISEhICAgICAgHx8fGhoaGxsbGxsbHBwcHR0dHx8fICAgIiIiIyMjJSUlJiYmJycnKSkpKSkpKioqKioqKioqKSkpKCgoJycnJiYmJSUlJCQkIyMjIiIiIiIiISEhICAgICAgICAgHx8fHx8fGhoaGxsbGxsbHBwcHR0dHh4eHx8fICAgISEhIiIiIyMjJCQkJSUlJiYmJiYmJiYmJiYmJiYmJSUlJCQkJCQkIyMjIiIiIiIiISEhISEhICAgICAgHx8fHx8fHx8fHh4eGhoaGxsbGxsbHBwcHR0dHR0dHh4eHx8fICAgICAgISEhIiIiIiIiIyMjIyMjJCQkJCQkJCQkIyMjIyMjIiIiIiIiISEhISEhICAgICAgICAgHx8fHx8fHx8fHh4eHh4eGxsbGxsbHBwcHBwcHR0dHR0dHh4eHh4eHx8fHx8fICAgICAgISEhISEhIiIiIiIiIiIiIiIiIiIiIiIiIiIiISEhISEhICAgICAgICAgHx8fHx8fHx8fHh4eHh4eHh4eGxsbHBwcHBwcHBwcHR0dHR0dHh4eHh4eHh4eHh4eHx8fHx8fICAgICAgISEhISEhIiIiIiIiIiIiIiIiISEhISEhISEhICAgICAgICAgHx8fHx8fHx8fHh4eHh4eHh4eHBwcHBwcHR0dHR0dHR0dHR0dHh4eHh4eHh4eHh4eHh4eHx8fHx8fICAgISEhISEhISEhIiIiIiIiIiIiISEhISEhISEhICAgICAgICAgHx8fHx8fHx8fHh4eHh4eHh4eHR0dHR0dHR0dHR0dHh4eHh4eHh4eHh4eHh4eHh4eHx8fHx8fHx8fICAgISEhISEhISEhIiIiIiIiIiIiIiIiISEhISEhISEhICAgICAgICAgHx8fHx8fHx8fHx8fHh4eHR0dHR0dHh4eHh4eHh4eHh4eHh4eHh4eHh4eHx8fHx8fHx8fICAgICAgISEhISEhIiIiIiIiIiIiIiIiIiIiIiIiISEhISEhISEhISEhICAgICAgICAgHx8fHx8fHx8fHh4eHh4eHh4eHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fICAgICAgISEhISEhIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiISEhISEhISEhICAgICAgICAgHx8fHx8fHh4eHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fICAgICAgICAgISEhISEhIiIiIiIiIiIiIiIiIyMjIyMjIyMjIiIiIiIiIiIiIiIiISEhISEhISEhISEhICAgICAgICAgHx8fHx8fHx8fICAgICAgICAgICAgICAgICAgICAgICAgISEhISEhIiIiIiIiIiIiIyMjIyMjIyMjIyMjIyMjIyMjIyMjIiIiIiIiIiIiIiIiISEhISEhISEhISEhICAgICAgICAgICAgICAgICAgICAgICAgISEhISEhISEhISEhISEhIiIiIiIiIiIiIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIiIiIiIiIiIiIiIiISEhISEhISEhKysrKysrLCwsLS0tLi4uMDAwMjIyNDQ0NjY2ODg4OTk5OTk5OTk5ODg4Nzc3NTU1NDQ0MjIyMTExLy8vLi4uLS0tLCwsKysrKioqKioqKioqKioqKysrLCwsLS0tLi4uKysrKysrLCwsLS0tLi4uMDAwMzMzNTU1ODg4Ojo6Ozs7PDw8PDw8Ozs7OTk5Nzc3NTU1MzMzMTExLy8vLi4uLS0tLCwsKysrKioqKSkpKSkpKioqKioqKysrLCwsLS0tKioqKysrKysrLS0tLi4uMTExMzMzNjY2OTk5PDw8Pj4+Pz8/Pz8/PT09Ozs7OTk5NjY2NDQ0MTExMDAwLi4uLS0tKysrKioqKioqKSkpKSkpKSkpKSkpKioqKysrKysrKioqKioqKysrLCwsLi4uMTExNDQ0Nzc3Ozs7Pj4+QEBAQkJCQkJCQEBAPT09Ojo6Nzc3NDQ0MjIyLy8vLi4uLCwsKysrKioqKSkpKCgoKCgoKCgoKCgoKSkpKSkpKioqKSkpKSkpKioqLCwsLi4uMDAwMzMzNzc3Ozs7Pz8/QkJCREREREREQkJCPz8/Ozs7Nzc3NDQ0MTExLy8vLS0tLCwsKioqKSkpKCgoKCgoJycnJycnJycnJycnJycnKCgoKCgoKCgoKSkpKysrLS0tLy8vMzMzNzc3Ozs7Pz8/Q0NDRUVFRUVFQ0NDQEBAPDw8Nzc3NDQ0MTExLy8vLS0tKysrKioqKSkpKCgoJycnJiYmJiYmJiYmJiYmJiYmJiYmJycnJycnKCgoKSkpKysrLi4uMTExNTU1Ojo6Pj4+QkJCRERERUVFQ0NDPz8/Ozs7Nzc3MzMzMDAwLi4uLCwsKioqKSkpKCgoJycnJiYmJSUlJSUlJCQkJCQkJCQkJCQkJiYmJiYmJycnKCgoKioqLCwsLy8vMzMzNzc3PDw8Pz8/QkJCQkJCQUFBPj4+OTk5NTU1MjIyLy8vLS0tKysrKSkpKCgoJycnJSUlJSUlJCQkIyMjIyMjIiIiIiIiIiIiJCQkJSUlJSUlJiYmKCgoKioqLS0tMDAwNDQ0ODg4Ozs7Pj4+Pj4+PT09Ojo6Nzc3MzMzMDAwLS0tKysrKSkpKCgoJycnJSUlJCQkIyMjIiIiIiIiISEhISEhICAgICAgIyMjIyMjJCQkJSUlJiYmKCgoKioqLS0tMDAwNDQ0NjY2OTk5OTk5ODg4NjY2MzMzMDAwLi4uKysrKioqKCgoJycnJSUlJCQkIyMjIiIiISEhICAgICAgHx8fHx8fHh4eISEhIiIiIiIiIyMjJCQkJiYmKCgoKioqLCwsLy8vMTExMzMzNDQ0MzMzMjIyMDAwLS0tKysrKSkpKCgoJiYmJSUlJCQkIyMjIiIiISEhICAgHx8fHh4eHh4eHR0dHR0dICAgICAgICAgISEhIiIiIyMjJSUlJycnKSkpKysrLS0tLi4uLi4uLi4uLS0tLCwsKioqKSkpJycnJiYmJSUlIyMjIiIiISEhICAgHx8fHh4eHR0dHR0dHBwcHBwcGxsbHh4eHh4eHx8fHx8fICAgISEhIyMjJCQkJSUlJycnKCgoKSkpKioqKioqKSkpKCgoJycnJiYmJSUlJCQkIyMjIiIiISEhICAgHx8fHh4eHR0dHBwcGxsbGxsbGhoaGhoaHR0dHR0dHR0dHh4eHh4eHx8fICAgISEhIyMjJCQkJSUlJiYmJiYmJiYmJiYmJSUlJSUlJCQkIyMjIiIiISEhICAgHx8fHh4eHR0dHBwcHBwcGxsbGhoaGRkZGRkZGRkZGxsbGxsbHBwcHBwcHR0dHR0dHh4eHx8fICAgISEhIiIiIiIiIyMjIyMjIyMjIyMjIiIiISEhISEhICAgHx8fHx8fHh4eHR0dHBwcGxsbGhoaGhoaGRkZGBgYGBgYFxcXGhoaGhoaGhoaGxsbGxsbHBwcHBwcHR0dHh4eHx8fHx8fICAgICAgICAgICAgICAgICAgICAgHx8fHx8fHh4eHR0dHBwcHBwcGxsbGhoaGRkZGRkZGBgYFxcXFxcXFxcXGRkZGRkZGRkZGhoaGhoaGhoaGxsbHBwcHBwcHR0dHR0dHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHR0dHR0dHBwcHBwcGxsbGhoaGRkZGRkZGBgYFxcXFxcXFhYWFhYWGBgYGBgYGBgYGRkZGRkZGRkZGhoaGhoaGxsbGxsbHBwcHBwcHBwcHR0dHR0dHR0dHR0dHR0dHR0dHBwcHBwcHBwcGxsbGhoaGhoaGRkZGBgYGBgYFxcXFhYWFhYWFhYWGBgYGBgYGBgYGBgYGBgYGRkZGRkZGRkZGhoaGhoaGxsbGxsbGxsbGxsbHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcGxsbGhoaGhoaGRkZGBgYGBgYFxcXFxcXFhYWFhYWFxcXFxcXFxcXGBgYGBgYGBgYGRkZGRkZGRkZGhoaGhoaGhoaGhoaGxsbGxsbGxsbHBwcHBwcHBwcHBwcHBwcHBwcHBwcGxsbGhoaGhoaGRkZGBgYGBgYFxcXFhYWFhYWFxcXFxcXGBgYGBgYGBgYGBgYGRkZGRkZGRkZGRkZGhoaGhoaGhoaGxsbGxsbGxsbHBwcHBwcHR0dHR0dHR0dHR0dHBwcHBwcGxsbGxsbGhoaGRkZGBgYGBgYFxcXFhYWGBgYGBgYGBgYGBgYGBgYGRkZGRkZGRkZGhoaGhoaGhoaGhoaGxsbGxsbGxsbHBwcHBwcHR0dHR0dHR0dHR0dHR0dHR0dHR0dHBwcHBwcGxsbGhoaGRkZGRkZGBgYFxcXGBgYGBgYGRkZGRkZGRkZGRkZGhoaGhoaGhoaGxsbGxsbGxsbGxsbGxsbHBwcHBwcHBwcHR0dHR0dHR0dHh4eHh4eHR0dHR0dHR0dHBwcHBwcGxsbGhoaGhoaGRkZGBgYGRkZGRkZGhoaGhoaGhoaGhoaGxsbGxsbGxsbGxsbHBwcHBwcHBwcHBwcHBwcHBwcHBwcHR0dHR0dHR0dHh4eHh4eHh4eHR0dHR0dHR0dHBwcHBwcGxsbGhoaGhoaGRkZGhoaGhoaGxsbGxsbGxsbGxsbHBwcHBwcHBwcHBwcHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHBwcHBwcGxsbGxsbGhoaGxsbGxsbHBwcHBwcHBwcHBwcHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHBwcHBwcHBwcGxsbGxsbHBwcHBwcHR0dHR0dHR0dHR0dHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHBwcHBwcHBwcGxsbHR0dHR0dHh4eHh4eHh4eHh4eHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHh4eHh4eHh4eHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHBwcHBwcHBwcHh4eHh4eHh4eHx8fHx8fHx8fHx8fHx8fICAgICAgICAgICAgHx8fHx8fHx8fHx8fHh4eHh4eHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHBwcHBwcHx8fHx8fHx8fHx8fICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgHx8fHx8fHh4eHh4eHh4eHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHx8fICAgICAgICAgICAgICAgISEhISEhISEhISEhISEhISEhISEhICAgICAgICAgHx8fHx8fHx8fHh4eHh4eHh4eHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dHR0dICAgICAgICAgISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhISEhICAgICAgICAgHx8fHx8fHx8fHh4eHh4eHh4eHh4eHh4eHR0dHR0dHR0dHR0dHR0dHR0dNjY2NTU1NTU1NjY2Nzc3OTk5Ozs7PT09Pj4+Pj4+PT09Ozs7OTk5Nzc3NTU1MzMzNjY2NTU1NTU1NTU1Nzc3Ojo6PDw8Pz8/QEBAQEBAPj4+PDw8OTk5NjY2NDQ0MjIyNTU1NDQ0NDQ0NTU1Nzc3Ojo6PT09QEBAQUFBQUFBPz8/PDw8OTk5NjY2MzMzMTExNDQ0MzMzMjIyMzMzNTU1OTk5PDw8QEBAQUFBQUFBPz8/Ozs7Nzc3NDQ0MTExLy8vMjIyMTExMTExMTExMzMzNjY2Ojo6Pj4+Pz8/Pz8/PT09OTk5NTU1MjIyLy8vLS0tMTExLy8vLi4uLy8vMDAwMzMzNzc3Ojo6Ozs7Ozs7ODg4NTU1MjIyLi4uLCwsKioqLi4uLS0tLCwsLCwsLS0tLy8vMjIyNDQ0NTU1NTU1MzMzMDAwLS0tKysrKSkpKCgoLCwsKysrKSkpKSkpKSkpKysrLCwsLi4uLy8vLy8vLS0tKysrKSkpJycnJiYmJSUlKioqKCgoJycnJiYmJiYmJycnJycnKCgoKSkpKSkpKCgoJycnJSUlJCQkIyMjIyMjKCgoJiYmJSUlJCQkJCQkJCQkJCQkJCQkJSUlJSUlJCQkIyMjIyMjIiIiISEhISEhJiYmJSUlJCQkIyMjIiIiIiIiIiIiIiIiIiIiIiIiIiIiISEhISEhICAgICAgICAgJSUlJCQkIyMjIiIiISEhISEhISEhISEhISEhISEhISEhICAgICAgICAgHx8fHx8fJCQkIyMjIiIiISEhISEhISEhISEhISEhISEhISEhICAgICAgICAgHx8fHx8fHx8fIyMjIiIiIiIiISEhISEhISEhISEhISEhISEhISEhICAgICAgICAgICAgHx8fHx8fIyMjIiIiIiIiISEhISEhISEhISEhISEhISEhISEhISEhICAgICAgICAgICAgHx8fIyMjIiIiIiIiIiIiIiIiISEhISEhIiIiISEhISEhISEhISEhISEhICAgICAgICAgLi4uLy8vMDAwMTExMjIyMjIyMjIyMzMzMzMzNTU1NjY2ODg4OTk5Ojo6Ozs7PDw8LCwsLS0tLy8vMDAwMTExMTExMjIyMjIyMzMzNTU1NjY2ODg4OTk5Ojo6Ozs7PDw8KioqLCwsLS0tLy8vMDAwMDAwMTExMTExMjIyNDQ0NjY2ODg4OTk5Ojo6Ojo6PDw8KCgoKSkpKysrLCwsLS0tLi4uLy8vMDAwMTExMzMzNTU1Nzc3Nzc3ODg4OTk5Ojo6JSUlJycnKCgoKSkpKioqKysrLCwsLS0tLy8vMTExMzMzNDQ0NTU1NjY2Nzc3ODg4IyMjJCQkJSUlJiYmJycnKCgoKCgoKioqLCwsLi4uLy8vMTExMjIyMjIyNDQ0NTU1ISEhISEhIiIiIiIiIyMjJCQkJSUlJiYmKCgoKioqKysrLS0tLi4uLy8vMDAwMjIyHx8fHx8fHx8fHx8fICAgISEhIiIiIyMjJCQkJiYmJycnKCgoKioqKysrLS0tLy8vHR0dHR0dHR0dHR0dHh4eHh4eHx8fICAgISEhIiIiJCQkJSUlJiYmKCgoKSkpKysrHBwcHBwcHBwcHBwcHBwcHR0dHh4eHh4eHx8fICAgISEhIiIiIyMjJSUlJycnKSkpHBwcHBwcHBwcHBwcHBwcHR0dHR0dHh4eHh4eHx8fICAgISEhIiIiIyMjJSUlJiYmHBwcHBwcHBwcHBwcHBwcHR0dHR0dHh4eHh4eHh4eHx8fICAgISEhIiIiIyMjJSUlHBwcHBwcHBwcHR0dHR0dHR0dHh4eHh4eHh4eHx8fHx8fHx8fICAgISEhIiIiIyMjHR0dHR0dHR0dHR0dHh4eHh4eHh4eHx8fHx8fHx8fHx8fICAgICAgISEhIiIiIyMjHR0dHR0dHh4eHh4eHh4eHx8fHx8fHx8fHx8fHx8fICAgICAgICAgISEhISEhIiIiHh4eHh4eHh4eHx8fHx8fHx8fICAgICAgICAgICAgICAgICAgISEhISEhISEhIiIiLi4uLi4uLi4uLi4uLi4uLy8vMDAwMTExMjIyMjIyMzMzMzMzMjIyMjIyMjIyMzMzLy8vLy8vLy8vLy8vLy8vLy8vMDAwMTExMjIyMjIyMjIyMjIyMjIyMzMzMzMzNDQ0MDAwMDAwMDAwLy8vLy8vMDAwMDAwMTExMjIyMjIyMjIyMjIyMzMzMzMzNDQ0NjY2MTExMTExMTExMDAwMDAwMDAwMTExMjIyMjIyMzMzMzMzMzMzMzMzNDQ0NjY2ODg4MjIyMjIyMTExMTExMTExMTExMjIyMzMzMzMzMzMzMzMzNDQ0NDQ0NjY2ODg4Ojo6MjIyMjIyMjIyMjIyMjIyMzMzNDQ0NTU1NTU1NTU1NTU1NTU1NTU1Nzc3OTk5Ozs7MjIyMjIyMjIyMjIyMzMzNDQ0NjY2Nzc3ODg4Nzc3NjY2NjY2NjY2ODg4Ojo6PDw8MzMzMzMzMzMzMzMzNDQ0NTU1ODg4OTk5OTk5OTk5Nzc3Nzc3Nzc3ODg4Ojo6PDw8MzMzMzMzMzMzNDQ0NDQ0NjY2ODg4Ojo6Ojo6OTk5ODg4Nzc3Nzc3ODg4Ojo6Ozs7NDQ0NDQ0NDQ0NDQ0NTU1Nzc3ODg4Ojo6Ojo6OTk5ODg4Nzc3NjY2Nzc3ODg4Ojo6NjY2NjY2NTU1NjY2NjY2Nzc3OTk5Ojo6Ojo6OTk5Nzc3NjY2NjY2NjY2Nzc3ODg4Nzc3Nzc3Nzc3Nzc3ODg4OTk5Ojo6Ozs7Ozs7Ojo6ODg4Nzc3NjY2NjY2NjY2Nzc3OTk5OTk5OTk5OTk5Ojo6PDw8PT09PT09PT09PDw8Ojo6ODg4Nzc3NjY2NjY2NjY2Ojo6Ojo6Ozs7PDw8Pj4+Pz8/QEBAQUFBQUFBPz8/PT09Ozs7OTk5Nzc3NjY2NjY2Ozs7PDw8Pj4+Pz8/QUFBQ0NDRUVFRkZGRUVFREREQUFBPj4+PDw8OTk5Nzc3NjY2PT09Pz8/QEBAQ0NDRkZGSEhISkpKS0tLSkpKSEhIRkZGQkJCPz8/PDw8OTk5Nzc3IiIiIyMjIyMjIyMjJCQkJCQkJSUlJSUlJSUlJSUlJSUlJCQkJCQkJCQkIyMjIyMjIiIiIiIiIyMjIyMjIyMjJCQkJCQkJCQkJSUlJCQkJCQkJCQkJCQkIyMjIyMjIiIiISEhIiIiIiIiIyMjIyMjIyMjJCQkJCQkJCQkJCQkJCQkJCQkIyMjIyMjIyMjIiIiISEhISEhIiIiIiIiIyMjIyMjJCQkJCQkJCQkJCQkJCQkJCQkIyMjIyMjIiIiIiIiISEhISEhIiIiIiIiIyMjIyMjJCQkJCQkJCQkJCQkJCQkIyMjIyMjIyMjIiIiIiIiISEhISEhIiIiIiIiIyMjIyMjJCQkJCQkJCQkJCQkJCQkJCQkIyMjIyMjIiIiIiIiICAgISEhIiIiIiIiIyMjJCQkJCQkJCQkJCQkJCQkJCQkJCQkIyMjIyMjIiIiIiIiICAgISEhIiIiIiIiIyMjJCQkJCQkJCQkJCQkJCQkJCQkJCQkIyMjIyMjIiIiIiIiICAgISEhIiIiIiIiIyMjJCQkJCQkJCQkJCQkJCQkJCQkJCQkIyMjIyMjIiIiIiIiICAgISEhISEhIiIiIyMjIyMjJCQkJCQkJCQkJCQkJCQkIyMjIyMjIiIiIiIiIiIiICAgICAgISEhIiIiIiIiIyMjIyMjIyMjJCQkIyMjIyMjIyMjIiIiIiIiIiIiISEhICAgICAgISEhISEhIiIiIiIiIyMjIyMjIyMjIyMjIyMjIiIiIiIiIiIiISEhISEhHx8fICAgICAgISEhISEhIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiISEhISEhISEhHx8fHx8fICAgICAgISEhISEhISEhIiIiIiIiIiIiIiIiISEhISEhISEhISEhISEhHx8fHx8fHx8fICAgICAgICAgISEhISEhISEhISEhISEhISEhISEhISEhICAgICAgHh4eHx8fHx8fHx8fHx8fICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgPj4+QEBAQ0NDRkZGSUlJTExMT09PUFBQT09PTU1NSUlJRUVFQUFBPj4+Ozs7ODg4Pj4+QUFBRERESEhITExMUVFRVFRUVVVVVVVVUlJSTU1NSEhIQ0NDPj4+Ozs7ODg4Pj4+QUFBRUVFSUlJT09PVVVVWVlZXFxcW1tbV1dXUVFRSkpKREREPz8/Ojo6Nzc3PDw8QEBARERESkpKUVFRWFhYXl5eYWFhYGBgW1tbVFRUTExMREREPj4+Ojo6NjY2Ojo6Pj4+Q0NDSkpKUlJSWlpaYWFhZWVlZGRkXl5eVVVVTExMREREPT09ODg4NTU1ODg4Ozs7QUFBSEhIUFBQWVlZYWFhZWVlY2NjXV1dVFRUSkpKQkJCOzs7NjY2MzMzNDQ0ODg4PT09RERETExMVFRUXFxcYGBgXl5eWFhYUFBQR0dHPz8/OTk5NDQ0MTExMTExNDQ0OTk5Pj4+RUVFTU1NU1NTVlZWVVVVUFBQSUlJQUFBOjo6NTU1MTExLi4uLi4uMDAwNDQ0OTk5Pj4+RERESEhIS0tLSkpKRkZGQUFBOzs7NjY2MTExLi4uLCwsKysrLS0tMDAwMzMzNzc3Ozs7Pj4+QEBAPz8/PT09OTk5NTU1MTExLi4uKysrKioqKCgoKioqLCwsLi4uMTExMzMzNTU1NjY2NjY2NTU1MjIyMDAwLS0tKysrKSkpKCgoJiYmJycnKSkpKioqLCwsLi4uLy8vMDAwMDAwLy8vLS0tLCwsKioqKCgoJycnJiYmJSUlJSUlJycnKCgoKSkpKioqKysrKysrKysrKysrKioqKSkpKCgoJycnJiYmJSUlJCQkJCQkJSUlJiYmJycnJycnKCgoKCgoKCgoKCgoKCgoJycnJiYmJSUlJSUlJCQkIyMjIyMjJCQkJSUlJSUlJiYmJiYmJycnJycnJycnJiYmJiYmJSUlJSUlJCQkJCQkIyMjIyMjJCQkJCQkJCQkJSUlJSUlJiYmJiYmJiYmJSUlJSUlJSUlJCQkJCQkIyMjMjIyMjIyMjIyMjIyMzMzMzMzMzMzMjIyMTExMDAwLy8vLi4uLS0tLS0tLS0tLS0tMTExMTExMTExMjIyMjIyMzMzMzMzMjIyMTExLy8vLi4uLS0tLCwsLCwsKysrKysrMDAwMDAwMDAwMTExMjIyMjIyMjIyMTExMDAwLi4uLS0tKysrKysrKioqKioqKioqLi4uLi4uLy8vLy8vMDAwMTExMTExMDAwLy8vLS0tKysrKioqKSkpKCgoKCgoKCgoLCwsLCwsLCwsLS0tLi4uLy8vLy8vLi4uLS0tKysrKSkpKCgoJycnJiYmJiYmJSUlKioqKSkpKioqKioqKysrLCwsLCwsLCwsKioqKCgoJycnJSUlJCQkJCQkIyMjIyMjJycnJycnJycnJycnKCgoKCgoKCgoKCgoJycnJSUlJCQkIyMjIiIiISEhISEhISEhJCQkJCQkJCQkJCQkJCQkJSUlJSUlJCQkJCQkIyMjIiIiISEhICAgHx8fHx8fHx8fIiIiIiIiIiIiISEhIiIiIiIiIiIiISEhISEhICAgICAgHx8fHh4eHh4eHR0dHR0dICAgICAgICAgICAgICAgICAgICAgICAgHx8fHx8fHh4eHh4eHR0dHR0dHR0dHBwcHx8fHx8fHx8fHx8fHx8fHx8fHh4eHh4eHh4eHh4eHh4eHh4eHR0dHR0dHBwcHBwcHx8fHx8fHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHR0dHR0dHR0dHBwcHBwcHx8fHx8fHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHR0dHR0dHR0dHBwcHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHh4eHh4eHh4eHh4eHR0dHR0dHR0dHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHh4eHh4eHh4eHh4eHR0dICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgHx8fHx8fHx8fHh4eHh4eHh4ePT09PDw8Ojo6Nzc3NDQ0MTExMTExMDAwPDw8Ozs7OTk5NjY2MjIyMDAwLy8vLy8vOzs7OTk5Nzc3MzMzLy8vLi4uLi4uLS0tOTk5Nzc3MzMzLy8vLCwsLCwsLCwsKysrNjY2MzMzLy8vKioqKSkpKioqKioqKSkpMzMzMDAwLCwsJycnJycnKCgoKCgoKCgoMDAwLCwsKCgoJSUlJSUlJiYmJiYmJiYmLS0tKSkpJSUlJCQkJCQkJCQkJCQkJCQkKysrLCwsLS0tMTExNTU1ODg4Ojo6PDw8KioqKioqKysrLi4uMzMzNzc3Ojo6Ozs7KCgoKSkpKSkpKioqMDAwNTU1ODg4Ojo6JiYmJiYmJiYmJiYmLCwsMTExNTU1ODg4JCQkJCQkJCQkJCQkJycnLi4uMjIyNTU1IiIiIiIiIiIiIiIiJCQkKioqLy8vMjIyISEhISEhISEhISEhIiIiJiYmLCwsLy8vICAgICAgICAgICAgISEhJCQkKCgoLS0tLCwsLS0tLi4uMDAwMDAwMTExMTExMTExLS0tLi4uLy8vMTExMjIyMjIyMjIyMTExLi4uMDAwMTExMzMzNDQ0NDQ0MzMzMjIyMjIyNDQ0NjY2ODg4OTk5ODg4NjY2NTU1NjY2ODg4Ojo6PDw8PT09PDw8Ojo6OTk5OTk5Ozs7PT09Pz8/QEBAPz8/PT09Ozs7PDw8PT09Pz8/QEBAQUFBQEBAPz8/PT09PT09Pj4+QEBAQUFBQUFBQUFBQEBAPj4+LCwsLCwsLCwsLCwsLCwsLCwsKysrKysrJycnKCgoKCgoKCgoKCgoJycnJycnJycnIiIiIiIiIiIiIyMjIyMjIiIiIiIiIyMjICAgICAgICAgISEhISEhISEhISEhIiIiICAgICAgICAgISEhISEhISEhISEhIiIiHx8fHx8fICAgISEhISEhICAgISEhIyMjHx8fHx8fICAgICAgICAgICAgISEhIyMjICAgICAgICAgICAgICAgISEhIiIiIyMjPT09Pz8/QEBAQUFBQUFBQUFBQEBAPz8/PT09Pj4+QEBAQEBAQUFBQEBAPz8/Pj4+Ozs7PT09Pj4+Pz8/QEBAPz8/Pj4+PDw8OTk5Ozs7PDw8PT09PT09PT09Ozs7Ojo6Nzc3ODg4Ojo6Ojo6Ojo6OTk5ODg4Nzc3NDQ0NjY2Nzc3Nzc3NjY2NjY2NTU1NTU1MTExMzMzMzMzMzMzMzMzMjIyMjIyMTExLy8vLy8vMDAwMDAwLy8vLy8vLi4uLi4uMDAwMDAwMDAwLy8vLi4uLS0tLCwsKysrLy8vLy8vLi4uLS0tLCwsKysrKioqKioqLS0tLS0tLCwsKysrKSkpKCgoKCgoKCgoKysrKioqKSkpKCgoJiYmJSUlJiYmJiYmKSkpKCgoJiYmJCQkIyMjIyMjIyMjJCQkJycnJiYmJCQkIiIiIiIiIiIiIiIiIiIiJSUlJCQkIiIiISEhISEhISEhISEhISEhJCQkIiIiISEhICAgICAgICAgICAgICAg`,dx=32,fx=class{mesh;box=new vl(new Float32Array(128),4).setUsage(bn);cast=new vl(new Float32Array(128),4).setUsage(bn);n=0;m=new H;q=new vr;e=new Si;one=new B(1,1,1);constructor(){let e=new sp(2,2).rotateX(-Math.PI/2);e.setAttribute(`box`,this.box).setAttribute(`fall`,this.cast),this.mesh=new El(e,new bp({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,vertexShader:`
        attribute vec4 box, fall; varying vec2 p; varying vec4 b, c;
        void main(){
          b = box; c = fall;
          // Big enough for the car and all of its shadow
          vec2 far = fall.xy * (fall.z + box.z), least = min(vec2(0.), far) - box.xy - 1.1, most = max(vec2(0.), far) + box.xy + 1.1;
          p = mix(least, most, position.xz * .5 + .5);
          gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(p.x, 0., p.y, 1.);
        }`,fragmentShader:`
        varying vec2 p; varying vec4 b, c;
        float block(vec2 q, vec2 half2, float r){ vec2 d = abs(q) - half2 + r; return length(max(d, 0.)) + min(max(d.x, d.y), 0.) - r; }
        // How much of the sun a block between two heights keeps off
        float thrown(vec2 q, vec2 half2, float low, float high){
          float most = 0.;
          for (int i = 0; i < 7; i++) {
            float h = c.z + mix(low, high, float(i) / 6.), soft = .07 + h * .13;
            most = max(most, 1. - smoothstep(-soft, soft, block(q - c.xy * h, half2, .22)));
          }
          return most;
        }
        void main(){
          bool tall = b.z > 2.;
          float sun = thrown(p, b.xy, .25, tall ? b.z : b.z * .58);
          // The cabin's narrower, and set back
          if (!tall) sun = max(sun, thrown(p - vec2(0., b.y * .16), b.xy * vec2(.86, .72), b.z * .55, b.z));
          float up = exp(-c.z * 2.4);
          float under = (1. - smoothstep(-.34, .42, block(p, b.xy, .3))) * .8;
          vec2 w = vec2(abs(p.x) - b.x + .14, abs(p.y) - b.y * .655);
          under = max(under, (1. - smoothstep(.08, .46, length(w * vec2(1., .62)))) * .92) * up;
          float a = 1. - (1. - sun * c.w) * (1. - under);
          gl_FragColor = vec4(mix(vec3(.011, .017, .08), vec3(.004, .005, .014), under / max(a, .001)), a * b.w);
        }`}),dx),this.mesh.frustumCulled=!1}begin(){this.n=0}add(e,t,n,r,i,a,o,s,c,l){if(this.n>=dx||s<=0)return;let u=this.n++;this.mesh.setMatrixAt(u,this.m.compose(e,this.q.setFromEuler(this.e.set(t,n,0,`YXZ`)),this.one));let[d,f]=[Math.sin(n),Math.cos(n)],[p,m]=[-c.x/Math.max(c.y,.5),-c.z/Math.max(c.y,.5)];this.box.setXYZW(u,r,i,a,s),this.cast.setXYZW(u,p*f-m*d,p*d+m*f,o,l)}end(){this.mesh.count=this.n,this.mesh.instanceMatrix.needsUpdate=this.box.needsUpdate=this.cast.needsUpdate=!0}},px=`
        // Curtains of light: a wavering lower edge, bright, going up in rays
        vec3 curtain(vec3 d, float k){ float a=atan(d.x,-d.z), t=wind*.08+k*2.1;
          float w=a+.16*sin(a*3.+t*1.7+k)+.07*sin(a*8.-t*2.3+k*4.);
          float foot=.13+k*.11+.07*sin(w*4.+t+k*1.9)+.035*sin(w*11.-t*1.6+k), h=d.y-foot; if(h<-.012||h>1.) return vec3(0.);
          float ray=.5+.28*sin(w*46.+sin(w*17.+t*2.)*2.4)+.22*sin(w*97.-t*3.+k*3.), tall=(.13+.17*ray)*(1.1-.12*k);
          float on=smoothstep(-.012,.022,h)*exp(-max(h,0.)/tall)*(.4+.75*ray)*smoothstep(-.35,.5,sin(w*2.+t*.6+k*2.4));
          vec3 c=mix(vec3(.18,1.,.56),vec3(.12,.72,1.),smoothstep(.02,.17,h)); return mix(c,vec3(.82,.28,.95),smoothstep(.09,.25,h))*on; }`,mx=260;function hx(){let e=new ha,t=new K(new cp(1900,32,24),new bp({side:1,depthWrite:!1,uniforms:{high:$.high,mid:$.mid,low:$.low,aurora:$.aurora,wind:y4,stars:$.stars,at0:$.suns[0].at,at1:$.suns[1].at,color0:$.suns[0].color,color1:$.suns[1].color,look0:$.suns[0].look,look1:$.suns[1].look},vertexShader:`varying vec3 v; void main(){ v=normalize(position); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,fragmentShader:`uniform vec3 high,mid,low,at0,at1,color0,color1,look0,look1; uniform float stars, aurora, wind; varying vec3 v;
${px}
        // A glow, and in it the disc of a low sun, or a bigger, paler moon
        vec3 shine(vec3 c, vec3 d, vec3 at, vec3 tint, vec3 look){
          float g = max(dot(d, at), 0.);
          c = mix(c, tint, pow(g, look.x) * look.y);
          c = mix(c, vec3(1., .95, .8), smoothstep(.9975, .9985, g) * clamp(look.z, 0., 1.) * .9 * step(look.x, 40.));
          return mix(c, vec3(1., .98, .9), smoothstep(.9988, .9991, g) * clamp(look.z, 0., 1.) * step(40., look.x));
        }
        void main(){ float y=normalize(v).y; vec3 c=mix(low,mid,smoothstep(-.02,.2,y)); c=mix(c,high,smoothstep(.12,.62,y));
        vec3 d=normalize(v); c=shine(shine(c,d,at0,color0,look0),d,at1,color1,look1); if(aurora>0.) for(int i=0;i<3;i++) c+=curtain(d,float(i))*aurora*(.95-.2*float(i)); gl_FragColor=vec4(c,1.);
        #include <colorspace_fragment>
        }`}));t.renderOrder=-10,e.add(t);let n=b(31),r=[{z:-420,h:120,c:`#6f8f78`,w:.0075},{z:-560,h:185,c:`#6f9db4`,w:.0058},{z:-780,h:270,c:`#86b6dc`,w:.0044},{z:-1100,h:370,c:`#a9d0ee`,w:.0034}],i=[],a={value:0},o=new bp({uniforms:{sea:a,tint:$.range,much:$.rangeMix},vertexShader:`attribute vec4 color; attribute float low; uniform float sea; varying vec4 c; void main(){ c=color; gl_Position=projectionMatrix*modelViewMatrix*vec4(position.x,mix(position.y,low,sea),position.z,1.); }`,fragmentShader:`uniform vec3 tint; uniform float much; varying vec4 c; void main(){ gl_FragColor=vec4(mix(c.rgb,tint*c.a,much),1.);
#include <colorspace_fragment>
}`});r.forEach(({z:t,h:n,c:r,w:a},s)=>{let c=new sp(-t*5.2,n+160,mx,14),l=c.attributes.position,u=new Float32Array(l.count*4),d=new Float32Array(l.count),f=new U(r);for(let e=0;e<l.count;e++){let r=l.getX(e),i=(l.getY(e)+(n+160)/2)/(n+160),o=(.28+T2(r*a+s*31.7+4,s*7.3,6)*.95)*n,c=-90+i*(o+90);d[e]=-90+i*(o*(1-.97*_r.smoothstep(-r/t,.02,.2)*(s<3?1:.86))+76);let p=T2(r*a*5+i*2,i*4+s*9,4),m=-t-(1-i)*130-(p-.5)*70;l.setXYZ(e,Math.sin(-r/t)*m,c,-Math.cos(-r/t)*m);let h=f.clone();s===0&&h.lerp(new U(p>.55?`#d8743a`:`#b9a548`),.55*_r.smoothstep(p,.35,.65)),h.lerp(new U(`#d9eefb`),(1-i)*(.3+s*.06)),h.multiplyScalar(.62+p*.76),h.toArray(u,e*4),u[e*4+3]=.82+p*.3+s*.08}c.setAttribute(`color`,new is(u,4)).setAttribute(`low`,new is(d,1));let p=[];for(let e=0;e<mx;e++)for(let t=0;t<14;t++){let n=t*261+e;p.push(n,n+mx+1,n+1,n+mx+1,n+mx+2,n+1)}c.setIndex(p),i.push(c);let m=new K(c,o);m.frustumCulled=!1,e.add(m)});let s=e=>o4([896,560],(t,n,r)=>{let i=b(e),a=new Float32Array(n*r).fill(-1),[o,s]=[new Float32Array(n*r),new Float32Array(n*r)],c=r*.76,l=(e,t,i,c,l)=>{for(let u=Math.max(0,Math.floor(t-i));u<Math.min(r,t+i);u++)for(let r=Math.max(0,Math.floor(e-i));r<Math.min(n,e+i);r++){let[d,f]=[(r-e)/i,(u-t)/i],p=1-d*d-f*f,m=u*n+r,h=Math.sqrt(Math.max(p,0))*i;p<=0||h<a[m]||(a[m]=h,o[m]=c*.62+d*.5,s[m]=l*.62+f*.5)}};for(let e=0;e<6;e++){let t=e/5,a=r*(.13+i()*.13)*(1.2-Math.abs(t-.45)),[o,s]=[n*(.2+.6*t),c-a*(.5+i()*.9)];l(o,s,a*.95,0,0);for(let e=0;e<70;e++){let[e,t]=[i()*7,.55+i()*.5],[n,r]=[Math.cos(e)*t,Math.sin(e)*t*.9];l(o+n*a,s+r*a,a*(.12+i()*.26),n,r)}}let u=t.createImageData(n,r),d=_r.smoothstep;for(let e=0;e<n*r;e++){if(a[e]<0)continue;let t=Math.floor(e/n)/r,i=d(o[e]*.55-s[e]*.8+.35-d(t,.45,.76)*.55,-.35,.6);u.data.set([168+87*i,196+58*i,232+18*i,255*d(a[e],0,9)*(1-d(t,.68,.78))],e*4)}t.putImageData(u,0,0),t.filter=`blur(3px)`,t.globalAlpha=.6,t.drawImage(t.canvas,0,0)}),c=[3,14,27].map(e=>new wc({map:s(e),transparent:!0,depthWrite:!1,fog:!1})),l=[];for(let[t,r,i]of[[.2,330,900],[-.28,420,980],[.62,380,1e3],[.42,700,620],[.03,760,560],[-.5,800,620],[.85,760,620],[-.9,360,1e3],[1.25,400,1e3],[-1.3,640,760],[1.7,600,800],[-1.8,420,1e3]]){let a=new K(new sp(i,i*.62),c[Math.floor(n()*3)]);r<500&&l.push({m:a,y:r}),a.position.set(Math.sin(t)*1300,r,-Math.cos(t)*1300),a.rotation.y=-t,a.renderOrder=-5,e.add(a)}let u=[];for(let e=0;e<900;e++){let[e,t]=[n()*7,.08+n()*.9],r=Math.sqrt(1-t*t);u.push(Math.cos(e)*r*1800,t*1800,Math.sin(e)*r*1800)}let d=new ou({color:`#fff`,size:3.2,sizeAttenuation:!1,transparent:!0,depthWrite:!1}),f=new du(new G().setAttribute(`position`,new W(u,3)),d);return f.renderOrder=-8,e.add(f),{group:e,update(e,t,n,r){let o=Math.abs(n)+r>Math.PI,[s,u]=[n-r,n+r].map(e=>E2((e/5.2+.5)*mx,0,mx)),[p,m]=o?[0,mx]:[Math.floor(s),Math.ceil(u)];for(let e of i)e.setDrawRange(p*14*6,(m-p)*14*6);a.value=e;for(let{m:t,y:n}of l)t.position.y=n+130*e,t.scale.setScalar(1-.38*e);for(let e of c)e.color.copy(Q.cloud),e.opacity=Q.cloudA;d.opacity=Q.stars,d.size=1.6*t,f.visible=Q.stars>.01}}}var gx=420,_x=26,vx=class{random;root=new ha;high={value:800};at=new Float32Array(gx*3);go=new Float32Array(gx*3);color=new Float32Array(gx*3);look=new Float32Array(gx*4);life=new Float32Array(gx);long=new Float32Array(gx).fill(1);next=0;owed=0;stars;ribbon;trail=[];tint={value:new U};bright={value:0};time={value:0};constructor(e){this.random=e;let t=new G;t.setAttribute(`position`,new is(this.at,3)),t.setAttribute(`tone`,new is(this.color,3)),t.setAttribute(`look`,new is(this.look,4));for(let e of Object.values(t.attributes))e.setUsage(bn);let n={transparent:!0,depthWrite:!1,blending:2};this.stars=new du(t,new bp({...n,uniforms:{high:this.high,time:this.time},vertexShader:`attribute vec3 tone; attribute vec4 look; uniform float high, time; varying vec3 c; varying vec2 turn;
        void main(){
          float glint = .35 + .65 * pow(.5 + .5 * sin(time * (9. + look.w * 14.) + look.w * 40.), 2.);
          c = tone * look.y * glint;
          turn = vec2(cos(look.z), sin(look.z));
          vec4 p = modelViewMatrix * vec4(position, 1.);
          gl_Position = projectionMatrix * p;
          gl_PointSize = look.y > .01 ? min(look.x * (.7 + .5 * glint) * high * projectionMatrix[1][1] / max(-p.z, .5) * .5, high * .07) : 0.;
        }`,fragmentShader:`varying vec3 c; varying vec2 turn;
        void main(){
          vec2 q = gl_PointCoord * 2. - 1.; q = mat2(turn.x, turn.y, -turn.y, turn.x) * q;
          float d = length(q), edge = max(1. - d, 0.);
          float star = edge * edge * .055 / (.055 + abs(q.x * q.y) * 6.) , glow = edge * edge * edge * .38, core = smoothstep(.2, 0., d);
          gl_FragColor = vec4(c * (star + glow) + vec3(core) * dot(c, vec3(.33)), 1.);
          #include <colorspace_fragment>
        }`}));let r=new G;r.setAttribute(`position`,new is(new Float32Array(312),3)),r.setAttribute(`uv`,new is(new Float32Array(208),2)),r.setIndex([0,1].flatMap(e=>Array.from({length:25},(t,n)=>{let r=e*_x*2+n*2;return[r,r+1,r+2,r+1,r+3,r+2]}).flat())),this.ribbon=new K(r,new bp({...n,side:2,uniforms:{tint:this.tint,bright:this.bright,time:this.time},vertexShader:`varying vec2 v; void main(){ v=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,fragmentShader:`uniform vec3 tint; uniform float bright, time; varying vec2 v;
        void main(){
          float x = 1. - abs(v.x * 2. - 1.), f = (1. - v.y) * (1. - v.y) * smoothstep(0., .06, v.y);
          float a = f * (x * x * .55 + smoothstep(.72, 1., x) * .7) * (.85 + .15 * sin(v.y * 30. + time * 40.));
          gl_FragColor = vec4(mix(tint, vec3(1.), smoothstep(.75, 1., x) * .6) * a * bright, 1.);
          #include <colorspace_fragment>
        }`})),this.stars.frustumCulled=this.ribbon.frustumCulled=!1,this.root.add(this.ribbon,this.stars)}shown=!1;star(e,t,n,r,i){let a=this.next=(this.next+1)%gx;e.toArray(this.at,a*3),t.toArray(this.go,a*3),n.toArray(this.color,a*3),this.look.set([r,1,this.random()*.6-.3,this.random()],a*4),this.life[a]=this.long[a]=i}step(e,t,n,r,i,a,o){this.time.value+=e;let s=this.random,[c,l]=[new B,new B];this.owed=r>.1?this.owed+e*r*(i?330:190):0;let u=Math.floor(this.owed);this.owed-=u,u+=o;for(let e=0;e<u;e++){let r=this.time.value*9+s()*1.6+e%2*Math.PI,i=.75+s()*.55;c.set(Math.cos(r)*i,.05+Math.sin(r)*.6,1.5+s()*.7).applyMatrix4(t.matrixWorld);let u=e<o?7:2.2;l.copy(n).multiplyScalar(.74+s()*.2).add(new B((s()-.5)*u*2-Math.sin(r)*1.5,s()*u*.8+.3,(s()-.5)*u)),this.star(c,l,a[Math.floor(s()*a.length)],s()<.16?.75+s()*.5:.18+s()*.3,.45+s()*.65)}let d=!1;for(let t=0;t<gx;t++){if(this.life[t]<=0)continue;d=!0,this.life[t]-=e;let n=Math.max(this.life[t]/this.long[t],0);this.go[t*3+1]-=1.6*e;for(let n=0;n<3;n++)this.at[t*3+n]+=this.go[t*3+n]*e;this.look[t*4+1]=X(n,0,.55)*X(1-n,0,.08)}if(this.stars.visible=d||!this.shown,this.shown=!0,d)for(let e of[`position`,`tone`,`look`])this.stars.geometry.attributes[e].needsUpdate=!0;if(this.bright.value=r*(i?1.25:.85),this.ribbon.visible=r>.02,!this.ribbon.visible)return void(this.trail.length=0);if(this.tint.value.copy(a[0]),e){for(let t of this.trail)t.age+=e;this.trail.unshift({a:new B(-.66,-.17,1.98).applyMatrix4(t.matrixWorld),b:new B(.66,-.17,1.98).applyMatrix4(t.matrixWorld),age:0})}let f=this.ribbon.geometry.attributes.position,p=this.ribbon.geometry.attributes.uv,m=new B(-n.z,0,n.x).normalize(),h=this.trail.length-1;for(let e=0;e<2;e++)for(let t=0;t<_x;t++){let r=this.trail[Math.min(t,h)],i=Math.min(t,h)/25;c.copy(e?r.b:r.a).addScaledVector(n,r.age*.45);let a=.15+i*.34;for(let n of[0,1]){let r=e*_x*2+t*2+n;f.setXYZ(r,c.x+m.x*a*(n*2-1),c.y+Math.sin(this.time.value*14-t*.5+e*3)*.07*i*4,c.z+m.z*a*(n*2-1)),p.setXY(r,n,h<1?1:25/Math.min(h,25)*i)}}this.trail.length=Math.min(this.trail.length,_x),f.needsUpdate=p.needsUpdate=!0}clear(){this.life.fill(0),this.trail.length=0;for(let e=0;e<gx;e++)this.look[e*4+1]=0}},yx=class{size;gaps;constructor(e){this.size=e,this.gaps=[{at:0,size:e}]}take(e){let t=this.gaps.findIndex(t=>t.size>=e);if(t<0)return null;let n=this.gaps[t],r={at:n.at,size:e};return n.at+=e,n.size-=e,n.size||this.gaps.splice(t,1),r}give({at:e,size:t}){if(!t)return;let n=this.gaps.findIndex(t=>t.at>e);n<0&&(n=this.gaps.length),this.gaps.splice(n,0,{at:e,size:t});for(let e of[n,n-1]){let[t,n]=[this.gaps[e],this.gaps[e+1]];t&&n&&t.at+t.size===n.at&&(t.size+=n.size,this.gaps.splice(e+1,1))}}grow(e){this.give({at:this.size,size:e-this.size}),this.size=e}},bx=class{starts=new Int32Array(64);counts=new Int32Array(64);n=0;add(e,t){let n=this.n-1;if(n>=0&&this.starts[n]+this.counts[n]*4===e*4)return void(this.counts[n]+=t);if(this.n===this.starts.length)for(let e of[`starts`,`counts`]){let t=new Int32Array(this.n*2);t.set(this[e]),this[e]=t}this.starts[this.n]=e*4,this.counts[this.n++]=t}},xx={corners:18e3,triangles:54e3},Sx=class{whole;lumps=[];shape=null;corners=new yx(0);triangles=new yx(0);meshes=[];constructor(e,t,n){this.whole=n;let{far:r}=t.userData;for(let n of r?[t,r]:[t]){let r=new K(new G,n),i=new bx;r.frustumCulled=r.matrixAutoUpdate=r.visible=!1,r.renderOrder=t.userData.order??0,r.onBeforeRender=()=>this.shape.setDrawRange(i.starts[0]/4,i.counts[0]),r.onAfterRender=e=>{if(i.n<2)return;let t=e.getContext(),n=e.extensions.get(`WEBGL_multi_draw`),r=0;for(let e=1;e<i.n;e++)r+=i.counts[e];if(n)n.multiDrawElementsWEBGL(t.TRIANGLES,i.counts,1,t.UNSIGNED_INT,i.starts,1,i.n-1);else for(let e=1;e<i.n;e++)t.drawElements(t.TRIANGLES,i.counts[e],t.UNSIGNED_INT,i.starts[e]);e.info.render.triangles+=r/3},this.meshes.push({mesh:r,runs:i}),e.add(r)}}widen(e,t,n){let r=this.shape,i=new G;for(let[n,[a,o,s]]of Object.entries(e)){let e=new a.constructor(t*o),c=r?.attributes[n];c&&e.set(c.array),i.setAttribute(n,new is(e,o,s).setUsage(bn))}let a=new Uint32Array(n);r&&a.set(r.index.array),i.setIndex(new is(a,1).setUsage(bn)),i.boundingSphere=new us(new B,1),r?.dispose(),this.corners.grow(t),this.triangles.grow(n),this.shape=i;for(let{mesh:e}of this.meshes)e.geometry=i}fits(e,t){let n=(e,t,n)=>e.gaps.some(e=>e.size>=t)||e.size+t<=n;return!this.shape||n(this.corners,e,xx.corners)&&n(this.triangles,t,xx.triangles)}add(e,t){let{lists:n,index:r}=e.shape,[i,a]=n.position,[o,s]=[i.length/a,r.length],c=this.corners.take(o),l=c&&this.triangles.take(s);if(!c||!l){c&&this.corners.give(c);let e=(e,t,n)=>Math.max(e+t,this.whole?n:Math.min(n,Math.max(e*1.6,e+t*12)))|0;this.widen(n,e(this.corners.size,o,xx.corners),e(this.triangles.size,s,xx.triangles)),c=this.corners.take(o),l=this.triangles.take(s)}let u=this.shape;for(let[e,[t,r]]of Object.entries(n)){let n=u.attributes[e];n.array.set(t,c.at*r),n.addUpdateRange(c.at*r,t.length),n.needsUpdate=!0}let d=u.index.array;for(let e=0;e<s;e++)d[l.at+e]=r[e]+c.at;u.index.addUpdateRange(l.at,s),u.index.needsUpdate=!0;let f={slab:this,corners:c,triangles:l,cells:e.cells,ball:e.ball,role:e.role,from:t};return this.lumps.push(f),f}remove(e){let t=this.lumps.indexOf(e);t<0||(this.lumps.splice(t,1),this.corners.give(e.corners),this.triangles.give(e.triangles))}look(e,t){let{at:n}=e;for(let{runs:e}of this.meshes)e.n=0;let r=e=>Math.hypot(e.ball[0]-n.x,e.ball[2]-n.z);this.lumps.sort((e,t)=>r(e)-r(t));for(let{ball:r,cells:i,triangles:a,role:o,from:s}of this.lumps)if(!(o&&o===`fine`!=s-t<42)&&Ex(e,r[0],r[1],r[2],r[3]))for(let t=0;t<i.length;t+=6){let[r,o,s,c]=[i[t+2],i[t+3],i[t+4],i[t+5]];if(!Ex(e,r,o,s,c))continue;let l=Math.hypot(r-n.x,o-n.y,s-n.z);l-c>p4[1]+5||this.meshes[+(this.meshes.length>1&&l+c>p4[0]-5)].runs.add(a.at+i[t],i[t+1])}for(let{mesh:e,runs:t}of this.meshes)e.visible=t.n>0}},Cx=class{root=new ha;all=new Map;constructor(){this.root.matrixAutoUpdate=!1}add(e,t){let n=[e.material,...Object.keys(e.shape.lists).sort()].join(),{lists:r,index:i}=e.shape,[a,o]=r.position,s=this.all.get(n);s||this.all.set(n,s=[]);let c=s.find(e=>e.fits(a.length/o,i.length));return c||s.push(c=new Sx(this.root,n4[e.material],s.length>0)),c.add(e,t)}look(e,t){for(let n of this.all.values())for(let r of n)r.look(e,t)}},wx=5,Tx=.045;function Ex({x:e,wide:t,tall:n,slantX:r,slantY:i},a,o,s,c){c+=wx;let l=-(e[2]*a+e[6]*o+e[10]*s+e[14]);return l<-c||l>p4[1]+c?!1:Math.abs(e[0]*a+e[4]*o+e[8]*s+e[12])-l*t<c*r&&Math.abs(e[1]*a+e[5]*o+e[9]*s+e[13])-l*n<c*i}var e5=class{root;shape;material;crown;tinted;share;bunches=[];meshes=[];room=0;ranks=[];reach;middle=new B;constructor(e,t,n,r,i,a){if(this.root=e,this.shape=t,this.material=n,this.crown=r,this.tinted=i,this.share=a,r){let{middle:e,info:n}=t.attributes,r=0;for(let t=0;t<e.count;t++)r=Math.max(r,Math.hypot(e.getX(t),e.getY(t),e.getZ(t))+n.getX(t)*2.1);this.reach=r+.3}else t.boundingSphere||t.computeBoundingSphere(),this.middle.copy(t.boundingSphere.center),this.reach=t.boundingSphere.radius+(n.userData.thin?.4:0)}make(e){this.drop(),this.room=e;let{far:t}=this.material.userData;for(let n of t?[this.material,t]:[this.material]){let t=this.crown?new uh:new G,r;for(let[e,n]of Object.entries(this.shape.attributes))t.setAttribute(e,n);if(t.setIndex(this.shape.index),this.crown){let i=new dh(new Float32Array(e*16),16).setUsage(bn),a=0;for(let[e,n]of t5)t.setAttribute(e,new Cs(i,n,a)),a+=n;r=new K(t,n)}else{let i=new El(t,n,0);i.instanceMatrix=new vl(new Float32Array(e*16),16).setUsage(bn),this.tinted&&(i.instanceColor=new vl(new Float32Array(e*3),3).setUsage(bn)),this.material.userData.thin&&t.setAttribute(`rank`,new vl(new Float32Array(e),1).setUsage(bn)),r=i}r.frustumCulled=r.matrixAutoUpdate=!1,this.meshes.push(r),this.root.add(r)}}drop(){for(let e of this.meshes){e.removeFromParent(),e instanceof El&&e.dispose();for(let t of Object.keys(this.shape.attributes))e.geometry.deleteAttribute(t);e.geometry.setIndex(null),e.geometry.dispose()}this.meshes=[]}look(e){let{x:t,at:n}=e,r=0;for(let e of this.bunches)r+=e.count;r>this.room&&this.make(Math.ceil(r*1.4));let{meshes:i}=this,a=i.length>1,o=this.material.userData.thin??0,s=i.map(e=>e instanceof El?e.instanceMatrix.array:e.geometry.attributes.plant.data.array),c=i.map(e=>e.instanceColor?.array),l=i.map(e=>e.geometry.attributes.rank?.array),u=[0,0];for(let e of this.bunches)e.far=Math.hypot(e.ball[0]-n.x,e.ball[2]-n.z);this.bunches.sort((e,t)=>e.far-t.far);for(let{ball:r,spots:i,each:d,colors:f,count:p}of this.bunches)if(Ex(e,r[0],r[1],r[2],r[3]))for(let r=0;r<p;r++){let[p,m,h]=[i[r*4],i[r*4+1],i[r*4+2]];if(!Ex(e,p,m,h,i[r*4+3]))continue;let g=i[r*4+3]+wx,_=Math.hypot(p-n.x,m-n.y,h-n.z);if(_-g>p4[1]||o&&-(t[2]*p+t[6]*m+t[10]*h+t[14])-g>f4[1]+(f4[0]-f4[1])*Math.sqrt(r/o))continue;let v=a&&_+g>p4[0]?1:0,y=u[v]++,b=s[v];for(let e=0,t=y*16,n=r*16;e<16;e++)b[t+e]=d[n+e];let x=c[v];if(x&&f)for(let e=0;e<3;e++)x[y*3+e]=f[r*3+e];let S=l[v];S&&(S[y]=r)}i.forEach((e,t)=>{let n=u[t];if(e.visible=n>0,!n)return;let{geometry:r}=e,i=(e,t)=>{e.clearUpdateRanges(),e.addUpdateRange(0,n*t),e.needsUpdate=!0};e instanceof El?(e.count=n,i(e.instanceMatrix,16),e.instanceColor&&i(e.instanceColor,3),r.attributes.rank&&i(r.attributes.rank,1)):(r.instanceCount=n,i(r.attributes.plant.data,16),r.setDrawRange(0,Math.ceil(r.index.count/6*this.share.value)*6))})}},t5=[[`plant`,4],[`turn`,3],[`dark`,3],[`body`,3],[`lit`,3]],n5=class{root=new ha;slabs=new Cx;share={value:1};all=new Map;from=new H;open=0;stale=!0;step=0;eye={x:new Float32Array(16),at:new B,wide:1,tall:1,slantX:1,slantY:1};constructor(){this.root.matrixAutoUpdate=!1,this.root.add(this.slabs.root)}bunch(e){let{count:t}=e,n=[e.shape,e.material,!!e.colors].join(),r=this.all.get(n);r||this.all.set(n,r=new e5(this.root,n4[e.shape],n4[e.material],!!e.each,!!e.colors,this.share));let i=new Float32Array(t*4),a=e.matrices;if(e.each){a=new Float32Array(t*16);let n=0;for(let[r,i]of t5){let[o]=e.each[r];for(let e=0;e<t;e++)for(let t=0;t<i;t++)a[e*16+n+t]=o[e*i+t];n+=i}}let{x:o,y:s,z:c}=r.middle;for(let n=0,l=0;n<t;n++,l+=16){let t=a;if(e.each)i.set([t[l],t[l+1],t[l+2],t[l+3]*r.reach],n*4);else{let e=Math.sqrt(Math.max(t[l]**2+t[l+1]**2+t[l+2]**2,t[l+4]**2+t[l+5]**2+t[l+6]**2,t[l+8]**2+t[l+9]**2+t[l+10]**2));i.set([t[l]*o+t[l+4]*s+t[l+8]*c+t[l+12],t[l+1]*o+t[l+5]*s+t[l+9]*c+t[l+13],t[l+2]*o+t[l+6]*s+t[l+10]*c+t[l+14],e*r.reach],n*4)}}return{crowd:r,count:t,spots:i,each:a,colors:e.colors,ball:e.ball,far:0}}add(e){`crowd`in e&&e.crowd.bunches.push(e),this.stale=!0}remove(e){`slab`in e?e.slab.remove(e):e.crowd.bunches.splice(e.crowd.bunches.indexOf(e),1),this.stale=!0}update(e,t){let{from:n,eye:r}=this,[i,a]=[n.elements,e.matrixWorld.elements],o=Math.tan(e.fov*Math.PI/360),s=Math.hypot(i[12]-a[12],i[13]-a[13],i[14]-a[14]),c=Math.max(Math.hypot(i[8]-a[8],i[9]-a[9],i[10]-a[10]),Math.hypot(i[4]-a[4],i[5]-a[5],i[6]-a[6]));if(!(!this.stale&&s<wx*.95&&c<Tx&&Math.abs(o-this.open)*Math.max(e.aspect,1)<Tx*.5&&Math.floor((t+42)/48)===this.step)){this.step=Math.floor((t+42)/48),this.stale=!1,n.copy(e.matrixWorld),this.open=o,r.x.set(e.matrixWorldInverse.elements),r.at.setFromMatrixPosition(e.matrixWorld),r.tall=o+Tx*2.2*(1+o*o),r.wide=o*e.aspect+Tx*2.2*(1+(o*e.aspect)**2),r.slantX=Math.hypot(1,r.wide),r.slantY=Math.hypot(1,r.tall);for(let e of this.all.values())e.look(r);this.slabs.look(r,t)}}};new H;var r5=([e,t,n])=>new is(e,t,n);function i5(e){let t=n4[e.material],n=new us(new B(e.ball[0],e.ball[1],e.ball[2]),e.ball[3]),r,i=!0;if(typeof e.shape==`number`)r=n4[e.shape],i=!1;else{r=new G;for(let[t,n]of Object.entries(e.shape.lists))r.setAttribute(t,r5(n));e.shape.index&&r.setIndex(new is(e.shape.index,1))}let a;if(e.matrices){let i=new El(r,t,0);i.instanceMatrix=new vl(e.matrices,16),e.colors&&(i.instanceColor=new vl(e.colors,3)),i.count=e.count,i.boundingSphere=n,a=i}else a=new K(r,t),i&&(r.boundingSphere=n),e.matrix&&a.matrix.fromArray(e.matrix);return a.matrixAutoUpdate=!1,a.userData={role:e.role,all:e.count,own:t},a.userData.free=()=>{a instanceof El&&a.dispose(),i&&r.dispose()},a}var[a5,o5]=[e=>Math.sqrt(E2(e*.5,0,1)),`color.rgb*color.rgb*2.`],s5=`uniform sampler2D grain; uniform float wind;`,c5=()=>({grain:{value:c4()},wind:y4,..._4,high:$.high,mid:$.mid,low:$.low,aurora:$.aurora,sun:$.sun,sunlight:$.sunlight,skylight:$.skylight});function l5(){let e=i4(new bp({side:2,uniforms:c5(),vertexShader:`attribute vec4 color; varying vec3 c, w, n; varying float far; void main(){ c=${o5}; w=position; n=normal; vec4 p=viewMatrix*vec4(w,1.); far=length(p.xyz); gl_Position=projectionMatrix*p; }`,fragmentShader:`${s5} varying vec3 c, w, n; varying float far; ${v4}
      void main(){ ${m4}
        vec2 f=vec2(w.x+w.y*.8, w.z-w.y*1.3); float g=texture2D(grain,f*.085).r, h=texture2D(grain,f*.017).g;
        vec3 k=c*(.72+.4*g+.24*h); if(lampAt.w>0.) k+=c*beams(w,normalize(n))*.5;
        gl_FragColor=vec4(k,1.);
        #include <colorspace_fragment>
      }`})),t=e=>new bp({...e,side:2,uniforms:c5(),vertexShader:`attribute vec4 color, flow; varying vec3 c, w, n; varying vec4 f; varying float far; void main(){ c=${o5}; f=flow; w=position; n=normal; vec4 p=viewMatrix*vec4(w,1.); far=length(p.xyz); gl_Position=projectionMatrix*p; }`,fragmentShader:`${s5} varying vec3 c, w, n; varying vec4 f; varying float far; ${v4}
      uniform vec3 high,mid,low,sun,sunlight,skylight; uniform float aurora;
      ${px}
      vec3 heavens(vec3 d){ vec3 c=mix(low,mid,smoothstep(-.02,.2,d.y)); c=mix(c,high,smoothstep(.12,.62,d.y)); if(aurora>0.) c+=(curtain(d,0.)+(d.y<.75?curtain(d,1.)*.8*smoothstep(.75,.45,d.y):vec3(0.)))*aurora; return c; }
      // How near the join between two cells: straight cracks that meet at corners
      vec2 cell(vec2 i){ return fract(sin(vec2(dot(i,vec2(12.99,78.23)),dot(i,vec2(39.35,11.14))))*43758.5); }
      float joins(vec2 p){ vec2 i=floor(p), q=fract(p); float a=9., b=9.; for(int y=-1;y<=1;y++) for(int x=-1;x<=1;x++){ vec2 o=vec2(float(x),float(y)); float l=length(o+cell(i+o)-q); if(l<a){ b=a; a=l; } else b=min(b,l); } return b-a; }
      float hash(vec2 p){ return fract(sin(dot(p,vec2(12.99,78.23)))*43758.5); }
      float speck(vec2 p,float k){ vec2 i=floor(p), q=fract(p)-.5; float h=hash(i); vec2 o=(vec2(h,fract(h*57.3))-.5)*.7; return h>k?smoothstep(.17,.0,length(q-o)):0.; }
      float line(float x,float at,float wide){ float e=fwidth(x)*.8; return 1.-smoothstep(wide-e,wide+e,abs(x-at)); }
      void main(){ ${m4}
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
          float x=f.x, own=step(f.w,3.9), more=max(f.w-4.,0.)*12.; float e=max(1.-(mix(${(i+.75).toFixed(2)}+more,${4.75.toFixed(2)},own)-abs(x+mix(more,${(i+(40/21)**2+4).toFixed(2)},own)))/${(i+.75).toFixed(2)},0.); float a=texture2D(grain,vec2(x*.035,f.y*.0045)).g, b=texture2D(grain,vec2(x*.09+a*.2,f.y*.011)).b;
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
      }`});return{solid:e,flow:i4(t({blending:0})),veil:i4(Object.assign(t({transparent:!0,depthWrite:!1,forceSinglePass:!0}),{userData:{order:0}})),glass:i4(Object.assign(new bp({side:2,transparent:!0,depthWrite:!1,forceSinglePass:!0,vertexShader:`varying vec3 n, e, w; varying float far; void main(){ vec3 nn=normal; n=mat3(viewMatrix)*nn; w=position; vec4 p=viewMatrix*vec4(position,1.); e=-p.xyz; far=length(e); gl_Position=projectionMatrix*p; }`,fragmentShader:`varying vec3 n, e, w; varying float far; void main(){ ${m4} float f=1.-abs(dot(normalize(n),normalize(e))); float a=fract(w.z*.021+w.y*.05), s=smoothstep(.35,.5,a)*smoothstep(.66,.5,a); gl_FragColor=vec4(vec3(.75,.97,1.),.03+.24*f*f*f+.07*s);
      #include <colorspace_fragment>
      }`}),{userData:{order:2}})),fish:i4(Object.assign(new bp({side:2,uniforms:c5(),vertexShader:`attribute vec4 color; attribute vec3 body; uniform float wind; varying vec3 c; varying float far;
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
        c=${o5}*instanceColor*mix(vec3(.38,.6,.85),vec3(1.,1.2,1.12),n.y*.5+.5); gl_Position=projectionMatrix*v; }`,fragmentShader:`varying vec3 c; varying float far; void main(){ ${m4} gl_FragColor=vec4(c,1.);
      #include <colorspace_fragment>
      }`}),{userData:{many:!0,only:!0}}))}}new U(1,1,1);var u5=(e,t,n)=>new U(e).lerp(new U(t),E2(n,0,1)),[d5,f5,p5]=[4,7,46];(d5+f5)*2+p5;function m5(e,t,n){let r=b(12),i=Math.round(e/1.15),[a,o]=[e/i,.8],s=Math.ceil(t/o),c=Array.from({length:i},(e,t)=>Array.from({length:s+2},(e,n)=>({u:(t+.5+n%2*.5+(r()-.5)*.7)*a,v:(n-.5+(r()-.5)*.6)*o}))),l=[],u=[],d=[],f=new U,[p,m,h]=[new U(`#66763a`),new U(`#939b52`),new U(`#a5633a`)];for(let a=0;a<i;a++)for(let o=1;o<s+1;o++){let s=c[a][o];if(s.v>t+(r()-.4)*.3)continue;let g=[[-2,-2],[2,-2],[2,2],[-2,2]];for(let t=a-2;t<=a+2;t++)for(let n=o-2;n<=o+2;n++){let r=Math.floor(t/i),a=c[t-r*i][n];if(!a||a===s)continue;let[o,l]=[a.u+r*e-s.u,a.v-s.v],u=Math.hypot(o,l),d=([e,t])=>(e*o+t*l)/u-u/2+.018,f=[];g.forEach((e,t)=>{let n=g[(t+1)%g.length],[r,i]=[d(e),d(n)];r<=0&&f.push(e),r<=0!=i<=0&&f.push([e[0]+(n[0]-e[0])*r/(r-i),e[1]+(n[1]-e[1])*r/(r-i)])}),g=f}if(g.length<3)continue;n&&(g=g.flatMap((e,t)=>{let n=g[(t+1)%g.length];return[[e[0]*.84+n[0]*.16,e[1]*.84+n[1]*.16],[e[0]*.16+n[0]*.84,e[1]*.16+n[1]*.84]]}));let[_,v,y,b,x]=[.12+r()*.12,(r()-.5)*.2,(r()-.5)*.2,r(),r()],S=new U().setHSL((24+b*20)/360,.08+b*.08,.4+x*.11),C=X(T2(s.u*.13,s.v*.4+5,3),.42,.68),w=l.length/3,T=g.length,E=(e,n,r,i)=>{let[a,o]=[s.u+e,s.v+n],c=(w2(a*4.2,o*4.2)-.5)*.08;l.push(a,o,r*_+(r>.3?e*v+n*y+c:0));let d=C*X(n+r*.1,-.2,.4)*.8+X(o,t-1.4,t)*.55;f.copy(S).lerp(w2(a*3,o*3)>.5?m:p,E2(d,0,.85)).lerp(h,(1-X(o,0,.9))*.4).multiplyScalar(i*(.78+.22*X(o,0,1.6))),u.push(f.r,f.g,f.b)},D=n?[[1,-.6,.5],[.97,.45,.78],[.86,.95,.98],[.5,1.05,1.04]]:[[1,-.3,.6],[.84,.95,1]];for(let[e,t,n]of D)for(let[r,i]of g)E(r*e,i*e,t,n);E(0,0,1.08,1.04);for(let e=0;e<D.length;e++)for(let t=0;t<T;t++){let[n,r]=[w+e*T+t,w+e*T+(t+1)%T];e===D.length-1?d.push(n,r,w+D.length*T):d.push(n,r,n+T,r,r+T,n+T)}}let g=new G;return g.setAttribute(`position`,new W(l,3)),g.setIndex(d),g.computeVertexNormals(),{place:new Float32Array(l),normal:g.attributes.normal.array,color:new Float32Array(u),index:d}}((e=0,t=0,n=0)=>new B(e,t,n))(0,1,0);var h5=(e,t,n,r=8,i=!1)=>new q(e,t,n,r,1,i),[g5,_5,v5,y5,b5]=[`#ff4ab8`,`#38d8ff`,`#ffb02a`,`#a86aff`,`#4affb8`],x5=(e,t)=>Array.from({length:e+1},(n,r)=>t(r/e)),S5=(e,t,n,r=n,i=14)=>x5(i,i=>[e+Math.cos(i*6.283)*n,t+Math.sin(i*6.283)*r]);[S5(-.52,.27,.05,.05,6),...[-.26,-.06,.12].map((e,t)=>({c:`#ffffff`,wide:.7,p:[[e,.4-t*.07],[e+.08,.26-t*.08],[e,.12-t*.03]]})),...[-.6,-.8].map((e,t)=>({c:_5,p:x5(14,n=>[e4(-.78+t*.16,.72-t*.2,n),e+Math.sin(n*12.6+t*2)*.06])}))],[S5(0,-.06,.74,.13,16).slice(0,-1),...[0,1,2].map(e=>({c:v5,wide:.8,p:x5(12,t=>[e4(-.5,.36,t),-.02+e*.06+Math.sin(t*15+e)*.05])})),S5(.36,.06,.14,.09,8).slice(0,-1),...[-.42,-.12,.16].map((e,t)=>({c:_5,wide:.7,p:x5(10,n=>[e+Math.sin(n*6.3+t)*.08,.26+n*.5])}))],[...[-.3,.1].map(e=>({c:_5,p:[[e-.09,.3],[e,.38],[e+.09,.3]]})),...[-1,1].flatMap(e=>[.16,.24].map(t=>({c:`#fff4e0`,wide:.6,p:[[-.09+e*.28,t],[-.09+e*.52,t+(t-.2)*.8]]}))),S5(-.09,-.36,.19,.24,12),S5(-.09,-.36,.05,.1,8)],x5(16,e=>[e4(-.74,.76,e),-.76+Math.sin(e*15)*.05]),S5(-.5,.52,.22),[...[0,1,2,3,4].map(e=>{let t=e/5*6.283+1.571,n=(e,n)=>[Math.cos(t+n)*e,Math.sin(t+n)*e];return{c:g5,shut:!0,p:[n(.14,0),n(.46,.46),n(.76,.3),n(.7,.04),n(.66,0),n(.7,-.04),n(.76,-.3),n(.46,-.46)]}}),...[0,1,2,3,4].map(e=>{let t=e/5*6.283+1.571;return{c:v5,wide:.7,p:[[Math.cos(t)*.08,Math.sin(t)*.08],[Math.cos(t)*.34,Math.sin(t)*.34]]}}),S5(0,0,.09,.09,8)];var C5=null;function w5(){if(C5)return C5;let e=new t4,t=new H().makeRotationX(-.25).setPosition(0,1.62,.06);e.add(h5(.035,.05,1.6,4,!0),`#4c8a34`,new H().makeTranslation(0,.8,0));for(let t of[-1,1])e.add(new yu(.3,5).scale(1.3,.6,1),t<0?`#5fa03c`:`#6fb244`,new H().makeRotationZ(t*.4).setPosition(t*.3,.75+t*.12,.05));let n=new yu(.46,20),r=n.attributes.position;for(let e=1;e<r.count;e++)e%2&&r.setXYZ(e,r.getX(e)*.7,r.getY(e)*.7,.03);return e.add(n,(e,t)=>u5(`#f09a10`,`#ffd83c`,X(Math.hypot(e,t),.1,.42)),t).add(new yu(.21,9),(e,t)=>u5(`#3a2010`,`#7a4a1c`,X(Math.hypot(e,t),.05,.2)),t.clone().multiply(new H().makeTranslation(0,0,.05))),C5=e.merge()}var T5=5,E5=e=>(i4(e.geometry),e);function e7(){let e=b(4),t=o4(512,(t,n,r)=>{t.fillStyle=`#74788c`,t.fillRect(0,0,n,r);for(let i=0;i<800;i++)t.globalAlpha=.06,t.fillStyle=e()<.5?`#50546c`:`#aeabb6`,t.beginPath(),t.ellipse(e()*n,e()*r,1.5+e()*5,10+e()*42,0,0,7),t.fill()});t.wrapS=t.wrapT=D;let n=i4(new bp({transparent:!0,depthWrite:!1,uniforms:{wind:y4,tint:$.water,open:$.open,misty:$.misty,mist:$.fog[1],grain:{value:c4()}},vertexShader:`attribute float deep; varying float d, far; varying vec3 p; void main(){ d=deep; p=position; vec4 q=viewMatrix*vec4(position,1.); far=length(q.xyz); gl_Position=projectionMatrix*q; }`,fragmentShader:`
      varying float d, far; varying vec3 p; uniform float wind, open, misty; uniform vec3 tint, mist;
      uniform sampler2D grain;
      void main(){
        ${m4}
        float r = texture2D(grain, p.xz * vec2(.012, .0042) + wind * .017).b * .6 + texture2D(grain, p.xz * vec2(.034, .011) - wind * .02).b * .4;
        float deep = d + (r - .5) * 1.4;
        // Clear at the edge, then green, then blue with the sky and the trees in it
        vec3 c = mix(vec3(.42, .56, .38), vec3(.10, .42, .44), smoothstep(.2, 2.2, deep));
        c = mix(c, vec3(.05, .30, .44), smoothstep(1.8, 4.2, deep));
        c = mix(c, vec3(.62, .82, .92), smoothstep(.62, .8, r) * .5);
        c = mix(c, vec3(.75, .36, .16), smoothstep(.42, .22, r) * .22);
        float foam = smoothstep(.55, .0, abs(deep - .35)) * .3;
        // Far out it gives way to the open sea, as that comes into view
        // And by a sea of cloud it's lost in the mist
        gl_FragColor = vec4(mix((c + foam) * tint, mist * (.92 + .16 * r), misty), smoothstep(-.1, 1.7, deep) * .94 * mix(1., smoothstep(7.5, 4.8, d), open));
        #include <colorspace_fragment>
      }`}));return n.userData.order=-1,d4(),{earth:l4({brush:.2}),asphalt:l4({map:t,brush:.08}),line:l4({vertex:!1,color:`#f7efdf`,brush:.3}),orange:l4({vertex:!1,color:`#f28a1a`,brush:.25}),stone:l4({brush:.14}),joint:l4({vertex:!1,color:`#54503a`,brush:.1,double:!0}),rail:l4({vertex:!1,color:`#ece5da`,brush:.08,double:!0,many:!0}),post:i4(new q(.07,.07,1.1,5)),water:n,walls:{fine:m5(48,T5,!0),plain:m5(48,T5,!1)},works:mb(),glow:w3(),baked:l5(),bloom:i4(w5()),pagoda:E5(rb()),hall:E5(ib(17)),lantern:ab()}}var t7=([e,t])=>[new U(e),new U(t)];Object.fromEntries(Object.entries(s6).map(([e,t])=>[e,{grass:t7(t.grass),litter:t7(t.litter),rock:t7(t.rock),littered:t.littered,dirt:new U(t.dirt).multiplyScalar(e===`snow`?1.6:1)}])),t7([`#dbe7f6`,`#f8fbff`]);var[n7,r7]=[new U,new U],i7=null,a7=0,o7=new Map,s7=e=>{if(!i7){let t=globalThis.headStart;if(i7=t?.builder??new Worker(new URL(`/assets/builder-DkM7XzM4.js`,``+import.meta.url),{type:`module`}),i7.onmessage=({data:e})=>o7.get(e.id)?.hear(e),t){for(let e of t.told.splice(0))o7.get(e.id)?.hear(e);if(e.id===1&&e.seed===t.seed)return}}i7.postMessage(e)},c7=new n5,l7=class{road;root=new ha;trip;id=++a7;parts=new Map;waiting=[];asked=-1/0;all=!1;constructor(e,t){this.road=e,this.trip=new m3(e,t),this.trip.extend(0),o7.set(this.id,this),this.root.matrixAutoUpdate=!1,s7({id:this.id,seed:t,s:0}),this.asked=0}place(e,t,n=0,r=new B){let i=this.road.at(e);return r.set(i.x+Math.cos(i.h)*t,this.road.y(e)+n,-(i.z-Math.sin(i.h)*t))}hear({gone:e,all:t,key:n,at:r,pieces:i}){for(let t of e??[]){this.waiting=this.waiting.filter(e=>e.key!==t);let e=this.parts.get(t);e&&this.free(e),this.parts.delete(t)}if(t!==void 0&&(this.all=!0),!n||!r||!i)return;let a=new ha;a.matrixAutoUpdate=!1,this.root.add(a),this.parts.set(n,{group:a,at:r,shared:[]});for(let e of i)this.waiting.push({key:n,piece:e})}update(e,t){this.trip.extend(e),e-this.asked>5&&(this.asked=e,s7({id:this.id,s:e}),this.sort(e));for(let n=t?1/0:Math.max(3,Math.ceil(this.waiting.length/8));n>0&&this.waiting.length;n--){let{key:t,piece:n}=this.waiting.shift(),r=this.parts.get(t);if(r){if(n.each||n.matrices&&typeof n.shape==`number`){let e=c7.bunch(n);c7.add(e),r.shared.push(e)}else if(n.cells){let e=c7.slabs.add(n,r.at.from??0);c7.add(e),r.shared.push(e)}else r.group.add(i5(n)),r.solid=void 0;this.waiting[0]?.key!==t&&this.sort(e)}}return this.all&&!this.waiting.length}sort(e){let t=this.road.at(e);for(let e of this.parts.values()){let n=Math.hypot(e.at.x-t.x,e.at.z-t.z)<225;if(e.solid!==n){e.solid=n;for(let t of e.group.children){let e=t.userData.own;t.material=n&&t.userData.role!==`always`?e:e.userData.far??e}}}}free({group:e,shared:t}){for(let e of t)c7.remove(e);e.removeFromParent();for(let t of e.children)t.userData.free()}dispose(){s7({id:this.id,stop:!0}),o7.delete(this.id);for(let e of this.parts.values())this.free(e);this.parts.clear(),this.waiting=[],this.root.removeFromParent()}},[u7,d7]=[110,2400],f7=[[`#ff4a3a`,`#fff2d8`,`#ffb43a`],[`#2f7ae0`,`#fff2d8`,`#ffd24a`],[`#ff7ab0`,`#fff2d8`,`#c83a80`],[`#ffc22e`,`#ff6a30`,`#fff2d8`],[`#6a48d8`,`#ffc8ec`,`#fff2d8`],[`#2aa890`,`#fff2d8`,`#ffe06a`],[`#e8385a`,`#ff9a3a`,`#ffe48a`],[`#3ab0e8`,`#2a58b8`,`#fff2d8`],[`#ffffff`,`#ff5a4a`,`#2f6ac0`]];function p7(){let e=[],t=[],n=[],r=[],i=[[.13,-1.27],[.3,-1.06],[.6,-.72],[.86,-.3],[1,.14],[.94,.5],[.72,.8],[.4,.97],[0,1.03]];for(let a=0;a<16;a++)for(let o=0;o<i.length-1;o++){let s=e.length/3;for(let[r,s]of[[a,o],[a+1,o],[a,o+1],[a+1,o+1]]){let[c,l]=i[s],u=r/16*Math.PI*2,[d,f]=i[Math.max(s-1,0)],[p,m]=i[Math.min(s+1,i.length-1)],h=Math.hypot(p-d,m-f);e.push(Math.sin(u)*c,l,Math.cos(u)*c),t.push(Math.sin(u)*(m-f)/h,(d-p)/h,Math.cos(u)*(m-f)/h),n.push(o===3||o>5?2:a%2)}r.push(s,s+1,s+2,s+1,s+3,s+2)}let a=new q(.14,.11,.19,8).translate(0,-1.68,0),o=e.length/3;e.push(...a.attributes.position.array),t.push(...a.attributes.normal.array);for(let e=0;e<a.attributes.position.count;e++)n.push(3);r.push(...[...a.index.array].map(e=>e+o));for(let[i,a]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let o=e.length/3;e.push(i*.09,-1.24,a*.09,i*.1,-1.6,a*.1,i*.12,-1.6,a*.08),t.push(0,1,0,0,1,0,0,1,0),n.push(3,3,3),r.push(o,o+1,o+2)}let s=new uh;return s.setAttribute(`position`,new W(e,3)).setAttribute(`normal`,new W(t,3)).setAttribute(`part`,new W(n,1)).setIndex(r),s}var m7=[[`#ff9a4a`,`#ff3a5a`],[`#7ad8ff`,`#7a4aff`],[`#ffe07a`,`#ff8a3a`],[`#ff8ad0`,`#c04aff`],[`#9affb0`,`#3ac0a0`],[`#ffffff`,`#ffd87a`]],h7=44,g7=class{root=new ha;balloons;put;way;cloths;spots;haze={value:new U};last=new B(1e9,0,0);sparks;lights=new e6;ways;bursts=[null,null,null];next=0;count=0;was=0;random=b(77);constructor(e){let t=b(41),n=p7();this.put=new vl(new Float32Array(u7*4),4).setUsage(bn),this.way=new vl(new Float32Array(u7*3),3).setUsage(bn),n.setAttribute(`put`,this.put).setAttribute(`way`,this.way),this.cloths=[`one`,`two`,`trim`].map(e=>{let t=new vl(new Float32Array(u7*3),3).setUsage(bn);return n.setAttribute(e,t),t}),n.instanceCount=u7,this.spots=Array.from({length:u7},(e,n)=>({x:(n*.7548777+t()*.06)%1*d7,z:(n*.5698403+t()*.06)%1*d7,up:56+(n*.618034%1)**1.35*210,size:9+t()*6,over:null,tones:f7[(n*4+Math.floor(n/9))%f7.length].map(e=>new U(e))})),this.balloons=new K(n,new bp({transparent:!0,uniforms:{sun:$.sun,haze:this.haze},vertexShader:`uniform vec3 haze; attribute float part; attribute vec4 put; attribute vec3 way; varying float seen; attribute vec3 one, two, trim; uniform vec3 sun; varying vec3 c;
        void main(){ vec3 tone=part<.5?one:part<1.5?two:part<2.5?trim:vec3(.36,.16,.05); float l=smoothstep(-.7,.9,dot(normal,normalize(sun)));
          c=tone*mix(vec3(.5,.42,.72),vec3(1.12,1.06,.96),l)+tone*vec3(.2,.1,.02)*smoothstep(.2,-1.2,position.y)*step(part,2.5);
          vec3 q=position; q.xz+=way.yz*(q.y-1.); q.y-=dot(way.yz,position.xz); seen=way.x; vec4 v=viewMatrix*vec4(q*put.w+put.xyz,1.); c=mix(c,haze,.62*smoothstep(150.,1200.,length(v.xyz))); gl_Position=projectionMatrix*v; }`,fragmentShader:`varying vec3 c; varying float seen; void main(){ if(seen<.004) discard; gl_FragColor=vec4(c,seen);
        #include <colorspace_fragment>
        }`})),this.ways=Array.from({length:h7},(e,t)=>{let n=1-(t+.5)/h7*2,r=t*2.39996,i=Math.sqrt(1-n*n);return new B(Math.cos(r)*i,n,Math.sin(r)*i)}),this.sparks=new K(new G,e),this.balloons.frustumCulled=this.sparks.frustumCulled=!1,this.balloons.visible=this.sparks.visible=!1,this.root.add(this.balloons,this.sparks)}update(e,t,n,r,i,a,o){let s=Math.min(Math.max(i-this.was,0),.1);this.was=i;let c=t.at(r).h,l=this.last.distanceTo(e)>120,u=o?0:i;this.last.copy(e);let d=0;if(n.roofed(r-6)<.98&&this.spots.forEach((i,a)=>{let o=(e,t)=>((e-t+d7/2)%d7+d7)%d7-d7/2,[s,f]=[a*2.4,1+a*.37%1*.6],p=(e,t)=>Math.sin(u*.21*f*e+s+t)+.5*Math.sin(u*.093*e+s*1.7+t*2),[m,h]=[o(i.x+u*.9,e.x),o(i.z+u*.4,e.z)],g=m*Math.sin(c)-h*Math.cos(c),_=X(-Math.hypot(m,h),-d7/2+20,-d7/2+220);(l||_<.004||g<-30)&&(i.over=n.much(r+E2(g,0,d7/2),`flowers`)>.3?t.y(r+E2(g,0,300)):null),i.over===null||!_||g<-60||(this.put.setXYZW(d,e.x+m+p(1,0)*5,i.over+i.up+p(1.3,1)*3.4,e.z+h+p(.8,2)*5,i.size),this.way.setXYZ(d,_,Math.cos(u*.21*f+s)*.045,Math.cos(u*.17*f+s+2)*.045),this.cloths.forEach((e,t)=>e.setXYZ(d,i.tones[t].r,i.tones[t].g,i.tones[t].b)),d++)}),this.balloons.visible=d>0,this.balloons.geometry.instanceCount=d,d){for(let e of[this.put,this.way,...this.cloths])e.needsUpdate=!0;this.haze.value.copy($.haze.value)}let[f,p]=[a>.5?0:n.much(r+160,`festival`),a>.5?0:n.much(r+60,`star`)],{lights:m,random:h}=this;this.next-=s;let g=t.at(r+120).h,_=new B,v=this.bursts.findIndex(e=>!e);if(this.next<0&&v>=0&&(f>.4||p>.4)&&!o){let t=p>f,n=(this.count++%2?1:-1)*(t?20+h()*60:14+h()*74),r=t?240:275+h()*20;this.bursts[v]={at:new B(e.x+Math.sin(g)*r+Math.cos(g)*n,e.y+(t?95:62)+h()*48,e.z-Math.cos(g)*r+Math.sin(g)*n),since:0,size:t?0:25+h()*19,colors:m7[Math.floor(h()*m7.length)],long:t?.9:2.3},this.next=t?1.6+h()*2.4:.45+h()*.6}this.bursts.forEach((e,t)=>{if(!e)return;e.since+=s;let n=e.since/e.long;if(n>=1)return void(this.bursts[t]=null);if(!e.size){for(let r=0;r<14;r++)m.disc(_.set(e.at.x+(e.since*95-r*2.1)*Math.cos(g)*(t%2?1:-1),e.at.y-e.since*52+r*1.15,e.at.z),3.2-r*.19,`#e8f0ff`,.95*(1-r/14)*Math.sin(n*Math.PI));return}let r=1-Math.exp(-3.4*e.since),i=X(-n,-1,-.45);m.disc(e.at,e.size*3.4,e.colors[1],.32*(1-n)**2);for(let[t,n]of this.ways.entries())for(let[a,o]of[[1,1],[.86,.5]])m.disc(_.copy(n).multiplyScalar(e.size*r*a*(t%3?1:.62)).add(e.at).setY(e.at.y+n.y*e.size*r*a*(t%3?1:.62)-5*e.since*e.since),E2(e.size*.13,3,6)*(.6+.4*i),e.colors[t%3?1:0],1.25*o*i)}),this.sparks.visible=m.any,m.any&&m.fill(this.sparks.geometry,267)}},_7=17,v7=new B(0,1,0),y7=class{half;top;p=new B;v=new B;q=new vr;w=new B;slow;r=new B;at=new B;go=new B;n=new B;j=new B;t=new B;back=new vr;constructor(e,t=.92){this.half=e,this.top=t;let{x:n,y:r,z:i}=e;this.slow=new B(3/(r*r+i*i),3/(n*n+i*i),3/(n*n+r*r)).multiplyScalar(.8)}spin(e,t){return t.copy(e).applyQuaternion(this.back.copy(this.q).invert()).multiply(this.slow).applyQuaternion(this.q)}hit(e,t){this.v.add(t),this.w.add(this.spin(this.t.crossVectors(e,t),this.t))}step(e,t,n){this.v.y-=_7*e,this.p.addScaledVector(this.v,e);let r=this.w.length();r>1e-4&&this.q.premultiply(this.back.setFromAxisAngle(this.t.copy(this.w).divideScalar(r),r*e)).normalize(),this.w.multiplyScalar(1-.25*e);let{r:i,at:a,go:o,n:s,j:c}=this;for(let e=0;e<8;e++){i.set(e&1?1:-1,e&2?this.top:-1,e&4?1:-1).multiply(this.half).applyQuaternion(this.q),a.copy(this.p).add(i);for(let e=0;e<2;e++){let r=t(a,s,e);if(r<=0)continue;this.p.addScaledVector(s,r*.35),o.crossVectors(this.w,i).add(this.v);let l=-o.dot(s);if(l<=0)continue;let u=1+this.t.copy(this.spin(this.t.crossVectors(i,s),this.t)).cross(i).dot(s),d=(1+(l>2.5?.34:0))*l/u;o.addScaledVector(s,l);let f=o.length();c.copy(s).multiplyScalar(d),f>.01&&c.addScaledVector(o,-Math.min(.72*d,f*.6/u)/f),this.hit(i,c),(l>1.2||f>5)&&n(a,l+f*.12)}}}},b7=class{game;place;calm;mine=new y7(new B(1,.94,2.05),.68);other=null;t=0;pace=1;pit=null;constructor(e,t,n,r,i){this.game=e,this.place=t,this.calm=r;let{road:a,s:o,x:s,speed:c}=e,l=a.at(o).h,u=new B(Math.sin(l),0,-Math.cos(l)),d=new B(Math.cos(l),0,Math.sin(l)),{mine:f}=this;f.p.copy(n.position),f.q.copy(n.quaternion);let p=(e,t,n,r)=>e.v.copy(u).multiplyScalar(t).addScaledVector(d,n).addScaledVector(v7,r),m=(e,t,n,r)=>e.w.copy(d).multiplyScalar(-t).addScaledVector(v7,-n).addScaledVector(u,r),h=(e,t)=>e+i()*(t-e),g=e.struck;if(e.fell){let t=a.blocks.find(e=>e.kind===`hole`&&Math.abs(e.s-o)<=e.length/2+1);t&&(this.pit={from:t.s-t.length/2,to:t.s+t.length/2,lo:t.from,hi:t.to}),p(f,Math.min(c*.3,17),e.vx*.3,-2.5),m(f,h(1.3,1.9),h(-.4,.4),h(-.8,.8))}else if(g){let e=Math.sign(s-g.x)||(s>0?-1:1),n=g.height>2;p(f,c*(n?.34:.5)*(g.oncoming?.6:1),e*h(2,4.5)-Math.sign(s)*1.2,h(7,8.6)),m(f,h(3.4,5),e*h(1,2.6),e*h(1.5,3.4));let r=new y7(new B(g.width/2,g.height/2,g.length/2));r.p.copy(t(g.s,g.x,g.y+g.height/2+.03)),r.q.setFromEuler(new Si(0,-a.at(g.s).h+(g.oncoming?Math.PI:0),0)),p(r,c*(n?.55:.8)*(g.oncoming?-.35:1),-e*h(1.5,3.5),n?2.4:h(4,5.5)),m(r,n?-.5:h(-2.6,-1.4),-e*h(.8,2),-e*(n?.9:h(1,2.4))),this.other={v:g,body:r}}else if(e.why!==`Ran wide`)p(f,c*.48,e.vx*.3-Math.sign(s),h(7.6,9)),m(f,h(4.6,5.8),h(-.9,.9),h(-1.4,1.4));else{let e=s>0?1:-1;p(f,c*.62,-e*h(3.5,5),h(5.5,7)),m(f,h(.4,1.4),e*h(1.2,2.4),-e*h(5,6.5))}}floor=(e,t,n)=>{let{road:r}=this.game,{s:i,d:a}=r.near(e.x,-e.z),{pit:o}=this,s=r.y(i),c=o&&i>o.from&&i<o.to&&a>o.lo-.5&&a<o.hi+.5;if(!n)return t.copy(v7),c||o&&e.y<s-1?s-d8+.35-e.y:s+.02-e.y;let{h:l}=r.at(i);if(o){if(e.y>s-.25)return 0;if(i>o.to-.9)return t.set(-Math.sin(l),.25,Math.cos(l)).normalize(),Math.min(i-o.to+.9,1);if(i<o.from+.5)return t.set(Math.sin(l),.1,-Math.cos(l)).normalize(),Math.min(o.from+.5-i,1)}let[u,d]=r.edges(i),f=a<u-.9?1:a>d+.5?-1:0;return f?(t.set(Math.cos(l)*f,0,Math.sin(l)*f),Math.min(f>0?u-.9-a:a-d-.5,1)):0};step(e,n,r){this.pace=this.calm?1:e4(.2,1,X(this.t,.16,.75)),this.t+=e;let i=e*this.pace,a=[...r],o=Math.max(Math.ceil(i*220),1);for(let e=0;e<o&&i;e++){this.mine.step(i/o,this.floor,(e,t)=>n(e,t,!0)),this.other?.body.step(i/o,this.floor,(e,t)=>n(e,t,!1));for(let e of a)e.step(i/o,this.floor,()=>{})}for(let e of this.game.road.traffic)e!==this.other?.v&&!e.oncoming&&(e.s+=(e.s>this.game.s?t.speed.start*.55:0)*i*E2(1.4-this.t*.3,0,1));return i}},x7=[{ratio:1.5,samples:4,leaves:1},{ratio:1.35,samples:0,leaves:.85},{ratio:1.2,samples:0,leaves:.7},{ratio:1.05,samples:0,leaves:.55},{ratio:.85,samples:0,leaves:.4}],S7=[{wide:0,open:0,color:`#ffffff`,and:`#ffffff`},{wide:11,open:.012,color:`#4cc3ff`,and:`#b8a8ff`},{wide:13,open:.015,color:`#ffa02e`,and:`#ff7fae`},{wide:15,open:.018,color:`#d765ff`,and:`#6fd0ff`},{wide:12,open:.014,color:`#6ff0c0`,and:`#8fc8ff`},{wide:23,open:.028,color:`#ffcf3a`,and:`#ff7ad0`}],C7=[[`#ffd24a`,`#fff0a8`,`#ffab2e`],[`#ff8a2a`,`#ffe2c4`,`#ff5a14`],[`#3fd0ff`,`#d8fbff`,`#2b8cff`]].map(e=>e.map(e=>new U(e))),w7=S7.map(e=>[e.color,e.color,e.and,`#fff6dc`].map(e=>new U(e))),T7=520,E7=90,e9=54,t9=20,n9=class{points;at=new Float32Array(T7*3);go=new Float32Array(T7*3);look=new Float32Array(T7*4);size=new Float32Array(T7);life=new Float32Array(T7);long=new Float32Array(T7).fill(1);grow=new Float32Array(T7);fall=new Float32Array(T7);solid=new Float32Array(T7);next=0;high={value:800};constructor(){let e=new G;e.setAttribute(`position`,new is(this.at,3)),e.setAttribute(`look`,new is(this.look,4)),e.setAttribute(`size`,new is(this.size,1)),this.points=new du(e,new bp({transparent:!0,depthWrite:!1,uniforms:{high:this.high},vertexShader:`attribute vec4 look; attribute float size; uniform float high; varying vec4 c; void main(){ c=look; vec4 p=modelViewMatrix*vec4(position,1.); gl_Position=projectionMatrix*p; float near=min(p.z+size*.7,-.4); gl_Position.z=(projectionMatrix[2][2]*near+projectionMatrix[3][2])/-near*gl_Position.w; gl_PointSize=look.a>0. ? size*high*projectionMatrix[1][1]/max(-p.z,.5)*.5 : 0.; }`,fragmentShader:`varying vec4 c; void main(){ vec2 q=gl_PointCoord*2.-1.; float d=length(q); gl_FragColor=vec4(c.rgb*(.98+.16*-q.y-.05*q.x), c.a*smoothstep(1.,.25,d));
#include <colorspace_fragment>
}`})),this.points.frustumCulled=!1}add(e,t,n,r){let i=this.next=(this.next+1)%T7;e.toArray(this.at,i*3),t.toArray(this.go,i*3),n.toArray(this.look,i*4),this.size[i]=r.size,this.life[i]=this.long[i]=r.life,this.grow[i]=r.grow??0,this.fall[i]=r.fall??0,this.solid[i]=r.solid??1}step(e,t){let n=t;for(let t=0;t<T7;t++)if(!(this.life[t]<=0)){n=!0,this.life[t]-=e,this.go[t*3+1]-=this.fall[t]*e;for(let n=0;n<3;n++)this.at[t*3+n]+=this.go[t*3+n]*e;this.size[t]+=this.grow[t]*e,this.look[t*4+3]=this.solid[t]*X(this.life[t]/this.long[t],0,.7)}if(this.points.visible=n,n)for(let e of Object.values(this.points.geometry.attributes))e.needsUpdate=!0}clear(){this.life.fill(0);for(let e=0;e<T7;e++)this.look[e*4+3]=0}};function r9(){let e=o4([128,256],(e,t,n)=>{let r=e.createImageData(t,n);for(let e=0;e<t*n;e++){let[i,a]=[e%t/t-.5,1-Math.floor(e/t)/n],o=0;for(let e of[-.09,.09])o+=Math.exp(-(((i-e*(.8+a*.8))/(.035+a*.2))**2)*1.3);r.data.set([255,255,255,255*E2(o*.5*X(a,0,.16)*(1-a)**1.5*X(.5-Math.abs(i),0,.1),0,1)],e*4)}e.putImageData(r,0,0)}),t=new sp(1,1,1,13),n=t.attributes.uv,r=[];for(let e=0;e<14;e++)n.setXY(e*2,0,e/13).setXY(e*2+1,1,e/13),e&&r.push(e*2-2,e*2-1,e*2,e*2-1,e*2+1,e*2);t.setIndex(r);let i=new K(t,new wc({map:e,color:`#ffe3b0`,transparent:!0,depthWrite:!1,blending:2,side:2,forceSinglePass:!0,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}));return i.frustumCulled=!1,i}var i9=class{canvas;still;renderer;scene=new Ca;camera=new oh(60,1,.3,2400);sun=new lh;hemi=new xm;direction=$.sun.value;heavens=hx();vista=new ub;lens;grow=S6();stuff=e7();props=u8();world=null;spare=null;train=vb();shine=new K(new G,this.stuff.glow);gleams=new e6;beam;far=new g7(this.stuff.glow);leaf=0;turned=0;mine=n8();pivot=new ha;magic;shadows=new fx;bits=new m8;coins=new E8;rocks=new ax;stopped=0;wreck=null;loose=new Map;stare=new B;was=0;rolls=1;sway=0;swing=0;gone=0;traffic=new Map;puffs=new n9;leaves=[];drift=[];streaks;lines=[];random=b(77);warm=new ha;begun=!1;jolting=0;time=0;ended=0;slide=0;lean=0;roll=0;pitch=0;wide=0;push=0;open=0;lift=0;side=0;level=0;frames=0;constructor(e,t,n={}){this.canvas=e,this.still=t,this.renderer=new g2({canvas:e,depth:!1,powerPreference:`high-performance`,preserveDrawingBuffer:!!n.keep}),this.level=n.level??+!!matchMedia(`(pointer: coarse)`).matches,this.best=this.level,this.adapt=n.level===void 0;let{renderer:r,scene:i,sun:a}=this;r.info.autoReset=!1,i.environment=lx(),i.add(c7.root,a,a.target,this.hemi,this.heavens.group,this.vista.root,this.far.root,this.puffs.points,this.train.root),this.train.root.visible=!1,this.shine.frustumCulled=!1,this.beam=r9(),i.add(this.shine,this.beam),this.mine.root.position.y=-1,this.pivot.rotation.order=`YXZ`,this.pivot.add(this.mine.root),i.add(this.pivot),this.magic=new vx(this.random),i.add(this.magic.root),i.add(this.shadows.mesh,this.bits.root,this.coins.root,this.rocks.root);let o=new U;for(let e of this.grow.leaves){let t=new El(e,this.grow.litter,E7/3);for(let e=0;e<t.count;e++)t.setColorAt(e,o.set(s6.maple.leaves[Math.floor(this.random()*6)]));t.geometry=e.clone().setAttribute(`rank`,new vl(Float32Array.from({length:t.count},(e,t)=>t),1)),t.frustumCulled=!1,this.leaves.push(t),i.add(t)}let s=this.random;this.drift=Array.from({length:E7},()=>({p:new B(s()*40,s()*16,s()*70),spin:new B(s()*3,s()*3,s()*3),fall:.8+s()*1.2,size:.1+s()*.1})),this.lines=Array.from({length:e9},()=>({a:(s()<.5?0:Math.PI)+(s()-.4)*1.5,r:3.6+s()*5,z:s()*70,long:4+s()*9})),this.streaks=new El(new sp(1,1).rotateX(-Math.PI/2),new wc({map:o4([4,128],(e,t,n)=>{let r=e.createLinearGradient(0,0,0,n);r.addColorStop(0,`#fff0`),r.addColorStop(.5,`#ffff`),r.addColorStop(1,`#fff0`),e.fillStyle=r,e.fillRect(0,0,t,n)}),transparent:!0,depthWrite:!1,side:2,forceSinglePass:!0}),e9),this.streaks.frustumCulled=!1,i.add(this.streaks);let{log:c,barrier:l,chevron:u,narrow:d,mirror:f,cone:p,ramp:m,vehicle:h}=this.props,g=[c(5,1,1),l(),u(!0,1),u(!1,1),d(1),f(),p(),m()];for(let e=0;e<60;e++)g.push(h({meet:e*3.1,height:e%4?1.5:3.8,width:1.7,length:4,haul:e%7==0}).group);for(let e of[...g]){let t=e.clone();t.traverse(e=>e instanceof K&&(e.material=e.material.userData.far??e.material)),g.push(t)}this.warm.add(...g,...S4().children,this.far.balloons.clone()),this.warm.traverse(e=>(e.frustumCulled=!1,e.visible=!0,e.layers.disableAll())),this.warm.position.y=-500,this.lens=s8(r,i,this.camera,{from:75,to:330}),this.resize(),r.debug.checkShaderErrors=!1,r.setRenderTarget(this.lens.raw),r.compile(i,this.camera),this.lens.prepare(),r.setRenderTarget(this.lens.raw),r.compile(this.warm,this.camera,i),r.setRenderTarget(null),i.add(this.warm);for(let e of[a,this.hemi])e.layers.enable(1);i.traverse(e=>`material`in e&&this.cold.push(e))}able=!1;ready=!1;made=0;get progress(){return this.made/Math.max(this.renderer.info.programs.length,1)}check(){let e=this.renderer.info.programs;for(;this.made<e.length&&e[this.made].isReady();)this.made++;return this.made===e.length}cold=[];heat(){let{cold:e,camera:t,renderer:n}=this,r=({material:e})=>[...n.properties.get(e).programs?.values()??[]].every(e=>e.isReady()),i=[];if(this.cold=e.filter(e=>i.length>30||!r(e)||!i.push(e)),i.length){for(let e of i)e.layers.enable(1);t.layers.set(1),n.setRenderTarget(this.lens.raw),n.render(this.scene,t),n.setRenderTarget(null),t.layers.set(0);for(let e of i)e.layers.disable(1)}}get blind(){return this.renderer.getContext().isContextLost()}adapt;resize(){let e=x7[this.level],[t,n]=[this.canvas.clientWidth||1,this.canvas.clientHeight||1],r=Math.min(devicePixelRatio,e.ratio);this.renderer.setPixelRatio(r),this.renderer.setSize(t,n,!1),this.camera.aspect=t/n,this.lens.resize(t*r,n*r,e.samples),this.vista.resize(n*r),this.puffs.high.value=this.magic.high.value=n*r,this.grow.thin(e.leaves),this.grow.least.value=e.samples?.05:.5,c7.share.value=this.level<2?1:e.leaves}jolt(e){this.still.matches||(this.jolting=Math.max(this.jolting,e))}collect(e,t){this.coins.take(e,t);let{random:n,pivot:r}=this,[i,a]=[new B,new B],o=new B(0,0,-1).applyQuaternion(r.quaternion).multiplyScalar(50);for(let e=0;e<7;e++){let s=e%2?1:-1;i.set(s*(.95+n()*.2),-.3+n()*.9,-1.2+n()).applyMatrix4(r.matrixWorld),a.set(s*(2.4+n()*3),1+n()*2,0).applyQuaternion(r.quaternion).add(o),this.magic.star(i,a,C7[t-1][e%3],e>1?.19+n()*.17:.5+n()*.15,.26+n()*.22)}}scatter(e,n){let{road:r,s:i,x:a,y:o,over:s}=e,c=new B;this.world.place(i+.8,a,o+1.05,c),this.coins.step(n,this.time,i,r.coins,(e,t,n,r)=>this.world.place(e,t,n,r),e=>r.at(e).h,e=>{let n=1;if(!s)for(let i of r.traffic)!(i.haul&&e.y>E2((e.s-i.s+i.length/2)/t.haul.length,0,1)*t.haul.height-.3)&&Math.abs(i.x-e.x)<i.width/2+.9&&e.y<i.height+.3&&(n=Math.min(n,X(Math.abs(i.s-e.s)-i.length/2,1,7)));return n},c,this.camera.quaternion,{worth:e.worth,left:e.boost},this.still.matches),this.ready||this.coins.warm()}topple({road:e,s:n,speed:r}){let{world:i,random:a,rocks:o}=this,[s,c,l]=[new B,new B,new U],u=new U().setRGB(.25,.25,.28).lerp(new U(1,1,1),E2(Q.sunI/3.1,0,1));o.step(e.rocks,n,this.stopped,(e,t,n,r)=>i.place(e,t,n,r),t=>e.at(t).h,(n,o,d,f)=>{let{h:p}=e.at(n),m=new B(Math.sin(p),0,-Math.cos(p)).multiplyScalar(r*(1-t.rocks.near));for(let e=0;e<(f?24:8);e++){let e=a()*Math.PI*2,r=f?d*(.7+a()*.5):a()*1.6;i.place(n+Math.sin(e)*r,o+Math.cos(e)*r,f?.3+a()*.5:t.rocks.high+a()*2,s),c.set(Math.cos(e)*5,.6+a()*2,Math.sin(e)*5).multiplyScalar(f?1:.35).addScaledVector(m,f?.32:.45),this.puffs.add(s,c,l.set(`#e2d3bb`).multiplyScalar(.88+a()*.16).multiply(u),{size:.9+a()*.9,grow:2.6,life:.3+a()*.2,solid:.5})}f&&this.jolt(.28)}),this.ready||o.warm()}lay(e){return new l7(e.road,e.seed)}prepare(e){this.spare?.game!==e&&(this.spare={game:e,world:this.lay(e)})}show(e){this.world?.dispose(),this.world=this.spare?.game===e?this.spare.world:this.lay(e),this.spare=null,this.scene.add(this.world.root),this.begun=!1;for(let{group:e}of this.traffic.values())e.removeFromParent();this.traffic.clear(),this.puffs.clear(),this.magic.clear(),this.bits.clear(),this.coins.clear(),this.rocks.clear(),this.stopped=0,this.wreck=null,this.loose.clear(),this.mine.reset(),this.ended=this.slide=this.lean=this.roll=this.pitch=this.push=this.open=this.lift=this.side=this.sway=this.swing=this.gone=this.was=0,this.wide=this.still.matches?.5:2}draw(e,t){this.watch(t),this.time+=t,y4.value=this.time;let n=t;e.over&&this.begun&&(this.ended+=t,t=this.crash(e,t),this.stopped+=t);let r=this.world.update(e.s,!this.begun);if(!this.able)return this.able===null?this.able=this.check()||null:r?(this.able=null,this.renderer.setRenderTarget(this.lens.raw),this.renderer.compile(this.scene,this.camera),this.renderer.setRenderTarget(null)):this.check(),this.heat(),!1;this.travel(e),this.drive(e,t),this.others(e),this.follow(e,n),c7.update(this.camera,e.s),this.beyond(e),this.air(e,t),this.puffs.step(t,!this.begun),this.scatter(e,t),this.topple(e),this.begun&&this.bits.step(t,this.camera.position,t=>this.ground(e,t)),this.renderer.info.reset(),this.pivot.updateMatrixWorld();let i=[];r&&!this.ready&&!this.begun&&this.scene.traverse(e=>void(e.visible||(e.visible=!0,i.push(e)))),this.lens.draw(t&&!this.still.matches&&!e.over?this.open/Math.max(t,.004):0,this.still.matches?0:E2(this.wide/34,0,1)*.42+(this.wreck?.3*X(this.ended,0,1):0),this.pivot.matrixWorld.clone().invert(),this.wreck?X(this.ended,.05,1.2)*.86:0,this.wreck&&!this.still.matches?Math.exp(-this.ended*11)*.45:0);for(let e of i)e.visible=!1;return r&&(this.begun=!0),r&&!this.ready&&(this.cold.length?this.heat():(this.warm.removeFromParent(),this.ready=!0,this.frames=0)),r}watch(e){if(!this.adapt||!e||!this.begun||document.hidden||++this.frames<20)return;e>1/45&&this.late++;let t=this.frames-20;if(t<40||this.late<5&&t<150)return;let n=this.late/t;this.frames=20,this.late=0,n<.035||(this.first||=n,this.level<x7.length-1?this.level++:(this.adapt=!1,n>this.first*.88&&(this.level=this.best)),this.frames=0,this.resize())}late=0;first=0;best=0;travel({s:e,road:t}){let{trip:n}=this.world;b3(n.light(e));let{sun:r,hemi:i}=this;r.color.copy(Q.sunC),r.intensity=Q.sunI,i.color.copy(Q.hemi[0]),i.groundColor.copy(Q.hemi[1]),i.intensity=Q.hemiI,this.scene.environmentIntensity=Q.env,$.inside.value=Math.max(n.span(`tunnel`,e-6,14),n.roofed(e-6));let{foam:a}=this.stuff.works;a.color.setFromVector3(Q.water);let o=n.marks.find(t=>t.kind===`train`&&e>t.s-520&&e<t.s+260);if(this.train.root.visible=!!o,!o)return;let s=n.line(o);this.train.at(s,E2(s.leaves+46+(e-o.s+60)*.62+this.ended*24,0,s.long-_b*5))}beyond(e){let{s:n,road:r}=e,{trip:i}=this.world,a=e=>[0,90,180,270].reduce((t,r)=>t+e(n+r),0)/4,s=a(e=>i.sea(e)),{camera:c}=this,u=c.matrixWorld.elements,d=Math.tan(c.fov*Math.PI/360),f=Math.hypot(u[8],u[10]);this.heavens.update(s,this.renderer.getPixelRatio(),Math.atan2(-u[8],u[10]),Math.atan(Math.hypot(d*c.aspect,d*.3)/Math.max(f-d*Math.abs(u[9]),.2))+.12),this.vista.update(this.camera.position,r,i,n,this.time,s,a(e=>i.much(e,...c3)),i.much(n,`snow`)*(1-$.inside.value)),this.far.update(this.camera.position,r,i,n,this.time,$.inside.value,this.still.matches);let m=Math.max(Q.heads,$.inside.value*.35)*+!e.fell;this.beam.visible=m>.02&&!e.over,this.shine.visible=m>.02,this.rocks.night=m;let h=this.world.place(n+2.2,e.x,e.y+.8,new B),{h:g}=r.at(n+2.2);if(_4.lampAt.value.set(h.x,h.y,h.z,this.beam.visible?2.3*m:0),_4.lampTo.value.set(Math.sin(g),-Math.cos(g)),!this.shine.visible)return;let _=this.beam.geometry.attributes.position,v=new B;for(let t=0;t<_.count;t++){let[i,a]=[t%2-.5,Math.floor(t/2)/(_.count/2-1)],[o,s]=[n+2+a*45,e.x+i*17],c=r.blocks.some(e=>e.kind===`hole`&&Math.abs(e.s-o)<e.length/2&&s>e.from&&s<e.to);this.world.place(o,s,c?-d8:.11,v),_.setXYZ(t,v.x,v.y,v.z)}_.needsUpdate=!0,this.beam.material.opacity=.85*m*(1-X(e.y,0,2.5));let{gleams:y,world:b}=this;e.over||y.disc(this.mine.root.localToWorld(v.set(0,.83,2.4)),2.6,`#ff1e1e`,.2*m);for(let e of r.traffic){if(e.s<n-10||e.s>n+300||e===this.wreck?.other?.v)continue;let t=X(n+330-e.s,0,45);if(e.oncoming){for(let n of[-1,1])y.disc(b.place(e.s-e.length/2-.3,e.x+n*(e.width/2-.32),e.y+.8,v),e4(1.5,2.3,m),`#ffeec8`,e4(.55,1,m)*t);y.pool((t,n)=>b.place(e.s-13+n*10,e.x+t*2.4,e.y+.1),`#ffe9bd`,.3*m*t);continue}if(e.haul){for(let n of[-1.38,1.38])y.disc(b.place(e.s-2.75,e.x+n,.92,v),1.8,`#ff2020`,e4(.35,.9,m)*t);continue}let r=e.s-e.length/2-.15,i=e.width/2-.3,a=e.s<n+170?b.trip.much(e.s,`ice`)*X(n+170-e.s,0,60)*(1-$.inside.value):0;a>.02&&(y.pool((t,n)=>b.place(r-1.5+n*1.5,e.x+t*(i+.9),.08),`#ff2a24`,.75*a),y.pool((t,n)=>b.place(r-1.2+n*2.6,e.x+t*(i+.8),.08),`#bfe6ff`,.3*a));for(let n of[-i,i])y.disc(b.place(r,e.x+n,e.y+.82,v),1.7,`#ff2020`,.8*m*t);y.pool((t,n)=>b.place(e.s+14+n*11,e.x+t*3,.1),`#ffe9bd`,.3*m*t)}let x=(e,t,{length:r,width:i,height:a})=>{if(e<n-14||e>n+320)return;let o=m*X(n+340-e,0,60);for(let n of[-1,1])for(let s of[.05,.5,.95])y.disc(b.place(e+s*r,t+n*i/2,.25+s*a,v),1.5,`#ffb347`,.95*o)};for(let e of r.ramps)x(e.s,e.x,t.ramp);for(let{car:e}of r.hauls)x(e.s-e.length/2,e.x,t.haul);for(let e of r.blocks){if(e.s<n-14||e.s>n+320)continue;let t=m*X(n+340-e.s,0,60),[r,i]=[Math.max(e.from,-o),Math.min(e.to,o)],a=Math.max(Math.round((i-r)/2.2),1);for(let n=0;n<=a;n++)y.disc(b.place(e.s-e.length/2-.4,r+(i-r)*n/a,1,v),1.6,`#ff7a2a`,.9*t)}for(let e of r.rocks){if(e.flat)continue;let r=p(e,(e.s-n)/l(e.s)-this.stopped);if(!r||r.s<n-6||r.s>n+300)continue;let i=m*(r.since<0?X(r.since,-t.rocks.fall,-.3):1);y.pool((t,n)=>b.place(r.s+n*e.size*3.4,(r.since<0?e.land:r.x)+t*e.size*1.8,.1),`#ff7a2a`,1.3*i)}y.fill(this.shine.geometry,320)}region(e){let{a:t,b:n,t:r}=this.world.trip.region(e);return this.random()<r?n:t}drive(e,t){let{road:n,s:r,x:i}=e,{pivot:a,mine:o}=this,s=e=>1-Math.exp(-e*t),c=e.drifting,l=c?c.dir*(.1+(.2+e.tier*.05)*S.ease(c,r+.15*e.speed)):0;this.slide=e4(this.slide,l,s(c?4.5:3.6)),this.gone=e4(this.gone,e.vx,s(16)),this.swing+=((e.vx-this.sway)*190-this.swing*13)*Math.min(t,.025),this.sway+=this.swing*Math.min(t,.025);let u=Math.atan2(this.gone,e.speed)*1.35+(this.sway-this.gone)*.006;this.turned=u,this.lean=E2(this.sway*.0105,-.2,.2)+this.slide*.17;let d=Math.atan((n.y(r+2)-n.y(r-2))/4),f=e.ramp?e.climb:e.y>0?e4(.24,-.16,e.flight):0;this.pitch=e4(this.pitch,f,s(e.ramp?18:9));let p=e.flip&&e.y>0&&!e.ramp?X(e.flight,.05,.88)*Math.PI*2*this.rolls:0;if(e.roll?this.rolls=-e.roll:e.ramp&&(this.rolls=(Math.abs(e.vx)>1?e.vx:-e.x)>0?-1:1),this.wreck){a.position.copy(this.wreck.mine.p),a.quaternion.copy(this.wreck.mine.q),a.updateMatrixWorld(),this.magic.step(t,a,new B,0,!1,w7[0],0);let[e,n,r]=[o.root.matrixWorld.clone().invert(),new B(1,1,1),new H];for(let[t,i]of this.loose)r.compose(i.p,i.q,n.setScalar(1)).premultiply(e).decompose(o.wheels[t].position,o.wheels[t].quaternion,n);o.turn();return}this.world.place(r,i,1.03+e.y,a.position),a.rotation.set(d+this.pitch,-(n.at(r).h+u+this.slide),p),o.body.rotation.z=this.lean,o.wheels.forEach((n,r)=>{r<2&&(n.rotation.y=-(u*1.5-this.slide*.9)),n.rotation.x-=t9*Math.tanh(e.speed/.47/t9)*t}),o.turn();let m=new B(Math.sin(n.at(r).h),0,-Math.cos(n.at(r).h)).multiplyScalar(e.speed);a.updateMatrixWorld();let h=e.boost>this.was+.3?46:0;if(this.was=e.boost,this.magic.step(t,a,m,e.boostLevel,e.boostTier===4,w7[e.boostTier+1],h),!t)return;let[g,_,v]=[new B,new B,new U],y=this.random,{leaves:b}=s6[this.region(r)],x=new U().setFromVector3(Q.leaf),C=new B(0,0,-1).applyAxisAngle(new B(0,1,0),-n.at(r).h);if(this.region(r)!==`ice`&&e.y===0&&y()<t*(1-$.inside.value)*(5+e.speed*.12+e.boostLevel*16)&&(o.root.localToWorld(g.set((y()-.5)*2.4,.15,2)),_.copy(C).multiplyScalar(e.speed*(.45+y()*.3)).add(new B((y()-.5)*7,1.5+y()*3.5,(y()-.5)*4)),this.puffs.add(g,_,v.set(b[Math.floor(y()*b.length)]).multiply(x),{size:.1+y()*.1,life:.7,fall:7})),(c||e.scraping>0)&&e.y===0)for(let n of[-.88,.88])y()<t*38&&(o.root.localToWorld(g.set(n+(y()-.5)*.3,.16,1.45)),_.copy(C).multiplyScalar(e.speed*.32).add(new B((y()-.5)*2,.7+y()*.9,(y()-.5)*2)),this.puffs.add(g,_,v.set(`#f7efe6`).multiplyScalar(.93+y()*.12),{size:.5,grow:2.4,life:.5,solid:.6})),c&&e.tier&&y()<t*(40+e.tier*22)&&(o.root.localToWorld(g.set(n,.1,1.5)),_.copy(C).multiplyScalar(e.speed*(.55+y()*.3)).add(new B((y()-.5)*5,1.5+y()*4,(y()-.5)*5)),this.puffs.add(g,_,v.set(S7[e.tier].color).lerp(new U(`#fff`),y()*.5),{size:.13+y()*.12,life:.35,fall:16}))}others(e){let{road:t,s:n}=e,r=new Set(t.traffic);for(let[e,{group:t}]of this.traffic)r.has(e)||(t.removeFromParent(),this.traffic.delete(e));let i=this.time%.44<.27;this.shade(e);for(let r of t.traffic){if(r.s>n+330)continue;let a=this.traffic.get(r);a||(a=r.oncoming?this.props.facing(r):this.props.vehicle(r),a.group.rotation.order=`YXZ`,this.traffic.set(r,a),this.scene.add(a.group));let o=this.wreck?.other;if(o?.v===r){let{p:e,q:t,half:n}=o.body;a.group.quaternion.copy(t),a.group.position.set(0,-n.y,0).applyQuaternion(t).add(e);for(let e of a.signals)e.visible=i;continue}this.world.place(r.s,r.x,r.y+.03,a.group.position);let s=Math.atan((t.y(r.s+2)-t.y(r.s-2))/4),c=r.oncoming?t.meet(r.s):null,l=c?Math.atan(t.gap(c,r.s+1)-t.gap(c,r.s)):0;if(a.group.rotation.set(r.oncoming?-s:s,-t.at(r.s).h+(r.oncoming?Math.PI+l:0),0),a.group.scale.setScalar(X(n+330-r.s,0,45)+.001),!r.haul)for(let e of a.signals)e.children[1].scale.setScalar(Math.max(2.3,(r.s-n+13)*.075));r.haul&&`cab`in a&&a.cab&&(a.cab.scale.y=1-.5*X(n,r.s-r.length/2+2.5,r.s-r.length/2+6.5)*(Math.abs(e.x-r.x)<2.6)),a.signals[0].visible=r.signal<0&&i,a.signals[1].visible=r.signal>0&&i}}shade(e){let{road:t,s:n}=e,{shadows:r,direction:i}=this,a=new B,o=E2(Q.sunI/3.1,.3,1)*.66*(1-$.inside.value),s=e=>Math.atan((t.y(e+2)-t.y(e-2))/4);if(r.begin(),e.over||r.add(this.world.place(n,e.x,.05,a),s(n),-(t.at(n).h+this.turned+this.slide),.98,2.04,1.52,e.y,1,i,o),this.wreck)for(let t of[this.wreck.mine,this.wreck.other?.body,...this.loose.values()])t&&this.under(e,t,o);for(let e of t.traffic)e.s>n-15&&e.s<n+230&&e!==this.wreck?.other?.v&&r.add(this.world.place(e.s,e.x,.05+(e.oncoming?e.y:0),a),s(e.s),-t.at(e.s).h,e.width/2,e.length/2,e.height,e.oncoming?0:e.y,X(n+230-e.s,0,60),i,o);r.end()}under(e,{p:t,q:n,half:r},i){let{road:a}=e,{s:o,d:s}=a.near(t.x,-t.z),c=a.y(o);if(t.y<c)return;let l=[new B(1,0,0),new B(0,1,0),new B(0,0,1)].map(e=>e.applyQuaternion(n)),u=Math.abs(l[2].y)<.8?l[2]:l[1],d=Math.atan2(u.x,u.z),[f,p]=[Math.sin(d),Math.cos(d)],m=(e,t,n)=>l.reduce((i,a,o)=>i+Math.abs(a.x*e+a.y*t+a.z*n)*r.getComponent(o),0),h=m(0,1,0);this.shadows.add(this.world.place(o,s,.05),Math.atan((a.y(o+2)-a.y(o-2))/4)*p,d,m(p,0,-f),m(f,0,p),Math.min(h*2,1.9),Math.max(t.y-h-c,0),1,this.direction,i)}ground({road:e,s:t,fell:n},r){let i=e.near(r.x,-r.z).s;return e.y(i)-(n&&e.blocks.some(e=>e.kind===`hole`&&Math.abs(e.s-t)<12&&Math.abs(e.s-i)<e.length/2)?d8-.4:0)}crash(e,t){let{bits:n,puffs:r,random:i,pivot:a}=this,[o,s,c]=[new B,new U,new B],l=e.road.at(e.s).h,u=new B(Math.sin(l),0,-Math.cos(l)),{dirt:d}=s6[this.region(e.s)],f=new U().setRGB(.25,.25,.28).lerp(new U(1,1,1),E2(Q.sunI/3.1,0,1)),p=e=>o.set((i()-.5)*e,(i()-.35)*e,(i()-.5)*e),m=(e,t,n,a,o,l=.42)=>r.add(c.copy(e).add(p(1.4)),p(t),s.set(a).multiplyScalar(.85+i()*.25).multiply(f),{size:n,grow:2.6+i()*2,life:o*(.7+i()*.6),solid:l*(.6+i()*.5)}),h=(t,r,a,o)=>{let l=this.ground(e,t)+.04;for(let e=0;e<r;e++)n.spark(t,p(a).add(c.copy(o).multiplyScalar(.3+i()*.6)),s.set(i()<.3?`#fff1b8`:i()<.6?`#ffb13d`:`#ff6a1c`),.35+i()*.8,l)};if(!this.wreck){this.wreck=new b7(e,(e,t,n)=>this.world.place(e,t,n),a,this.still.matches,i);let{mine:t,other:r}=this.wreck,o=new B(0,-.2,e.fell?0:-2).applyMatrix4(a.matrixWorld);this.stare.copy(this.camera.position).addScaledVector(u,33).setY(o.y);let l=t.v.clone();e.fell||h(o,90,26,l);let f=e.why===`Hit a tree`,g=e.why===`Hit rocks`,_=e.fell?[d,`#5b5c68`,`#74788c`]:g?[`#1c8f97`,`#16707c`,`#8d8378`,`#b0a290`,`#20242b`]:f?[`#6f4c38`,`#a87a52`,`#1c8f97`,`#7f8a45`]:[`#1c8f97`,`#16707c`,`#20242b`,`#9fc4d4`,`#d9e6ea`,r?`#e9e6e2`:`#8d8f94`];for(let e=0;e<64;e++)n.chunk(c.copy(o).add(p(1.6)),p(17).add(l.clone().multiplyScalar(.35+i()*.7)).setY(2+i()*10),s.set(_[Math.floor(i()*_.length)]),.1+i()**2*.42,i);for(let t=0;t<22;t++)m(o,9,.8,e.fell?d:t%3?`#d3cbc3`:`#8f8b8c`,1.1)}let{wreck:g}=this,_=14,v=g.step(t,(t,r,a)=>{if(_--<=0)return;let o=a?g.mine:g.other.body;if(h(t,Math.min(Math.ceil(r*.45),7),6+r*.5,o.v),(r>5||i()<.12)&&m(t,2.4,.6+r*.04,e.fell?d:`#c9c1b9`,.9,.34),r<7)return;this.jolt(E2(r/16,.3,.9));for(let r=0;r<6;r++)n.chunk(t,p(9).add(c.copy(o.v).multiplyScalar(.5)).setY(2+i()*5),s.set(e.fell?d:i()<.5?`#1c8f97`:`#24272e`),.08+i()*.2,i);if(!a||this.loose.size>1||g.t<.3)return;let l=this.mine.wheels.map((e,n)=>[this.mine.root.localToWorld(c.copy(e.position)).distanceTo(t),n]).filter(([,e])=>!this.loose.has(e)).sort((e,t)=>e[0]-t[0])[0][1],u=new y7(new B(.15,.47,.47));this.mine.root.localToWorld(u.p.copy(this.mine.wheels[l].position)),u.q.copy(o.q),u.v.copy(o.v).multiplyScalar(1.25).add(p(5)).setY(4.5+i()*3),u.w.copy(o.w).multiplyScalar(1.5).add(p(9)),this.loose.set(l,u)},this.loose.values());if(i()<v*9&&this.ended<9){let e=new B(0,.1,-1.7).applyMatrix4(a.matrixWorld);r.add(e.add(p(.6)),o.set((i()-.5)*.8-.5,1.7+i(),(i()-.5)*.8),s.set(`#5a5a62`).multiplyScalar(.7+i()*.5).multiply(f),{size:.5,grow:1.1,life:2.4,solid:.42})}return v}withdraw(e,t){let{camera:n,stare:r,wreck:i,world:a}=this,{road:o}=e,{p:s}=i.mine,c=o.near(s.x,-s.z),l=this.ended,u=X(l,.1,2.6),d=this.still.matches?.4:1,{trip:f}=a,p=Math.max(...[-30,-16,0].flatMap(e=>[f.span(`tunnel`,c.s+e,10),f.span(`gallery`,c.s+e,10),...C4.map(t=>f.span(t,c.s+e,10)*.45)])),m=e4(13,e4(27,17,p),u*d),h=e4(5.2,e4(14.5,5.6,p),u*d),[g,_]=o.bounds(c.s-m),v=a.place(c.s-m,E2(c.d*.5+(u*3.4*d+Math.sin(l*.22)*1.2*u)*(1-p),g+1,_+1.5),h);n.position.lerp(v,1-Math.exp(-t*e4(2,4.5,X(l,0,1)))),r.lerp(v.copy(s).setY(Math.max(s.y,o.y(c.s)-1)+.6),1-Math.exp(-t*7)),this.jolting=Math.max(this.jolting-t*1.9,0);let y=this.still.matches?0:this.jolting**2*.5,b=this.time*40+l*30;n.position.x+=Math.sin(b*1.1)*y*.35,n.position.y+=Math.sin(b*1.37+2)*y*.35,this.wide=e4(this.wide,0,1-Math.exp(-t*2)),n.fov=(n.aspect<.8?60:50)+this.wide,n.lookAt(r),this.roll=e4(this.roll,0,1-Math.exp(-t*2)),n.rotateZ(this.roll+Math.sin(b*.9)*y*.03),n.updateProjectionMatrix(),n.updateMatrixWorld(),this.heavens.group.position.set(n.position.x,0,n.position.z)}follow(e,n){if(this.wreck)return this.withdraw(e,n);let{camera:r,world:i}=this,{road:a,s:o}=e,s=e=>n?1-Math.exp(-e*n):0,{start:c,top:l}=t.speed,u=E2((e.speed-c)/(l-c),0,1.5),d=S7[e.boost>0?e.boostTier+1:0],f=this.still.matches?.25:1,p=(2+u*9+d.wide)*f,m=p>this.wide?90:14;this.push+=((p-this.wide)*m-this.push*(p>this.wide?11:7.5))*n,this.wide+=this.push*n,this.open=e4(this.open,.009+u*.005+d.open,s(d.open?9:3));let h=r.aspect<.8,g=h?60:50;r.fov=g+this.wide;let _=Math.tan(g*Math.PI/360)/Math.tan(r.fov*Math.PI/360),v=(h?14.2:12.4)*e4(1,_,.62);this.lift=e4(this.lift,e.y,s(7)),this.side=e4(this.side,e.x,s(7.5)||+!this.side),this.jolting=Math.max(this.jolting-n*2.6,0);let y=(this.jolting**2*.35+.006+u*.008+(d.open?.014+d.open*.6:0))*!this.still.matches,b=this.time*34,[x,S]=[Math.sin(b*1.1)*y,Math.sin(b*1.37+2)*y],[C,w]=a.bounds(o-v);i.place(o-v,E2(this.side*(h?.92:.8)-this.slide*(h?.7:1.5),C+.6,w-.6)+x,0,r.position),r.position.y=e4(a.y(o-v),a.y(o),.6)+(h?6:5)*e4(1,_,.5)+this.lift*.72+S;let T=i.place(o+19,this.side*(h?.8:.6)+this.slide*(h?1:2.2),0);T.y=e4(a.y(o),a.y(o+19),.8)+(h?1.1:1.2)+this.lift*.5,r.lookAt(T),this.roll=e4(this.roll,-this.slide*.075+E2(-this.sway*.0026,-.045,.045),s(6)),r.rotateZ(this.roll*f),r.updateProjectionMatrix(),r.updateMatrixWorld(),this.heavens.group.position.set(r.position.x,0,r.position.z),this.sun.target.position.copy(T),this.sun.position.copy(T).addScaledVector(this.direction,100)}air(e,t){let n=new H,r=new vr,i=new Si,a=new B,o=new B,s=this.camera.position,c=(e,t)=>(e%t+t)%t,l=new B(0,0,-1).applyQuaternion(this.camera.quaternion),u=E7/3,d=1-X(this.world.trip.much(e.s+20,`ice`),.1,.8);this.drift.forEach((e,f)=>{e.p.x-=t*(1.4+Math.sin(this.time*1.5+f)*1.2),e.p.y-=t*e.fall;let p=[44,17,74];o.set(s.x+l.x*30+c(e.p.x-s.x,p[0])-22,s.y-5+c(e.p.y-s.y,p[1]),s.z+l.z*30+c(e.p.z-s.z,p[2])-37);let m=this.time*2.4+f,h=e.size*X(o.distanceTo(s),3,7)*1.25*d;n.compose(o,r.setFromEuler(i.set(e.spin.x*m,e.spin.y*m,e.spin.z)),a.set(h,h,h)),this.leaves[Math.floor(f/u)].setMatrixAt(f%u,n)});let f=$.inside.value<.5&&d>0;for(let e of this.leaves)e.instanceMatrix.needsUpdate=!0,e.visible=f;let{leaves:p}=s6[this.region(e.s+40)],m=this.leaf=(this.leaf+1)%E7,h=this.leaves[Math.floor(m/u)];h.setColorAt(m%u,new U(p[Math.floor(this.random()*p.length)])),h.instanceColor.needsUpdate=!0;let g=this.still.matches||!e.s?0:Math.max(e.boostLevel*(e.boostTier===4?1:.7),.22+E2((e.speed-52)/40,0,1)*.2);this.streaks.visible=g>.05&&!e.over||!this.begun,this.streaks.visible&&(this.streaks.material.opacity=.5*g,this.lines.forEach((i,s)=>{i.z=c(i.z-t*e.speed*2.1,70),o.set(Math.cos(i.a)*i.r,Math.max(Math.abs(Math.sin(i.a))*i.r-1.6,-1.6),-i.z+2).applyMatrix4(this.camera.matrixWorld),n.compose(o,r.copy(this.camera.quaternion).multiply(new vr().setFromAxisAngle(new B(0,0,1),i.a+Math.PI/2)),a.set(.035,1,i.long*(1+g))),this.streaks.setMatrixAt(s,n)}),this.streaks.instanceMatrix.needsUpdate=!0)}},a9=e=>document.querySelector(`[data-${e}]`),o9=a9(`road`),[s9,c9]=[a9(`score`),a9(`best`)],l9=new E(s9),u9=matchMedia(`(prefers-reduced-motion: reduce)`);e(6,700);var d9=new i9(o9,u9),f9=`race.coins.7`,p9=0;try{for(let e of Object.keys(localStorage))/^race\.(best|coins)/.test(e)&&e!==f9&&localStorage.removeItem(e);p9=Number(localStorage.getItem(f9))||0}catch{}var m9={left:!1,right:!1,thumb:!1},h9=new C(m9,null,globalThis.headStart?.seed??-8),g9=null;d9.show(h9);var _9=`ready`,v9=0,y9=!1,b9=globalThis.headStart?.pressed??!1,x9=(e,t)=>{e.textContent!==t&&(e.textContent=t)},S9={tier:.3,ramp:.4,flip:.9,land:.5,bump:.8,scrape:.6,crash:1.2};function C9(e){e.type===`coin`?(d9.collect(e.coin,e.worth),u9.matches||l9.pop()):(d9.jolt(e.type===`boost`?.3+e.tier*.2:S9[e.type]??0),e.type===`crash`&&w9())}function w9(){if(_9=`over`,v9=performance.now(),l9.tell(),document.body.dataset.state=_9,!(h9.coins<=p9)){p9=h9.coins,s9.dataset.record=``;try{localStorage.setItem(f9,String(p9))}catch{}}}function T9(){if(_9!==`driving`){if(!d9.ready)return void(b9=!0);if(!d9.blind){if(_9===`over`){if(performance.now()-v9<500)return;h9=g9??new C(m9),g9=null,d9.show(h9)}_9=`driving`,document.body.dataset.state=_9,delete s9.dataset.record}}}(function(e,t,n){let r=null,i=0;e.addEventListener(`pointerdown`,a=>{if(r===null){r=a.pointerId;try{e.setPointerCapture(r)}catch{}i=a.clientX,n.press(),t.thumb=!0,n.touch()}}),e.addEventListener(`pointermove`,e=>{e.pointerId===r&&(n.drag(e.clientX-i),i=e.clientX)});let a=e=>{e.pointerId===r&&(r=null,t.thumb=!1)};e.addEventListener(`pointerup`,a),e.addEventListener(`pointercancel`,a),e.addEventListener(`touchmove`,e=>e.preventDefault(),{passive:!1}),addEventListener(`keydown`,e=>{let r=w[e.code];!r||e.metaKey||e.ctrlKey||e.altKey||(e.preventDefault(),e.repeat||(n.press(),r!==`start`&&(t[r]=!0)))}),addEventListener(`keyup`,e=>{let n=w[e.code];(n===`left`||n===`right`)&&(t[n]=!1)}),addEventListener(`blur`,()=>{r=null,t.left=t.right=t.thumb=!1})})(o9,m9,{press:T9,touch:()=>h9.touch(),drag:e=>{_9===`driving`&&h9.drag(e*2*o/Math.min(Math.max(o9.clientWidth*.5,160),300))}});function E9(){_9===`driving`&&(_9=`paused`,document.body.dataset.state=_9)}document.addEventListener(`visibilitychange`,()=>document.hidden&&E9()),o9.addEventListener(`webglcontextlost`,E9),addEventListener(`resize`,()=>d9.resize());var eS=performance.now(),tS=1/60,nS=0,rS=[];function iS(e){if(e>.1)return nS=0,.05;rS.push(e),rS.length>40&&(tS=rS.sort((e,t)=>e-t)[14],rS.length=0);let t=Math.max(Math.round(e/tS),1)*tS;nS+=e-t;let n=nS*.08;return nS-=n,Math.min(t+n,.05)}function aS(){y9=!0,e(12);let t=a9(`wait`);t.dataset.done=``,setTimeout(()=>{t.remove(),b9&&T9()},220)}function oS(t){requestAnimationFrame(oS);let n=iS(Math.max(t-eS,1)/1e3);if(eS=t,_9===`driving`){let e=Math.ceil(n*120);for(let t=0;t<e;t++)h9.step(n/e);for(let e of h9.events.splice(0))C9(e)}let r=d9.draw(h9,_9===`paused`?0:n);d9.ready?y9||aS():e(6+5*d9.progress),r&&d9.ready&&d9.prepare(g9??=new C(m9)),l9.set(h9.coins),l9.step(n),x9(c9,p9?String(p9):``)}requestAnimationFrame(oS);