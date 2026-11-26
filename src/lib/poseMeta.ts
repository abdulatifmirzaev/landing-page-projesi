// Accent colour (0..1 RGB) for each 3D pose. Shared by the WebGL stage and the DOM
// (as the --accent CSS variable) so type, rims and light rays change colour together.
export const POSE_COUNT = 14;

const hex = (h: string): [number, number, number] => [
  parseInt(h.slice(1, 3), 16) / 255,
  parseInt(h.slice(3, 5), 16) / 255,
  parseInt(h.slice(5, 7), 16) / 255,
];

const BLUE = hex('#4d8dff');
const VIOLET = hex('#8f6bff');
const ROSE = hex('#ff5d7a');
const TEAL = hex('#3fe3c2');
const AMBER = hex('#ffc56b');
const PINK = hex('#ff6fb5');

export const ACCENTS: [number, number, number][] = [
  BLUE, // 0 hero
  ROSE, // 1 problem
  BLUE, // 2 collect
  VIOLET, // 3 read
  AMBER, // 4 extract
  TEAL, // 5 crm
  VIOLET, // 6 classify
  BLUE, // 7 fields
  AMBER, // 8 cross-check
  PINK, // 9 questions
  BLUE, // 10 demo
  BLUE, // 11 agency
  VIOLET, // 12 contact
  BLUE, // 13 footer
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
