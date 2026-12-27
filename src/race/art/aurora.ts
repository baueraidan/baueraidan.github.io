/** The northern lights, which the sky has and the ice has in it. It needs `wind`. */
export const CURTAIN = `
        // Curtains of light: a wavering lower edge, bright, going up in rays
        vec3 curtain(vec3 d, float k){ float a=atan(d.x,-d.z), t=wind*.08+k*2.1;
          float w=a+.16*sin(a*3.+t*1.7+k)+.07*sin(a*8.-t*2.3+k*4.);
          float foot=.13+k*.11+.07*sin(w*4.+t+k*1.9)+.035*sin(w*11.-t*1.6+k), h=d.y-foot; if(h<-.012||h>1.) return vec3(0.);
          float ray=.5+.28*sin(w*46.+sin(w*17.+t*2.)*2.4)+.22*sin(w*97.-t*3.+k*3.), tall=(.13+.17*ray)*(1.1-.12*k);
          float on=smoothstep(-.012,.022,h)*exp(-max(h,0.)/tall)*(.4+.75*ray)*smoothstep(-.35,.5,sin(w*2.+t*.6+k*2.4));
          vec3 c=mix(vec3(.18,1.,.56),vec3(.12,.72,1.),smoothstep(.02,.17,h)); return mix(c,vec3(.82,.28,.95),smoothstep(.09,.25,h))*on; }`;
