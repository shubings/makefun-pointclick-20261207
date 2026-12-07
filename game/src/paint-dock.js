// Scene 1 — the harbour dock at dusk: Tomás, his rowboat, the gale notice, the cottage behind,
// and the dark lighthouse watching over all of it. The focal point is the tower; the eye lands
// on Tomás second, which is exactly where the story starts.
import { paintNightSky, paintSea, paintRain, paintLighthouse, paintWoodPlanks } from './paint-common.js';
import { drawTomas } from './character.js';

export function paintDock(ctx, state, t) {
  const dawn = state.flags.lampLit ? Math.min(1, (performance.now() - state.endingAt) / 9000) : 0;
  paintNightSky(ctx, t, dawn);
  paintSea(ctx, t, 330, dawn);
  paintLighthouse(ctx, 640, 430, 300, state.flags.lampLit, state.lampBeamAngle);
  // rocky islet under the tower
  ctx.fillStyle = '#232b3d';
  ctx.beginPath();
  ctx.moveTo(430, 470); ctx.lineTo(520, 425); ctx.lineTo(760, 425); ctx.lineTo(860, 470); ctx.lineTo(860, 490); ctx.lineTo(430, 490); ctx.closePath(); ctx.fill();
  // keeper's cottage, right — warm windows, the way in
  paintCottageExterior(ctx, t, state);
  // dock boards
  paintWoodPlanks(ctx, 0, 490, 1280, 110, '#43331f');
  ctx.fillStyle = '#2c2013';
  for (const px of [120, 420, 720, 1020]) ctx.fillRect(px, 500, 16, 100);
  // rowboat bobbing at its mooring
  paintRowboat(ctx, 560, 452 + Math.sin(t * 1.3) * 3, Math.sin(t * 1.1) * 0.02);
  // mooring posts + rope
  ctx.fillStyle = '#33261a';
  ctx.fillRect(500, 440, 12, 60); ctx.fillRect(640, 440, 12, 60);
  ctx.strokeStyle = '#8a7350'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(506, 452); ctx.quadraticCurveTo(575, 470, 646, 452); ctx.stroke();
  // harbour notice board
  ctx.fillStyle = '#3a2c1c';
  ctx.fillRect(848, 300, 10, 190);
  ctx.fillStyle = '#e6dcc0';
  ctx.fillRect(800, 250, 120, 130);
  ctx.strokeStyle = '#7a6238'; ctx.lineWidth = 3; ctx.strokeRect(800, 250, 120, 130);
  ctx.fillStyle = '#8c2f22';
  ctx.font = '700 17px Georgia, serif'; ctx.textAlign = 'center';
  ctx.fillText('GALE', 860, 282); ctx.fillText('WARNING', 860, 304);
  ctx.fillStyle = '#3a3428'; ctx.font = '12px Georgia, serif';
  ctx.fillText('light to burn', 860, 330); ctx.fillText('from dusk', 860, 348);
  ctx.textAlign = 'left';
  // crates and a coiled rope, dock dressing
  ctx.fillStyle = '#5a4630'; ctx.fillRect(950, 500, 54, 44); ctx.fillRect(1010, 512, 44, 34);
  ctx.strokeStyle = '#a8895c'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.ellipse(380, 532, 30, 9, 0, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(380, 528, 20, 6, 0, 0, Math.PI * 2); ctx.stroke();
  // Tomás waits by the boat
  drawTomas(ctx, t, state.flags.lampLit);
  // path sign to the shore, left
  ctx.fillStyle = '#3a2c1c'; ctx.fillRect(58, 480, 8, 60);
  ctx.fillStyle = '#d9cba4'; ctx.fillRect(28, 462, 110, 24);
  ctx.fillStyle = '#3a3428'; ctx.font = '700 13px Georgia, serif';
  ctx.fillText('← SHORE', 40, 479);
  paintRain(ctx, t, state.flags.lampLit ? 0.35 : 1);
  if (dawn > 0.15) paintDawnBoat(ctx, t, dawn);
}

function paintCottageExterior(ctx, t, state) {
  const x = 985; const y = 300;
  ctx.fillStyle = '#d8cfb8';
  ctx.fillRect(x, y, 240, 190);
  ctx.fillStyle = '#6e3b2e';
  ctx.beginPath(); ctx.moveTo(x - 16, y); ctx.lineTo(x + 120, y - 74); ctx.lineTo(x + 256, y); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#57301f';
  ctx.fillRect(x + 168, y - 66, 26, 44);
  // smoke from the chimney
  ctx.fillStyle = 'rgba(200,205,215,0.35)';
  for (let i = 0; i < 3; i++) {
    const sy = y - 76 - ((t * 14 + i * 22) % 60);
    ctx.beginPath(); ctx.arc(x + 182 + Math.sin(t + i) * 4, sy, 7 + i * 3, 0, Math.PI * 2); ctx.fill();
  }
  // glowing windows
  const glow = 0.85 + Math.sin(t * 7) * 0.05;
  ctx.fillStyle = `rgba(255,196,92,${glow})`;
  ctx.fillRect(x + 26, y + 44, 46, 52); ctx.fillRect(x + 168, y + 44, 46, 52);
  ctx.strokeStyle = '#4a3a26'; ctx.lineWidth = 3;
  ctx.strokeRect(x + 26, y + 44, 46, 52); ctx.strokeRect(x + 168, y + 44, 46, 52);
  ctx.beginPath();
  ctx.moveTo(x + 49, y + 44); ctx.lineTo(x + 49, y + 96);
  ctx.moveTo(x + 191, y + 44); ctx.lineTo(x + 191, y + 96);
  ctx.stroke();
  // door with a brass knob — the way inside
  ctx.fillStyle = '#4e3421';
  ctx.fillRect(x + 96, y + 78, 54, 112);
  ctx.fillStyle = '#c9a24b';
  ctx.beginPath(); ctx.arc(x + 140, y + 138, 4, 0, Math.PI * 2); ctx.fill();
  // lamp by the door
  const g = ctx.createRadialGradient(x + 82, y + 66, 2, x + 82, y + 66, 46);
  g.addColorStop(0, 'rgba(255,210,110,0.6)'); g.addColorStop(1, 'rgba(255,210,110,0)');
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x + 82, y + 66, 46, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#ffd678'; ctx.fillRect(x + 78, y + 60, 8, 11);
}

function paintRowboat(ctx, x, y, tilt) {
  ctx.save();
  ctx.translate(x, y); ctx.rotate(tilt);
  ctx.fillStyle = '#5d4030';
  ctx.beginPath();
  ctx.moveTo(-120, 0); ctx.quadraticCurveTo(-100, 34, -40, 38); ctx.lineTo(70, 38); ctx.quadraticCurveTo(115, 30, 128, -6); ctx.lineTo(110, -8); ctx.quadraticCurveTo(60, 6, -30, 6); ctx.lineTo(-105, -6); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#7a5a40';
  ctx.fillRect(-70, 8, 130, 8);
  ctx.strokeStyle = '#8a6a4a'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(20, 4); ctx.lineTo(74, -26); ctx.stroke();
  ctx.fillStyle = '#b3402e';
  ctx.fillRect(-118, -4, 246, 5);
  ctx.restore();
}

/** At dawn, Tomás's son's boat comes home under the beam. */
function paintDawnBoat(ctx, t, dawn) {
  const x = 240 + dawn * 260;
  const y = 352 + Math.sin(t * 1.2) * 2;
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = '#3a2c22';
  ctx.beginPath(); ctx.moveTo(-46, 0); ctx.lineTo(46, 0); ctx.lineTo(32, 16); ctx.lineTo(-32, 16); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#2c2018'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -44); ctx.stroke();
  ctx.fillStyle = '#f0e6cc';
  ctx.beginPath(); ctx.moveTo(2, -42); ctx.lineTo(2, -4); ctx.lineTo(30, -4); ctx.closePath(); ctx.fill();
  ctx.restore();
}
