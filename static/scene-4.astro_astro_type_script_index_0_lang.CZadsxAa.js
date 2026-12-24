import{B as e,C as t,D as n,I as r,L as i,M as a,O as o,P as s,V as c,_ as l,c as u,d,f,j as p,k as m,l as ee,m as te,n as ne,r as h,s as re,t as ie,u as g,v as _,w as v,x as ae,y as oe,z as se}from"./RenderPass.C71lr4Gw.js";var y=e=>`${`/project-1422/`.replace(/\/+$/,``)}/${e.replace(/^\/+/,``)}`,ce=()=>typeof window<`u`&&window.matchMedia(`(prefers-reduced-motion: reduce)`).matches,b=`
      attribute float opacity;
      attribute float scale;
      attribute vec3 position2;
      attribute vec3 position3;
      attribute vec3 position4;
      uniform float uIntro;
      uniform float uTime;
      uniform float uProgress;
      uniform vec2 uCursor;
      varying float vOpacity;
      varying float vScale;
      varying vec3 vPos;
      varying vec3 vColor;
      varying float vVawe;

      void main() {
        float progress = uProgress * 2.999;
        float fractProgress = fract(progress);

        vec3 posA = mix(position, position2, step(1., progress));
        posA = mix(posA, position3, step(2., progress));

        vec3 posB = mix(position2, position3, step(1., progress));
        posB = mix(posB, position4, step(2., progress));

        vec3 mixedPosition = mix(posA, posB, smoothstep(0.01, 0.99, fractProgress));

        vec4 wPos = modelMatrix * vec4(vec3(0), 1.0);
        vec3 cursor = vec3(uCursor.xy, wPos.z);

        float vawe = sin(smoothstep(0.1, 0.95, fractProgress) * 3.14);
        vawe *= vawe * vawe;
        vVawe = vawe;

        vec4 pos = vec4(mixedPosition * (1. + vawe * 5.), 1.0);
        vec4 modelPosition = modelMatrix * pos;

        float sinOffset = scale * 10.;
        float scaleFactor = scale * 2. - 1.;

        modelPosition.xyz += normalize(normal) * vawe * 6. * scale;

        float intensity = (0.15 + vawe * 0.2) * scaleFactor;
        modelPosition.x += sin(uTime * scale + sinOffset) * intensity;
        modelPosition.y += cos(uTime * scale + sinOffset) * intensity;

        vec2 diff = modelPosition.xy - cursor.xy;
        float diffLength = length(diff);
        float distTpc = (1. - smoothstep(0., 4., diffLength));
        modelPosition.xyz += normalize(vec3(diff, 1.)) * distTpc * (0.5 + vawe * 1.);

        vec4 viewPosition = viewMatrix * modelPosition;
        vec4 projectedPosition = projectionMatrix * viewPosition;
        gl_Position = projectedPosition;

        vOpacity = opacity;
        vScale = scale;
        vPos = modelPosition.xyz;
        vColor = color;

        float size = clamp(6.0 * scale, 2., 6.);
        gl_PointSize = 2.5 * (size + (sin(uTime * 5. + sinOffset) * 0.5 + 0.5) * 1.9 * scaleFactor - 1.5 * vawe * scaleFactor) + distTpc * 12.;
      }
      `,x=`
      varying float vOpacity;
      uniform float uOpacity;
      uniform float uIntro;
      uniform float uTime;
      uniform vec3 uColorA;
      uniform vec3 uColorB;
      uniform vec3 uColorC;
      uniform vec3 uColorD;
      varying float vScale;
      varying vec3 vPos;
      varying vec3 vColor;
      varying float vVawe;

      float mod289(float x) {
        return x - floor(x * (1.0 / 289.0)) * 289.0;
      }

      vec4 mod289(vec4 x) {
        return x - floor(x * (1.0 / 289.0)) * 289.0;
      }

      vec4 perm(vec4 x) {
        return mod289(((x * 34.0) + 1.0) * x);
      }

      float noise(vec3 p) {
        vec3 a = floor(p);
        vec3 d = p - a;
        d = d * d * (3.0 - 2.0 * d);

        vec4 b = a.xxyy + vec4(0.0, 1.0, 0.0, 1.0);
        vec4 k1 = perm(b.xyxy);
        vec4 k2 = perm(k1.xyxy + b.zzww);

        vec4 c = k2 + a.zzzz;
        vec4 k3 = perm(c);
        vec4 k4 = perm(c + 1.0);

        vec4 o1 = fract(k3 * (1.0 / 41.0));
        vec4 o2 = fract(k4 * (1.0 / 41.0));

        vec4 o3 = o2 * d.z + o1 * (1.0 - d.z);
        vec2 o4 = o3.yw * d.x + o3.xz * (1.0 - d.x);

        return o4.y * d.y + o4.x * (1.0 - d.y);
      }

      void main() {
        float strength = distance(gl_PointCoord, vec2(0.5));
        strength *= 2.0;
        strength = smoothstep(0.7, 0.8, 1.0 - strength);

        float pct = noise((vPos + uTime * 0.5) * 0.5) * 2. - 0.5;
        float partPct = pct * 3.;
        float i = floor(partPct);
        float f = fract(partPct);

        vec3 color = mix(uColorD, uColorA, pct);

        gl_FragColor = vec4(vec3(strength * color), vScale * vOpacity * uIntro);
        gl_FragColor.a *= (1. - smoothstep(1., -3., vPos.z) * 0.8) * (1. - vVawe * 0.3);
        gl_FragColor.a *= uOpacity;
      }
      `,le=`
      varying vec2 vUv;

      void main() {
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        vUv = uv;
      }
      `,ue=`
      uniform sampler2D tDiffuse;
      uniform float uTime;
      uniform float uIntro;
      uniform float uSize;
      uniform float dpr;
      uniform float uOpacity;
      uniform vec2 uResolution;

      float random(vec2 st) {
        return fract(sin(dot(st.xy, vec2(12.9898, 78.233))) * 43758.5453123);
      }

      varying vec2 vUv;

      void main() {
        vec2 st = gl_FragCoord.xy / uResolution.xy;
        float aspect = uResolution.y / uResolution.x;
        st.y *= aspect;
        vec2 sti = st;

        vec4 color = texture2D(tDiffuse, vUv);

        st *= uSize;
        vec2 ipos = floor(st);
        vec3 modColor = vec3(1. - smoothstep(0.1, 0.3, length(ipos + vec2(0.5) - st)));

        modColor *= 1. / dpr;
        modColor *= 1. / dpr;
        modColor *= random(ipos * uTime);

        float tcp = max(max(color.r, color.g), color.g);

        vec2 center = vec2(0.5, 0.5 * aspect) * dpr;

        gl_FragColor.rgb = mix(color.rgb, modColor * 0.15 * (1. * (dpr * dpr) - length(center - sti)) * uIntro, 1. - smoothstep(0., 0.2, tcp));
        gl_FragColor.a = 1.;
      }
      `,de=[`#ffb703`,`#ff4d6d`,`#ffd166`,`#f94144`,`#ff8a3d`,`#ff9e00`];(()=>{if(typeof window>`u`)return;let S=document.querySelector(`#loader`),C=document.querySelector(`#cursor`);if(ce()){let e=document.querySelector(`#content`);e&&(e.style.opacity=`1`,e.style.visibility=`visible`);return}c.registerPlugin(e);let w=[],T=null;try{T=new se({smoothWheel:!0,lerp:.1,touchMultiplier:2})}catch{T=null}if(T){let t=T,n=()=>e.update();t.on(`scroll`,n);let r=e=>t.raf(e*1e3);c.ticker.add(r),c.ticker.lagSmoothing(0),t.scrollTo(0,{immediate:!0}),w.push(()=>{c.ticker.remove(r),t.off(`scroll`,n),t.destroy()})}let E;try{E=new ee({antialias:window.devicePixelRatio<2})}catch{c.set(`#loader`,{autoAlpha:0}),c.set(`#content`,{autoAlpha:1});return}let D=window.innerWidth<=768,O=window.innerWidth,k=window.innerHeight,A=de.map(e=>new f(e)),j={uOpacity:{value:D?.5:1},uProgress:{value:0},uIntro:{value:0},uTime:{value:0},uCursor:{value:new r},uColorA:{value:A[0]},uColorB:{value:A[2]},uColorC:{value:A[1]},uColorD:{value:A[1]}},M=new o;M.fog=new te(0,15,50);let N=new r(-.85,-.45),et=new t(200,200),tt=new oe({visible:!1}),P=new _(et,tt);P.position.z=1,M.add(P);let F=new ae(60,O/k,.1);F.position.set(0,0,60);let I={dist:60,yaw:0,pitch:0,roll:0};document.body.appendChild(E.domElement);let L=new ne(E),nt=new ie(M,F);L.addPass(nt);let R=new s().load(y(`/assets/cursor-glow.png`),()=>W(),void 0,()=>W()),z=null;if(!D){let e=new a({map:R,transparent:!0,opacity:.15});(z=new p(e)).scale.setScalar(0),M.add(z)}let B=new h({uniforms:{tDiffuse:{value:null},uTime:{value:0},uIntro:{value:0},uResolution:{value:new r(O,k)},uSize:{value:300},dpr:{value:Math.min(window.devicePixelRatio,2)},uOpacity:j.uOpacity},vertexShader:le,fragmentShader:ue});L.addPass(B);let V=[{src:y(`/assets/models/rocket_v2.gltf`),mainSamplerIndex:0,rotation:new i(Math.PI*.5,Math.PI*.85,Math.PI*-.75),translate:new i(4,0,0),scale:1.1},{src:y(`/assets/models/astronauta_v5.gltf`),mainSamplerIndex:4,rotation:new i(0,Math.PI*.1,Math.PI*-.05),translate:new i(0,0,0),scale:1.1},{src:y(`/assets/models/terra.gltf`),mainSamplerIndex:0,single:!0,rotation:new i(Math.PI*-.65,Math.PI*-.3,Math.PI*.1),translate:new i(3,1,0),scale:D?1.5:2},{src:y(`/assets/models/satellite_v2.gltf`),mainSamplerIndex:1,rotation:new i(Math.PI*.2,Math.PI*.3,Math.PI*.3),translate:new i(3,-1,1),scale:.95}],H=null,rt=function(e){let t=new d,n=new Float32Array(e*3),r=new Float32Array(e*3);for(let t=0;t<e;t+=1){let e=Math.random()*20-10,a=Math.random()*20-10,o=Math.random()*20-10,s=new i().randomDirection();n.set([e,a,o],t*3),r.set([s.x,s.y,s.z],t*3)}t.setAttribute(`position`,new g(n,3)),t.setAttribute(`normal`,new g(r,3));let a=new Float32Array(e);a.fill(1),t.setAttribute(`opacity`,new g(a,1));let o=new Float32Array(e*3);for(let t=0;t<e;t+=1){let e=A[t%A.length];o.set([e.r,e.g,e.b],t*3)}t.setAttribute(`color`,new g(o,3));let s=new Float32Array(e);for(let t=0;t<e;t+=1)s[t]=Math.random()*2;t.setAttribute(`scale`,new g(s,1));let c=new m({uniforms:{...j,uProgress:{value:0}},vertexColors:!0,blending:2,depthWrite:!1,depthTest:!0,vertexShader:b,fragmentShader:x,transparent:!0}),l=new v(t,c);return M.add(l),l}(700),it=0,at=V.length+1,U=!1;function W(){if((it+=1)===at){try{K()}catch{H=null}ut()}}function ot(e){let t=[];return e.scene?.traverse(e=>{let n=e;n.isMesh&&n.geometry&&t.push(n)}),t.map(t=>(t.geometry.scale(.01*e.scale,.01*e.scale,.01*e.scale),t.geometry.rotateX(e.rotation.x),t.geometry.rotateY(e.rotation.y),t.geometry.rotateZ(e.rotation.z),{sampler:new re(t).build()}))}function G(e,t){let n=new Float32Array(t*3);if(!e.scene)return new g(n,3);let r=ot(e),a=r.length>1?Math.floor(.7*t/(r.length-1)):0,o=t-a*(r.length-1),s=e.single?r.filter((t,n)=>n===e.mainSamplerIndex):r,c=0;return s.forEach(({sampler:r},s)=>{let l;l=e.single?t:s===e.mainSamplerIndex?o:a;for(let e=0;e<l;e+=1){let e=new i;r.sample(e),n.set([e.x,e.y,e.z],c*3),c+=1}}),new g(n,3)}function st(e){let t=e.count;for(let n=t-1;n>0;--n){let t=Math.floor(Math.random()*(n-1)),r=e.getX(n),i=e.getY(n),a=e.getZ(n),o=e.getX(t),s=e.getY(t),c=e.getZ(t);e.setXYZ(n,o,s,c),e.setXYZ(t,r,i,a)}}function K(){let e=window.innerWidth>768?3e4:15e3,t=new d,n=new Float32Array(e*3);for(let t=0;t<e;t+=1){let e=new i().randomDirection();n.set([e.x,e.y,e.z],t*3)}let r=G(V[0],e);st(r),t.setAttribute(`position`,r),t.setAttribute(`position2`,G(V[3],e)),t.setAttribute(`position3`,G(V[2],e)),t.setAttribute(`position4`,G(V[1],e)),t.setAttribute(`normal`,new g(n,3));let a=new Float32Array(e);a.fill(1),t.setAttribute(`opacity`,new g(a,1));let o=new Float32Array(e*3);for(let t=0;t<e;t+=1){let e=A[t%A.length];o.set([e.r,e.g,e.b],t*3)}t.setAttribute(`color`,new g(o,3));let s=new Float32Array(e);for(let t=0;t<e;t+=1)s[t]=Math.random();t.setAttribute(`scale`,new g(s,1));let c=new m({uniforms:{...j},vertexColors:!0,blending:2,depthWrite:!1,depthTest:!0,vertexShader:b,fragmentShader:x,transparent:!0});H=new v(t,c),M.add(H)}function q(){D=window.innerWidth<=768,O=window.innerWidth,k=window.innerHeight,F.aspect=O/k,F.updateProjectionMatrix(),E.setSize(O,k);let e=Math.min(window.devicePixelRatio,2);E.setPixelRatio(e),L.setSize(O,k),L.setPixelRatio(e),B.uniforms.uResolution.value=new r(O,k);let t=300;O<540?t=40:O<768?t=80:O<1020?t=120:O<1400&&(t=200),B.uniforms.uSize.value=t}q(),window.addEventListener(`resize`,q),w.push(()=>window.removeEventListener(`resize`,q));let J=e=>{N.x=2*e.clientX/window.innerWidth-1,N.y=-2*e.clientY/window.innerHeight+1,!D&&C&&c.set(C,{top:e.clientY,left:e.clientX})};window.addEventListener(`mousemove`,J),w.push(()=>window.removeEventListener(`mousemove`,J));let ct=new u;V.forEach(e=>{ct.load(e.src,t=>{e.scene=t.scene,W()},void 0,()=>W())});let Y=new n,X=performance.now(),lt=performance.now(),Z=!0,Q=0;function $(){if(!Z)return;let e=performance.now(),t=(e-X)/1e3;X=e;let n=(e-lt)/1e3;j.uTime.value=n,B.uniforms.uTime.value=n;let a=Math.sin(n*.22)*.05;A[0].setHSL((.09+a+1)%1,.95,.6),A[1].setHSL((.97+a*.7+1)%1,.86,.58);let o=Math.sin(n*.25)*.14,s=Math.cos(n*.31)*.09,u=I.yaw+o+N.x*.22,d=l.clamp(I.pitch+s+N.y*.16,-1.2,1.2),f=Math.cos(d);F.position.set(Math.sin(u)*f*I.dist,Math.sin(d)*I.dist,Math.cos(u)*f*I.dist),F.up.set(Math.sin(I.roll),Math.cos(I.roll),0),F.lookAt(0,0,0),L.render(),Y.setFromCamera(N,F);let p=Y.intersectObject(P)[0]?.point??new i(0,0,0);!D&&z&&(z.scale.setScalar(l.lerp(z.scale.x,1,t*10)),z.position.lerp(new i(p.x,p.y,1),t*6)),j.uCursor.value.lerp(new r(p.x,p.y),t*4),!D&&C&&c.set(C,{width:l.lerp(Number(c.getProperty(C,`width`)),16,t*10)}),H&&(H.rotation.y=Math.sin(n*.5)*.15,H.rotation.z=Math.sin(-n*.5)*.15),F.updateProjectionMatrix(),Q=requestAnimationFrame($)}Q=requestAnimationFrame($);let ut=()=>{if(U)return;U=!0,c.to([j.uIntro,B.uniforms.uIntro],{value:1,duration:3,ease:`Power4.easeOut`}),c.to(I,{duration:3,delay:.5,dist:D?19:13,ease:`Power4.easeOut`}),c.timeline({scrollTrigger:{trigger:`#content`,scrub:1,start:`top top`,end:()=>`+=${window.innerHeight*(D?1.3:1.5)*7}px`}}).to(I,{yaw:Math.PI*1.35,pitch:.55,roll:.4,duration:2,ease:`power2.inOut`},0).to(I,{yaw:Math.PI*2.75,pitch:-.4,roll:-.55,duration:2,ease:`power2.inOut`}).to(I,{yaw:Math.PI*4,pitch:.25,roll:Math.PI*2,duration:1,ease:`power2.inOut`}),c.to(j.uProgress,{value:1,ease:`linear`,scrollTrigger:{trigger:`#content`,scrub:1,start:`top top`,end:()=>`+=${window.innerHeight*(D?1.3:1.5)*6}px`}}),c.to(rt.rotation,{y:Math.PI*2,x:Math.PI*2,scrollTrigger:{trigger:document.body,scrub:1,start:`top top`,end:`bottom bottom`}});let e=D?.5:1,t=c.timeline({ease:`none`,scrollTrigger:{trigger:`#content`,scrub:1,start:`top top`,end:()=>`+=${window.innerHeight*(D?1.3:1.5)*7}px`}});H&&(t.fromTo(H.position,{x:3*e,y:0},{duration:1,x:-4*e,y:-2*e,ease:`power3.inOut`}),t.to(H.position,{x:0,y:-1*e,z:-5*e,duration:1,ease:`power3.inOut`}),H.position.set(3,0,0));let n=c.timeline();S&&n.to(S,{autoAlpha:0,duration:.8,ease:`power2.out`},0),n.to(`#content`,{autoAlpha:1,duration:.5},.5)};window.addEventListener(`pagehide`,()=>{Z=!1,cancelAnimationFrame(Q),w.forEach(e=>e()),e.getAll().forEach(e=>e.kill()),c.globalTimeline.getChildren(!0,!0,!0).forEach(e=>e.kill()),L.dispose(),R.dispose(),M.traverse(e=>{let t=e;t.geometry?.dispose(),Array.isArray(t.material)?t.material.forEach(e=>e.dispose()):t.material?.dispose()}),E.dispose(),E.domElement.remove()},{once:!0})})();