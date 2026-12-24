import{B as e,C as t,D as n,I as r,L as i,M as a,O as o,P as s,V as c,_ as l,c as u,d,f,j as p,k as m,l as h,m as g,n as _,r as v,s as y,t as b,u as x,v as S,w as C,x as w,y as T,z as E}from"./RenderPass.C71lr4Gw.js";import{t as D}from"./OrbitControls.CGzzNSmK.js";import{n as O,r as k,t as A}from"./functions.19y1b9QG.js";var j,M,N=typeof Symbol==`function`?Symbol():`_split`,P,F=()=>P||Q.register(window.gsap),I=typeof Intl<`u`&&`Segmenter`in Intl?new Intl.Segmenter:0,L=e=>e?typeof e==`string`?L(document.querySelectorAll(e)):`length`in e?Array.from(e).reduce((e,t)=>(typeof t==`string`?e.push(...L(t)):e.push(t),e),[]):[e]:[],R=e=>L(e).filter(e=>e&&e.nodeType===1),z=[],B=function(){},V={add:e=>e()},H=/\s+/g,U=RegExp(`\\p{RI}\\p{RI}|\\p{Emoji}(\\p{EMod}|\\u{FE0F}\\u{20E3}?|[\\u{E0020}-\\u{E007E}]+\\u{E007F})?(\\u{200D}\\p{Emoji}(\\p{EMod}|\\u{FE0F}\\u{20E3}?|[\\u{E0020}-\\u{E007E}]+\\u{E007F})?)*|.`,`gu`),W={left:0,top:0,width:0,height:0},ee=(e,t)=>{for(;++t<e.length&&e[t]===W;);return e[t]||W},G=({element:e,html:t,ariaL:n,ariaH:r})=>{e.innerHTML=t,n?e.setAttribute(`aria-label`,n):e.removeAttribute(`aria-label`),r?e.setAttribute(`aria-hidden`,r):e.removeAttribute(`aria-hidden`)},K=(e,t)=>{if(t){let n=new Set(e.join(``).match(t)||z),r=e.length,i,a,o,s;if(n.size)for(;--r>-1;){a=e[r];for(o of n)if(o.startsWith(a)&&o.length>a.length){for(i=0,s=a;o.startsWith(s+=e[r+ ++i])&&s.length<o.length;);if(i&&s.length===o.length){e[r]=o,e.splice(r+1,i);break}}}}return e},q=e=>window.getComputedStyle(e).display===`inline`&&(e.style.display=`inline-block`),J=(e,t,n)=>t.insertBefore(typeof e==`string`?document.createTextNode(e):e,n),Y=(e,t,n)=>{let r=t[e+`sClass`]||``,{tag:i=`div`,aria:a=`auto`,propIndex:o=!1}=t,s=e===`line`?`block`:`inline-block`,c=r.indexOf(`++`)>-1,l=t=>{let l=document.createElement(i),u=n.length+1;return r&&(l.className=r+(c?` `+r+u:``)),o&&l.style.setProperty(`--`+e,u+``),a!==`none`&&l.setAttribute(`aria-hidden`,`true`),i!==`span`&&(l.style.position=`relative`,l.style.display=s),l.textContent=t,n.push(l),l};return c&&(r=r.replace(`++`,``)),l.collection=n,l},X=(e,t,n,r)=>{let i=Y(`line`,n,r),a=window.getComputedStyle(e).textAlign||`left`;return(n,r)=>{let o=i(``);for(o.style.textAlign=a,e.insertBefore(o,t[n]);n<r;n++)o.appendChild(t[n]);o.normalize()}},te=(e,t,n,r,i,a,o,s,c,l)=>{var u;let d=Array.from(e.childNodes),f=0,{wordDelimiter:p,reduceWhiteSpace:m=!0,prepareText:h}=t,g=e.getBoundingClientRect(),_=g,v=!m&&window.getComputedStyle(e).whiteSpace.substring(0,3)===`pre`,y=a&&l&&window.getComputedStyle(e).direction===`rtl`,b=0,x=n.collection,S,C,w,T,E,D,O,k,A,j,M,N,P,F,L,R,B,V;for(typeof p==`object`?(w=p.delimiter||p,C=p.replaceWith||``):C=p===``?``:p||` `,S=C!==` `;f<d.length;f++)if((T=d[f]).nodeType===3){for(L=T.textContent||``,m?L=L.replace(H,` `):v&&(L=L.replace(/\n/g,C+`
`)),h&&(L=h(L,e)),T.textContent=L,E=C||w?L.split(w||C):L.match(s)||z,B=E[E.length-1],k=S?B.slice(-1)===` `:!B,B||E.pop(),_=g,(O=S?E[0].charAt(0)===` `:!E[0])&&J(` `,e,T),E[0]||E.shift(),K(E,c),a&&l||(T.textContent=``),A=1;A<=E.length;A++)if(R=E[A-1],!m&&v&&R.charAt(0)===`
`&&((u=T.previousSibling)==null||u.remove(),J(document.createElement(`br`),e,T),R=R.slice(1)),!m&&R===``)J(C,e,T);else if(R===` `)e.insertBefore(document.createTextNode(` `),T);else{if(S&&R.charAt(0)===` `&&J(` `,e,T),b&&A===1&&!O&&x.indexOf(b.parentNode)>-1?(D=x[x.length-1]).appendChild(document.createTextNode(r?``:R)):(D=n(r?``:R),J(D,e,T),b&&A===1&&!O&&D.insertBefore(b,D.firstChild)),r){if(M=I?K([...I.segment(R)].map(e=>e.segment),c):R.match(s)||z,c){let e=R.match(c);e&&e.some(e=>M.indexOf(e)<0)&&(M=R.match(s)||z)}for(V=0;V<M.length;V++)D.appendChild(M[V]===` `?document.createTextNode(` `):r(M[V]))}if(a&&l){if(L=T.textContent=L.substring(R.length+1,L.length),(j=D.getBoundingClientRect()).top>_.top&&(y?j.left>=_.left:j.left<=_.left)){for(N=e.cloneNode(),P=e.childNodes[0];P&&P!==D;)F=P,P=P.nextSibling,N.appendChild(F);e.parentNode.insertBefore(N,e),i&&q(N)}_=j}(A<E.length||k)&&J(A>=E.length?` `:S&&R.slice(-1)===` `?` `+C:C,e,T)}e.removeChild(T),b=0}else T.nodeType===1&&(o&&o.indexOf(T)>-1?(x.indexOf(T.previousSibling)>-1&&x[x.length-1].appendChild(T),b=T):(te(T,t,n,r,i,a,o,s,c,!0),b=0),i&&q(T))},Z=class e{constructor(e,t){this.isSplit=!1,F(),this.elements=R(e),this.chars=[],this.words=[],this.lines=[],this.masks=[],this.vars=t,this.elements.forEach(e=>{var n;t.overwrite!==!1&&((n=e[N])==null||n._data.orig.filter(({element:t})=>t===e).forEach(G)),e[N]=this}),this._split=()=>this.isSplit&&this.split(this.vars);let n=[],r=()=>{let e=n.length,t;for(;e--;){t=n[e];let r=t.element.offsetWidth;if(r!==t.width){t.width=r,this._split();return}}};this._data={orig:n,obs:typeof ResizeObserver<`u`&&new ResizeObserver(()=>{clearTimeout(this._data.t),this._data.t=setTimeout(r,200)})},B(this),this.split(t)}split(e){return(this._ctx||V).add(()=>{this.isSplit&&this.revert(),this.vars=e=e||this.vars||{};let{type:t=`chars,words,lines`,aria:n=`auto`,deepSlice:r=!0,smartWrap:i,onSplit:a,autoSplit:o=!1,specialChars:s,mask:c}=this.vars,l=t.indexOf(`lines`)>-1,u=t.indexOf(`chars`)>-1,d=t.indexOf(`words`)>-1,f=u&&!d&&!l,p=s&&(`push`in s?RegExp(`(?:`+s.join(`|`)+`)`,`gu`):s),m=p?RegExp(p.source+`|`+U.source,`gu`):U,h=!!e.ignore&&R(e.ignore),{orig:g,animTime:_,obs:v}=this._data,y;(u||d||l)&&(this.elements.forEach((t,a)=>{g[a]={element:t,html:t.innerHTML,ariaL:t.getAttribute(`aria-label`),ariaH:t.getAttribute(`aria-hidden`)},n===`auto`?t.setAttribute(`aria-label`,(t.textContent||``).trim()):n===`hidden`&&t.setAttribute(`aria-hidden`,`true`);let o=[],s=[],c=[],_=u?Y(`char`,e,o):null,v=Y(`word`,e,s),y,b,x,S;if(te(t,e,v,_,f,r&&(l||f),h,m,p,!1),l){let n=L(t.childNodes),r=X(t,n,e,c),i,a=[],o=0,s=window.getComputedStyle(t).direction===`rtl`,l=n.map(e=>e.nodeType===1?e.getBoundingClientRect():W),u=W,d;for(y=0;y<n.length;y++)i=n[y],i.nodeType===1&&(i.nodeName===`BR`?(y&&n[y-1].nodeName===`BR`||(a.push(i),r(o,y+1)),o=y+1,u=ee(l,y)):(d=l[y],y&&d.top>u.top&&(s?d.left+d.width>u.left+1:d.left<u.left+u.width-1)&&(r(o,y),o=y),u=d));o<y&&r(o,y),a.forEach(e=>e.parentNode?.removeChild(e))}if(!d){for(y=0;y<s.length;y++)if(b=s[y],u||!b.nextSibling||b.nextSibling.nodeType!==3){if(i&&!l){for(x=document.createElement(`span`),x.style.whiteSpace=`nowrap`;b.firstChild;)x.appendChild(b.firstChild);b.replaceWith(x)}else b.replaceWith(...b.childNodes)}else(S=b.nextSibling)&&S.nodeType===3&&(S.textContent=(b.textContent||``)+(S.textContent||``),b.remove());s.length=0,t.normalize()}this.lines.push(...c),this.words.push(...s),this.chars.push(...o)}),c&&this[c]&&this.masks.push(...this[c].map(e=>{let t=e.cloneNode();return e.replaceWith(t),t.appendChild(e),e.className&&(t.className=e.className.trim().split(` `).map(e=>e+`-mask`).join(` `)),t.style.overflow=`clip`,t.style.verticalAlign=`top`,t}))),this.isSplit=!0,M&&l&&o&&M.addEventListener(`loadingdone`,this._split),(y=a&&a(this))&&y.totalTime&&(this._data.anim=_?y.totalTime(_):y),l&&o&&this.elements.forEach((e,t)=>{g[t].width=e.offsetWidth,v&&v.observe(e)})}),this}kill(){let{obs:e,t}=this._data;e&&e.disconnect(),clearTimeout(t),M?.removeEventListener(`loadingdone`,this._split)}revert(){var e,t;if(this.isSplit){let{orig:n,anim:r}=this._data;this.kill(),n.forEach(G),this.chars.length=this.words.length=this.lines.length=n.length=this.masks.length=0,this.isSplit=!1,r&&(this._data.animTime=r.totalTime(),r.revert()),(t=(e=this.vars).onRevert)==null||t.call(e,this)}return this}static create(t,n){return new e(t,n)}static register(e){(j=j||e||window.gsap)&&(L=j.utils.toArray,B=j.core.context||B),!P&&window.innerWidth>0&&(M=document.fonts,P=!0)}};Z.version=`3.15.1`;var Q=Z,ne=`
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
`,re=`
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
`,ie=`
varying vec2 vUv;

void main() {
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  vUv = uv;
}
`,ae=`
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
`,oe=[`#f48c18`,`#4089dd`,`#33478B`,`#8A5894`,`#DE466E`,`#EC9354`],$=E=>{if(typeof window>`u`)return null;let k;try{k=new h({antialias:window.devicePixelRatio<2})}catch{return null}let A=window.innerWidth<=768,j=window.innerWidth,M=window.innerHeight,N=oe.map(e=>new f(e)),P={uOpacity:{value:A?.5:1},uProgress:{value:0},uIntro:{value:0},uTime:{value:0},uCursor:{value:new r},uColorA:{value:N[0]},uColorB:{value:N[2]},uColorC:{value:N[1]},uColorD:{value:N[1]}},F=new o;F.fog=new g(0,15,50);let I=document.getElementById(`cursor`),L=new r(-.85,-.45),R=new t(200,200),z=new T({visible:!1}),B=new S(R,z);B.position.z=1,F.add(B);let V=new w(60,j/M,.1);V.position.set(0,0,60),document.body.appendChild(k.domElement);let H=new _(k),U=new D(V,k.domElement);U.enableDamping=!0;let W=new b(F,V);H.addPass(W);let ee=new s().load(O(`/assets/cursor-glow.png`),()=>Z(),void 0,()=>Z()),G=null;if(!A){let e=new a({map:ee,transparent:!0,opacity:.15});(G=new p(e)).scale.setScalar(0),F.add(G)}let K=new v({uniforms:{tDiffuse:{value:null},uTime:{value:0},uIntro:{value:0},uResolution:{value:new r(j,M)},uSize:{value:300},dpr:{value:Math.min(window.devicePixelRatio,2)},uOpacity:P.uOpacity},vertexShader:ie,fragmentShader:ae});H.addPass(K);let q=[{src:O(`/assets/models/rocket_v2.gltf`),mainSamplerIndex:0,rotation:new i(Math.PI*.5,Math.PI*.85,Math.PI*-.75),translate:new i(4,0,0),scale:1.1},{src:O(`/assets/models/astronauta_v5.gltf`),mainSamplerIndex:4,rotation:new i(0,Math.PI*.1,Math.PI*-.05),translate:new i(0,0,0),scale:1.1},{src:O(`/assets/models/terra.gltf`),mainSamplerIndex:0,single:!0,rotation:new i(Math.PI*-.65,Math.PI*-.3,Math.PI*.1),translate:new i(3,1,0),scale:A?1.5:2},{src:O(`/assets/models/satellite_v2.gltf`),mainSamplerIndex:1,rotation:new i(Math.PI*.2,Math.PI*.3,Math.PI*.3),translate:new i(3,-1,1),scale:.95}],J=null,Y=function(e){let t=new d,n=new Float32Array(e*3),r=new Float32Array(e*3);for(let t=0;t<e;t+=1){let e=Math.random()*20-10,a=Math.random()*20-10,o=Math.random()*20-10,s=new i().randomDirection();n.set([e,a,o],t*3),r.set([s.x,s.y,s.z],t*3)}t.setAttribute(`position`,new x(n,3)),t.setAttribute(`normal`,new x(r,3));let a=new Float32Array(e);a.fill(1),t.setAttribute(`opacity`,new x(a,1));let o=new Float32Array(e*3);for(let t=0;t<e;t+=1){let e=N[t%N.length];o.set([e.r,e.g,e.b],t*3)}t.setAttribute(`color`,new x(o,3));let s=new Float32Array(e);for(let t=0;t<e;t+=1)s[t]=Math.random()*2;t.setAttribute(`scale`,new x(s,1));let c=new m({uniforms:{...P,uProgress:{value:0}},vertexColors:!0,blending:2,depthWrite:!1,depthTest:!0,vertexShader:ne,fragmentShader:re,transparent:!0}),l=new C(t,c);return F.add(l),l}(700),X=0,te=q.length+1;function Z(){if(X+=1,E.onProgress(100*X/te),X===te){try{ce()}catch{J=null}E.onProgress(100),E.onReady()}}function Q(e){let t=[];return e.scene?.traverse(e=>{let n=e;n.isMesh&&n.geometry&&t.push(n)}),t.map(t=>(t.geometry.scale(.01*e.scale,.01*e.scale,.01*e.scale),t.geometry.rotateX(e.rotation.x),t.geometry.rotateY(e.rotation.y),t.geometry.rotateZ(e.rotation.z),{sampler:new y(t).build()}))}function $(e,t){let n=new Float32Array(t*3);if(!e.scene)return new x(n,3);let r=Q(e),a=r.length>1?Math.floor(.7*t/(r.length-1)):0,o=t-a*(r.length-1),s=e.single?r.filter((t,n)=>n===e.mainSamplerIndex):r,c=0;return s.forEach(({sampler:r},s)=>{let l;l=e.single?t:s===e.mainSamplerIndex?o:a;for(let e=0;e<l;e+=1){let e=new i;r.sample(e),n.set([e.x,e.y,e.z],c*3),c+=1}}),new x(n,3)}function se(e){let t=e.count;for(let n=t-1;n>0;--n){let t=Math.floor(Math.random()*(n-1)),r=e.getX(n),i=e.getY(n),a=e.getZ(n),o=e.getX(t),s=e.getY(t),c=e.getZ(t);e.setXYZ(n,o,s,c),e.setXYZ(t,r,i,a)}}function ce(){let e=window.innerWidth>768?3e4:15e3,t=new d,n=new Float32Array(e*3);for(let t=0;t<e;t+=1){let e=new i().randomDirection();n.set([e.x,e.y,e.z],t*3)}let r=$(q[0],e);se(r),t.setAttribute(`position`,r),t.setAttribute(`position2`,$(q[3],e)),t.setAttribute(`position3`,$(q[2],e)),t.setAttribute(`position4`,$(q[1],e)),t.setAttribute(`normal`,new x(n,3));let a=new Float32Array(e);a.fill(1),t.setAttribute(`opacity`,new x(a,1));let o=new Float32Array(e*3);for(let t=0;t<e;t+=1){let e=N[t%N.length];o.set([e.r,e.g,e.b],t*3)}t.setAttribute(`color`,new x(o,3));let s=new Float32Array(e);for(let t=0;t<e;t+=1)s[t]=Math.random();t.setAttribute(`scale`,new x(s,1));let c=new m({uniforms:{...P},vertexColors:!0,blending:2,depthWrite:!1,depthTest:!0,vertexShader:ne,fragmentShader:re,transparent:!0});J=new C(t,c),F.add(J)}function le(){A=window.innerWidth<=768,j=window.innerWidth,M=window.innerHeight,V.aspect=j/M,V.updateProjectionMatrix(),k.setSize(j,M);let e=Math.min(window.devicePixelRatio,2);k.setPixelRatio(e),H.setSize(j,M),H.setPixelRatio(e),K.uniforms.uResolution.value=new r(j,M);let t=300;j<540?t=40:j<768?t=80:j<1020?t=120:j<1400&&(t=200),K.uniforms.uSize.value=t}le(),window.addEventListener(`resize`,le);let ue=16,de=1,et=[],tt=e=>{L.x=2*e.clientX/window.innerWidth-1,L.y=-2*e.clientY/window.innerHeight+1,!A&&I&&c.set(I,{top:e.clientY,left:e.clientX})};window.addEventListener(`mousemove`,tt),Array.from(document.querySelectorAll(`[data-cursor]`)).forEach(e=>{let t=()=>{ue=Number(e.dataset.cursor)||16,de=0},n=()=>{ue=16,de=1};e.addEventListener(`mouseenter`,t),e.addEventListener(`mouseleave`,n),et.push(()=>{e.removeEventListener(`mouseenter`,t),e.removeEventListener(`mouseleave`,n)})});let nt=new u;q.forEach(e=>{nt.load(e.src,t=>{e.scene=t.scene,Z()},void 0,()=>Z())});let rt=new n,it=performance.now(),at=performance.now(),ot=!0,st=0,ct=!1;function lt(){if(!ot)return;let e=performance.now(),t=(e-it)/1e3;it=e;let n=(e-at)/1e3;P.uTime.value=n,K.uniforms.uTime.value=n,U.update(),H.render(),rt.setFromCamera(L,V);let a=rt.intersectObject(B)[0]?.point??new i(0,0,0);!A&&G&&(G.scale.setScalar(l.lerp(G.scale.x,de,t*10)),G.position.lerp(new i(a.x,a.y,1),t*6)),V.position.lerp(new i(L.x*4,L.y*4,V.position.z),t*4),P.uCursor.value.lerp(new r(a.x,a.y),t*4),!A&&I&&c.set(I,{width:l.lerp(Number(c.getProperty(I,`width`)),ue,t*10)}),J&&(J.rotation.y=Math.sin(n*.5)*.15,J.rotation.z=Math.sin(-n*.5)*.15),V.updateProjectionMatrix(),st=requestAnimationFrame(lt)}return st=requestAnimationFrame(lt),{startIntro:()=>{if(ct)return;ct=!0,c.to([P.uIntro,K.uniforms.uIntro],{value:1,duration:3,ease:`Power4.easeOut`}),c.to(V.position,{duration:3,delay:.5,z:12,ease:`Power4.easeOut`}),c.to(P.uProgress,{value:1,ease:`linear`,scrollTrigger:{trigger:`#content`,scrub:1,start:`top top`,end:()=>`+=${window.innerHeight*(A?1.3:1.5)*6}px`}}),c.to(Y.rotation,{y:Math.PI*2,x:Math.PI*2,scrollTrigger:{trigger:document.body,scrub:1,start:`top top`,end:`bottom bottom`}});let e=A?.5:1,t=c.timeline({ease:`none`,scrollTrigger:{trigger:`#content`,scrub:1,start:`top top`,end:()=>`+=${window.innerHeight*(A?1.3:1.5)*7}px`}});J&&(t.fromTo(J.position,{x:3*e,y:0},{duration:1,x:-4*e,y:-2*e,ease:`power3.inOut`}),t.to(J.position,{x:0,y:-1*e,z:-5*e,duration:1,ease:`power3.inOut`}),J.position.set(3,0,0))},cleanup:()=>{ot=!1,cancelAnimationFrame(st),window.removeEventListener(`resize`,le),window.removeEventListener(`mousemove`,tt),et.forEach(e=>e()),e.getAll().forEach(e=>{(e.trigger===document.body||e.trigger===document.querySelector(`#content`))&&e.kill()}),U.dispose(),H.dispose(),ee.dispose(),F.traverse(e=>{let t=e;t.geometry?.dispose(),Array.isArray(t.material)?t.material.forEach(e=>e.dispose()):t.material?.dispose()}),k.dispose(),k.domElement.remove()}}},se=()=>{[`#main-header`,`#content`,`#main-title`,`#main-description`].forEach(e=>{let t=document.querySelector(e);t&&(t.style.opacity=`1`,t.style.visibility=`visible`)}),A(`.words-splitted`).forEach(e=>{e.style.opacity=`1`,e.style.visibility=`visible`})},ce=()=>{let e=document.querySelector(`#main-header`),t=document.querySelector(`#menu-toggle`),n=document.querySelector(`#mobile-menu`);if(!e||!t||!n)return;let r=n=>{e.dataset.open=String(n),t.setAttribute(`aria-expanded`,String(n))};t.addEventListener(`click`,()=>r(e.dataset.open!==`true`)),n.addEventListener(`click`,e=>{e.target.closest(`a`)&&r(!1)}),document.addEventListener(`keydown`,e=>{e.key===`Escape`&&r(!1)}),window.addEventListener(`resize`,()=>{window.innerWidth>768&&r(!1)})},le=()=>{let e=document.querySelector(`[data-menu-nav]`);if(!e)return;let t=Array.from(e.querySelectorAll(`a[href^="#"]`)),n=t.map(e=>document.querySelector(e.hash)).filter(e=>e!==null);if(!n.length)return;let r=e=>{t.forEach(t=>{let n=t.hash===`#${e}`;n?t.dataset.active=`true`:delete t.dataset.active,t.classList.toggle(`text-white`,n),t.classList.toggle(`text-white/55`,!n)})},i=new IntersectionObserver(e=>{let t=e.filter(e=>e.isIntersecting).sort((e,t)=>t.intersectionRatio-e.intersectionRatio);t[0]&&r(t[0].target.id)},{rootMargin:`-35% 0px -35% 0px`,threshold:[0,.25,.5]});n.forEach(e=>i.observe(e)),window.addEventListener(`pagehide`,()=>i.disconnect(),{once:!0})};(()=>{if(typeof window>`u`)return;if(ce(),le(),k()){se();return}c.registerPlugin(e,Q);let t=[],n=window.innerWidth<=768,r=null;try{r=new E({smoothWheel:!0,lerp:.1,touchMultiplier:2})}catch{r=null}if(r){let n=r,i=()=>e.update();n.on(`scroll`,i);let a=e=>n.raf(e*1e3);c.ticker.add(a),c.ticker.lagSmoothing(0),n.scrollTo(0,{immediate:!0}),t.push(()=>{c.ticker.remove(a),n.off(`scroll`,i),n.destroy()})}A(`a[href^="#"]:not(.has-dropdown a)`).forEach(e=>{let n=t=>{t.preventDefault(),e.hash&&(r?r.scrollTo(e.hash,{duration:1.5}):document.querySelector(e.hash)?.scrollIntoView({behavior:`smooth`}))};e.addEventListener(`click`,n),t.push(()=>e.removeEventListener(`click`,n))}),A(`.strip`).forEach(e=>{let n=Number(e.dataset.duration??30),r=e.dataset.direction,i=[0,-25];r&&i.reverse();let a={value:1};e.innerHTML+=e.innerHTML+e.innerHTML+e.innerHTML;let o=c.to(e,{keyframes:{xPercent:i,ease:`none`,easeEach:`none`},duration:n,repeat:-1,ease:`none`}),s=c.to(a,{value:.15,paused:!0,onUpdate:()=>o.timeScale(a.value),ease:`power3.out`,duration:.5}),l=()=>s.play(),u=()=>s.reverse();e.addEventListener(`mouseenter`,l),e.addEventListener(`mouseleave`,u),t.push(()=>{o.kill(),s.kill(),e.removeEventListener(`mouseenter`,l),e.removeEventListener(`mouseleave`,u)})});let i=null,a=!1,o=!1,s=!1,l={value:0},u=null,d=()=>{!s&&o&&a&&(s=!0,p())},f=e=>{u?.kill(),u=c.to(l,{value:e,duration:1,ease:`none`,onUpdate:()=>{let e=document.querySelector(`#counter`);e&&(e.textContent=Math.round(l.value).toString())},onComplete:()=>{e>=100&&(o=!0,d())}})},p=()=>{i?.startIntro();let e=document.querySelector(`#loader`),t=document.querySelector(`#main-title`),r=document.querySelector(`#main-description`),a=document.querySelector(`#main-header`),o=c.timeline();if(e){let t=new Q(e,{type:`chars`});o.to(t.chars,{autoAlpha:0,duration:.8,y:200,ease:`back.in`,stagger:{amount:.5},onComplete:()=>c.set(e,{autoAlpha:0})},0)}else c.set(`#loader`,{autoAlpha:0});if(o.to(`#content`,{autoAlpha:1,duration:.5},.5),t){let e=new Q(t,{type:`words,lines`,linesClass:`overflow-hidden`,wordsClass:`inline-block`});o.fromTo(e.words,{y:200,rotate:15},{y:0,rotate:0,duration:1,stagger:.1,ease:`Power4.easeOut`,onStart:()=>c.set(t,{opacity:1})},1.75)}if(r){let e=new Q(r,{type:`chars,words`,wordsClass:`overflow-hidden`,charsClass:`inline-block`});o.fromTo(e.chars,{y:50,rotate:15,opacity:0},{y:0,rotate:0,duration:.5,opacity:1,stagger:{amount:.5},ease:`Power4.easeOut`,onStart:()=>c.set(r,{opacity:1})},2)}a&&o.fromTo(a,{opacity:0,y:-50},{opacity:1,y:0,ease:`Power4.easeOut`,duration:1},2),A(`.words-splitted`).forEach(e=>{let t=Number(e.dataset.amount??.5),r=new Q(e,{type:`chars,words`,wordsClass:`overflow-hidden`});c.set(r.chars,{autoAlpha:0,y:100}),c.to(r.chars,{y:0,rotate:0,autoAlpha:1,stagger:{amount:t/2},ease:`power3.out`,scrollTrigger:{trigger:e,start:`top ${n?`60%`:`90%`}`,end:()=>`+=${window.innerHeight*(n?1:1.5)/2}px`}})})};try{i=$({onProgress:f,onReady:()=>{a=!0,d()}})}catch{i=null}i||(a=!0,f(100)),window.addEventListener(`pagehide`,()=>{t.forEach(e=>e()),u?.kill(),i?.cleanup(),e.getAll().forEach(e=>e.kill()),c.globalTimeline.getChildren(!0,!0,!0).forEach(e=>e.kill())},{once:!0})})();