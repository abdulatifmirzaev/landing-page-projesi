// Where every document tile sits in each scene. The stage blends between neighbouring
// poses as the page scrolls, so the same objects carry through the whole story:
//   0 hero · 1 chaos · 2 collect · 3 read · 4 extract · 5 CRM record
//   6-9 capabilities · 10 demo · 11 agency · 12 contact · 13 footer
export const TILE_COUNT = 10;
export const CHIP_COUNT = 6;

export type Xf = {
  x: number;
  y: number;
  z: number;
  rx: number;
  ry: number;
  rz: number;
  s: number; // scale
  o: number; // opacity
  g: number; // glow
  scan: number; // scan-line strength
};

export const makeXf = (): Xf => ({ x: 0, y: 0, z: 0, rx: 0, ry: 0, rz: 0, s: 1, o: 1, g: 1, scan: 0 });

const TAU = Math.PI * 2;
/** Stable pseudo-random number in 0..1 for tile `i`, channel `n`. */
const rnd = (i: number, n: number) => {
  const v = Math.sin(i * 12.9898 + n * 78.233) * 43758.5453;
  return v - Math.floor(v);
};

function put(
  out: Xf,
  x: number,
  y: number,
  z: number,
  rx: number,
  ry: number,
  rz: number,
  s: number,
  o: number,
  g: number,
  scan = 0,
) {
  out.x = x;
  out.y = y;
  out.z = z;
  out.rx = rx;
  out.ry = ry;
  out.rz = rz;
  out.s = s;
  out.o = o;
  out.g = g;
  out.scan = scan;
}

function ring(out: Xf, i: number, angle: number, rx: number, ry: number, z: number, s: number, o: number, g: number) {
  put(
    out,
    Math.cos(angle) * rx,
    Math.sin(angle) * ry,
    z + Math.sin(angle * 3 + i) * 0.5,
    rnd(i, 1) * 0.5 - 0.25,
    rnd(i, 2) * 0.7 - 0.45,
    rnd(i, 3) * 0.3 - 0.15,
    s,
    o,
    g,
  );
}

export function tilePose(k: number, i: number, t: number, out: Xf) {
  switch (k) {
    case 0: // hero: one document up front, the rest in orbit
      if (i === 0) put(out, 0, 0.05, 1, -0.08, -0.38 + Math.sin(t * 0.4) * 0.06, 0.04, 1.5, 1, 1);
      else ring(out, i, ((i - 1) / 9) * TAU + t * 0.07, 2.3, 1.7, -1.3, 0.5 + rnd(i, 4) * 0.3, 0.9, 0.55);
      break;
    case 1: {
      // chaos: scattered and tumbling, kept clear of the centred headline
      const side = rnd(i, 5) > 0.5 ? 1 : -1;
      put(
        out,
        side * (2 + rnd(i, 6) * 3),
        (rnd(i, 7) * 2 - 1) * 2.5,
        -3.4 + rnd(i, 8) * 3.6,
        rnd(i, 1) * 6 + t * 0.16 * (rnd(i, 2) - 0.5) * 2,
        rnd(i, 2) * 6 + t * 0.13 * (rnd(i, 3) - 0.5) * 2,
        rnd(i, 3) * 6,
        0.55 + rnd(i, 9) * 0.5,
        0.72,
        0.3,
      );
      break;
    }
    case 2: // collect: everything falls into one fanned queue
      put(out, -1.3 + i * 0.36, -0.75 + i * 0.17, 1 - i * 0.42, -0.05, -0.55, 0.03, 0.95, 1 - i * 0.04, 0.62 - i * 0.03);
      break;
    case 3: // read: the first document comes forward and is scanned
      if (i === 0) put(out, 0, 0, 1.3, 0, -0.12, 0, 1.75, 1, 0.7, 1);
      else put(out, 1.75 + i * 0.07, -0.3 + i * 0.06, -1.4 - i * 0.3, 0, -0.7, 0, 0.7, 0.55, 0.3);
      break;
    case 4: // extract: the document steps aside, its fields come out as chips
      if (i === 0) put(out, -1.05, 0, 0.8, 0, 0.22, 0, 1.45, 1, 0.8, 0.35);
      else put(out, -1.3 - i * 0.06, -0.2 + i * 0.08, -1.2 - i * 0.3, 0, 0.3, 0, 0.8, 0.35, 0.2);
      break;
    case 5: // CRM: the fields have become a record, the document is filed
      if (i === 0) put(out, -2, 0.95, -1.2, 0, 0.5, -0.08, 0.6, 0.6, 0.35);
      else put(out, -1.7 + i * 0.26, -1.3, -2 - (i % 2) * 0.2, 0, 0.5, 0, 0.32, 0.45, 0.25);
      break;
    case 6:
    case 7:
    case 8:
    case 9: {
      // capabilities: a different document takes focus each time
      const c = k - 6;
      if (i === 1 + c * 2) put(out, 0, 0, 1.2, -0.06 + c * 0.03, -0.35 + c * 0.22, 0.03 * (c - 1.5), 1.55, 1, 1, c === 2 ? 0.6 : 0);
      else ring(out, i, (i / TILE_COUNT) * TAU + c * 0.85 + t * 0.05, 2.9, 1.8, -2, 0.5, 0.7, 0.35);
      break;
    }
    case 10: // demo: step far back so the interactive panel has the stage
      ring(out, i, (i / TILE_COUNT) * TAU + t * 0.03, 6.2, 3.4, -6, 0.7, 0.35, 0.3);
      break;
    case 11: // agency: a grid of ERP modules with DocAI plugged in beside it
      if (i === 0) put(out, 1.75, 0, 0.9, 0, -0.3, 0, 1.15, 1, 1);
      else {
        const col = (i - 1) % 3;
        const row = Math.floor((i - 1) / 3);
        put(out, -1.3 + col * 0.72, 0.86 - row * 0.86, -0.4, 0, 0.28, 0, 0.55, 0.9, 0.45);
      }
      break;
    case 12: // contact: a slow halo around the headline
      ring(out, i, (i / TILE_COUNT) * TAU + t * 0.1, 4.3, 2.3, -1.8, 0.5, 0.5, 0.5);
      break;
    default: // footer
      ring(out, i, (i / TILE_COUNT) * TAU + t * 0.1, 5.6, 3.2, -4, 0.5, 0.2, 0.3);
  }
}

/** Extracted-field chips: hidden, a loose column (extract) or rows of a CRM record. */
export function chipPose(k: number, j: number, out: Xf) {
  if (k === 4) put(out, 1.2, 1.1 - j * 0.44, 1, 0, -0.18, 0, 1, 1, 0.45);
  else if (k === 5) put(out, 0.55, 0.62 - j * 0.34, 1.12, 0, -0.1, 0, 0.9, 1, 0.3);
  else if (k < 4) put(out, -1.05, 0.3 - j * 0.1, 0.9, 0, 0.2, 0, 0.2, 0, 0);
  else put(out, 0.3, 0.3 - j * 0.1, 1.2, 0, -0.1, 0, 0.2, 0, 0);
}

/** The CRM record card that closes around the chips. */
export function framePose(k: number, out: Xf) {
  if (k === 5) put(out, 0.55, -0.08, 1, 0, -0.1, 0, 1, 1, 0.9);
  else if (k === 4) put(out, 1.2, 0, 0.9, 0, -0.18, 0, 0.85, 0, 0);
  else put(out, 0.4, 0, 1, 0, -0.1, 0, 0.8, 0, 0);
}

export type Glob = {
  rays: number; // light-ray strength
  core: number; // glow behind the focal point
  gx: number; // group offset on wide screens (text sits on the left)
  gy: number;
  gs: number;
  mgy: number; // group offset on portrait screens (text sits on top)
  mgs: number;
};

const G = (rays: number, core: number, gx: number, gy: number, gs: number, mgy: number, mgs: number): Glob => ({
  rays,
  core,
  gx,
  gy,
  gs,
  mgy,
  mgs,
});

export const GLOBS: Glob[] = [
  G(1, 0.9, 2.7, -0.05, 1, -2.1, 0.55), // 0 hero
  G(0.12, 0.1, 0, 0, 1, 0, 0.55), // 1 chaos
  G(0.5, 0.4, 2.3, 0, 1, -1.2, 0.58), // 2 collect
  G(0.8, 0.45, 2.3, 0, 1, -1.2, 0.58), // 3 read
  G(0.5, 0.3, 2.1, 0, 0.95, -1.25, 0.5), // 4 extract
  G(0.7, 0.4, 2.1, 0, 0.95, -1.25, 0.52), // 5 crm
  G(1, 0.9, 2.45, 0, 1, -1.3, 0.6), // 6
  G(1, 0.9, 2.45, 0, 1, -1.3, 0.6), // 7
  G(1, 0.9, 2.45, 0, 1, -1.3, 0.6), // 8
  G(1, 0.9, 2.45, 0, 1, -1.3, 0.6), // 9
  G(0.05, 0.05, 0, 0, 1, 0, 0.6), // 10 demo
  G(0.5, 0.5, 1.9, 0, 0.95, -2.3, 0.4), // 11 agency
  G(0.4, 0.3, 0, 0, 1, 0, 0.6), // 12 contact
  G(0.1, 0.1, 0, 0.3, 1, 0, 0.6), // 13 footer
];
