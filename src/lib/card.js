/* The "Position yourself" card as a picture (1080 x 1920, a phone screen), drawn on a canvas
   so it looks the same on every phone and needs no extra library. */

const INK = '#13201A', PAPER = '#F5F7F2', MUTED = '#9BAAA1', ACCENT = '#43C48E', GOLD = '#F3C766';
const FONT = '"Plus Jakarta Sans", system-ui, sans-serif';

function wrap(ctx, text, maxWidth) {
  const words = text.split(/\s+/), lines = [];
  let line = '';
  for (const w of words) {
    const test = line ? line + ' ' + w : w;
    if (ctx.measureText(test).width > maxWidth && line) { lines.push(line); line = w; } else line = test;
  }
  if (line) lines.push(line);
  return lines;
}
function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
}
function star(ctx, cx, cy, r, filled) {
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.45 : r;
    ctx.lineTo(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr);
  }
  ctx.closePath();
  if (filled) { ctx.fillStyle = GOLD; ctx.fill(); } else { ctx.strokeStyle = MUTED; ctx.lineWidth = 3; ctx.stroke(); }
}

/* card: { code, event, heading, sub, stage, moves, picked, footLeft, stars } */
export async function drawCard(card) {
  try { await Promise.all(['500', '700', '800'].map(w => document.fonts.load(w + ' 40px "Plus Jakarta Sans"'))); } catch (e) { /* system font */ }
  const W = 1080, H = 1920, P = 90;
  const cv = document.createElement('canvas'); cv.width = W; cv.height = H;
  const ctx = cv.getContext('2d');
  ctx.fillStyle = INK; ctx.fillRect(0, 0, W, H);
  ctx.textBaseline = 'top';

  // top row: track code and event name
  ctx.font = '800 44px ' + FONT;
  const cw = ctx.measureText(card.code).width + 48;
  roundRect(ctx, P, P, cw, 76, 18); ctx.fillStyle = PAPER; ctx.fill();
  ctx.fillStyle = INK; ctx.fillText(card.code, P + 24, P + 16);
  ctx.font = '700 34px ' + FONT; ctx.fillStyle = MUTED; ctx.textAlign = 'right';
  ctx.fillText(card.event, W - P, P + 22);
  ctx.textAlign = 'left';

  // heading
  let y = P + 160;
  ctx.font = '500 38px ' + FONT; ctx.fillStyle = MUTED;
  ctx.fillText(card.sub, P, y); y += 64;
  ctx.font = '800 76px ' + FONT; ctx.fillStyle = PAPER;
  for (const l of wrap(ctx, card.heading, W - 2 * P)) { ctx.fillText(l, P, y); y += 88; }
  if (card.stage) {
    y += 16;
    ctx.font = '700 32px ' + FONT;
    const sw = ctx.measureText(card.stage).width + 44;
    roundRect(ctx, P, y, sw, 60, 30); ctx.fillStyle = '#1F3A2E'; ctx.fill();
    ctx.fillStyle = ACCENT; ctx.fillText(card.stage, P + 22, y + 13);
    y += 60;
  }

  // the moves, with the picked one highlighted
  y += 70;
  card.moves.forEach((mv, i) => {
    const picked = card.picked === i, dim = card.picked !== null && card.picked !== undefined && !picked;
    ctx.globalAlpha = dim ? 0.5 : 1;
    ctx.beginPath(); ctx.arc(P + 34, y + 34, 34, 0, Math.PI * 2);
    ctx.fillStyle = picked ? GOLD : ACCENT; ctx.fill();
    ctx.font = '800 34px ' + FONT; ctx.fillStyle = INK; ctx.textAlign = 'center';
    ctx.fillText(String(i + 1), P + 34, y + 15); ctx.textAlign = 'left';
    let ty = y + 8;
    if (picked) {
      ctx.font = '800 28px ' + FONT; ctx.fillStyle = GOLD;
      ctx.fillText('MY ONE MOVE', P + 100, ty); ty += 44;
    }
    ctx.font = (picked ? '700 ' : '500 ') + '38px ' + FONT; ctx.fillStyle = PAPER;
    for (const l of wrap(ctx, mv, W - 2 * P - 100)) { ctx.fillText(l, P + 100, ty); ty += 52; }
    y = Math.max(ty, y + 68) + 44;
    ctx.globalAlpha = 1;
  });

  // footer: stars, title and the 90 days
  const fy = H - P - 150;
  ctx.strokeStyle = '#2C4038'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(P, fy); ctx.lineTo(W - P, fy); ctx.stroke();
  for (let i = 0; i < 5; i++) star(ctx, P + 26 + i * 64, fy + 64, 24, i < card.stars);
  ctx.font = '700 34px ' + FONT; ctx.fillStyle = MUTED; ctx.textAlign = 'right';
  ctx.fillText('Next 90 days', W - P, fy + 46);
  ctx.textAlign = 'left';
  ctx.font = '700 34px ' + FONT; ctx.fillStyle = PAPER;
  ctx.fillText(card.footLeft, P, fy + 112);

  return new Promise(resolve => cv.toBlob(resolve, 'image/png'));
}
