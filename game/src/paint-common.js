// Shared painting helpers: night sky, sea, rain, and the Gullrock lighthouse silhouette,
// so the four scenes feel like one painted place at one stormy hour.

export function paintNightSky(ctx, t, dawn = 0) {
  const g = ctx.createLinearGradient(0, 0, 0, 420);
  if (dawn > 0) {
    g.addColorStop(0, '#3a4a7a'); g.addColorStop(0.55, '#8a6a8a'); g.addColorStop(1, '#e8a06a');
  } else {
    g.addColorStop(0, '#0d1526'); g.addColorStop(0.6, '#1b2a47'); g.addColorStop(1, '#2c4066');
  }
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 1280, 430);
  // stars, dimmed by storm cloud
  ctx.fillStyle = 'rgba(230,238,255,0.8)';
  for (let i = 0; i < 90; i++) {
    const x = (i * 173) % 1280;
    const y = (i * 97) % 260;
    const tw = 0.35 + 0.3 * Math.sin(t * 1.7 + i * 1.3);
    ctx.globalAlpha = Math.max(0.06, tw * (1 - dawn));
    ctx.fillRect(x, y, 2, 2);
  }
  ctx.globalAlpha = 1;
  // moon behind cloud
  const mg = ctx.createRadialGradient(1080, 90, 8, 1080, 90, 120);
  mg.addColorStop(0, 'rgba(240,244,220,0.85)');
  mg.addColorStop(0.25, 'rgba(220,228,205,0.35)');
  mg.addColorStop(1, 'rgba(220,228,205,0)');
  ctx.fillStyle = mg;
  ctx.beginPath(); ctx.arc(1080, 90, 120, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#e9edd8';
  ctx.beginPath(); ctx.arc(1080, 90, 26, 0, Math.PI * 2); ctx.fill();
  // scudding storm clouds
  ctx.fillStyle = 'rgba(16,22,38,0.75)';
  for (let i = 0; i < 5; i++) {
    const cx = ((i * 340 + t * (14 + i * 4)) % 1500) - 120;
    const cy = 30 + i * 26;
    ctx.beginPath();
    ctx.ellipse(cx, cy, 150, 26, 0, 0, Math.PI * 2);
    ctx.ellipse(cx + 80, cy + 8, 110, 20, 0, 0, Math.PI * 2);
    ctx.fill();
  }
}

export function paintSea(ctx, t, horizonY, dawn = 0) {
  const g = ctx.createLinearGradient(0, horizonY, 0, 600);
  g.addColorStop(0, dawn > 0 ? '#5a6a9a' : '#1d3355');
  g.addColorStop(1, dawn > 0 ? '#7a7a9a' : '#12203c');
  ctx.fillStyle = g;
  ctx.fillRect(0, horizonY, 1280, 600 - horizonY);
  // moon glitter path
  ctx.fillStyle = 'rgba(230,238,210,0.16)';
  for (let i = 0; i < 26; i++) {
    const y = horizonY + 8 + i * 7;
    const w = 12 + i * 3.2;
    const x = 1080 + Math.sin(t * 2 + i * 1.7) * (6 + i);
    ctx.fillRect(x - w / 2, y, w, 2.4);
  }
  // wave strokes
  ctx.strokeStyle = 'rgba(170,200,235,0.35)';
  ctx.lineWidth = 2;
  for (let row = 0; row < 5; row++) {
    const y = horizonY + 22 + row * 30;
    ctx.beginPath();
    for (let x = 0; x <= 1280; x += 32) {
      const yy = y + Math.sin(x * 0.02 + t * (1.4 + row * 0.3) + row) * 3;
      if (x === 0) ctx.moveTo(x, yy); else ctx.lineTo(x, yy);
    }
    ctx.stroke();
  }
}

export function paintRain(ctx, t, strength = 1) {
  if (strength <= 0) return;
  ctx.strokeStyle = `rgba(180,205,240,${0.28 * strength})`;
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  for (let i = 0; i < 70; i++) {
    const x = (i * 211 + t * 260) % 1320;
    const y = (i * 149 + t * 620) % 600;
    ctx.moveTo(x, y);
    ctx.lineTo(x - 5, y + 15);
  }
  ctx.stroke();
}

/** The striped Gullrock tower with its lamp room; beam sweeps when lit. */
export function paintLighthouse(ctx, x, baseY, h, lampLit, beamAngle) {
  const wBot = h * 0.24; const wTop = h * 0.15;
  const topY = baseY - h;
  // beam first, behind the tower head
  if (lampLit) {
    const lx = x; const ly = topY - 14;
    for (const dir of [beamAngle, beamAngle + Math.PI]) {
      const grad = ctx.createRadialGradient(lx, ly, 6, lx + Math.cos(dir) * 620, ly + Math.sin(dir) * 620, 620);
      grad.addColorStop(0, 'rgba(255,232,160,0.5)');
      grad.addColorStop(1, 'rgba(255,232,160,0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.moveTo(lx, ly);
      ctx.lineTo(lx + Math.cos(dir - 0.07) * 640, ly + Math.sin(dir - 0.07) * 640);
      ctx.lineTo(lx + Math.cos(dir + 0.07) * 640, ly + Math.sin(dir + 0.07) * 640);
      ctx.closePath(); ctx.fill();
    }
  }
  // tower body with red bands
  ctx.beginPath();
  ctx.moveTo(x - wBot / 2, baseY); ctx.lineTo(x - wTop / 2, topY); ctx.lineTo(x + wTop / 2, topY); ctx.lineTo(x + wBot / 2, baseY); ctx.closePath();
  ctx.fillStyle = '#e8e2d4'; ctx.fill();
  ctx.save(); ctx.clip();
  ctx.fillStyle = '#b3402e';
  ctx.fillRect(x - wBot / 2, topY + h * 0.18, wBot, h * 0.16);
  ctx.fillRect(x - wBot / 2, topY + h * 0.52, wBot, h * 0.16);
  ctx.fillStyle = 'rgba(20,26,44,0.18)';
  ctx.fillRect(x + wTop * 0.1, topY, wBot * 0.3, h);
  ctx.restore();
  ctx.strokeStyle = 'rgba(10,14,26,0.5)'; ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x - wBot / 2, baseY); ctx.lineTo(x - wTop / 2, topY); ctx.lineTo(x + wTop / 2, topY); ctx.lineTo(x + wBot / 2, baseY);
  ctx.stroke();
  // gallery + lamp room
  ctx.fillStyle = '#232838';
  ctx.fillRect(x - wTop * 0.75, topY - 8, wTop * 1.5, 8);
  ctx.fillRect(x - wTop * 0.55, topY - 34, wTop * 1.1, 26);
  ctx.fillStyle = lampLit ? '#ffe9a8' : '#3d4a63';
  ctx.fillRect(x - wTop * 0.42, topY - 30, wTop * 0.84, 18);
  if (lampLit) {
    const g = ctx.createRadialGradient(x, topY - 21, 2, x, topY - 21, 90);
    g.addColorStop(0, 'rgba(255,240,180,0.8)'); g.addColorStop(1, 'rgba(255,240,180,0)');
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.arc(x, topY - 21, 90, 0, Math.PI * 2); ctx.fill();
  }
  ctx.fillStyle = '#171c2a';
  ctx.beginPath();
  ctx.moveTo(x - wTop * 0.7, topY - 34); ctx.lineTo(x, topY - 52); ctx.lineTo(x + wTop * 0.7, topY - 34); ctx.closePath(); ctx.fill();
  // small windows
  ctx.fillStyle = '#2c3850';
  ctx.fillRect(x - 5, topY + h * 0.38, 10, 16);
  ctx.fillRect(x - 5, topY + h * 0.7, 10, 16);
}

export function paintWoodPlanks(ctx, x, y, w, h, base = '#4a3826') {
  ctx.fillStyle = base;
  ctx.fillRect(x, y, w, h);
  ctx.strokeStyle = 'rgba(0,0,0,0.35)'; ctx.lineWidth = 2;
  const rows = Math.max(2, Math.round(h / 26));
  for (let i = 1; i < rows; i++) {
    ctx.beginPath(); ctx.moveTo(x, y + (h / rows) * i); ctx.lineTo(x + w, y + (h / rows) * i); ctx.stroke();
  }
  ctx.strokeStyle = 'rgba(255,225,170,0.08)';
  for (let i = 0; i < 8; i++) {
    const yy = y + ((i * 37) % Math.max(10, h - 6)) + 3;
    ctx.beginPath(); ctx.moveTo(x + 6, yy); ctx.lineTo(x + w - 10, yy + 2); ctx.stroke();
  }
}
