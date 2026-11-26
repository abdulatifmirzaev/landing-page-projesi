import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { scrollState, motionEnabled } from '../lib/scroll';
import { accentAt, POSE_COUNT } from '../lib/poseMeta';
import { CHIP_COUNT, GLOBS, TILE_COUNT, chipPose, framePose, makeXf, tilePose } from './poses';
import { chipTexture, docTexture, frameTexture } from './textures';

// Every colour here is authored as a display value, so colour management stays off and
// the shaders write straight to the screen with or without the bloom pass.
THREE.ColorManagement.enabled = false;

const CARD_VERT = /* glsl */ `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`;

// A glass card: rounded body, document ink, a glowing rim and a soft outer halo.
const CARD_FRAG = /* glsl */ `
uniform sampler2D uMap;
uniform vec3 uAccent;
uniform vec2 uHalf;
uniform vec2 uPlane;
uniform float uRadius;
uniform float uGlow;
uniform float uOpacity;
uniform float uScan;
uniform float uFill;
uniform float uHalo;
uniform float uTime;
varying vec2 vUv;

float sdBox(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - b + r;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}

void main() {
  vec2 p = (vUv - 0.5) * uPlane;
  float d = sdBox(p, uHalf, uRadius);
  float aa = fwidth(d) + 1e-4;
  float inside = 1.0 - smoothstep(-aa, aa, d);
  vec2 duv = p / (uHalf * 2.0) + 0.5;

  vec3 ink = texture2D(uMap, clamp(duv, 0.0, 1.0)).rgb * mix(vec3(1.0), uAccent, 0.3);
  vec3 glass = mix(vec3(0.028, 0.032, 0.07), vec3(0.07, 0.08, 0.16), duv.y) + uAccent * 0.12 * pow(1.0 - duv.y, 2.0);
  float sheen = pow(max(0.0, 1.0 - distance(duv, vec2(0.1, 1.0))), 3.0) * 0.12;
  vec3 body = (glass + sheen) * uFill + ink * (0.45 + 0.4 * uGlow);

  float sy = 1.0 - fract(uTime * 0.4);
  float band = exp(-pow((duv.y - sy) * 14.0, 2.0));
  body += (uAccent * 0.7 + ink * 0.9) * band * uScan;

  float border = min(min(vUv.x, 1.0 - vUv.x), min(vUv.y, 1.0 - vUv.y));
  float edge = exp(-abs(d) * 90.0);
  float halo = exp(-max(d, 0.0) * 6.5) * (1.0 - inside) * smoothstep(0.0, 0.12, border);
  vec3 glow = uAccent * (edge * (0.55 + 0.6 * uGlow) + halo * 0.4 * uGlow * uHalo) + vec3(edge * 0.2 * uGlow);

  float a = inside * mix(0.35, 0.9, uFill);
  gl_FragColor = vec4(body * a + glow, a) * uOpacity;
}`;

const RAY_VERT = /* glsl */ `
attribute float aSeed;
varying vec2 vUv;
varying float vSeed;
void main() {
  vUv = uv;
  vSeed = aSeed;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`;

const RAY_FRAG = /* glsl */ `
uniform vec3 uColor;
uniform float uIntensity;
uniform float uTime;
varying vec2 vUv;
varying float vSeed;
void main() {
  float x = (vUv.x - 0.5) / (0.5 * max(vUv.y, 1e-3));
  float across = pow(max(0.0, 1.0 - abs(x)), 1.6);
  float along = pow(1.0 - vUv.y, 1.7) * smoothstep(0.0, 0.05, vUv.y);
  float flicker = 0.55 + 0.45 * sin(uTime * (0.25 + vSeed * 0.6) + vSeed * 40.0);
  gl_FragColor = vec4(uColor * across * along * flicker * uIntensity, 1.0);
}`;

const CORE_FRAG = /* glsl */ `
uniform vec3 uColor;
uniform float uIntensity;
varying vec2 vUv;
void main() {
  float r = length(vUv - 0.5) * 2.0;
  float a = exp(-r * r * 26.0) * 1.1 + exp(-r * 4.5) * 0.22;
  a *= smoothstep(1.0, 0.7, r);
  gl_FragColor = vec4(mix(uColor, vec3(1.0), 0.55 * exp(-r * r * 40.0)) * a * uIntensity, 1.0);
}`;

const BG_FRAG = /* glsl */ `
uniform vec3 uAccent;
uniform vec2 uCenter;
varying vec2 vUv;
void main() {
  vec2 c = (vUv - uCenter) * vec2(1.7, 1.0);
  float r = length(c);
  vec3 base = vec3(0.02, 0.024, 0.05);
  vec3 col = base + uAccent * 0.15 * exp(-r * r * 26.0) + vec3(0.32, 0.22, 0.75) * 0.06 * exp(-r * 4.0);
  float v = smoothstep(0.75, 0.2, length(vUv - 0.5));
  gl_FragColor = vec4(col * mix(0.55, 1.0, v), 1.0);
}`;

type Card = { mesh: THREE.Mesh; u: Record<string, THREE.IUniform> };

const lerp = (a: number, b: number, f: number) => a + (b - a) * f;
const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));
const smooth = (t: number) => t * t * (3 - 2 * t);

export class Stage {
  private renderer: THREE.WebGLRenderer;
  private scene = new THREE.Scene();
  private camera = new THREE.PerspectiveCamera(35, 1, 0.1, 60);
  private group = new THREE.Group();
  private composer: EffectComposer | null = null;
  private bloom: UnrealBloomPass | null = null;
  private time = { value: 0 };
  private tiles: Card[] = [];
  private chips: Card[] = [];
  private frameCard!: Card;
  private rays!: THREE.Mesh;
  private core!: THREE.Mesh;
  private bg!: THREE.Mesh;
  private stars!: THREE.Points;
  private disposables: { dispose: () => void }[] = [];

  private raf = 0;
  private last = 0;
  private pose = 0;
  private wide = 1; // 0 = portrait layout, 1 = wide layout
  private px = 0;
  private py = 0;
  private tiltX = 0;
  private tiltY = 0;
  private width = 0;
  private height = 0;
  private animate = true;
  private canvas: HTMLCanvasElement;

  private a = makeXf();
  private b = makeXf();
  private accent = [0.3, 0.55, 1];

  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas;
    this.animate = motionEnabled();
    this.renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: false,
      alpha: false,
      powerPreference: 'high-performance',
    });
    // The bloom pass's final blit would otherwise gamma-encode the frame and lift the blacks.
    this.renderer.outputColorSpace = THREE.LinearSRGBColorSpace;
    this.renderer.setClearColor(0x05060d, 1);
    this.camera.position.set(0, 0, 10);
    this.scene.add(this.group);

    this.build();
    this.resize();
    this.pose = scrollState.pose;

    window.addEventListener('resize', this.resize);
    window.addEventListener('pointermove', this.onPointer, { passive: true });
    this.raf = requestAnimationFrame(this.frame);
  }

  private track<T extends { dispose: () => void }>(item: T) {
    this.disposables.push(item);
    return item;
  }

  private card(
    map: THREE.Texture,
    half: [number, number],
    margin: number,
    radius: number,
    fill: number,
    halo: number,
  ): Card {
    const plane: [number, number] = [half[0] * 2 + margin * 2, half[1] * 2 + margin * 2];
    const material = this.track(
      new THREE.ShaderMaterial({
        uniforms: {
          uMap: { value: map },
          uAccent: { value: new THREE.Vector3(0.3, 0.55, 1) },
          uHalf: { value: new THREE.Vector2(half[0], half[1]) },
          uPlane: { value: new THREE.Vector2(plane[0], plane[1]) },
          uRadius: { value: radius },
          uGlow: { value: 1 },
          uOpacity: { value: 1 },
          uScan: { value: 0 },
          uFill: { value: fill },
          uHalo: { value: halo },
          uTime: this.time,
        },
        vertexShader: CARD_VERT,
        fragmentShader: CARD_FRAG,
        transparent: true,
        premultipliedAlpha: true,
        depthWrite: false,
        side: THREE.DoubleSide,
      }),
    );
    const mesh = new THREE.Mesh(this.track(new THREE.PlaneGeometry(plane[0], plane[1])), material);
    this.group.add(mesh);
    return { mesh, u: material.uniforms };
  }

  private build() {
    // backdrop
    const bgMat = this.track(
      new THREE.ShaderMaterial({
        uniforms: { uAccent: { value: new THREE.Vector3() }, uCenter: { value: new THREE.Vector2(0.5, 0.5) } },
        vertexShader: CARD_VERT,
        fragmentShader: BG_FRAG,
        depthWrite: false,
        depthTest: false,
      }),
    );
    this.bg = new THREE.Mesh(this.track(new THREE.PlaneGeometry(44, 26)), bgMat);
    this.bg.position.z = -14;
    this.bg.renderOrder = -10;
    this.scene.add(this.bg);

    // stars
    const starCount = 420;
    const pos = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      pos[i * 3] = (Math.random() * 2 - 1) * 15;
      pos[i * 3 + 1] = (Math.random() * 2 - 1) * 10;
      pos[i * 3 + 2] = -4 - Math.random() * 8;
    }
    const starGeo = this.track(new THREE.BufferGeometry());
    starGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    this.stars = new THREE.Points(
      starGeo,
      this.track(
        new THREE.PointsMaterial({
          color: 0xcfd6ff,
          size: 0.035,
          transparent: true,
          opacity: 0.6,
          depthWrite: false,
          blending: THREE.AdditiveBlending,
        }),
      ),
    );
    this.stars.renderOrder = -9;
    this.scene.add(this.stars);

    // light rays fanning out from the focal point
    const rayCount = 18;
    const rp: number[] = [];
    const ruv: number[] = [];
    const rs: number[] = [];
    for (let i = 0; i < rayCount; i++) {
      const angle = (i / rayCount) * Math.PI * 2 + Math.random() * 0.5;
      const half = 0.025 + Math.random() * 0.075;
      const len = 4.5 + Math.random() * 5.5;
      const seed = Math.random();
      rp.push(0, 0, 0);
      rp.push(Math.cos(angle - half) * len, Math.sin(angle - half) * len, 0);
      rp.push(Math.cos(angle + half) * len, Math.sin(angle + half) * len, 0);
      ruv.push(0.5, 0, 0, 1, 1, 1);
      rs.push(seed, seed, seed);
    }
    const rayGeo = this.track(new THREE.BufferGeometry());
    rayGeo.setAttribute('position', new THREE.Float32BufferAttribute(rp, 3));
    rayGeo.setAttribute('uv', new THREE.Float32BufferAttribute(ruv, 2));
    rayGeo.setAttribute('aSeed', new THREE.Float32BufferAttribute(rs, 1));
    const additive = {
      transparent: true,
      depthWrite: false,
      depthTest: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
    };
    this.rays = new THREE.Mesh(
      rayGeo,
      this.track(
        new THREE.ShaderMaterial({
          uniforms: { uColor: { value: new THREE.Vector3() }, uIntensity: { value: 1 }, uTime: this.time },
          vertexShader: RAY_VERT,
          fragmentShader: RAY_FRAG,
          ...additive,
        }),
      ),
    );
    this.rays.position.z = -0.6;
    this.rays.renderOrder = -5;
    this.group.add(this.rays);

    this.core = new THREE.Mesh(
      this.track(new THREE.PlaneGeometry(5, 5)),
      this.track(
        new THREE.ShaderMaterial({
          uniforms: { uColor: { value: new THREE.Vector3() }, uIntensity: { value: 1 } },
          vertexShader: CARD_VERT,
          fragmentShader: CORE_FRAG,
          ...additive,
        }),
      ),
    );
    this.core.position.z = -0.5;
    this.core.renderOrder = -4;
    this.group.add(this.core);

    // documents, extracted fields and the CRM record card
    for (let i = 0; i < TILE_COUNT; i++) {
      this.tiles.push(this.card(this.track(docTexture(i)), [0.5, 0.65], 0.36, 0.11, 1, 1));
    }
    this.frameCard = this.card(this.track(frameTexture()), [0.92, 1.42], 0.4, 0.14, 0.75, 0.55);
    for (let j = 0; j < CHIP_COUNT; j++) {
      this.chips.push(this.card(this.track(chipTexture(j)), [0.72, 0.17], 0.22, 0.17, 1, 0.18));
    }
  }

  private onPointer = (e: PointerEvent) => {
    if (e.pointerType === 'touch') return;
    this.px = (e.clientX / window.innerWidth) * 2 - 1;
    this.py = (e.clientY / window.innerHeight) * 2 - 1;
  };

  private resize = () => {
    const w = this.canvas.clientWidth || window.innerWidth;
    const h = this.canvas.clientHeight || window.innerHeight;
    // Mobile browsers resize on every address-bar slide; ignore those small changes.
    if (w === this.width && Math.abs(h - this.height) < 140) return;
    this.width = w;
    this.height = h;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    this.renderer.setPixelRatio(dpr);
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.wide = smooth(clamp((w / h - 0.8) / 0.65, 0, 1));

    const wantBloom = this.animate && w >= 900;
    if (wantBloom && !this.composer) {
      this.composer = new EffectComposer(this.renderer);
      this.composer.addPass(new RenderPass(this.scene, this.camera));
      this.bloom = new UnrealBloomPass(new THREE.Vector2(w / 2, h / 2), 0.55, 0.65, 0.6);
      this.composer.addPass(this.bloom);
    } else if (!wantBloom && this.composer) {
      this.composer.dispose();
      this.bloom?.dispose();
      this.composer = null;
      this.bloom = null;
    }
    if (this.composer) {
      this.composer.setPixelRatio(dpr);
      this.composer.setSize(w, h);
    }
  };

  private apply(card: Card, f: number, bob: number) {
    const { a, b } = this;
    const m = card.mesh;
    const o = lerp(a.o, b.o, f);
    m.visible = o > 0.01;
    if (!m.visible) return;
    m.position.set(lerp(a.x, b.x, f), lerp(a.y, b.y, f) + bob, lerp(a.z, b.z, f));
    m.rotation.set(lerp(a.rx, b.rx, f), lerp(a.ry, b.ry, f), lerp(a.rz, b.rz, f));
    m.scale.setScalar(lerp(a.s, b.s, f));
    card.u.uOpacity.value = o;
    card.u.uGlow.value = lerp(a.g, b.g, f);
    card.u.uScan.value = lerp(a.scan, b.scan, f);
    (card.u.uAccent.value as THREE.Vector3).fromArray(this.accent);
  }

  private frame = (now: number) => {
    this.raf = requestAnimationFrame(this.frame);
    const t = now / 1000;
    const elapsed = t - this.last || 0.016;
    const dt = Math.min(0.05, elapsed);
    this.last = t;
    const tt = this.animate ? t : 0;
    this.time.value = tt;

    // Uses real elapsed time so the scene still catches up when frames are throttled.
    this.pose += (scrollState.pose - this.pose) * (1 - Math.exp(-Math.min(1, elapsed) * 7));
    const p = clamp(this.pose, 0, POSE_COUNT - 1);
    const k0 = Math.min(POSE_COUNT - 2, Math.floor(p));
    const k1 = k0 + 1;
    const f = p - k0;
    const g0 = GLOBS[k0];
    const g1 = GLOBS[k1];
    accentAt(p, this.accent);

    // layout: text on the left for wide screens, on top for portrait ones
    const gx = lerp(g0.gx, g1.gx, f) * this.wide;
    const gy = lerp(lerp(g0.mgy, g1.mgy, f), lerp(g0.gy, g1.gy, f), this.wide);
    const gs = lerp(lerp(g0.mgs, g1.mgs, f), lerp(g0.gs, g1.gs, f), this.wide);
    this.group.position.set(gx, gy, 0);
    this.group.scale.setScalar(gs);

    // the whole group leans with the pointer and with scroll speed
    const ease = 1 - Math.exp(-dt * 5);
    const lean = this.animate ? clamp(scrollState.velocity * 0.0016, -0.2, 0.2) : 0;
    this.tiltX += (this.py * 0.05 + lean - this.tiltX) * ease;
    this.tiltY += (this.px * 0.1 - this.tiltY) * ease;
    this.group.rotation.set(this.tiltX, this.tiltY, 0);

    for (let i = 0; i < TILE_COUNT; i++) {
      tilePose(k0, i, tt, this.a);
      tilePose(k1, i, tt, this.b);
      this.apply(this.tiles[i], f, Math.sin(tt * 0.8 + i * 1.7) * 0.04);
    }
    for (let j = 0; j < CHIP_COUNT; j++) {
      chipPose(k0, j, this.a);
      chipPose(k1, j, this.b);
      this.apply(this.chips[j], smooth(clamp(f * 1.45 - j * 0.075, 0, 1)), Math.sin(tt * 0.9 + j) * 0.012);
    }
    framePose(k0, this.a);
    framePose(k1, this.b);
    this.apply(this.frameCard, smooth(f), 0);

    const rayU = (this.rays.material as THREE.ShaderMaterial).uniforms;
    rayU.uIntensity.value = lerp(g0.rays, g1.rays, f) * 0.42;
    (rayU.uColor.value as THREE.Vector3).set(
      lerp(this.accent[0], 1, 0.3),
      lerp(this.accent[1], 1, 0.3),
      lerp(this.accent[2], 1, 0.3),
    );
    this.rays.rotation.z = tt * 0.025;

    const coreU = (this.core.material as THREE.ShaderMaterial).uniforms;
    coreU.uIntensity.value = lerp(g0.core, g1.core, f) * 0.5;
    (coreU.uColor.value as THREE.Vector3).fromArray(this.accent);

    const bgU = (this.bg.material as THREE.ShaderMaterial).uniforms;
    (bgU.uAccent.value as THREE.Vector3).fromArray(this.accent);
    (bgU.uCenter.value as THREE.Vector2).set(0.5 + (gx * 2.4) / 44, 0.5 + (gy * 2.4) / 26);

    this.stars.position.y = scrollState.progress * 3;
    this.stars.rotation.z = tt * 0.004;

    if (this.composer) this.composer.render(dt);
    else this.renderer.render(this.scene, this.camera);
  };

  dispose() {
    cancelAnimationFrame(this.raf);
    window.removeEventListener('resize', this.resize);
    window.removeEventListener('pointermove', this.onPointer);
    this.composer?.dispose();
    this.bloom?.dispose();
    this.disposables.forEach((d) => d.dispose());
    this.renderer.dispose();
  }
}
