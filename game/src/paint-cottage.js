// Scene 2 — inside the keeper's cottage: stove-warm and lamplit, everything Mara needs is here
// and every object sits where a keeper would leave it — matches in the desk, oil on the shelf,
// the crank under the rug, exactly as the logbook confesses.
import { paintWoodPlanks } from './paint-common.js';

export function paintCottage(ctx, state, t) {
  // warm plaster wall and floor
  const wall = ctx.createLinearGradient(0, 0, 0, 600);
  wall.addColorStop(0, '#6b4a33'); wall.addColorStop(0.7, '#7d583c'); wall.addColorStop(1, '#5d3f2a');
  ctx.fillStyle = wall; ctx.fillRect(0, 0, 1280, 600);
  paintWoodPlanks(ctx, 0, 470, 1280, 130, '#4f3822');
  // window with rain and the dark tower beyond
  ctx.fillStyle = '#16233f'; ctx.fillRect(60, 70, 170, 210);
  ctx.strokeStyle = '#3c2a1a'; ctx.lineWidth = 8; ctx.strokeRect(60, 70, 170, 210);
  ctx.beginPath(); ctx.moveTo(145, 70); ctx.lineTo(145, 280); ctx.moveTo(60, 175); ctx.lineTo(230, 175); ctx.stroke();
  ctx.fillStyle = '#232b3d';
  ctx.beginPath(); ctx.moveTo(150, 280); ctx.lineTo(168, 150); ctx.lineTo(186, 280); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(180,205,240,0.5)'; ctx.lineWidth = 1.4;
  ctx.beginPath();
  for (let i = 0; i < 22; i++) {
    const x = 66 + ((i * 37 + t * 90) % 158);
    const y = 76 + ((i * 53 + t * 210) % 196);
    ctx.moveTo(x, y); ctx.lineTo(x - 2, y + 9);
  }
  ctx.stroke();
  // stove with a kettle, left of centre
  paintStove(ctx, t);
  // desk with drawer + logbook
  ctx.fillStyle = '#5d4028'; ctx.fillRect(110, 380, 380, 26);
  ctx.fillRect(124, 406, 18, 110); ctx.fillRect(452, 406, 18, 110);
  ctx.fillStyle = state.flags.tookMatches ? '#4a331e' : '#6b4a2e';
  ctx.fillRect(130, 340, 170, 42);
  ctx.strokeStyle = '#33241a'; ctx.lineWidth = 2; ctx.strokeRect(130, 340, 170, 42);
  ctx.fillStyle = '#c9a24b';
  ctx.beginPath(); ctx.arc(215, 361, 5, 0, Math.PI * 2); ctx.fill();
  if (!state.flags.tookMatches) {
    ctx.fillStyle = '#b3402e'; ctx.fillRect(196, 320, 38, 14);
    ctx.fillStyle = '#f0e6cc'; ctx.font = '700 9px Georgia, serif'; ctx.fillText('MATCHES', 199, 330);
  }
  // the logbook, open and waiting
  ctx.fillStyle = '#e9dfc4';
  ctx.beginPath();
  ctx.moveTo(340, 372); ctx.quadraticCurveTo(405, 356, 470, 372); ctx.lineTo(470, 388); ctx.quadraticCurveTo(405, 374, 340, 388); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#9a8a68'; ctx.lineWidth = 1.5;
  for (let i = 0; i < 3; i++) {
    ctx.beginPath(); ctx.moveTo(352, 374 + i * 4); ctx.lineTo(398, 370 + i * 4); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(414, 370 + i * 4); ctx.lineTo(458, 374 + i * 4); ctx.stroke();
  }
  ctx.fillStyle = '#5a4630'; ctx.font = 'italic 13px Georgia, serif';
  ctx.fillText('Keeper’s Log', 368, 352);
  // shelf with the oil can and jars
  ctx.fillStyle = '#4a331e'; ctx.fillRect(530, 262, 250, 12);
  ctx.fillRect(540, 274, 10, 22); ctx.fillRect(756, 274, 10, 22);
  if (!state.flags.tookOil) {
    ctx.fillStyle = '#7a4a2e'; ctx.fillRect(632, 214, 44, 48);
    ctx.fillStyle = '#5d3820'; ctx.beginPath(); ctx.moveTo(640, 214); ctx.lineTo(668, 214); ctx.lineTo(656, 198); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#e9dfc4'; ctx.font = '700 11px Georgia, serif'; ctx.fillText('OIL', 644, 244);
  }
  ctx.fillStyle = '#8a6a4a';
  ctx.fillRect(552, 228, 26, 34); ctx.fillRect(588, 236, 20, 26); ctx.fillRect(700, 224, 30, 38); ctx.fillRect(738, 234, 22, 28);
  ctx.fillStyle = '#c9b48a';
  ctx.fillRect(556, 222, 18, 6); ctx.fillRect(704, 218, 22, 6);
  // table with the hand lantern
  ctx.fillStyle = '#5d4028'; ctx.fillRect(800, 400, 200, 22);
  ctx.fillRect(814, 422, 16, 96); ctx.fillRect(968, 422, 16, 96);
  if (!state.flags.tookLantern) {
    paintHandLantern(ctx, 885, 400, false, t);
  } else {
    ctx.fillStyle = '#e9dfc4'; ctx.font = 'italic 13px Georgia, serif';
    ctx.fillText('— lantern taken —', 830, 392);
  }
  // towel rail with the linen cloth
  ctx.strokeStyle = '#8a7350'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(988, 226); ctx.lineTo(1100, 226); ctx.stroke();
  if (!state.flags.tookCloth) {
    ctx.fillStyle = '#e8e2d0';
    ctx.beginPath();
    ctx.moveTo(1004, 226); ctx.lineTo(1084, 226); ctx.lineTo(1080, 318); ctx.quadraticCurveTo(1044, 328, 1008, 318); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#b8ab8a'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(1010, 300); ctx.lineTo(1078, 300); ctx.stroke();
  }
  // the rug — slightly rumpled, hiding the crank
  ctx.fillStyle = '#7a3b34';
  ctx.beginPath(); ctx.ellipse(570, 535, 170, 30, 0, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#c9a24b'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.ellipse(570, 535, 140, 22, 0, 0, Math.PI * 2); ctx.stroke();
  if (!state.flags.tookCrank) {
    ctx.fillStyle = '#8c463e';
    ctx.beginPath(); ctx.ellipse(640, 522, 42, 12, -0.2, 0, Math.PI * 2); ctx.fill();
  }
  // door back to the dock, right edge
  ctx.fillStyle = '#4e3421'; ctx.fillRect(1150, 240, 110, 290);
  ctx.strokeStyle = '#33241a'; ctx.lineWidth = 3; ctx.strokeRect(1150, 240, 110, 290);
  ctx.fillStyle = '#c9a24b'; ctx.beginPath(); ctx.arc(1168, 390, 5, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#e9dfc4'; ctx.font = '700 13px Georgia, serif';
  ctx.fillText('DOCK →', 1172, 268);
  // hanging lamp glow
  const flicker = 0.92 + Math.sin(t * 9) * 0.05;
  const g = ctx.createRadialGradient(640, 120, 6, 640, 120, 340 * flicker);
  g.addColorStop(0, 'rgba(255,205,110,0.34)'); g.addColorStop(1, 'rgba(255,205,110,0)');
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(640, 120, 340 * flicker, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#33241a'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(640, 0); ctx.lineTo(640, 96); ctx.stroke();
  ctx.fillStyle = '#ffd678'; ctx.fillRect(628, 96, 24, 30);
  ctx.fillStyle = '#3a2c14'; ctx.fillRect(624, 92, 32, 6); ctx.fillRect(624, 124, 32, 6);
}

function paintStove(ctx, t) {
  ctx.fillStyle = '#26262e'; ctx.fillRect(282, 330, 120, 150);
  ctx.fillStyle = '#1a1a22'; ctx.fillRect(272, 318, 140, 14);
  ctx.fillStyle = '#e07a3a';
  const flicker = 0.8 + Math.sin(t * 11) * 0.2;
  ctx.globalAlpha = flicker;
  ctx.beginPath(); ctx.ellipse(342, 420, 26, 16, 0, 0, Math.PI * 2); ctx.fill();
  ctx.globalAlpha = 1;
  ctx.strokeStyle = '#0f0f16'; ctx.lineWidth = 3; ctx.strokeRect(306, 396, 72, 48);
  // kettle
  ctx.fillStyle = '#3d4454';
  ctx.beginPath(); ctx.ellipse(342, 306, 30, 18, 0, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.moveTo(366, 300); ctx.lineTo(386, 288); ctx.lineTo(388, 296); ctx.lineTo(370, 308); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(230,235,240,0.5)'; ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(386, 284);
  ctx.quadraticCurveTo(392 + Math.sin(t * 3) * 3, 268, 386 + Math.sin(t * 2.2) * 4, 252);
  ctx.stroke();
  ctx.fillStyle = '#33333e'; ctx.fillRect(330, 150, 24, 170);
}

/** The hand lantern, unlit on the table or glowing once Mara has fed it. */
export function paintHandLantern(ctx, x, baseY, lit, t) {
  if (lit) {
    const g = ctx.createRadialGradient(x, baseY - 26, 2, x, baseY - 26, 90);
    g.addColorStop(0, 'rgba(255,220,130,0.65)'); g.addColorStop(1, 'rgba(255,220,130,0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, baseY - 26, 90, 0, Math.PI * 2); ctx.fill();
  }
  ctx.strokeStyle = '#3a2c14'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.arc(x, baseY - 58, 16, Math.PI, 0); ctx.stroke();
  ctx.fillStyle = '#3a2c14';
  ctx.fillRect(x - 16, baseY - 56, 32, 8);
  ctx.fillRect(x - 16, baseY - 10, 32, 10);
  ctx.fillStyle = lit ? '#ffd678' : '#5a6a80';
  ctx.fillRect(x - 12, baseY - 48, 24, 38);
  ctx.strokeStyle = '#3a2c14'; ctx.lineWidth = 2;
  ctx.strokeRect(x - 12, baseY - 48, 24, 38);
  ctx.beginPath(); ctx.moveTo(x, baseY - 48); ctx.lineTo(x, baseY - 10); ctx.stroke();
}
