// Mara Vane, the keeper: a small figure in a yellow oilskin who walks to whatever you click.
// Drawn from simple shapes so her silhouette reads at any size; the lit lantern swings in her hand.
import { FLOOR } from './story.js';
import { hasItem } from './state.js';

const WALK_SPEED = 340; // pixels per second — brisk, never a wait

export function walkMara(state, dt) {
  const m = state.mara;
  const dx = m.targetX - m.x;
  if (Math.abs(dx) <= 4) {
    m.x = m.targetX;
    if (m.walking) {
      m.walking = false;
      const act = m.pendingAction;
      m.pendingAction = null;
      if (act) act();
    }
    return;
  }
  m.facing = dx > 0 ? 1 : -1;
  m.x += Math.sign(dx) * Math.min(Math.abs(dx), WALK_SPEED * dt);
  m.walking = true;
}

export function sendMaraTo(state, x, action) {
  state.mara.targetX = x;
  state.mara.pendingAction = action;
  if (Math.abs(x - state.mara.x) <= 4) {
    state.mara.walking = false;
    const act = action;
    state.mara.pendingAction = null;
    if (act) act();
  } else {
    state.mara.walking = true;
  }
}

export function drawMara(ctx, state, t) {
  const floor = FLOOR[state.scene];
  const s = floor.scale;
  const x = state.mara.x;
  const y = floor.y;
  const walking = state.mara.walking;
  const step = walking ? Math.sin(t * 11) : 0;
  const bob = walking ? Math.abs(Math.sin(t * 11)) * 3 : Math.sin(t * 1.6) * 1.2;
  const f = state.mara.facing;
  ctx.save();
  ctx.translate(x, y);
  // contact shadow
  ctx.fillStyle = 'rgba(0,0,0,0.35)';
  ctx.beginPath(); ctx.ellipse(0, 2, 26 * s, 6 * s, 0, 0, Math.PI * 2); ctx.fill();
  ctx.scale(f * s, s);
  ctx.translate(0, -bob);
  // boots and legs
  ctx.fillStyle = '#2b2f3a';
  ctx.fillRect(-11 + step * 7, -34, 8, 32);
  ctx.fillRect(4 - step * 7, -34, 8, 32);
  ctx.fillStyle = '#171a22';
  ctx.fillRect(-13 + step * 7, -4, 12, 5);
  ctx.fillRect(3 - step * 7, -4, 12, 5);
  // yellow oilskin coat — her silhouette
  ctx.fillStyle = '#e8b93b';
  ctx.beginPath();
  ctx.moveTo(-16, -78); ctx.lineTo(16, -78); ctx.lineTo(20, -30); ctx.lineTo(-20, -30); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#d9a92c';
  ctx.fillRect(-20, -38, 40, 6);
  // arms; the front arm carries the lantern when she has it lit
  const swing = walking ? Math.sin(t * 11) * 6 : Math.sin(t * 1.6) * 2;
  ctx.strokeStyle = '#e8b93b'; ctx.lineWidth = 8; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-12, -72); ctx.lineTo(-18 - swing, -44); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(12, -72); ctx.lineTo(20 + swing * 0.4, -46); ctx.stroke();
  // head with sou'wester hat
  ctx.fillStyle = '#f0c8a0';
  ctx.beginPath(); ctx.arc(0, -88, 11, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#caa12e';
  ctx.beginPath(); ctx.ellipse(1, -95, 17, 5, 0, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(0, -96, 10, Math.PI, 0); ctx.fill();
  ctx.fillStyle = '#5a3a22';
  ctx.beginPath(); ctx.arc(-6, -84, 4, 0, Math.PI * 2); ctx.fill(); // hair bun
  ctx.fillStyle = '#26303f';
  ctx.beginPath(); ctx.arc(6, -88, 1.6, 0, Math.PI * 2); ctx.fill(); // eye
  ctx.restore();
  // lantern glow in her front hand
  if (hasItem(state, 'lanternLit')) {
    const lx = x + f * 24 * s;
    const ly = y - 42 * s - bob;
    const flicker = 0.9 + Math.sin(t * 13) * 0.06 + Math.sin(t * 29) * 0.04;
    const g = ctx.createRadialGradient(lx, ly, 2, lx, ly, 150 * flicker);
    g.addColorStop(0, 'rgba(255,214,120,0.55)');
    g.addColorStop(0.35, 'rgba(255,190,90,0.22)');
    g.addColorStop(1, 'rgba(255,180,80,0)');
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.arc(lx, ly, 150 * flicker, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#3a2c14';
    ctx.fillRect(lx - 6, ly - 9, 12, 16);
    ctx.fillStyle = '#ffd678';
    ctx.fillRect(lx - 4, ly - 6, 8, 10);
  }
}

/** Old Tomás on the dock: stooped, oilskin-green, with his pipe and his worry. */
export function drawTomas(ctx, t, lampLit) {
  const x = 215; const y = 508;
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = 'rgba(0,0,0,0.35)';
  ctx.beginPath(); ctx.ellipse(0, 2, 24, 6, 0, 0, Math.PI * 2); ctx.fill();
  const sway = Math.sin(t * 1.1) * 1.5;
  ctx.rotate(sway * 0.004);
  ctx.fillStyle = '#23262e';
  ctx.fillRect(-10, -32, 8, 30); ctx.fillRect(3, -32, 8, 30);
  ctx.fillStyle = '#3f5a44'; // green oilskin, stooped
  ctx.beginPath();
  ctx.moveTo(-15, -74); ctx.quadraticCurveTo(2, -82, 15, -72); ctx.lineTo(18, -28); ctx.lineTo(-17, -28); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#3f5a44'; ctx.lineWidth = 7; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(10, -66); ctx.lineTo(20, -42); ctx.stroke();
  ctx.fillStyle = '#e2b48c';
  ctx.beginPath(); ctx.arc(2, -84, 10, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#d8d8d8'; // white beard
  ctx.beginPath(); ctx.ellipse(5, -76, 7, 9, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#2e3b33'; // cap
  ctx.beginPath(); ctx.ellipse(1, -92, 14, 4, 0, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(0, -93, 9, Math.PI, 0); ctx.fill();
  if (lampLit) { // he waves at the light
    ctx.strokeStyle = '#3f5a44';
    ctx.beginPath(); ctx.moveTo(10, -66); ctx.lineTo(26, -88 + Math.sin(t * 6) * 4); ctx.stroke();
  }
  ctx.restore();
}
