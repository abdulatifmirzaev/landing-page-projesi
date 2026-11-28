// Accent colour (0..1 RGB) for each 3D pose, published to the DOM as the --accent CSS
// variable so buttons, labels and numerals change colour with the scene.
//   0 hero · 1 problem · 2 goods in · 3 reading · 4 stock · 5 accounting
//   6 teams · 7 demo · 8 agency · 9 contact · 10 footer
export const POSE_COUNT = 11;

const hex = (h: string): [number, number, number] => [
  parseInt(h.slice(1, 3), 16) / 255,
  parseInt(h.slice(3, 5), 16) / 255,
  parseInt(h.slice(5, 7), 16) / 255,
];

// All of these keep enough contrast for small text on the light canvas.
const BLUE = hex('#2f6bff');
const ORANGE = hex('#f06a12');
const VIOLET = hex('#6d4dff');
const GREEN = hex('#0c9c79');

export const ACCENTS: [number, number, number][] = [
  BLUE, // 0 hero
  ORANGE, // 1 problem
  BLUE, // 2 goods in
  VIOLET, // 3 reading
  ORANGE, // 4 stock
  GREEN, // 5 accounting
  BLUE, // 6 teams
  BLUE, // 7 demo
  BLUE, // 8 agency
  BLUE, // 9 contact
  BLUE, // 10 footer
];

export function accentAt(pose: number, out: number[]) {
  const p = Math.min(POSE_COUNT - 1, Math.max(0, pose));
  const i = Math.min(POSE_COUNT - 2, Math.floor(p));
  const f = p - i;
  const a = ACCENTS[i];
  const b = ACCENTS[i + 1];
  out[0] = a[0] + (b[0] - a[0]) * f;
  out[1] = a[1] + (b[1] - a[1]) * f;
  out[2] = a[2] + (b[2] - a[2]) * f;
  return out;
}
