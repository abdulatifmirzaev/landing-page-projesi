import { CanvasTexture, LinearFilter } from 'three';

// Document faces are drawn in code (white ink on black, tinted in the shader), so the
// page ships no image files and the tiles read as invoices, contracts, forms and mail.
const W = 300;
const H = 390;
const TAGS = ['PDF', 'DOC', 'EML', 'XLS', 'JPG'];

const rnd = (i: number, n: number) => {
  const v = Math.sin(i * 91.17 + n * 37.73) * 9301.31;
  return v - Math.floor(v);
};

function canvas(w: number, h: number) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d')!;
  ctx.fillStyle = '#000';
  ctx.fillRect(0, 0, w, h);
  return { c, ctx };
}

function finish(c: HTMLCanvasElement) {
  const tex = new CanvasTexture(c);
  tex.minFilter = LinearFilter;
  tex.generateMipmaps = false;
  tex.anisotropy = 4;
  return tex;
}

function bar(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, a: number) {
  ctx.fillStyle = `rgba(255,255,255,${a})`;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, h / 2);
  ctx.fill();
}

export function docTexture(index: number) {
  const { c, ctx } = canvas(W, H);
  const variant = index % 5;

  // file-type tag
  ctx.fillStyle = 'rgba(255,255,255,0.92)';
  ctx.beginPath();
  ctx.roundRect(24, 26, 56, 24, 7);
  ctx.fill();
  ctx.fillStyle = '#000';
  ctx.font = '700 13px ui-monospace, Menlo, monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(TAGS[variant], 52, 39);

  bar(ctx, 24, 72, 150, 11, 0.95);
  bar(ctx, 24, 94, 96, 6, 0.4);
  ctx.strokeStyle = 'rgba(255,255,255,0.5)';
  ctx.lineWidth = 2;

  if (variant === 0) {
    // invoice: line items and a total
    for (let r = 0; r < 5; r++) {
      const y = 140 + r * 34;
      bar(ctx, 24, y, 90 + rnd(index, r) * 70, 7, 0.55);
      bar(ctx, 226, y, 50, 7, 0.75);
      ctx.fillStyle = 'rgba(255,255,255,0.12)';
      ctx.fillRect(24, y + 19, 252, 1);
    }
    bar(ctx, 24, 326, 70, 10, 0.9);
    bar(ctx, 196, 326, 80, 10, 1);
  } else if (variant === 1) {
    // contract: paragraphs and a signature
    for (let r = 0; r < 9; r++) bar(ctx, 24, 132 + r * 20, 150 + rnd(index, r) * 100, 6, 0.45);
    ctx.strokeStyle = 'rgba(255,255,255,0.9)';
    ctx.beginPath();
    ctx.moveTo(168, 346);
    ctx.bezierCurveTo(186, 312, 198, 366, 214, 336);
    ctx.bezierCurveTo(226, 316, 240, 356, 272, 328);
    ctx.stroke();
    ctx.fillStyle = 'rgba(255,255,255,0.3)';
    ctx.fillRect(160, 356, 116, 1);
  } else if (variant === 2) {
    // mail: sender, body, attachment
    ctx.fillStyle = 'rgba(255,255,255,0.85)';
    ctx.beginPath();
    ctx.arc(42, 146, 16, 0, Math.PI * 2);
    ctx.fill();
    bar(ctx, 70, 136, 120, 8, 0.8);
    bar(ctx, 70, 153, 80, 5, 0.4);
    for (let r = 0; r < 6; r++) bar(ctx, 24, 190 + r * 20, 140 + rnd(index, r) * 110, 6, 0.45);
    ctx.beginPath();
    ctx.roundRect(24, 322, 124, 36, 10);
    ctx.stroke();
    bar(ctx, 40, 336, 60, 7, 0.8);
  } else if (variant === 3) {
    // form: labelled fields and checkboxes
    for (let r = 0; r < 3; r++) {
      const y = 132 + r * 62;
      bar(ctx, 24, y, 60 + rnd(index, r) * 40, 5, 0.45);
      ctx.beginPath();
      ctx.roundRect(24, y + 12, 252, 30, 7);
      ctx.stroke();
      bar(ctx, 36, y + 23, 70 + rnd(index, r + 9) * 90, 7, 0.8);
    }
    for (let r = 0; r < 3; r++) {
      ctx.beginPath();
      ctx.roundRect(24 + r * 86, 326, 20, 20, 5);
      ctx.stroke();
      bar(ctx, 52 + r * 86, 333, 40, 6, 0.45);
    }
    ctx.fillStyle = 'rgba(255,255,255,0.95)';
    ctx.fillRect(29, 331, 10, 10);
  } else {
    // scanned photo: an image block with a caption
    ctx.beginPath();
    ctx.roundRect(24, 126, 252, 150, 12);
    ctx.stroke();
    ctx.fillStyle = 'rgba(255,255,255,0.8)';
    ctx.beginPath();
    ctx.arc(226, 168, 15, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.4)';
    ctx.beginPath();
    ctx.moveTo(36, 264);
    ctx.lineTo(110, 186);
    ctx.lineTo(162, 236);
    ctx.lineTo(196, 208);
    ctx.lineTo(264, 264);
    ctx.fill();
    for (let r = 0; r < 3; r++) bar(ctx, 24, 300 + r * 20, 130 + rnd(index, r) * 110, 6, 0.45);
  }
  return finish(c);
}

/** One extracted field: a small label over a value. */
export function chipTexture(index: number) {
  const { c, ctx } = canvas(360, 85);
  ctx.fillStyle = 'rgba(255,255,255,0.95)';
  ctx.beginPath();
  ctx.arc(34, 42, 9, 0, Math.PI * 2);
  ctx.fill();
  bar(ctx, 62, 22, 60 + rnd(index, 1) * 50, 7, 0.42);
  bar(ctx, 62, 44, 130 + rnd(index, 2) * 130, 13, 0.95);
  return finish(c);
}

/** The CRM record card: a header with an avatar, the rows are the chips. */
export function frameTexture() {
  const { c, ctx } = canvas(276, 426);
  ctx.fillStyle = 'rgba(255,255,255,0.92)';
  ctx.beginPath();
  ctx.arc(44, 46, 17, 0, Math.PI * 2);
  ctx.fill();
  bar(ctx, 74, 34, 110, 10, 0.95);
  bar(ctx, 74, 54, 70, 6, 0.4);
  ctx.fillStyle = 'rgba(255,255,255,0.16)';
  ctx.fillRect(24, 84, 228, 1);
  return finish(c);
}
