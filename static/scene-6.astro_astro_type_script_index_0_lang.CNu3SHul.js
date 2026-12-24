import{B as e,C as t,D as n,F as r,I as i,L as a,M as o,O as s,P as c,R as l,V as u,_ as d,a as f,b as p,c as ee,d as m,f as te,h,i as g,j as ne,k as _,l as v,m as y,n as re,o as b,r as ie,s as ae,t as x,u as S,v as C,w,x as oe,y as se,z as ce}from"./RenderPass.C71lr4Gw.js";import{t as le}from"./OrbitControls.CGzzNSmK.js";var T={name:`AfterimageShader`,uniforms:{damp:{value:.96},tOld:{value:null},tNew:{value:null}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float damp;

		uniform sampler2D tOld;
		uniform sampler2D tNew;

		varying vec2 vUv;

		vec4 when_gt( vec4 x, float y ) {

			return max( sign( x - y ), 0.0 );

		}

		void main() {

			vec4 texelOld = texture2D( tOld, vUv );
			vec4 texelNew = texture2D( tNew, vUv );

			texelOld *= damp * when_gt( texelOld, 0.1 );

			gl_FragColor = max(texelNew, texelOld);

		}`},ue=class extends f{constructor(e=.96){super(),this.uniforms=r.clone(T.uniforms),this.damp=e,this.compFsMaterial=new _({uniforms:this.uniforms,vertexShader:T.vertexShader,fragmentShader:T.fragmentShader}),this.copyFsMaterial=new _({uniforms:r.clone(b.uniforms),vertexShader:b.vertexShader,fragmentShader:b.fragmentShader,blending:0,depthTest:!1,depthWrite:!1}),this._textureComp=new l(window.innerWidth,window.innerHeight,{magFilter:p,type:h,depthBuffer:!1}),this._textureOld=new l(window.innerWidth,window.innerHeight,{magFilter:p,type:h,depthBuffer:!1}),this._compFsQuad=new g(this.compFsMaterial),this._copyFsQuad=new g(this.copyFsMaterial)}get damp(){return this.uniforms.damp.value}set damp(e){this.uniforms.damp.value=e}render(e,t,n){this.uniforms.tOld.value=this._textureOld.texture,this.uniforms.tNew.value=n.texture,e.setRenderTarget(this._textureComp),this._compFsQuad.render(e),this._copyFsQuad.material.uniforms.tDiffuse.value=this._textureComp.texture,this.renderToScreen?(e.setRenderTarget(null),this._copyFsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(),this._copyFsQuad.render(e));let r=this._textureOld;this._textureOld=this._textureComp,this._textureComp=r}setSize(e,t){this._textureComp.setSize(e,t),this._textureOld.setSize(e,t)}dispose(){this._textureComp.dispose(),this._textureOld.dispose(),this.compFsMaterial.dispose(),this.copyFsMaterial.dispose(),this._compFsQuad.dispose(),this._copyFsQuad.dispose()}},E=e=>`${`/project-1422/`.replace(/\/+$/,``)}/${e.replace(/^\/+/,``)}`,de=()=>typeof window<`u`&&window.matchMedia(`(prefers-reduced-motion: reduce)`).matches,D=`
      attribute float opacity;
      attribute float scale;
      attribute vec3 position2;
      attribute vec3 position3;
      attribute vec3 position4;
      uniform float uIntro;
      uniform float uTime;
      uniform float uProgress;
      uniform float uSwirl;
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

        float swirlAngle = (uSwirl * 2.2 + 0.25) * (mixedPosition.y * 0.12 + 0.4) + uTime * 0.15 * uSwirl;
        float swirlCos = cos(swirlAngle);
        float swirlSin = sin(swirlAngle);
        mixedPosition.xz = mat2(swirlCos, -swirlSin, swirlSin, swirlCos) * mixedPosition.xz;

        vec4 wPos = modelMatrix * vec4(vec3(0), 1.0);
        vec3 cursor = vec3(uCursor.xy, wPos.z);

        float vawe = sin(smoothstep(0.1, 0.95, fractProgress) * 3.14);
        vawe *= vawe * vawe;
        vVawe = vawe;

        vec4 pos = vec4(mixedPosition * (1. + vawe * (5. + uSwirl * 4.)), 1.0);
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
      `,O=`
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
      `,et=`
      varying vec2 vUv;

      void main() {
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        vUv = uv;
      }
      `,tt=`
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
      `,nt=[`#00ffa3`,`#ff2fb3`,`#00e5ff`,`#b6ff00`,`#ff8a00`,`#7c3aed`];(()=>{if(typeof window>`u`)return;let r=document.querySelector(`#loader`),l=document.querySelector(`#cursor`);if(de()){let e=document.querySelector(`#content`);e&&(e.style.opacity=`1`,e.style.visibility=`visible`);return}u.registerPlugin(e);let f=[],p=null;try{p=new ce({smoothWheel:!0,lerp:.1,touchMultiplier:2})}catch{p=null}if(p){let t=p,n=()=>e.update();t.on(`scroll`,n);let r=e=>t.raf(e*1e3);u.ticker.add(r),u.ticker.lagSmoothing(0),t.scrollTo(0,{immediate:!0}),f.push(()=>{u.ticker.remove(r),t.off(`scroll`,n),t.destroy()})}let h;try{h=new v({antialias:window.devicePixelRatio<2})}catch{u.set(`#loader`,{autoAlpha:0}),u.set(`#content`,{autoAlpha:1});return}let g=window.innerWidth<=768,b=window.innerWidth,T=window.innerHeight,k=nt.map(e=>new te(e)),A={uOpacity:{value:g?.5:1},uProgress:{value:0},uSwirl:{value:0},uIntro:{value:0},uTime:{value:0},uCursor:{value:new i},uColorA:{value:k[0]},uColorB:{value:k[2]},uColorC:{value:k[1]},uColorD:{value:k[1]}},j=new s;j.fog=new y(0,15,50);let M=new i(-.85,-.45),rt=new t(200,200),it=new se({visible:!1}),N=new C(rt,it);N.position.z=1,j.add(N);let P=new oe(60,b/T,.1);P.position.set(0,0,60),document.body.appendChild(h.domElement);let F=new re(h),I=new le(P,h.domElement);I.enableDamping=!0;let at=new x(j,P);F.addPass(at);let L=new ue(.84);F.addPass(L);let R=new c().load(E(`/assets/cursor-glow.png`),()=>W(),void 0,()=>W()),z=null;if(!g){let e=new o({map:R,transparent:!0,opacity:.15});(z=new ne(e)).scale.setScalar(0),j.add(z)}let B=new ie({uniforms:{tDiffuse:{value:null},uTime:{value:0},uIntro:{value:0},uResolution:{value:new i(b,T)},uSize:{value:300},dpr:{value:Math.min(window.devicePixelRatio,2)},uOpacity:A.uOpacity},vertexShader:et,fragmentShader:tt});F.addPass(B);let V=[{src:E(`/assets/models/rocket_v2.gltf`),mainSamplerIndex:0,rotation:new a(Math.PI*.5,Math.PI*.85,Math.PI*-.75),translate:new a(4,0,0),scale:1.1},{src:E(`/assets/models/astronauta_v5.gltf`),mainSamplerIndex:4,rotation:new a(0,Math.PI*.1,Math.PI*-.05),translate:new a(0,0,0),scale:1.1},{src:E(`/assets/models/terra.gltf`),mainSamplerIndex:0,single:!0,rotation:new a(Math.PI*-.65,Math.PI*-.3,Math.PI*.1),translate:new a(3,1,0),scale:g?1.5:2},{src:E(`/assets/models/satellite_v2.gltf`),mainSamplerIndex:1,rotation:new a(Math.PI*.2,Math.PI*.3,Math.PI*.3),translate:new a(3,-1,1),scale:.95}],H=null,ot=function(e){let t=new m,n=new Float32Array(e*3),r=new Float32Array(e*3);for(let t=0;t<e;t+=1){let e=Math.random()*20-10,i=Math.random()*20-10,o=Math.random()*20-10,s=new a().randomDirection();n.set([e,i,o],t*3),r.set([s.x,s.y,s.z],t*3)}t.setAttribute(`position`,new S(n,3)),t.setAttribute(`normal`,new S(r,3));let i=new Float32Array(e);i.fill(1),t.setAttribute(`opacity`,new S(i,1));let o=new Float32Array(e*3);for(let t=0;t<e;t+=1){let e=k[t%k.length];o.set([e.r,e.g,e.b],t*3)}t.setAttribute(`color`,new S(o,3));let s=new Float32Array(e);for(let t=0;t<e;t+=1)s[t]=Math.random()*2;t.setAttribute(`scale`,new S(s,1));let c=new _({uniforms:{...A,uProgress:{value:0}},vertexColors:!0,blending:2,depthWrite:!1,depthTest:!0,vertexShader:D,fragmentShader:O,transparent:!0}),l=new w(t,c);return j.add(l),l}(700),st=0,ct=V.length+1,U=!1;function W(){if((st+=1)===ct){try{ut()}catch{H=null}tn()}}function lt(e){let t=[];return e.scene?.traverse(e=>{let n=e;n.isMesh&&n.geometry&&t.push(n)}),t.map(t=>(t.geometry.scale(.01*e.scale,.01*e.scale,.01*e.scale),t.geometry.rotateX(e.rotation.x),t.geometry.rotateY(e.rotation.y),t.geometry.rotateZ(e.rotation.z),{sampler:new ae(t).build()}))}function G(e,t){let n=new Float32Array(t*3);if(!e.scene)return new S(n,3);let r=lt(e),i=r.length>1?Math.floor(.7*t/(r.length-1)):0,o=t-i*(r.length-1),s=e.single?r.filter((t,n)=>n===e.mainSamplerIndex):r,c=0;return s.forEach(({sampler:r},s)=>{let l;l=e.single?t:s===e.mainSamplerIndex?o:i;for(let e=0;e<l;e+=1){let e=new a;r.sample(e),n.set([e.x,e.y,e.z],c*3),c+=1}}),new S(n,3)}function K(e){let t=e.count;for(let n=t-1;n>0;--n){let t=Math.floor(Math.random()*(n-1)),r=e.getX(n),i=e.getY(n),a=e.getZ(n),o=e.getX(t),s=e.getY(t),c=e.getZ(t);e.setXYZ(n,o,s,c),e.setXYZ(t,r,i,a)}}function ut(){let e=window.innerWidth>768?3e4:15e3,t=new m,n=new Float32Array(e*3);for(let t=0;t<e;t+=1){let e=new a().randomDirection();n.set([e.x,e.y,e.z],t*3)}let r=G(V[0],e);K(r),t.setAttribute(`position`,r),t.setAttribute(`position2`,G(V[3],e)),t.setAttribute(`position3`,G(V[2],e)),t.setAttribute(`position4`,G(V[1],e)),t.setAttribute(`normal`,new S(n,3));let i=new Float32Array(e);i.fill(1),t.setAttribute(`opacity`,new S(i,1));let o=new Float32Array(e*3);for(let t=0;t<e;t+=1){let e=k[t%k.length];o.set([e.r,e.g,e.b],t*3)}t.setAttribute(`color`,new S(o,3));let s=new Float32Array(e);for(let t=0;t<e;t+=1)s[t]=Math.random();t.setAttribute(`scale`,new S(s,1));let c=new _({uniforms:{...A},vertexColors:!0,blending:2,depthWrite:!1,depthTest:!0,vertexShader:D,fragmentShader:O,transparent:!0});H=new w(t,c),j.add(H)}function q(){g=window.innerWidth<=768,b=window.innerWidth,T=window.innerHeight,P.aspect=b/T,P.updateProjectionMatrix(),h.setSize(b,T);let e=Math.min(window.devicePixelRatio,2);h.setPixelRatio(e),F.setSize(b,T),F.setPixelRatio(e),B.uniforms.uResolution.value=new i(b,T);let t=300;b<540?t=40:b<768?t=80:b<1020?t=120:b<1400&&(t=200),B.uniforms.uSize.value=t}q(),window.addEventListener(`resize`,q),f.push(()=>window.removeEventListener(`resize`,q));let J=e=>{M.x=2*e.clientX/window.innerWidth-1,M.y=-2*e.clientY/window.innerHeight+1,!g&&l&&u.set(l,{top:e.clientY,left:e.clientX})};window.addEventListener(`mousemove`,J),f.push(()=>window.removeEventListener(`mousemove`,J));let dt=new ee;V.forEach(e=>{dt.load(e.src,t=>{e.scene=t.scene,W()},void 0,()=>W())});let Y=new n,X=performance.now(),en=performance.now(),Z=!0,Q=0;function $(){if(!Z)return;let e=performance.now(),t=(e-X)/1e3;X=e;let n=(e-en)/1e3;A.uTime.value=n,B.uniforms.uTime.value=n;let r=n*.045;if(k[0].setHSL((.42+r)%1,.88,.56),k[1].setHSL((.9+r)%1,.85,.58),k[2].setHSL((.52+r)%1,.9,.55),k[3].setHSL((.75+r)%1,.8,.52),H){let e=H.material;e.uniforms.uColorA.value.copy(k[0]),e.uniforms.uColorC.value.copy(k[1])}I.update(),F.render(),Y.setFromCamera(M,P);let o=Y.intersectObject(N)[0]?.point??new a(0,0,0);!g&&z&&(z.scale.setScalar(d.lerp(z.scale.x,1,t*10)),z.position.lerp(new a(o.x,o.y,1),t*6)),P.position.lerp(new a(M.x*4,M.y*4,P.position.z),t*4),A.uCursor.value.lerp(new i(o.x,o.y),t*4),!g&&l&&u.set(l,{width:d.lerp(Number(u.getProperty(l,`width`)),16,t*10)}),H&&(H.rotation.y=Math.sin(n*.5)*.15,H.rotation.z=Math.sin(-n*.5)*.15),P.updateProjectionMatrix(),Q=requestAnimationFrame($)}Q=requestAnimationFrame($);let tn=()=>{if(U)return;U=!0,u.to([A.uIntro,B.uniforms.uIntro],{value:1,duration:3,ease:`Power4.easeOut`}),u.to(P.position,{duration:3,delay:.5,z:12,ease:`Power4.easeOut`}),u.to(A.uProgress,{value:1,ease:`linear`,scrollTrigger:{trigger:`#content`,scrub:1,start:`top top`,end:()=>`+=${window.innerHeight*(g?1.3:1.5)*6}px`}}),u.to(A.uSwirl,{value:1,ease:`power2.inOut`,scrollTrigger:{trigger:`#content`,scrub:1,start:`top top`,end:()=>`+=${window.innerHeight*(g?1.3:1.5)*7}px`}}),u.to(ot.rotation,{y:Math.PI*2,x:Math.PI*2,scrollTrigger:{trigger:document.body,scrub:1,start:`top top`,end:`bottom bottom`}});let e=g?.5:1,t=u.timeline({ease:`none`,scrollTrigger:{trigger:`#content`,scrub:1,start:`top top`,end:()=>`+=${window.innerHeight*(g?1.3:1.5)*7}px`}});H&&(t.fromTo(H.position,{x:3*e,y:0},{duration:1,x:-4*e,y:-2*e,ease:`power3.inOut`}),t.to(H.position,{x:0,y:-1*e,z:-5*e,duration:1,ease:`power3.inOut`}),H.position.set(3,0,0));let n=u.timeline();r&&n.to(r,{autoAlpha:0,duration:.8,ease:`power2.out`},0),n.to(`#content`,{autoAlpha:1,duration:.5},.5)};window.addEventListener(`pagehide`,()=>{Z=!1,cancelAnimationFrame(Q),f.forEach(e=>e()),e.getAll().forEach(e=>e.kill()),u.globalTimeline.getChildren(!0,!0,!0).forEach(e=>e.kill()),I.dispose(),L.dispose(),F.dispose(),R.dispose(),j.traverse(e=>{let t=e;t.geometry?.dispose(),Array.isArray(t.material)?t.material.forEach(e=>e.dispose()):t.material?.dispose()}),h.dispose(),h.domElement.remove()},{once:!0})})();