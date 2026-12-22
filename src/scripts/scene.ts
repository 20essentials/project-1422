import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { MeshSurfaceSampler } from 'three/addons/math/MeshSurfaceSampler.js';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { baseUrl } from '@/utils/functions';

const particleVertexShader = `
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
`;

const particleFragmentShader = `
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
`;

const postVertexShader = `
varying vec2 vUv;

void main() {
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  vUv = uv;
}
`;

const postFragmentShader = `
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
`;

type SceneCallbacks = {
  onProgress: (percent: number) => void;
  onReady: () => void;
};

export type SceneController = {
  startIntro: () => void;
  cleanup: () => void;
};

type ModelSpec = {
  src: string;
  mainSamplerIndex: number;
  rotation: THREE.Vector3;
  translate: THREE.Vector3;
  scale: number;
  single?: boolean;
};

type LoadedModel = ModelSpec & {
  scene?: THREE.Group;
};

const paletteHex = ['#f48c18', '#4089dd', '#33478B', '#8A5894', '#DE466E', '#EC9354'];

export const initScene = (callbacks: SceneCallbacks): SceneController | null => {
  if (typeof window === 'undefined') return null;

  let renderer: THREE.WebGLRenderer;
  try {
    renderer = new THREE.WebGLRenderer({ antialias: window.devicePixelRatio < 2 });
  } catch {
    return null;
  }

  let mobile = window.innerWidth <= 768;
  let width = window.innerWidth;
  let height = window.innerHeight;

  const palette = paletteHex.map((color) => new THREE.Color(color));

  const uniforms = {
    uOpacity: { value: mobile ? 0.5 : 1 },
    uProgress: { value: 0 },
    uIntro: { value: 0 },
    uTime: { value: 0 },
    uCursor: { value: new THREE.Vector2() },
    uColorA: { value: palette[0] },
    uColorB: { value: palette[2] },
    uColorC: { value: palette[1] },
    uColorD: { value: palette[1] },
  };

  const scene = new THREE.Scene();
  scene.fog = new THREE.Fog(0, 15, 50);

  const cursorElement = document.getElementById('cursor');
  const pointer = new THREE.Vector2(-0.85, -0.45);
  const planeGeometry = new THREE.PlaneGeometry(200, 200);
  const planeMaterial = new THREE.MeshBasicMaterial({ visible: false });
  const plane = new THREE.Mesh(planeGeometry, planeMaterial);
  const planeZ = 1;
  plane.position.z = planeZ;
  scene.add(plane);

  const camera = new THREE.PerspectiveCamera(60, width / height, 0.1);
  camera.position.set(0, 0, 60);

  document.body.appendChild(renderer.domElement);

  const composer = new EffectComposer(renderer);
  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  const renderPass = new RenderPass(scene, camera);
  composer.addPass(renderPass);

  const textureLoader = new THREE.TextureLoader();
  const glowTexture = textureLoader.load(
    baseUrl('/assets/cursor-glow.png'),
    () => markLoaded(),
    undefined,
    () => markLoaded(),
  );

  let glow: THREE.Sprite | null = null;
  if (!mobile) {
    const spriteMaterial = new THREE.SpriteMaterial({
      map: glowTexture,
      transparent: true,
      opacity: 0.15,
    });
    glow = new THREE.Sprite(spriteMaterial);
    glow.scale.setScalar(0);
    scene.add(glow);
  }

  const postPass = new ShaderPass({
    uniforms: {
      tDiffuse: { value: null },
      uTime: { value: 0 },
      uIntro: { value: 0 },
      uResolution: { value: new THREE.Vector2(width, height) },
      uSize: { value: 300 },
      dpr: { value: Math.min(window.devicePixelRatio, 2) },
      uOpacity: uniforms.uOpacity,
    },
    vertexShader: postVertexShader,
    fragmentShader: postFragmentShader,
  });
  composer.addPass(postPass);

  const models: LoadedModel[] = [
    {
      src: baseUrl('/assets/models/rocket_v2.gltf'),
      mainSamplerIndex: 0,
      rotation: new THREE.Vector3(Math.PI * 0.5, Math.PI * 0.85, Math.PI * -0.75),
      translate: new THREE.Vector3(4, 0, 0),
      scale: 1.1,
    },
    {
      src: baseUrl('/assets/models/astronauta_v5.gltf'),
      mainSamplerIndex: 4,
      rotation: new THREE.Vector3(0, Math.PI * 0.1, Math.PI * -0.05),
      translate: new THREE.Vector3(0, 0, 0),
      scale: 1.1,
    },
    {
      src: baseUrl('/assets/models/terra.gltf'),
      mainSamplerIndex: 0,
      single: true,
      rotation: new THREE.Vector3(Math.PI * -0.65, Math.PI * -0.3, Math.PI * 0.1),
      translate: new THREE.Vector3(3, 1, 0),
      scale: mobile ? 1.5 : 2,
    },
    {
      src: baseUrl('/assets/models/satellite_v2.gltf'),
      mainSamplerIndex: 1,
      rotation: new THREE.Vector3(Math.PI * 0.2, Math.PI * 0.3, Math.PI * 0.3),
      translate: new THREE.Vector3(3, -1, 1),
      scale: 0.95,
    },
  ];

  let particles: THREE.Points | null = null;
  const stars = createStars(700);
  let loadedItems = 0;
  const totalItems = models.length + 1;

  function markLoaded() {
    loadedItems += 1;
    callbacks.onProgress((100 * loadedItems) / totalItems);
    if (loadedItems === totalItems) {
      try {
        buildParticles();
      } catch {
        particles = null;
      }
      callbacks.onProgress(100);
      callbacks.onReady();
    }
  }

  function prepareModel(model: LoadedModel) {
    const meshes: THREE.Mesh[] = [];
    model.scene?.traverse((child) => {
      const mesh = child as THREE.Mesh;
      if (mesh.isMesh && mesh.geometry) meshes.push(mesh);
    });

    return meshes.map((mesh) => {
      mesh.geometry.scale(0.01 * model.scale, 0.01 * model.scale, 0.01 * model.scale);
      mesh.geometry.rotateX(model.rotation.x);
      mesh.geometry.rotateY(model.rotation.y);
      mesh.geometry.rotateZ(model.rotation.z);
      return { sampler: new MeshSurfaceSampler(mesh).build() };
    });
  }

  function sampleModel(model: LoadedModel, count: number) {
    const positions = new Float32Array(count * 3);
    if (!model.scene) return new THREE.BufferAttribute(positions, 3);

    const samplers = prepareModel(model);
    const restCount = samplers.length > 1 ? Math.floor((0.7 * count) / (samplers.length - 1)) : 0;
    const mainCount = count - restCount * (samplers.length - 1);
    const filtered = model.single
      ? samplers.filter((_, index) => index === model.mainSamplerIndex)
      : samplers;

    let offset = 0;
    filtered.forEach(({ sampler }, index) => {
      let amount: number;
      if (model.single) amount = count;
      else if (index === model.mainSamplerIndex) amount = mainCount;
      else amount = restCount;
      for (let i = 0; i < amount; i += 1) {
        const point = new THREE.Vector3();
        sampler.sample(point);
        positions.set([point.x, point.y, point.z], offset * 3);
        offset += 1;
      }
    });

    return new THREE.BufferAttribute(positions, 3);
  }

  function shuffle(attribute: THREE.BufferAttribute) {
    const count = attribute.count;
    for (let n = count - 1; n > 0; n -= 1) {
      const i = Math.floor(Math.random() * (n - 1));
      const xN = attribute.getX(n);
      const yN = attribute.getY(n);
      const zN = attribute.getZ(n);
      const xI = attribute.getX(i);
      const yI = attribute.getY(i);
      const zI = attribute.getZ(i);
      attribute.setXYZ(n, xI, yI, zI);
      attribute.setXYZ(i, xN, yN, zN);
    }
  }

  function buildParticles() {
    const count = window.innerWidth > 768 ? 30000 : 15000;
    const geometry = new THREE.BufferGeometry();
    const normals = new Float32Array(count * 3);
    for (let i = 0; i < count; i += 1) {
      const direction = new THREE.Vector3().randomDirection();
      normals.set([direction.x, direction.y, direction.z], i * 3);
    }

    const firstPositions = sampleModel(models[0], count);
    shuffle(firstPositions);
    geometry.setAttribute('position', firstPositions);
    geometry.setAttribute('position2', sampleModel(models[3], count));
    geometry.setAttribute('position3', sampleModel(models[2], count));
    geometry.setAttribute('position4', sampleModel(models[1], count));
    geometry.setAttribute('normal', new THREE.BufferAttribute(normals, 3));

    const opacity = new Float32Array(count);
    opacity.fill(1);
    geometry.setAttribute('opacity', new THREE.BufferAttribute(opacity, 1));

    const colors = new Float32Array(count * 3);
    for (let i = 0; i < count; i += 1) {
      const color = palette[i % palette.length];
      colors.set([color.r, color.g, color.b], i * 3);
    }
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const scales = new Float32Array(count);
    for (let i = 0; i < count; i += 1) scales[i] = Math.random();
    geometry.setAttribute('scale', new THREE.BufferAttribute(scales, 1));

    const material = new THREE.ShaderMaterial({
      uniforms: { ...uniforms },
      vertexColors: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      depthTest: true,
      vertexShader: particleVertexShader,
      fragmentShader: particleFragmentShader,
      transparent: true,
    });

    particles = new THREE.Points(geometry, material);
    scene.add(particles);
  }

  function createStars(count: number) {
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(count * 3);
    const normals = new Float32Array(count * 3);
    const spread = 20;

    for (let i = 0; i < count; i += 1) {
      const x = Math.random() * spread - spread / 2;
      const y = Math.random() * spread - spread / 2;
      const z = Math.random() * spread - spread / 2;
      const direction = new THREE.Vector3().randomDirection();
      positions.set([x, y, z], i * 3);
      normals.set([direction.x, direction.y, direction.z], i * 3);
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('normal', new THREE.BufferAttribute(normals, 3));

    const opacity = new Float32Array(count);
    opacity.fill(1);
    geometry.setAttribute('opacity', new THREE.BufferAttribute(opacity, 1));

    const colors = new Float32Array(count * 3);
    for (let i = 0; i < count; i += 1) {
      const color = palette[i % palette.length];
      colors.set([color.r, color.g, color.b], i * 3);
    }
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const scales = new Float32Array(count);
    for (let i = 0; i < count; i += 1) scales[i] = Math.random() * 2;
    geometry.setAttribute('scale', new THREE.BufferAttribute(scales, 1));

    const material = new THREE.ShaderMaterial({
      uniforms: { ...uniforms, uProgress: { value: 0 } },
      vertexColors: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      depthTest: true,
      vertexShader: particleVertexShader,
      fragmentShader: particleFragmentShader,
      transparent: true,
    });

    const points = new THREE.Points(geometry, material);
    scene.add(points);
    return points;
  }

  function resize() {
    mobile = window.innerWidth <= 768;
    width = window.innerWidth;
    height = window.innerHeight;
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height);
    const dpr = Math.min(window.devicePixelRatio, 2);
    renderer.setPixelRatio(dpr);
    composer.setSize(width, height);
    composer.setPixelRatio(dpr);
    postPass.uniforms.uResolution.value = new THREE.Vector2(width, height);
    let size = 300;
    if (width < 540) size = 40;
    else if (width < 768) size = 80;
    else if (width < 1020) size = 120;
    else if (width < 1400) size = 200;
    postPass.uniforms.uSize.value = size;
  }

  resize();
  window.addEventListener('resize', resize);

  let targetWidth = 16;
  let targetScale = 1;
  const cursorCleanups: Array<() => void> = [];

  const onMouseMove = (event: MouseEvent) => {
    pointer.x = (2 * event.clientX) / window.innerWidth - 1;
    pointer.y = (-2 * event.clientY) / window.innerHeight + 1;
    if (!mobile && cursorElement) {
      gsap.set(cursorElement, { top: event.clientY, left: event.clientX });
    }
  };
  window.addEventListener('mousemove', onMouseMove);

  const cursorTargets = Array.from(document.querySelectorAll<HTMLElement>('[data-cursor]'));
  cursorTargets.forEach((element) => {
    const enter = () => {
      targetWidth = Number(element.dataset.cursor) || 16;
      targetScale = 0;
    };
    const leave = () => {
      targetWidth = 16;
      targetScale = 1;
    };
    element.addEventListener('mouseenter', enter);
    element.addEventListener('mouseleave', leave);
    cursorCleanups.push(() => {
      element.removeEventListener('mouseenter', enter);
      element.removeEventListener('mouseleave', leave);
    });
  });

  const gltfLoader = new GLTFLoader();
  models.forEach((model) => {
    gltfLoader.load(
      model.src,
      (gltf) => {
        model.scene = gltf.scene;
        markLoaded();
      },
      undefined,
      () => markLoaded(),
    );
  });

  const raycaster = new THREE.Raycaster();
  let lastTime = performance.now();
  const startTime = performance.now();
  let running = true;
  let rafId = 0;
  let started = false;

  function animate() {
    if (!running) return;
    const now = performance.now();
    const delta = (now - lastTime) / 1000;
    lastTime = now;
    const elapsed = (now - startTime) / 1000;
    uniforms.uTime.value = elapsed;
    postPass.uniforms.uTime.value = elapsed;
    controls.update();
    composer.render();

    raycaster.setFromCamera(pointer, camera);
    const intersection = raycaster.intersectObject(plane)[0];
    const point = intersection?.point ?? new THREE.Vector3(0, 0, 0);

    if (!mobile && glow) {
      glow.scale.setScalar(THREE.MathUtils.lerp(glow.scale.x, targetScale, delta * 10));
      glow.position.lerp(new THREE.Vector3(point.x, point.y, planeZ), delta * 6);
    }

    camera.position.lerp(
      new THREE.Vector3(pointer.x * 4, pointer.y * 4, camera.position.z),
      delta * 4,
    );
    uniforms.uCursor.value.lerp(new THREE.Vector2(point.x, point.y), delta * 4);

    if (!mobile && cursorElement) {
      gsap.set(cursorElement, {
        width: THREE.MathUtils.lerp(
          Number(gsap.getProperty(cursorElement, 'width')),
          targetWidth,
          delta * 10,
        ),
      });
    }

    if (particles) {
      particles.rotation.y = Math.sin(elapsed * 0.5) * 0.15;
      particles.rotation.z = Math.sin(-elapsed * 0.5) * 0.15;
    }

    camera.updateProjectionMatrix();
    rafId = requestAnimationFrame(animate);
  }

  rafId = requestAnimationFrame(animate);

  const startIntro = () => {
    if (started) return;
    started = true;

    gsap.to([uniforms.uIntro, postPass.uniforms.uIntro], {
      value: 1,
      duration: 3,
      ease: 'Power4.easeOut',
    });

    gsap.to(camera.position, {
      duration: 3,
      delay: 0.5,
      z: 12,
      ease: 'Power4.easeOut',
    });

    gsap.to(uniforms.uProgress, {
      value: 1,
      ease: 'linear',
      scrollTrigger: {
        trigger: '#content',
        scrub: 1,
        start: 'top top',
        end: () => `+=${window.innerHeight * (mobile ? 1.3 : 1.5) * 6}px`,
      },
    });

    gsap.to(stars.rotation, {
      y: Math.PI * 2,
      x: Math.PI * 2,
      scrollTrigger: {
        trigger: document.body,
        scrub: 1,
        start: 'top top',
        end: 'bottom bottom',
      },
    });

    const radius = mobile ? 0.5 : 1;
    const modelTimeline = gsap.timeline({
      ease: 'none',
      scrollTrigger: {
        trigger: '#content',
        scrub: 1,
        start: 'top top',
        end: () => `+=${window.innerHeight * (mobile ? 1.3 : 1.5) * 7}px`,
      },
    });

    if (particles) {
      modelTimeline.fromTo(
        particles.position,
        { x: 3 * radius, y: 0 },
        { duration: 1, x: -4 * radius, y: -2 * radius, ease: 'power3.inOut' },
      );
      modelTimeline.to(particles.position, {
        x: 0,
        y: -1 * radius,
        z: -5 * radius,
        duration: 1,
        ease: 'power3.inOut',
      });
      particles.position.set(3, 0, 0);
    }
  };

  const cleanup = () => {
    running = false;
    cancelAnimationFrame(rafId);
    window.removeEventListener('resize', resize);
    window.removeEventListener('mousemove', onMouseMove);
    cursorCleanups.forEach((fn) => fn());
    ScrollTrigger.getAll().forEach((trigger) => {
      if (
        trigger.trigger === document.body ||
        trigger.trigger === document.querySelector('#content')
      ) {
        trigger.kill();
      }
    });
    controls.dispose();
    composer.dispose();
    glowTexture.dispose();
    scene.traverse((child) => {
      const mesh = child as THREE.Mesh & { material?: THREE.Material | THREE.Material[] };
      mesh.geometry?.dispose();
      if (Array.isArray(mesh.material)) mesh.material.forEach((material) => material.dispose());
      else mesh.material?.dispose();
    });
    renderer.dispose();
    renderer.domElement.remove();
  };

  return { startIntro, cleanup };
};
