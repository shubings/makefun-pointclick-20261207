// Rendering: scene painting, hotspot markers that say "I answer back", the objective ribbon,
// the inventory strip, the cursor label, and the title and ending screens.
import { HOTSPOTS, ITEMS } from './story.js';
import { currentObjective } from './state.js';
import { drawMara } from './character.js';
import { drawDialogue } from './dialogue.js';
import { paintDock } from './paint-dock.js';
import { paintCottage } from './paint-cottage.js';
import { paintShore } from './paint-shore.js';
import { paintLampRoom } from './paint-lamp.js';

export const INVENTORY_Y = 606;
export const SLOT = 76;

const PAINTERS = { dock: paintDock, cottage: paintCottage, shore: paintShore, lamp: paintLampRoom };

export function drawGame(ctx, state, t) {
  PAINTERS[state.scene](ctx, state, t);
  drawHotspotMarkers(ctx, state, t);
  drawMara(ctx, state, t);
  drawObjectiveRibbon(ctx, state);
  drawDialogue(ctx, state);
  drawInventoryStrip(ctx, state);
  drawCursorLabel(ctx, state);
  if (state.screen === 'title') drawTitleScreen(ctx, state, t);
  if (state.screen === 'ending') drawEndingScreen(ctx, state, t);
}

/** Brass rings pulse on everything usable; the hovered hotspot gets a bright outline. */
function drawHotspotMarkers(ctx, state, t) {
  if (state.screen !== 'play') return;
  for (const hs of HOTSPOTS[state.scene]) {
    const [mx, my] = hs.marker;
    const pulse = 0.55 + 0.3 * Math.sin(t * 2.6 + mx * 0.05);
    ctx.strokeStyle = `rgba(232,185,59,${pulse})`;
    ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.arc(mx, my, 9 + Math.sin(t * 2.6 + mx * 0.05) * 1.6, 0, Math.PI * 2); ctx.stroke();
    ctx.fillStyle = `rgba(255,230,150,${pulse})`;
    ctx.beginPath(); ctx.arc(mx, my, 2.6, 0, Math.PI * 2); ctx.fill();
  }
  if (state.hover) {
    const [x, y, w, h] = state.hover.rect;
    ctx.strokeStyle = 'rgba(255,214,120,0.95)';
    ctx.lineWidth = 3;
    ctx.setLineDash([8, 5]);
    ctx.beginPath(); ctx.roundRect(x, y, w, h, 10); ctx.stroke();
    ctx.setLineDash([]);
  }
}

function drawObjectiveRibbon(ctx, state) {
  ctx.fillStyle = 'rgba(10,13,24,0.82)';
  ctx.fillRect(0, 0, 1280, 44);
  ctx.fillStyle = '#c9a24b'; ctx.fillRect(0, 44, 1280, 2);
  ctx.font = '700 19px Georgia, serif';
  ctx.fillStyle = '#f3ead2';
  ctx.fillText(currentObjective(state), 22, 29);
  ctx.font = '15px Georgia, serif';
  ctx.fillStyle = '#9fb2d8';
  ctx.textAlign = 'right';
  ctx.fillText('The Last Light of Gullrock · click to explore', 1258, 29);
  ctx.textAlign = 'left';
}

function drawInventoryStrip(ctx, state) {
  ctx.fillStyle = '#141824';
  ctx.fillRect(0, INVENTORY_Y, 1280, 720 - INVENTORY_Y);
  ctx.fillStyle = '#c9a24b'; ctx.fillRect(0, INVENTORY_Y, 1280, 2);
  ctx.font = '700 15px Georgia, serif';
  ctx.fillStyle = '#c9a24b';
  ctx.fillText('MARA’S POCKETS', 20, INVENTORY_Y + 24);
  ctx.font = '14px Georgia, serif';
  ctx.fillStyle = '#8fa3c7';
  ctx.fillText(state.selectedItem ? `Using: ${ITEMS[state.selectedItem].name} — click a hotspot, or another object to combine` : 'Click an object to pick it up in hand, then click where to use it', 20, INVENTORY_Y + 46);
  const startX = 470;
  for (let i = 0; i < 8; i++) {
    const x = startX + i * (SLOT + 8);
    const y = INVENTORY_Y + 14;
    ctx.fillStyle = '#1e2434';
    ctx.beginPath(); ctx.roundRect(x, y, SLOT, SLOT - 8, 10); ctx.fill();
    ctx.strokeStyle = '#3c4356'; ctx.lineWidth = 2; ctx.stroke();
    const itemId = state.inventory[i];
    if (itemId) {
      if (state.selectedItem === itemId) {
        ctx.strokeStyle = '#ffd678'; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.roundRect(x, y, SLOT, SLOT - 8, 10); ctx.stroke();
      }
      drawItemIcon(ctx, itemId, x + SLOT / 2, y + (SLOT - 8) / 2);
      ctx.font = '700 11px Georgia, serif';
      ctx.fillStyle = '#f3ead2'; ctx.textAlign = 'center';
      ctx.fillText(ITEMS[itemId].name, x + SLOT / 2, y + SLOT + 6);
      ctx.textAlign = 'left';
    }
  }
}

/** Little painted glyphs for each carryable object. */
export function drawItemIcon(ctx, itemId, cx, cy) {
  ctx.save();
  ctx.translate(cx, cy);
  switch (itemId) {
    case 'matches':
      ctx.fillStyle = '#b3402e'; ctx.fillRect(-16, -8, 32, 16);
      ctx.fillStyle = '#f0e6cc'; ctx.font = '700 8px Georgia, serif'; ctx.textAlign = 'center'; ctx.fillText('MATCH', 0, 3);
      ctx.strokeStyle = '#e8d8a8'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(-8, -8); ctx.lineTo(-11, -18); ctx.moveTo(2, -8); ctx.lineTo(2, -19); ctx.stroke();
      ctx.fillStyle = '#e07a3a';
      ctx.beginPath(); ctx.arc(-11, -19, 3, 0, Math.PI * 2); ctx.arc(2, -20, 3, 0, Math.PI * 2); ctx.fill();
      break;
    case 'oilcan':
      ctx.fillStyle = '#7a4a2e'; ctx.fillRect(-13, -6, 26, 24);
      ctx.beginPath(); ctx.moveTo(-8, -6); ctx.lineTo(8, -6); ctx.lineTo(0, -18); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#e9dfc4'; ctx.font = '700 9px Georgia, serif'; ctx.textAlign = 'center'; ctx.fillText('OIL', 0, 10);
      break;
    case 'lantern': case 'lanternLit': {
      if (itemId === 'lanternLit') {
        const g = ctx.createRadialGradient(0, 0, 2, 0, 0, 30);
        g.addColorStop(0, 'rgba(255,220,130,0.7)'); g.addColorStop(1, 'rgba(255,220,130,0)');
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, 30, 0, Math.PI * 2); ctx.fill();
      }
      ctx.strokeStyle = '#3a2c14'; ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.arc(0, -14, 9, Math.PI, 0); ctx.stroke();
      ctx.fillStyle = '#3a2c14'; ctx.fillRect(-10, -14, 20, 5); ctx.fillRect(-10, 12, 20, 5);
      ctx.fillStyle = itemId === 'lanternLit' ? '#ffd678' : '#5a6a80';
      ctx.fillRect(-8, -9, 16, 21);
      break;
    }
    case 'cloth':
      ctx.fillStyle = '#e8e2d0';
      ctx.beginPath(); ctx.moveTo(-16, -10); ctx.lineTo(16, -10); ctx.lineTo(13, 14); ctx.quadraticCurveTo(0, 19, -13, 14); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = '#b8ab8a'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(-14, 8); ctx.lineTo(14, 8); ctx.stroke();
      break;
    case 'crank':
      ctx.strokeStyle = '#c9a24b'; ctx.lineWidth = 5; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(-14, 12); ctx.lineTo(-14, -4); ctx.lineTo(8, -4); ctx.lineTo(8, -14); ctx.stroke();
      ctx.fillStyle = '#7a4a2e'; ctx.beginPath(); ctx.arc(8, -16, 5, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#a8893c'; ctx.fillRect(-19, 10, 10, 8);
      break;
    case 'brassKey':
      ctx.strokeStyle = '#e6be5a'; ctx.lineWidth = 4; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.arc(-11, 0, 8, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(-3, 0); ctx.lineTo(19, 0); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(12, 0); ctx.lineTo(12, 8); ctx.moveTo(19, 0); ctx.lineTo(19, 7); ctx.stroke();
      break;
    default: break;
  }
  ctx.restore();
}

/** The cursor is a brass ring with a label naming what answers back. */
function drawCursorLabel(ctx, state) {
  if (state.screen !== 'play') return;
  const { x, y } = state.mouse;
  ctx.strokeStyle = state.hover ? '#ffd678' : 'rgba(240,230,200,0.85)';
  ctx.lineWidth = 2.2;
  ctx.beginPath(); ctx.arc(x, y, state.hover ? 11 : 8, 0, Math.PI * 2); ctx.stroke();
  ctx.fillStyle = '#ffd678';
  ctx.beginPath(); ctx.arc(x, y, 2, 0, Math.PI * 2); ctx.fill();
  let label = null;
  if (state.hover) {
    label = state.selectedItem ? `Use ${ITEMS[state.selectedItem].name} — ${state.hover.label}` : state.hover.label;
  }
  if (label) {
    ctx.font = '700 17px Georgia, serif';
    const w = ctx.measureText(label).width + 24;
    const lx = Math.min(1280 - w - 8, x + 16);
    const ly = Math.max(52, y - 34);
    ctx.fillStyle = 'rgba(12,14,24,0.92)';
    ctx.beginPath(); ctx.roundRect(lx, ly, w, 30, 8); ctx.fill();
    ctx.strokeStyle = '#c9a24b'; ctx.lineWidth = 1.6; ctx.stroke();
    ctx.fillStyle = '#f3ead2';
    ctx.fillText(label, lx + 12, ly + 20);
  }
}

function drawTitleScreen(ctx, state, t) {
  ctx.fillStyle = 'rgba(8,11,20,0.55)';
  ctx.fillRect(0, 0, 1280, 720);
  ctx.textAlign = 'center';
  ctx.fillStyle = '#f3ead2';
  ctx.font = '700 64px Georgia, serif';
  ctx.fillText('The Last Light', 640, 210);
  ctx.fillText('of Gullrock', 640, 282);
  ctx.font = 'italic 22px Georgia, serif';
  ctx.fillStyle = '#c9d4ea';
  ctx.fillText('A point-and-click adventure in one stormy night', 640, 330);
  ctx.font = '19px Georgia, serif';
  ctx.fillStyle = '#f3ead2';
  ctx.fillText('You are Mara Vane, keeper of the Gullrock light.', 640, 392);
  ctx.fillText('The storm is an hour out. The great lamp is dark. A boat is still at sea.', 640, 422);
  ctx.fillText('Click the brass rings to talk, take, read and travel. Use what you carry.', 640, 452);
  const pulse = 0.75 + 0.25 * Math.sin(t * 3);
  ctx.fillStyle = `rgba(255,214,120,${pulse})`;
  ctx.font = '700 26px Georgia, serif';
  ctx.fillText('— click to begin —', 640, 530);
  ctx.textAlign = 'left';
}

function drawEndingScreen(ctx, state, t) {
  ctx.fillStyle = 'rgba(10,12,22,0.45)';
  ctx.fillRect(0, 0, 1280, 720);
  ctx.textAlign = 'center';
  ctx.fillStyle = '#f3ead2';
  ctx.font = '700 52px Georgia, serif';
  ctx.fillText('The Light Burns', 640, 240);
  ctx.font = '21px Georgia, serif';
  ctx.fillStyle = '#e8dfc8';
  ctx.fillText('All night the beam turned over Gullrock, and every boat that saw it steered home.', 640, 292);
  ctx.fillText('Tomás’s son came in with the dawn, waving at the tower. Mara waved back, and put the kettle on.', 640, 326);
  const seconds = Math.round((performance.now() - state.startedAt) / 1000);
  const mm = Math.floor(seconds / 60); const ss = String(seconds % 60).padStart(2, '0');
  ctx.font = '700 22px Georgia, serif';
  ctx.fillStyle = '#ffd678';
  ctx.fillText(`Kept in ${mm}:${ss} · ${state.clicks} clicks`, 640, 392);
  ctx.font = '700 24px Georgia, serif';
  ctx.fillStyle = '#f3ead2';
  ctx.fillText('— THE END · click to play again —', 640, 470);
  ctx.textAlign = 'left';
}
