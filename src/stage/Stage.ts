import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { scrollState, motionEnabled } from '../lib/scroll';
import { POSE_COUNT } from '../lib/poseMeta';
import { CAMS } from './poses';

// A bright toy-scale factory: paperwork goes in on a conveyor, passes the DocAI scanner,
// comes out as tidy crates, fills the warehouse racks and ticks off the accounts board.
const C = {
  white: 0xffffff,
  steel: 0xe3e9f6,
  belt: 0xa9bde0,
  blue: 0x2f6bff,
  sky: 0x8fb2ff,
  orange: 0xff8a3d,
  yellow: 0xffc533,
  gold: 0xf5b014,
  mint: 0x2fd0a5,
  wood: 0xeccb9f,
  slate: 0x7c8db0,
  wheel: 0x4b5a78,
  line: 0xd5dcec,
};
const KINDS = [C.blue, C.orange, C.mint];
const CRATES = [0x7fa6ff, 0xffa869, 0x6fe0c2];

const BELT_Z = -1;
const BELT_FROM = -5.3;
const BELT_TO = 1;
const GATE_X = -1.9;
const ITEM_COUNT = 8;

const lerp = (a: number, b: number, f: number) => a + (b - a) * f;
const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));
const smooth = (t: number) => t * t * (3 - 2 * t);
const rnd = (i: number, n: number) => {
  const v = Math.sin(i * 12.9898 + n * 78.233) * 43758.5453;
  return v - Math.floor(v);
};

type Item = { root: THREE.Group; sheet: THREE.Group; crate: THREE.Group };

export class Stage {
  private canvas: HTMLCanvasElement;
  private renderer: THREE.WebGLRenderer;
  private scene = new THREE.Scene();
  private camera = new THREE.PerspectiveCamera(24, 1, 0.1, 120);
  private materials = new Map<number, THREE.MeshStandardMaterial>();
  private disposables: { dispose: () => void }[] = [];

  private items: Item[] = [];
  private rackCrates: THREE.Object3D[] = [];
  private ledgerRows: THREE.Group[] = [];
  private coins: THREE.Mesh[] = [];
  private scanLine!: THREE.Mesh;
  private lamp!: THREE.Mesh;
  private forklift!: THREE.Group;
  private forks!: THREE.Group;
  private cargo!: THREE.Object3D;

  private raf = 0;
  private last = 0;
  private pose = 0;
  private flow = 0;
  private wide = 1;
  private px = 0;
  private py = 0;
  private lookX = 0;
  private lookY = 0;
  private boot = 0;
  private opacity = -1;
  private width = 0;
  private height = 0;
  private animate = true;
  private target = new THREE.Vector3();

  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas;
    this.animate = motionEnabled();
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
    this.renderer.setClearColor(0xffffff, 0);
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.toneMapping = THREE.NeutralToneMapping;
    this.renderer.toneMappingExposure = 1.02;

    this.light();
    this.build();
    this.resize();
    this.pose = scrollState.pose;

    window.addEventListener('resize', this.resize);
    window.addEventListener('pointermove', this.onPointer, { passive: true });
    this.raf = requestAnimationFrame(this.frame);
  }

  // --- building blocks ---------------------------------------------------------------

  private track<T extends { dispose: () => void }>(item: T) {
    this.disposables.push(item);
    return item;
  }

  private mat(color: number) {
    let m = this.materials.get(color);
    if (!m) {
      m = this.track(new THREE.MeshStandardMaterial({ color, roughness: 0.62, metalness: 0.02 }));
      this.materials.set(color, m);
    }
    return m;
  }

  private box(
    parent: THREE.Object3D,
    w: number,
    h: number,
    d: number,
    color: number,
    x: number,
    y: number,
    z: number,
    radius = 0.035,
  ) {
    const r = Math.min(radius, Math.min(w, h, d) / 2 - 0.001);
    const mesh = new THREE.Mesh(this.track(new RoundedBoxGeometry(w, h, d, 3, r)), this.mat(color));
    mesh.position.set(x, y, z);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    parent.add(mesh);
    return mesh;
  }

  private cyl(parent: THREE.Object3D, radius: number, height: number, color: number, x: number, y: number, z: number) {
    const mesh = new THREE.Mesh(this.track(new THREE.CylinderGeometry(radius, radius, height, 28)), this.mat(color));
    mesh.position.set(x, y, z);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    parent.add(mesh);
    return mesh;
  }

  private light() {
    this.scene.add(new THREE.HemisphereLight(0xffffff, 0xdce6ff, 1.55));
    const sun = new THREE.DirectionalLight(0xfffaf2, 2.4);
    sun.position.set(7, 14, 9);
    sun.castShadow = true;
    sun.shadow.mapSize.set(2048, 2048);
    sun.shadow.camera.left = -10;
    sun.shadow.camera.right = 10;
    sun.shadow.camera.top = 9;
    sun.shadow.camera.bottom = -9;
    sun.shadow.camera.near = 1;
    sun.shadow.camera.far = 40;
    sun.shadow.bias = -0.0004;
    sun.shadow.normalBias = 0.03;
    sun.shadow.radius = 5;
    this.scene.add(sun);
    const fill = new THREE.DirectionalLight(0xdfe9ff, 0.7);
    fill.position.set(-9, 6, -4);
    this.scene.add(fill);
  }

  private label(text: string) {
    const c = document.createElement('canvas');
    c.width = 384;
    c.height = 112;
    const ctx = c.getContext('2d')!;
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, c.width, c.height);
    ctx.fillStyle = '#2f6bff';
    ctx.font = '700 68px "Plus Jakarta Sans", system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, c.width / 2, c.height / 2 + 4);
    const tex = this.track(new THREE.CanvasTexture(c));
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 4;
    return tex;
  }

  /** A sheet of paper: white page, coloured header band, a few grey lines. */
  private sheet(parent: THREE.Object3D, kind: number) {
    const g = new THREE.Group();
    this.box(g, 0.5, 0.024, 0.66, C.white, 0, 0, 0, 0.01);
    this.box(g, 0.42, 0.01, 0.1, KINDS[kind % 3], 0, 0.014, -0.22, 0.004).castShadow = false;
    for (let r = 0; r < 4; r++) {
      this.box(g, 0.3 + rnd(kind + r, 3) * 0.12, 0.008, 0.035, C.line, -0.04, 0.014, -0.06 + r * 0.09, 0.003).castShadow = false;
    }
    parent.add(g);
    return g;
  }

  /** A crate: what a document becomes once it is a clean record. */
  private crate(parent: THREE.Object3D, kind: number) {
    const g = new THREE.Group();
    this.box(g, 0.5, 0.42, 0.5, CRATES[kind % 3], 0, 0, 0, 0.06);
    this.box(g, 0.52, 0.07, 0.52, KINDS[kind % 3], 0, 0.13, 0, 0.03).castShadow = false;
    this.box(g, 0.2, 0.13, 0.02, C.white, 0, -0.06, 0.25, 0.01).castShadow = false;
    parent.add(g);
    return g;
  }

  // --- the factory -------------------------------------------------------------------

  private build() {
    const s = this.scene;

    // island, shadow catcher and floor markings
    this.box(s, 13.6, 0.4, 8.2, C.white, 0, -0.2, 0, 0.2).castShadow = false;
    const ground = new THREE.Mesh(
      this.track(new THREE.PlaneGeometry(70, 70)),
      this.track(new THREE.ShadowMaterial({ opacity: 0.11 })),
    );
    ground.rotation.x = -Math.PI / 2;
    ground.position.y = -0.4;
    ground.receiveShadow = true;
    s.add(ground);
    for (const z of [0.45, 2.15]) this.box(s, 5.4, 0.012, 0.07, C.yellow, 3.2, 0.006, z, 0.004).castShadow = false;
    for (let k = 0; k < 6; k++) this.box(s, 0.07, 0.012, 0.5, C.yellow, 1 + k * 0.42, 0.006, 3.1, 0.004).castShadow = false;

    // conveyor
    const len = BELT_TO - BELT_FROM + 0.7;
    const mid = (BELT_FROM + BELT_TO) / 2;
    this.box(s, len, 0.3, 1.1, C.steel, mid, 0.45, BELT_Z, 0.08);
    this.box(s, len, 0.06, 0.86, C.belt, mid, 0.62, BELT_Z, 0.02);
    for (const dz of [-0.5, 0.5]) this.box(s, len, 0.09, 0.07, C.blue, mid, 0.66, BELT_Z + dz, 0.03);
    for (let k = 0; k < 5; k++) {
      for (const dz of [-0.42, 0.42]) this.box(s, 0.11, 0.34, 0.11, C.slate, BELT_FROM + 0.1 + k * 1.55, 0.16, BELT_Z + dz, 0.03);
    }
    for (const x of [BELT_FROM - 0.35, BELT_TO + 0.35]) {
      this.cyl(s, 0.18, 0.92, C.slate, x, 0.5, BELT_Z).rotation.x = Math.PI / 2;
    }

    // inbox: the pile of paper nobody has typed in yet
    const tableX = BELT_FROM - 1.05;
    this.box(s, 0.95, 0.6, 1.05, C.wood, tableX, 0.3, BELT_Z, 0.06);
    for (let i = 0; i < 9; i++) {
      const g = this.sheet(s, i);
      g.position.set(tableX + (rnd(i, 1) - 0.5) * 0.22, 0.615 + i * 0.026, BELT_Z + (rnd(i, 2) - 0.5) * 0.22);
      g.rotation.y = (rnd(i, 3) - 0.5) * 1.3;
    }
    for (let i = 0; i < 4; i++) {
      const g = this.sheet(s, i + 4);
      g.position.set(tableX - 0.3 + rnd(i, 4) * 1.1, 0.014, BELT_Z + 0.95 + rnd(i, 5) * 0.8);
      g.rotation.y = rnd(i, 6) * 6;
    }

    // DocAI scanner gate
    for (const dz of [-0.72, 0.72]) this.box(s, 0.17, 1.75, 0.17, C.blue, GATE_X, 0.875, BELT_Z + dz, 0.05);
    this.box(s, 0.36, 0.24, 1.78, C.blue, GATE_X, 1.78, BELT_Z, 0.08);
    const labelTex = this.label('DocAI');
    const labelMat = this.track(new THREE.MeshBasicMaterial({ map: labelTex, toneMapped: false }));
    const labelGeo = this.track(new THREE.PlaneGeometry(0.72, 0.21));
    for (const side of [1, -1]) {
      const plate = new THREE.Mesh(labelGeo, labelMat);
      plate.position.set(GATE_X + side * 0.185, 1.78, BELT_Z);
      plate.rotation.y = (side * Math.PI) / 2;
      s.add(plate);
    }
    const curtain = new THREE.Mesh(
      this.track(new THREE.PlaneGeometry(1.27, 1.0)),
      this.track(
        new THREE.MeshBasicMaterial({
          color: 0x58d4ff,
          transparent: true,
          opacity: 0.2,
          side: THREE.DoubleSide,
          depthWrite: false,
        }),
      ),
    );
    curtain.position.set(GATE_X, 1.16, BELT_Z);
    curtain.rotation.y = Math.PI / 2;
    s.add(curtain);
    const glow = this.track(new THREE.MeshBasicMaterial({ color: 0x19b9ff, toneMapped: false }));
    this.scanLine = new THREE.Mesh(this.track(new THREE.BoxGeometry(0.035, 0.035, 1.27)), glow);
    this.scanLine.position.set(GATE_X, 1, BELT_Z);
    s.add(this.scanLine);
    this.lamp = new THREE.Mesh(
      this.track(new THREE.SphereGeometry(0.09, 20, 14)),
      this.track(new THREE.MeshBasicMaterial({ color: 0x2fd0a5, toneMapped: false })),
    );
    this.lamp.position.set(GATE_X, 1.98, BELT_Z);
    s.add(this.lamp);

    // what rides the belt: a sheet before the gate, a crate after it
    for (let i = 0; i < ITEM_COUNT; i++) {
      const root = new THREE.Group();
      const sheet = this.sheet(root, i);
      sheet.position.y = 0.665;
      sheet.rotation.y = (rnd(i, 7) - 0.5) * 0.5;
      const crate = this.crate(root, i);
      crate.position.y = 0.86;
      s.add(root);
      this.items.push({ root, sheet, crate });
    }

    // warehouse racks
    const rackX = 2.34;
    const rackZ = -2.6;
    for (let b = 0; b <= 4; b++) {
      for (const dz of [-0.36, 0.36]) this.box(s, 0.075, 2.62, 0.075, C.orange, rackX + b * 0.78, 1.31, rackZ + dz, 0.02);
    }
    for (let l = 0; l < 4; l++) {
      const y = 0.12 + l * 0.8;
      for (const dz of [-0.36, 0.36]) this.box(s, 3.2, 0.07, 0.05, C.sky, rackX + 1.56, y, rackZ + dz, 0.02);
      if (l < 3) this.box(s, 3.1, 0.03, 0.68, C.white, rackX + 1.56, y + 0.04, rackZ, 0.01);
    }
    const order = [0, 5, 2, 7, 1, 10, 4, 3, 8, 6, 11, 9];
    for (const slot of order) {
      const b = slot % 4;
      const l = Math.floor(slot / 4);
      const g = this.crate(s, slot + l);
      g.position.set(rackX + 0.39 + b * 0.78, 0.12 + l * 0.8 + 0.27, rackZ);
      g.scale.setScalar(0.001);
      this.rackCrates.push(g);
    }

    // pallet of finished goods and a couple of drums
    this.box(s, 1, 0.1, 1, C.wood, 5.5, 0.05, 1.3, 0.02);
    for (const [x, y, z, k] of [
      [5.25, 0.31, 1.05, 0],
      [5.77, 0.31, 1.05, 1],
      [5.25, 0.31, 1.57, 2],
      [5.5, 0.73, 1.3, 1],
    ]) {
      this.crate(s, k).position.set(x, y, z);
    }
    this.cyl(s, 0.27, 0.72, C.mint, -3.9, 0.36, -2.7);
    this.cyl(s, 0.27, 0.72, C.sky, -3.25, 0.36, -2.9);
    this.cyl(s, 0.27, 0.72, C.yellow, -3.6, 0.36, -3.3);

    // forklift
    const f = (this.forklift = new THREE.Group());
    this.box(f, 0.92, 0.42, 0.62, C.yellow, 0, 0.42, 0, 0.1);
    this.box(f, 0.3, 0.56, 0.62, C.gold, -0.42, 0.5, 0, 0.09);
    for (const [x, z] of [
      [0.22, 0.26],
      [0.22, -0.26],
      [-0.3, 0.26],
      [-0.3, -0.26],
    ]) {
      this.box(f, 0.05, 0.62, 0.05, C.slate, x, 0.94, z, 0.02);
    }
    this.box(f, 0.68, 0.05, 0.64, C.slate, -0.04, 1.26, 0, 0.02);
    for (const [x, z] of [
      [0.3, 0.33],
      [0.3, -0.33],
      [-0.32, 0.33],
      [-0.32, -0.33],
    ]) {
      this.cyl(f, 0.17, 0.12, C.wheel, x, 0.17, z).rotation.x = Math.PI / 2;
    }
    for (const dz of [-0.2, 0.2]) this.box(f, 0.06, 1.35, 0.06, C.slate, 0.5, 0.72, dz, 0.02);
    this.forks = new THREE.Group();
    for (const dz of [-0.16, 0.16]) this.box(this.forks, 0.56, 0.04, 0.08, C.slate, 0.8, 0, dz, 0.015);
    this.cargo = this.crate(this.forks, 1);
    this.cargo.position.set(0.84, 0.24, 0);
    f.add(this.forks);
    f.position.set(1.8, 0, 1.3);
    s.add(f);

    // accounts desk: a ledger board that ticks itself off, and growing stacks of coins
    const dx = -3.6;
    const dz = 2.2;
    this.box(s, 2.3, 0.08, 1.1, C.white, dx, 0.72, dz, 0.03);
    for (const [x, z] of [
      [-1.02, -0.43],
      [1.02, -0.43],
      [-1.02, 0.43],
      [1.02, 0.43],
    ]) {
      this.box(s, 0.08, 0.7, 0.08, C.wood, dx + x, 0.35, dz + z, 0.02);
    }
    const board = new THREE.Group();
    board.position.set(dx - 0.2, 1.42, dz - 0.3);
    board.rotation.x = -0.14;
    this.box(board, 1.7, 1.22, 0.07, C.white, 0, 0, 0, 0.05);
    this.box(board, 1.7, 1.22, 0.03, C.sky, 0, 0, -0.04, 0.05).castShadow = false;
    this.box(board, 1.46, 0.15, 0.02, C.blue, 0, 0.43, 0.04, 0.03).castShadow = false;
    for (let r = 0; r < 4; r++) {
      const row = new THREE.Group();
      row.position.set(0, 0.2 - r * 0.21, 0.04);
      this.box(row, 0.66, 0.075, 0.02, C.line, -0.36, 0, 0, 0.02).castShadow = false;
      this.box(row, 0.3, 0.075, 0.02, r % 2 ? C.sky : C.line, 0.2, 0, 0, 0.02).castShadow = false;
      const tick = this.cyl(row, 0.062, 0.03, C.mint, 0.6, 0, 0);
      tick.rotation.x = Math.PI / 2;
      tick.castShadow = false;
      board.add(row);
      this.ledgerRows.push(row);
    }
    s.add(board);
    const heights = [3, 5, 7];
    heights.forEach((count, st) => {
      for (let k = 0; k < count; k++) {
        const coin = this.cyl(s, 0.115, 0.05, C.yellow, dx + 0.62 + st * 0.27, 0.785 + k * 0.052, dz + 0.22);
        coin.userData.at = (st * 2 + k) / 12;
        coin.scale.setScalar(0.001);
        this.coins.push(coin);
      }
    });
    this.box(s, 0.34, 0.06, 0.46, 0xcdd6ec, dx - 0.72, 0.79, dz + 0.2, 0.03);
    this.box(s, 0.26, 0.02, 0.12, C.mint, dx - 0.72, 0.825, dz + 0.07, 0.01).castShadow = false;
  }

  // --- frame loop --------------------------------------------------------------------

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
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h;
    this.wide = smooth(clamp((w / h - 0.8) / 0.65, 0, 1));
  };

  private frame = (now: number) => {
    this.raf = requestAnimationFrame(this.frame);
    const t = now / 1000;
    const elapsed = t - this.last || 0.016;
    const dt = Math.min(0.05, elapsed);
    this.last = t;
    const tt = this.animate ? t : 0;

    // Uses real elapsed time so the scene still catches up when frames are throttled.
    this.pose += (scrollState.pose - this.pose) * (1 - Math.exp(-Math.min(1, elapsed) * 6));
    const p = clamp(this.pose, 0, POSE_COUNT - 1);
    const k0 = Math.min(POSE_COUNT - 2, Math.floor(p));
    const f = p - k0;
    const a = CAMS[k0];
    const b = CAMS[k0 + 1];

    // fade the canvas out where the page has its own content, and skip drawing then
    this.boot = Math.min(1, this.boot + elapsed / 0.9);
    const opacity = Math.round(lerp(a.fade, b.fade, f) * smooth(this.boot) * 50) / 50;
    if (opacity !== this.opacity) {
      this.opacity = opacity;
      this.canvas.style.opacity = String(opacity);
    }
    if (opacity < 0.02) return;

    // camera: travels between poses, backs off on portrait screens, leans with the pointer
    const narrow = 1 - this.wide;
    const ease = 1 - Math.exp(-dt * 4);
    this.lookX += (this.px - this.lookX) * ease;
    this.lookY += (this.py - this.lookY) * ease;
    this.target.set(lerp(a.t[0], b.t[0], f), lerp(a.t[1], b.t[1], f), lerp(a.t[2], b.t[2], f));
    const far = 1 + lerp(a.far, b.far, f) * narrow;
    this.camera.position.set(
      this.target.x + (lerp(a.p[0], b.p[0], f) - this.target.x) * far + this.lookX * 0.45,
      this.target.y + (lerp(a.p[1], b.p[1], f) - this.target.y) * far - this.lookY * 0.3,
      this.target.z + (lerp(a.p[2], b.p[2], f) - this.target.z) * far,
    );
    this.camera.lookAt(this.target);
    this.camera.setViewOffset(
      this.width,
      this.height,
      -lerp(a.sx, b.sx, f) * this.width * this.wide,
      -lerp(a.my, b.my, f) * this.height * narrow,
      this.width,
      this.height,
    );

    // conveyor: keeps running, and runs faster while the page is being scrolled
    if (this.animate) this.flow += dt * (0.03 + Math.min(0.12, Math.abs(scrollState.velocity) * 0.0009));
    for (let i = 0; i < ITEM_COUNT; i++) {
      const item = this.items[i];
      const u = (this.flow + i / ITEM_COUNT) % 1;
      const x = lerp(BELT_FROM, BELT_TO, u);
      const edge = smooth(clamp(u / 0.05, 0, 1)) * smooth(clamp((1 - u) / 0.05, 0, 1));
      const through = smooth(clamp((x - GATE_X) / 0.36 + 0.5, 0, 1));
      item.root.position.set(x, 0, BELT_Z);
      item.sheet.scale.setScalar(Math.max(0.001, (1 - through) * edge));
      item.crate.scale.setScalar(Math.max(0.001, through * edge));
      item.sheet.visible = through < 0.99;
      item.crate.visible = through > 0.01;
    }
    this.scanLine.position.y = 1.16 + Math.sin(tt * 3.2) * 0.44;
    this.lamp.scale.setScalar(1 + Math.sin(tt * 5) * 0.18);

    // racks fill and the ledger ticks off as the story reaches them
    const stock = lerp(a.stock, b.stock, f) * this.rackCrates.length;
    const pop = 1 - Math.exp(-dt * 9);
    this.rackCrates.forEach((crate, i) => {
      const want = i < stock - 0.5 ? 1 : 0.001;
      crate.scale.setScalar(crate.scale.x + (want - crate.scale.x) * pop);
      crate.visible = crate.scale.x > 0.01;
    });
    const ledger = lerp(a.ledger, b.ledger, f);
    this.ledgerRows.forEach((row, i) => {
      const want = ledger > (i + 0.5) / 5 ? 1 : 0.001;
      row.scale.setScalar(row.scale.x + (want - row.scale.x) * pop);
      row.visible = row.scale.x > 0.01;
    });
    this.coins.forEach((coin) => {
      const want = ledger > coin.userData.at ? 1 : 0.001;
      coin.scale.setScalar(coin.scale.x + (want - coin.scale.x) * pop);
      coin.visible = coin.scale.x > 0.01;
    });

    // forklift shuttles crates from the end of the belt towards the racks
    const cycle = (tt * 0.11) % 1;
    const out = smooth(clamp(cycle / 0.4, 0, 1));
    const back = smooth(clamp((cycle - 0.52) / 0.4, 0, 1));
    this.forklift.position.x = lerp(1.7, 4.3, out - back);
    const lift = smooth(clamp((cycle - 0.4) / 0.06, 0, 1)) * (1 - smooth(clamp((cycle - 0.5) / 0.06, 0, 1)));
    this.forks.position.y = 0.2 + lift * 0.5;
    this.cargo.visible = cycle < 0.47 || cycle > 0.95;

    this.renderer.render(this.scene, this.camera);
  };

  dispose() {
    cancelAnimationFrame(this.raf);
    window.removeEventListener('resize', this.resize);
    window.removeEventListener('pointermove', this.onPointer);
    this.disposables.forEach((d) => d.dispose());
    this.renderer.dispose();
  }
}
