// Camera and scene state for every scroll pose of the miniature factory.
// The stage blends between neighbouring poses, so scrolling moves the camera along the
// line: overview -> paper pile -> conveyor -> scanner -> racks -> accounts desk.
export type Cam = {
  p: [number, number, number]; // camera position
  t: [number, number, number]; // look-at target
  sx: number; // wide screens: shift the picture right by this fraction of the width
  my: number; // portrait screens: shift the picture down by this fraction of the height
  far: number; // portrait screens: extra camera distance (the view is narrower)
  fade: number; // canvas opacity
  stock: number; // how full the racks are, 0..1
  ledger: number; // how far the accounts board has been filled in, 0..1
};

const cam = (
  p: Cam['p'],
  t: Cam['t'],
  sx: number,
  my: number,
  far: number,
  fade: number,
  stock: number,
  ledger: number,
): Cam => ({ p, t, sx, my, far, fade, stock, ledger });

const TOP: Cam['p'] = [0, 24, 8];
const ORIGIN: Cam['t'] = [0, 0, 0];

export const CAMS: Cam[] = [
  cam([17.5, 15.5, 21.5], [0.2, 0.2, 0], 0.2, 0.27, 1.25, 1, 0.42, 0), // 0 hero: the whole line
  cam([-11.2, 4.8, 5], [-5.4, 0.9, -0.9], 0.2, 0.2, 0.5, 1, 0.42, 0), // 1 problem: the paper pile
  cam([-8.2, 4.4, 5.4], [-4, 0.8, -1], 0.2, 0.2, 0.45, 1, 0.42, 0), // 2 goods in: sheets on the belt
  cam([4.6, 3.5, 2.2], [-1.9, 0.95, -1], 0.27, 0.2, 0.45, 1, 0.5, 0), // 3 reading: the scanner gate
  cam([9.6, 4.8, 4.6], [3.9, 1.3, -2.5], 0.24, 0.2, 0.5, 1, 1, 0), // 4 stock: the racks fill up
  cam([-0.4, 3.8, 8.2], [-3.6, 1.1, 2], 0.2, 0.2, 0.45, 1, 1, 1), // 5 accounting: the ledger board
  cam(TOP, ORIGIN, 0, 0, 0.3, 0, 1, 1), // 6 teams
  cam(TOP, ORIGIN, 0, 0, 0.3, 0, 1, 1), // 7 demo
  cam([-18, 14.5, 21], [0, 0.2, 0], 0.2, 0.4, 1.25, 1, 1, 1), // 8 agency: the line from the other side
  cam(TOP, ORIGIN, 0, 0, 0.3, 0, 1, 1), // 9 contact
  cam(TOP, ORIGIN, 0, 0, 0.3, 0, 1, 1), // 10 footer
];
