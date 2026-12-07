// Scene 4 — the lamp room at the top of Gullrock: the great Fresnel lens, the clockwork that
// turns it, and the storm at the window. Fit the crank, clean the glass, wind — and the night
// gets its light back.

export function paintLampRoom(ctx, state, t) {
  // curved iron walls
  const wall = ctx.createLinearGradient(0, 0, 0, 600);
  wall.addColorStop(0, '#2c3040'); wall.addColorStop(1, '#1d2029');
  ctx.fillStyle = wall; ctx.fillRect(0, 0, 1280, 600);
  ctx.strokeStyle = 'rgba(0,0,0,0.4)'; ctx.lineWidth = 3;
  for (const rx of [150, 420, 860, 1130]) {
    ctx.beginPath(); ctx.moveTo(rx, 0); ctx.lineTo(rx, 600); ctx.stroke();
  }
  // rivets
  ctx.fillStyle = '#4a5064';
  for (const rx of [150, 420, 860, 1130]) {
    for (let y = 30; y < 600; y += 56) { ctx.beginPath(); ctx.arc(rx + 8, y, 3, 0, Math.PI * 2); ctx.fill(); }
  }
  // floor grating
  ctx.fillStyle = '#23262f'; ctx.fillRect(0, 520, 1280, 80);
  ctx.strokeStyle = 'rgba(0,0,0,0.5)'; ctx.lineWidth = 2;
  for (let x = 0; x < 1280; x += 36) { ctx.beginPath(); ctx.moveTo(x, 520); ctx.lineTo(x + 18, 600); ctx.stroke(); }
  // storm window, left
  paintStormWindow(ctx, state, t);
  // the great lens on its pedestal — the room's heart
  paintGreatLens(ctx, state, t);
  // clockwork mechanism with its crank socket
  paintMechanism(ctx, state, t);
  // stair hatch back down
  ctx.fillStyle = '#171a22'; ctx.fillRect(1136, 430, 120, 96);
  ctx.strokeStyle = '#4a5064'; ctx.lineWidth = 3; ctx.strokeRect(1136, 430, 120, 96);
  ctx.fillStyle = '#e9dfc4'; ctx.font = '700 13px Georgia, serif';
  ctx.fillText('DOWN ↓', 1164, 422);
  // oil store niche
  ctx.fillStyle = '#23262f'; ctx.fillRect(60, 440, 130, 80);
  ctx.strokeStyle = '#4a5064'; ctx.strokeRect(60, 440, 130, 80);
  ctx.fillStyle = '#7a4a2e'; ctx.fillRect(84, 468, 26, 40); ctx.fillRect(122, 476, 22, 32);
  ctx.fillStyle = '#c9b48a'; ctx.font = '11px Georgia, serif'; ctx.fillText('OIL', 90, 492);
  // lamp glow once lit
  if (state.flags.lampLit) {
    const g = ctx.createRadialGradient(640, 260, 10, 640, 260, 560);
    g.addColorStop(0, 'rgba(255,236,170,0.4)'); g.addColorStop(1, 'rgba(255,236,170,0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(640, 260, 560, 0, Math.PI * 2); ctx.fill();
  }
}

function paintStormWindow(ctx, state, t) {
  ctx.fillStyle = '#14223e'; ctx.fillRect(90, 150, 200, 230);
  // sea and a small boat's light, far out
  ctx.fillStyle = '#1d3355'; ctx.fillRect(90, 300, 200, 80);
  ctx.strokeStyle = 'rgba(170,200,235,0.5)'; ctx.lineWidth = 2;
  ctx.beginPath();
  for (let x = 90; x <= 290; x += 16) {
    const y = 318 + Math.sin(x * 0.06 + t * 2) * 3;
    if (x === 90) ctx.moveTo(x, y); else ctx.lineTo(x, y);
  }
  ctx.stroke();
  const boatLight = state.flags.lampLit ? 1 : 0.45 + 0.2 * Math.sin(t * 3);
  ctx.fillStyle = `rgba(255,214,120,${boatLight})`;
  ctx.beginPath(); ctx.arc(226, 308, 4, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#0d1526';
  ctx.beginPath(); ctx.moveTo(208, 316); ctx.lineTo(244, 316); ctx.lineTo(236, 324); ctx.lineTo(216, 324); ctx.closePath(); ctx.fill();
  // rain on the glass
  ctx.strokeStyle = 'rgba(180,205,240,0.55)'; ctx.lineWidth = 1.4;
  ctx.beginPath();
  for (let i = 0; i < 18; i++) {
    const x = 96 + ((i * 29 + t * 60) % 188);
    const y = 156 + ((i * 41 + t * 170) % 216);
    ctx.moveTo(x, y); ctx.lineTo(x - 2, y + 8);
  }
  ctx.stroke();
  ctx.strokeStyle = '#3c4356'; ctx.lineWidth = 7; ctx.strokeRect(90, 150, 200, 230);
  ctx.beginPath(); ctx.moveTo(190, 150); ctx.lineTo(190, 380); ctx.stroke();
}

function paintGreatLens(ctx, state, t) {
  const cx = 640; const cy = 272;
  // pedestal
  ctx.fillStyle = '#333948';
  ctx.fillRect(cx - 60, cy + 150, 120, 90);
  ctx.fillRect(cx - 86, cy + 140, 172, 14);
  // brass frame
  ctx.strokeStyle = '#a8893c'; ctx.lineWidth = 6;
  ctx.beginPath(); ctx.ellipse(cx, cy, 196, 152, 0, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(cx, cy, 120, 152, 0, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(cx, cy, 52, 152, 0, 0, Math.PI * 2); ctx.stroke();
  // prism rings
  const lit = state.flags.lampLit;
  for (let ring = 0; ring < 5; ring++) {
    const ry = cy - 120 + ring * 60;
    ctx.strokeStyle = lit ? 'rgba(255,232,160,0.85)' : 'rgba(150,180,220,0.5)';
    ctx.lineWidth = 3;
    ctx.beginPath(); ctx.ellipse(cx, ry, 196 - Math.abs(ring - 2) * 22, 16, 0, 0, Math.PI); ctx.stroke();
  }
  // glass body
  const glass = ctx.createRadialGradient(cx, cy, 10, cx, cy, 190);
  if (lit) {
    glass.addColorStop(0, 'rgba(255,246,200,0.95)');
    glass.addColorStop(0.5, 'rgba(255,220,130,0.55)');
    glass.addColorStop(1, 'rgba(255,200,100,0.12)');
  } else if (state.flags.lensClean) {
    glass.addColorStop(0, 'rgba(190,220,250,0.4)');
    glass.addColorStop(1, 'rgba(140,175,220,0.1)');
  } else {
    glass.addColorStop(0, 'rgba(150,160,150,0.45)');
    glass.addColorStop(1, 'rgba(120,130,125,0.16)');
  }
  ctx.fillStyle = glass;
  ctx.beginPath(); ctx.ellipse(cx, cy, 192, 148, 0, 0, Math.PI * 2); ctx.fill();
  // salt film until cleaned
  if (!state.flags.lensClean && !lit) {
    ctx.fillStyle = 'rgba(200,205,195,0.28)';
    for (const [sx, sy, sr] of [[560, 220, 46], [700, 300, 54], [640, 350, 38], [740, 210, 30]]) {
      ctx.beginPath(); ctx.ellipse(sx, sy, sr, sr * 0.6, 0.3, 0, Math.PI * 2); ctx.fill();
    }
    ctx.fillStyle = '#e9dfc4'; ctx.font = 'italic 15px Georgia, serif'; ctx.textAlign = 'center';
    ctx.fillText('salt-filmed…', cx, cy + 178);
    ctx.textAlign = 'left';
  }
  if (lit) {
    // rotating beam core
    const a = state.lampBeamAngle;
    ctx.fillStyle = 'rgba(255,240,180,0.8)';
    ctx.beginPath(); ctx.arc(cx, cy, 26 + Math.sin(t * 6) * 3, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = 'rgba(255,240,180,0.5)'; ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(a) * 40, cy + Math.sin(a) * 20);
    ctx.lineTo(cx + Math.cos(a) * 190, cy + Math.sin(a) * 60);
    ctx.stroke();
  }
}

function paintMechanism(ctx, state, t) {
  const x = 995; const y = 415;
  // iron housing
  ctx.fillStyle = '#333948'; ctx.fillRect(x - 105, y - 80, 210, 160);
  ctx.strokeStyle = '#171a22'; ctx.lineWidth = 3; ctx.strokeRect(x - 105, y - 80, 210, 160);
  // gears — they turn once the lamp is wound
  const turning = state.flags.lampLit;
  drawGear(ctx, x - 48, y - 20, 34, turning ? t * 1.8 : 0.4);
  drawGear(ctx, x + 22, y + 8, 26, turning ? -t * 2.4 : 1.1);
  drawGear(ctx, x - 10, y - 52, 18, turning ? t * 3 : 2.0);
  // crank socket / fitted crank
  if (state.flags.crankFitted) {
    ctx.strokeStyle = '#c9a24b'; ctx.lineWidth = 7; ctx.lineCap = 'round';
    const a = turning ? t * 1.8 : 0.6;
    ctx.beginPath();
    ctx.moveTo(x + 62, y + 46);
    ctx.lineTo(x + 62 + Math.cos(a) * 34, y + 46 + Math.sin(a) * 34);
    ctx.stroke();
    ctx.fillStyle = '#7a4a2e';
    ctx.beginPath(); ctx.arc(x + 62 + Math.cos(a) * 40, y + 46 + Math.sin(a) * 40, 8, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#e9dfc4'; ctx.font = 'italic 14px Georgia, serif';
    ctx.fillText(state.flags.lensClean && !state.flags.lampLit ? 'click to wind!' : 'crank fitted', x + 6, y + 92);
  } else {
    ctx.fillStyle = '#171a22'; ctx.fillRect(x + 52, y + 36, 20, 20);
    ctx.strokeStyle = '#c9a24b'; ctx.lineWidth = 2; ctx.strokeRect(x + 52, y + 36, 20, 20);
    ctx.fillStyle = '#e9dfc4'; ctx.font = 'italic 14px Georgia, serif';
    ctx.fillText('crank missing…', x + 6, y + 92);
  }
  // weights on chains
  ctx.strokeStyle = '#5a6274'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(x - 84, y - 80); ctx.lineTo(x - 84, y + 30); ctx.stroke();
  ctx.fillStyle = '#454c5e'; ctx.fillRect(x - 94, y + 30, 20, 34);
}

function drawGear(ctx, x, y, r, angle) {
  ctx.save();
  ctx.translate(x, y); ctx.rotate(angle);
  ctx.fillStyle = '#a8893c';
  for (let i = 0; i < 8; i++) {
    ctx.rotate(Math.PI / 4);
    ctx.fillRect(r - 4, -4, 9, 8);
  }
  ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#333948';
  ctx.beginPath(); ctx.arc(0, 0, r * 0.35, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}
