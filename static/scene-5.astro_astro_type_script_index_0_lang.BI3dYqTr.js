import{B as e,C as t,D as n,I as r,L as i,M as a,O as o,P as s,V as c,_ as l,c as ee,d as u,f as te,j as ne,k as d,l as re,m as ie,n as ae,r as oe,s as se,t as ce,u as f,v as le,w as p,x as m,y as h,z as g}from"./RenderPass.C71lr4Gw.js";import{t as _}from"./OrbitControls.CGzzNSmK.js";var v=e=>`${`/project-1422/`.replace(/\/+$/,``)}/${e.replace(/^\/+/,``)}`,y=()=>typeof window<`u`&&window.matchMedia(`(prefers-reduced-motion: reduce)`).matches,b=`
      attribute float opacity;
      attribute float scale;
      attribute vec3 position2;
      attribute vec3 position3;
      attribute vec3 position4;
      uniform float uIntro;
      uniform float uTime;
      uniform float uProgress;
      uniform float uWave;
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

        float waveRadius = length(mixedPosition.xy);
        float waveRing = sin(waveRadius * 0.85 - uTime * 2.4) * (0.18 + uWave * 0.9);
        float waveCross = cos(mixedPosition.x * 0.7 + mixedPosition.y * 0.55 + uTime * 1.2) * (0.18 + uWave * 0.9);
        mixedPosition.z += (waveRing + waveCross) * 2.2;
        mixedPosition.xy *= 1.0 + waveRing * 0.07;

        vec4 wPos = modelMatrix * vec4(vec3(0), 1.0);
        vec3 cursor = vec3(uCursor.xy, wPos.z);
        float cursorDist = length(mixedPosition.xy - cursor.xy);
        float ripple = sin(cursorDist * 2.1 - uTime * 4.2) * exp(-cursorDist * 0.16);
        mixedPosition.xy += normalize(mixedPosition.xy - cursor.xy + vec2(0.0001)) * ripple * (0.45 + uWave * 1.4);
        mixedPosition.z += ripple * (0.7 + uWave * 2.2);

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
        gl_PointSize = 2.5 * (size + (sin(uTime * 5. + sinOffset) * 0.5 + 0.5) * 1.9 * scaleFactor - 1.5 * vawe * scaleFactor) + distTpc * 12. + abs(ripple) * (4. + uWave * 6.);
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
        color = mix(color, uColorC, smoothstep(-2., 3., vPos.z) * 0.35);

        gl_FragColor = vec4(vec3(strength * color), vScale * vOpacity * uIntro);
        gl_FragColor.a *= (1. - smoothstep(1., -3., vPos.z) * 0.8) * (1. - vVawe * 0.3);
        gl_FragColor.a *= uOpacity;
      }
      `,ue=`
      varying vec2 vUv;

      void main() {
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        vUv = uv;
      }
      `,de=`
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
      `,et=[`#00f5d4`,`#0096c7`,`#48cae4`,`#90e0ef`,`#00b4d8`,`#caf0f8`];(()=>{if(typeof window>`u`)return;let S=document.querySelector(`#loader`),C=document.querySelector(`#cursor`);if(y()){let e=document.querySelector(`#content`);e&&(e.style.opacity=`1`,e.style.visibility=`visible`);return}c.registerPlugin(e);let w=[],T=null;try{T=new g({smoothWheel:!0,lerp:.1,touchMultiplier:2})}catch{T=null}if(T){let t=T,n=()=>e.update();t.on(`scroll`,n);let r=e=>t.raf(e*1e3);c.ticker.add(r),c.ticker.lagSmoothing(0),t.scrollTo(0,{immediate:!0}),w.push(()=>{c.ticker.remove(r),t.off(`scroll`,n),t.destroy()})}let E;try{E=new re({antialias:window.devicePixelRatio<2})}catch{c.set(`#loader`,{autoAlpha:0}),c.set(`#content`,{autoAlpha:1});return}let D=window.innerWidth<=768,O=window.innerWidth,k=window.innerHeight,A=et.map(e=>new te(e)),j={uOpacity:{value:D?.5:1},uProgress:{value:0},uWave:{value:0},uIntro:{value:0},uTime:{value:0},uCursor:{value:new r},uColorA:{value:A[0]},uColorB:{value:A[2]},uColorC:{value:A[1]},uColorD:{value:A[1]}},M=new o;M.fog=new ie(0,15,50);let N=new r(-.85,-.45),tt=new t(200,200),nt=new h({visible:!1}),P=new le(tt,nt);P.position.z=1,M.add(P);let F=new m(60,O/k,.1);F.position.set(0,0,60),document.body.appendChild(E.domElement);let I=new ae(E),L=new _(F,E.domElement);L.enableDamping=!0;let R=new ce(M,F);I.addPass(R);let z=new s().load(v(`/assets/cursor-glow.png`),()=>G(),void 0,()=>G()),B=null;if(!D){let e=new a({map:z,transparent:!0,opacity:.15});(B=new ne(e)).scale.setScalar(0),M.add(B)}let V=new oe({uniforms:{tDiffuse:{value:null},uTime:{value:0},uIntro:{value:0},uResolution:{value:new r(O,k)},uSize:{value:300},dpr:{value:Math.min(window.devicePixelRatio,2)},uOpacity:j.uOpacity},vertexShader:ue,fragmentShader:de});I.addPass(V);let H=[{src:v(`/assets/models/rocket_v2.gltf`),mainSamplerIndex:0,rotation:new i(Math.PI*.5,Math.PI*.85,Math.PI*-.75),translate:new i(4,0,0),scale:1.1},{src:v(`/assets/models/astronauta_v5.gltf`),mainSamplerIndex:4,rotation:new i(0,Math.PI*.1,Math.PI*-.05),translate:new i(0,0,0),scale:1.1},{src:v(`/assets/models/terra.gltf`),mainSamplerIndex:0,single:!0,rotation:new i(Math.PI*-.65,Math.PI*-.3,Math.PI*.1),translate:new i(3,1,0),scale:D?1.5:2},{src:v(`/assets/models/satellite_v2.gltf`),mainSamplerIndex:1,rotation:new i(Math.PI*.2,Math.PI*.3,Math.PI*.3),translate:new i(3,-1,1),scale:.95}],U=null,rt=function(e){let t=new u,n=new Float32Array(e*3),r=new Float32Array(e*3);for(let t=0;t<e;t+=1){let e=Math.random()*20-10,a=Math.random()*20-10,o=Math.random()*20-10,s=new i().randomDirection();n.set([e,a,o],t*3),r.set([s.x,s.y,s.z],t*3)}t.setAttribute(`position`,new f(n,3)),t.setAttribute(`normal`,new f(r,3));let a=new Float32Array(e);a.fill(1),t.setAttribute(`opacity`,new f(a,1));let o=new Float32Array(e*3);for(let t=0;t<e;t+=1){let e=A[t%A.length];o.set([e.r,e.g,e.b],t*3)}t.setAttribute(`color`,new f(o,3));let s=new Float32Array(e);for(let t=0;t<e;t+=1)s[t]=Math.random()*2;t.setAttribute(`scale`,new f(s,1));let c=new d({uniforms:{...j,uProgress:{value:0}},vertexColors:!0,blending:2,depthWrite:!1,depthTest:!0,vertexShader:b,fragmentShader:x,transparent:!0}),l=new p(t,c);return M.add(l),l}(700),it=0,at=H.length+1,W=!1;function G(){if((it+=1)===at){try{ct()}catch{U=null}dt()}}function ot(e){let t=[];return e.scene?.traverse(e=>{let n=e;n.isMesh&&n.geometry&&t.push(n)}),t.map(t=>(t.geometry.scale(.01*e.scale,.01*e.scale,.01*e.scale),t.geometry.rotateX(e.rotation.x),t.geometry.rotateY(e.rotation.y),t.geometry.rotateZ(e.rotation.z),{sampler:new se(t).build()}))}function K(e,t){let n=new Float32Array(t*3);if(!e.scene)return new f(n,3);let r=ot(e),a=r.length>1?Math.floor(.7*t/(r.length-1)):0,o=t-a*(r.length-1),s=e.single?r.filter((t,n)=>n===e.mainSamplerIndex):r,c=0;return s.forEach(({sampler:r},s)=>{let l;l=e.single?t:s===e.mainSamplerIndex?o:a;for(let e=0;e<l;e+=1){let e=new i;r.sample(e),n.set([e.x,e.y,e.z],c*3),c+=1}}),new f(n,3)}function st(e){let t=e.count;for(let n=t-1;n>0;--n){let t=Math.floor(Math.random()*(n-1)),r=e.getX(n),i=e.getY(n),a=e.getZ(n),o=e.getX(t),s=e.getY(t),c=e.getZ(t);e.setXYZ(n,o,s,c),e.setXYZ(t,r,i,a)}}function ct(){let e=window.innerWidth>768?3e4:15e3,t=new u,n=new Float32Array(e*3);for(let t=0;t<e;t+=1){let e=new i().randomDirection();n.set([e.x,e.y,e.z],t*3)}let r=K(H[0],e);st(r),t.setAttribute(`position`,r),t.setAttribute(`position2`,K(H[3],e)),t.setAttribute(`position3`,K(H[2],e)),t.setAttribute(`position4`,K(H[1],e)),t.setAttribute(`normal`,new f(n,3));let a=new Float32Array(e);a.fill(1),t.setAttribute(`opacity`,new f(a,1));let o=new Float32Array(e*3);for(let t=0;t<e;t+=1){let e=A[t%A.length];o.set([e.r,e.g,e.b],t*3)}t.setAttribute(`color`,new f(o,3));let s=new Float32Array(e);for(let t=0;t<e;t+=1)s[t]=Math.random();t.setAttribute(`scale`,new f(s,1));let c=new d({uniforms:{...j},vertexColors:!0,blending:2,depthWrite:!1,depthTest:!0,vertexShader:b,fragmentShader:x,transparent:!0});U=new p(t,c),M.add(U)}function q(){D=window.innerWidth<=768,O=window.innerWidth,k=window.innerHeight,F.aspect=O/k,F.updateProjectionMatrix(),E.setSize(O,k);let e=Math.min(window.devicePixelRatio,2);E.setPixelRatio(e),I.setSize(O,k),I.setPixelRatio(e),V.uniforms.uResolution.value=new r(O,k);let t=300;O<540?t=40:O<768?t=80:O<1020?t=120:O<1400&&(t=200),V.uniforms.uSize.value=t}q(),window.addEventListener(`resize`,q),w.push(()=>window.removeEventListener(`resize`,q));let J=e=>{N.x=2*e.clientX/window.innerWidth-1,N.y=-2*e.clientY/window.innerHeight+1,!D&&C&&c.set(C,{top:e.clientY,left:e.clientX})};window.addEventListener(`mousemove`,J),w.push(()=>window.removeEventListener(`mousemove`,J));let lt=new ee;H.forEach(e=>{lt.load(e.src,t=>{e.scene=t.scene,G()},void 0,()=>G())});let Y=new n,X=performance.now(),ut=performance.now(),Z=!0,Q=0;function $(){if(!Z)return;let e=performance.now(),t=(e-X)/1e3;X=e;let n=(e-ut)/1e3;j.uTime.value=n,V.uniforms.uTime.value=n;let a=n*.035;A[0].setHSL((.47+Math.sin(a)*.06)%1,.9,.58),A[1].setHSL((.55+Math.cos(a*.8)*.08)%1,.85,.52),A[2].setHSL((.4+Math.sin(a*1.3)*.05)%1,.8,.55),L.update(),I.render(),Y.setFromCamera(N,F);let o=Y.intersectObject(P)[0]?.point??new i(0,0,0);!D&&B&&(B.scale.setScalar(l.lerp(B.scale.x,1,t*10)),B.position.lerp(new i(o.x,o.y,1),t*6)),F.position.lerp(new i(N.x*4,N.y*4,F.position.z),t*4),j.uCursor.value.lerp(new r(o.x,o.y),t*4),!D&&C&&c.set(C,{width:l.lerp(Number(c.getProperty(C,`width`)),16,t*10)}),U&&(U.rotation.y=Math.sin(n*.5)*.15,U.rotation.z=Math.sin(-n*.5)*.15),F.updateProjectionMatrix(),Q=requestAnimationFrame($)}Q=requestAnimationFrame($);let dt=()=>{if(W)return;W=!0,c.to([j.uIntro,V.uniforms.uIntro],{value:1,duration:3,ease:`Power4.easeOut`}),c.to(F.position,{duration:3,delay:.5,z:12,ease:`Power4.easeOut`}),c.to(j.uProgress,{value:1,ease:`linear`,scrollTrigger:{trigger:`#content`,scrub:1,start:`top top`,end:()=>`+=${window.innerHeight*(D?1.3:1.5)*6}px`}}),c.to(j.uWave,{value:1,ease:`power2.inOut`,scrollTrigger:{trigger:`#content`,scrub:1,start:`top top`,end:()=>`+=${window.innerHeight*(D?1.3:1.5)*7}px`}}),c.to(rt.rotation,{y:Math.PI*2,x:Math.PI*2,scrollTrigger:{trigger:document.body,scrub:1,start:`top top`,end:`bottom bottom`}});let e=D?.5:1,t=c.timeline({ease:`none`,scrollTrigger:{trigger:`#content`,scrub:1,start:`top top`,end:()=>`+=${window.innerHeight*(D?1.3:1.5)*7}px`}});U&&(t.fromTo(U.position,{x:3*e,y:0},{duration:1,x:-4*e,y:-2*e,ease:`power3.inOut`}),t.to(U.position,{x:0,y:-1*e,z:-5*e,duration:1,ease:`power3.inOut`}),U.position.set(3,0,0));let n=c.timeline();S&&n.to(S,{autoAlpha:0,duration:.8,ease:`power2.out`},0),n.to(`#content`,{autoAlpha:1,duration:.5},.5)};window.addEventListener(`pagehide`,()=>{Z=!1,cancelAnimationFrame(Q),w.forEach(e=>e()),e.getAll().forEach(e=>e.kill()),c.globalTimeline.getChildren(!0,!0,!0).forEach(e=>e.kill()),L.dispose(),I.dispose(),z.dispose(),M.traverse(e=>{let t=e;t.geometry?.dispose(),Array.isArray(t.material)?t.material.forEach(e=>e.dispose()):t.material?.dispose()}),E.dispose(),E.domElement.remove()},{once:!0})})();