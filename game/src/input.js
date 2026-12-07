// Input: mouse position becomes hotspot hover and the cursor label; clicks walk Mara to the
// hotspot and fire its action on arrival, so using something always answers at once.
import { HOTSPOTS } from './story.js';
import { sendMaraTo } from './character.js';
import { activateHotspot, combineItems, useItemOn } from './puzzles.js';
import { advanceDialogue, currentLine } from './dialogue.js';
import { say } from './state.js';
import { INVENTORY_Y, SLOT } from './render.js';

export function hotspotAt(state, x, y) {
  for (const hs of HOTSPOTS[state.scene]) {
    const [hx, hy, hw, hh] = hs.rect;
    if (x >= hx && x <= hx + hw && y >= hy && y <= hy + hh) return hs;
  }
  return null;
}

export function inventorySlotAt(state, x, y) {
  if (y < INVENTORY_Y + 14 || y > INVENTORY_Y + 14 + SLOT - 8) return null;
  const startX = 470;
  for (let i = 0; i < state.inventory.length; i++) {
    const sx = startX + i * (SLOT + 8);
    if (x >= sx && x <= sx + SLOT) return state.inventory[i];
  }
  return null;
}

export function createInput(canvas, state, sfx, onRestart) {
  function toGameCoords(event) {
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((event.clientX - rect.left) / rect.width) * 1280,
      y: ((event.clientY - rect.top) / rect.height) * 720,
    };
  }

  canvas.addEventListener('mousemove', (event) => {
    const p = toGameCoords(event);
    state.mouse = p;
    state.hover = state.screen === 'play' ? hotspotAt(state, p.x, p.y) : null;
  });

  canvas.addEventListener('click', (event) => {
    sfx.unlockAudio();
    const p = toGameCoords(event);
    state.mouse = p;
    if (state.screen === 'title') {
      state.screen = 'play';
      state.startedAt = performance.now();
      sfx.click();
      say(state, [
        ['Mara', 'Dusk, and the wind is already arguing with the shutters.'],
        ['Mara', 'The great lamp must burn tonight. First — what does Tomás need? He’s waving.'],
      ]);
      return;
    }
    if (state.screen === 'ending') { onRestart(); return; }
    state.clicks += 1;
    // dialogue first: a click reads on
    if (currentLine(state)) { advanceDialogue(state); sfx.click(); return; }
    // inventory: select, deselect, or combine
    const item = inventorySlotAt(state, p.x, p.y);
    if (item) {
      if (state.selectedItem && state.selectedItem !== item) {
        combineItems(state, state.selectedItem, item, sfx);
        state.selectedItem = null;
      } else {
        state.selectedItem = state.selectedItem === item ? null : item;
        sfx.click();
      }
      return;
    }
    // hotspots: walk there, then act
    const hs = hotspotAt(state, p.x, p.y);
    if (hs) {
      sfx.click();
      const held = state.selectedItem;
      sendMaraTo(state, hs.standX, () => {
        if (held) {
          if (useItemOn(state, held, hs.id, sfx)) state.selectedItem = null;
          else activateHotspot(state, hs.id, sfx);
        } else {
          activateHotspot(state, hs.id, sfx);
        }
      });
      return;
    }
    // empty ground: just walk
    if (p.y > 440 && p.y < INVENTORY_Y) sendMaraTo(state, Math.max(60, Math.min(1220, p.x)), null);
  });

  canvas.addEventListener('contextmenu', (event) => {
    event.preventDefault();
    state.selectedItem = null;
  });
}
