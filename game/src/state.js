// Game state: which scene Mara is in, what she carries, what the story remembers, and the
// dialogue queue. Everything the puzzles change lives here, so a save is one object.
import { SCENE_DOCK, OBJECTIVES } from './story.js';

export function createState() {
  return {
    scene: SCENE_DOCK,
    inventory: [],
    selectedItem: null,
    flags: {
      metTomas: false, lanternFilled: false, lanternLit: false,
      keyFound: false, lampUnlocked: false, crankFitted: false,
      lensClean: false, lampLit: false, ended: false,
      tookMatches: false, tookOil: false, tookLantern: false, tookCloth: false, tookCrank: false,
    },
    mara: { x: 640, targetX: 640, facing: -1, walking: false, pendingAction: null },
    dialogue: [],
    dialogueShownAt: 0,
    objective: OBJECTIVES.start,
    startedAt: Date.now(),
    clicks: 0,
    screen: 'title',
    hover: null,
    mouse: { x: 640, y: 300 },
    lampBeamAngle: 0,
    endingAt: 0,
  };
}

export function hasItem(state, id) { return state.inventory.includes(id); }

export function giveItem(state, id) {
  if (!state.inventory.includes(id)) state.inventory.push(id);
}

export function removeItem(state, id) {
  state.inventory = state.inventory.filter((x) => x !== id);
  if (state.selectedItem === id) state.selectedItem = null;
}

export function replaceItem(state, from, to) {
  const i = state.inventory.indexOf(from);
  if (i >= 0) state.inventory[i] = to; else giveItem(state, to);
  if (state.selectedItem === from) state.selectedItem = to;
}

/** Queue lines of [speaker, text]; dialogue.js shows them one at a time. */
export function say(state, lines) {
  for (const line of lines) state.dialogue.push(line);
  if (state.dialogue.length === lines.length) state.dialogueShownAt = performance.now();
}

export function currentObjective(state) {
  const f = state.flags;
  if (f.lampLit) return OBJECTIVES.done;
  if (f.lampUnlocked) return OBJECTIVES.inLamp;
  if (f.keyFound) return OBJECTIVES.keyFound;
  if (f.lanternLit) return OBJECTIVES.lanternLit;
  if (f.metTomas) return OBJECTIVES.metTomas;
  return OBJECTIVES.start;
}
