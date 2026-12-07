// Scene 3 — the rocky shore: the tide pool where the key sleeps, Captain the gull on his post,
// and the lighthouse door waiting for its brass key. Without lantern light the pool stays black.
import { paintNightSky, paintSea, paintRain, paintLighthouse } from './paint-common.js';

export function paintShore(ctx, state, t) {
  paintNightSky(ctx, t, 0);
  paintSea(ctx, t, 300, 0);
  // the tower looms at the right, its door at the path's end
  paintLighthouse(ctx, 965, 520, 430, state.flags.lampLit, state.lampBeamAngle);
  paintLampDoor(ctx, state);
  // rocky shore
  ctx.fillStyle = '#2a3247';
  ctx.beginPath();
  ctx.moveTo(0, 600); ctx.lineTo(0, 470); ctx.lineTo(180, 440); ctx.lineTo(420, 460); ctx.lineTo(640, 430); ctx.lineTo(880, 470); ctx.lineTo(1280, 500); ctx.lineTo(1280, 600); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#343f58';
  for (const [rx, ry, rw] of [[120, 500, 90], [520, 510, 110], [700, 480, 70], [60, 450, 60], [780, 530, 80]]) {
    ctx.beginPath(); ctx.ellipse(rx, ry, rw, rw * 0.32, 0, 0, Math.PI * 2); ctx.fill();
  }
  // surf line
  ctx.strokeStyle = 'rgba(210,230,250,0.55)'; ctx.lineWidth = 3;
  ctx.beginPath();
  for (let x = 0; x <= 900; x += 30) {
    const y = 452 + Math.sin(x * 0.018 + t * 1.6) * 5 + x * 0.012;
    if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
  }
  ctx.stroke();
  // the tide pool — black until lantern light finds the key's glint
  paintTidePool(ctx, state, t);
  // Captain the gull on his post
  paintGull(ctx, 620, 350, t);
  ctx.fillStyle = '#33261a'; ctx.fillRect(612, 352, 14, 110);
  // path back to the dock
  ctx.fillStyle = '#3a2c1c'; ctx.fillRect(58, 490, 8, 60);
  ctx.fillStyle = '#d9cba4'; ctx.fillRect(22, 472, 116, 24);
  ctx.fillStyle = '#3a3428'; ctx.font = '700 13px Georgia, serif';
  ctx.fillText('← DOCK', 40, 489);
  // seaweed and shells, shore dressing
  ctx.strokeStyle = '#3f6a4a'; ctx.lineWidth = 3;
  for (const sx of [150, 480, 760]) {
    ctx.beginPath();
    ctx.moveTo(sx, 545);
    ctx.quadraticCurveTo(sx + 8, 528 + Math.sin(t * 2 + sx) * 2, sx + 16, 540);
    ctx.stroke();
  }
  paintRain(ctx, t, 1);
}

function paintTidePool(ctx, state, t) {
  const x = 330; const y = 495;
  // rock rim
  ctx.fillStyle = '#3d4a66';
  ctx.beginPath(); ctx.ellipse(x, y, 165, 52, 0, 0, Math.PI * 2); ctx.fill();
  // water
  const lit = state.flags.lanternLit;
  const g = ctx.createRadialGradient(x, y, 8, x, y, 150);
  if (lit) {
    g.addColorStop(0, '#7a6a3a'); g.addColorStop(0.4, '#3d4a5a'); g.addColorStop(1, '#1d2c44');
  } else {
    g.addColorStop(0, '#16233c'); g.addColorStop(1, '#0b1526');
  }
  ctx.fillStyle = g;
  ctx.beginPath(); ctx.ellipse(x, y, 148, 44, 0, 0, Math.PI * 2); ctx.fill();
  // ripple rings
  ctx.strokeStyle = lit ? 'rgba(255,220,140,0.4)' : 'rgba(150,180,220,0.25)';
  ctx.lineWidth = 1.6;
  for (let i = 0; i < 3; i++) {
    const r = 30 + ((t * 14 + i * 30) % 90);
    ctx.beginPath(); ctx.ellipse(x - 30, y, r, r * 0.3, 0, 0, Math.PI * 2); ctx.stroke();
  }
  // the brass key glints only under lantern light, until Mara takes it
  if (lit && !state.flags.keyFound) {
    const glint = 0.6 + 0.4 * Math.sin(t * 5);
    ctx.save();
    ctx.translate(x + 52, y + 8); ctx.rotate(0.5);
    ctx.strokeStyle = `rgba(230,190,90,${glint})`; ctx.lineWidth = 4; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.arc(-12, 0, 7, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-5, 0); ctx.lineTo(18, 0); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(12, 0); ctx.lineTo(12, 7); ctx.moveTo(18, 0); ctx.lineTo(18, 6); ctx.stroke();
    ctx.restore();
    ctx.fillStyle = `rgba(255,236,170,${glint})`;
    ctx.beginPath(); ctx.arc(x + 52, y + 4, 3, 0, Math.PI * 2); ctx.fill();
  }
  // a crab keeps watch
  ctx.fillStyle = '#a8503a';
  ctx.beginPath(); ctx.ellipse(x - 110, y + 30, 12, 7, 0, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(x - 124, y + 24, 5, 0, Math.PI * 2); ctx.arc(x - 96, y + 24, 5, 0, Math.PI * 2); ctx.fill();
}

function paintLampDoor(ctx, state) {
  const x = 880; const y = 230;
  ctx.fillStyle = '#26304a';
  ctx.fillRect(x - 8, y - 10, 186, 300);
  ctx.fillStyle = state.flags.lampUnlocked ? '#2e2118' : '#4e3421';
  ctx.fillRect(x, y, 170, 290);
  ctx.strokeStyle = '#2c1d12'; ctx.lineWidth = 3;
  ctx.strokeRect(x, y, 170, 290);
  ctx.beginPath();
  ctx.moveTo(x + 56, y); ctx.lineTo(x + 56, y + 290);
  ctx.moveTo(x + 114, y); ctx.lineTo(x + 114, y + 290);
  ctx.stroke();
  // iron bands + the lock that wants the brass key
  ctx.fillStyle = '#1c1f28';
  ctx.fillRect(x, y + 40, 170, 12); ctx.fillRect(x, y + 220, 170, 12);
  if (state.flags.lampUnlocked) {
    ctx.fillStyle = '#ffe9a8';
    ctx.fillRect(x + 78, y + 118, 14, 54);
    ctx.fillStyle = '#c9a24b';
    ctx.beginPath(); ctx.arc(x + 60, y + 150, 6, 0, Math.PI * 2); ctx.fill();
  } else {
    ctx.fillStyle = '#c9a24b';
    ctx.fillRect(x + 74, y + 128, 22, 26);
    ctx.beginPath(); ctx.arc(x + 85, y + 128, 9, Math.PI, 0); ctx.strokeStyle = '#c9a24b'; ctx.lineWidth = 4; ctx.stroke();
    ctx.fillStyle = '#2c1d12';
    ctx.beginPath(); ctx.arc(x + 85, y + 140, 3.4, 0, Math.PI * 2); ctx.fill();
  }
  ctx.fillStyle = '#e9dfc4'; ctx.font = '700 14px Georgia, serif'; ctx.textAlign = 'center';
  ctx.fillText('LAMP ROOM', x + 85, y - 18);
  ctx.textAlign = 'left';
}

function paintGull(ctx, x, y, t) {
  const preen = Math.sin(t * 0.7) > 0.6;
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = '#e8ecf2';
  ctx.beginPath(); ctx.ellipse(0, 0, 34, 18, -0.15, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#c8d2e0';
  ctx.beginPath(); ctx.ellipse(-4, -4, 26, 11, -0.2, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#e8ecf2';
  ctx.beginPath(); ctx.arc(preen ? -14 : 30, preen ? 2 : -14, 11, 0, Math.PI * 2); ctx.fill();
  if (!preen) {
    ctx.fillStyle = '#e8a03a';
    ctx.beginPath(); ctx.moveTo(39, -13); ctx.lineTo(56, -9); ctx.lineTo(39, -6); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#1c2432';
    ctx.beginPath(); ctx.arc(33, -16, 2, 0, Math.PI * 2); ctx.fill();
  }
  ctx.strokeStyle = '#e8a03a'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(-4, 16); ctx.lineTo(-4, 30); ctx.moveTo(8, 16); ctx.lineTo(8, 30); ctx.stroke();
  ctx.restore();
}
