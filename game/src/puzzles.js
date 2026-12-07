// The puzzle chain: what happens when Mara clicks a hotspot, with or without an object in hand.
// The chain reads from the story — oil before flame, light before the pool, key before the door,
// crank and cloth before the winding — and every wrong try answers with a reason, not silence.
import { SCENE_COTTAGE, SCENE_DOCK, SCENE_LAMP, SCENE_SHORE, ITEMS, tomasLines } from './story.js';
import { giveItem, hasItem, removeItem, replaceItem, say } from './state.js';

export function goToScene(state, scene, entryX) {
  state.scene = scene;
  state.mara.x = entryX;
  state.mara.targetX = entryX;
  state.mara.walking = false;
  state.mara.pendingAction = null;
}

function wrongTool(state, itemId, hint) {
  say(state, [['Mara', `The ${ITEMS[itemId].name.toLowerCase()} won’t help here. ${hint}`]]);
}

/** Use the selected inventory object on a hotspot. Returns true when the pairing meant something. */
export function useItemOn(state, itemId, hotspotId, sfx) {
  const f = state.flags;
  if (hotspotId === 'tidepool') {
    if (itemId === 'lanternLit') { searchTidePool(state, sfx); return true; }
    if (itemId === 'lantern') { say(state, [['Mara', 'An unlit lantern lights nothing. Oil first, then a match.']]); return true; }
    wrongTool(state, itemId, 'The pool is pitch black — I need light, not this.');
    return true;
  }
  if (hotspotId === 'lampDoor') {
    if (itemId === 'brassKey') { unlockLampDoor(state, sfx); return true; }
    wrongTool(state, itemId, 'The lock wants its brass key.');
    return true;
  }
  if (hotspotId === 'lens') {
    if (itemId === 'cloth') { cleanLens(state, sfx); return true; }
    wrongTool(state, itemId, 'Salt film on the glass. Something soft would lift it.');
    return true;
  }
  if (hotspotId === 'mechanism') {
    if (itemId === 'crank') { fitCrank(state, sfx); return true; }
    if (itemId === 'oilcan') { say(state, [['Mara', 'The gears are greased enough. What’s missing is the crank handle.']]); return true; }
    wrongTool(state, itemId, 'There’s a square socket here, waiting for a crank.');
    return true;
  }
  if (hotspotId === 'tomas') {
    say(state, [['Tomás', `Keep your ${ITEMS[itemId].name.toLowerCase()}, lass. You’ll need it more than me.`]]);
    return true;
  }
  return false;
}

/** Combine two carried objects (oil into the lantern, a match to its wick). */
export function combineItems(state, a, b, sfx) {
  const pair = [a, b].sort().join('+');
  if (pair === 'lantern+oilcan') {
    state.flags.lanternFilled = true;
    removeItem(state, 'oilcan');
    sfx.pickup();
    say(state, [['Mara', 'Oil in, wick trimmed. Now a match and we have light.']]);
    return true;
  }
  if (pair === 'lantern+matches') {
    if (!state.flags.lanternFilled) {
      say(state, [['Mara', 'A dry wick just smokes. Oil first — the can is on the cottage shelf.']]);
      return true;
    }
    state.flags.lanternLit = true;
    replaceItem(state, 'lantern', 'lanternLit');
    sfx.light();
    say(state, [['Mara', 'There. A little sun of my own. Now — the tide pool.']]);
    return true;
  }
  say(state, [['Mara', 'Those two don’t belong together. Think like a keeper, Mara.']]);
  return true;
}

function searchTidePool(state, sfx) {
  if (state.flags.keyFound) { say(state, [['Mara', 'Only crabs and my reflection now. The key is safe with me.']]); return; }
  if (!state.flags.lanternLit) {
    say(state, [['Mara', 'Black water over black rock. I can’t search what I can’t see — I need a lit lantern.']]);
    return;
  }
  state.flags.keyFound = true;
  giveItem(state, 'brassKey');
  sfx.pickup();
  say(state, [
    ['Mara', 'There — a glint by the flat rock!'],
    ['Mara', 'Got it. Cold, brass, and exactly one lamp-room key.'],
  ]);
}

function unlockLampDoor(state, sfx) {
  if (state.flags.lampUnlocked) { goToScene(state, SCENE_LAMP, 1160); return; }
  if (!hasItem(state, 'brassKey')) {
    say(state, [['Mara', 'Locked fast. The brass key is somewhere in the tide pool — Tomás dropped it there.']]);
    return;
  }
  state.flags.lampUnlocked = true;
  sfx.unlock();
  say(state, [['Mara', 'Turn… and open. Up we go, old girl.']]);
  goToScene(state, SCENE_LAMP, 1160);
}

function fitCrank(state, sfx) {
  if (state.flags.crankFitted) { windTheLamp(state, sfx); return; }
  if (!hasItem(state, 'crank')) {
    say(state, [['Mara', 'A square socket with no crank. The logbook said the handle sleeps under the cottage rug.']]);
    return;
  }
  state.flags.crankFitted = true;
  removeItem(state, 'crank');
  sfx.unlock();
  say(state, [['Mara', 'Crank seated. Now the lens — salt film would strangle the beam.']]);
}

function cleanLens(state, sfx) {
  if (state.flags.lensClean) { say(state, [['Mara', 'Clear as spring water. She’s ready to shine.']]); return; }
  if (!hasItem(state, 'cloth')) {
    say(state, [['Mara', 'Salt and gull-marks all over the glass. I need a soft cloth — the cottage rail had one.']]);
    return;
  }
  state.flags.lensClean = true;
  sfx.pickup();
  say(state, [['Mara', 'Round and round… there. Every prism clear.']]);
}

function windTheLamp(state, sfx) {
  if (state.flags.lampLit) return;
  if (!state.flags.crankFitted) { fitCrank(state, sfx); return; }
  if (!state.flags.lensClean) {
    say(state, [['Mara', 'Wind her now and she’d glow like a fogged mirror. Clean the lens first.']]);
    return;
  }
  state.flags.lampLit = true;
  state.endingAt = performance.now();
  sfx.lamp();
  say(state, [
    ['Mara', 'One… two… three turns — and the clockwork takes her.'],
    ['Mara', 'Burn, old girl. Burn for every boat still out there.'],
  ]);
}

/** A plain click on a hotspot (nothing selected): talk, take, read, travel. */
export function activateHotspot(state, hotspotId, sfx) {
  const f = state.flags;
  switch (hotspotId) {
    case 'tomas': {
      const first = !f.metTomas;
      f.metTomas = true;
      say(state, tomasLines(state));
      if (first) sfx.talk();
      break;
    }
    case 'boat':
      say(state, [['Mara', 'Tomás’s rowboat, bailed and ready. His son is still out past the point — that’s who the light is for.']]);
      break;
    case 'notice':
      say(state, [['Notice', '“GALE WARNING — Gullrock light to burn from dusk. Keeper M. Vane on duty.” That’s me. That’s tonight.']]);
      break;
    case 'toCottage': goToScene(state, SCENE_COTTAGE, 1170); break;
    case 'toShore': goToScene(state, SCENE_SHORE, 120); break;
    case 'toDock': goToScene(state, SCENE_DOCK, 1050); break;
    case 'toDockFromShore': goToScene(state, SCENE_DOCK, 160); break;
    case 'toShoreFromLamp': goToScene(state, SCENE_SHORE, 960); break;
    case 'drawer':
      if (!f.tookMatches) { f.tookMatches = true; giveItem(state, 'matches'); sfx.pickup(); say(state, [['Mara', 'Storm matches, dry as tinder. Taken.']]); }
      else say(state, [['Mara', 'String, a pencil stub, and last year’s tide tables. Nothing else I need.']]);
      break;
    case 'logbook':
      say(state, [
        ['Logbook', '“Oct 3 — Lens salted after the blow. Clean before winding, always.”'],
        ['Logbook', '“Oct 9 — Crank handle stored under the rug again. Mind you don’t trip, Mara.”'],
        ['Logbook', '“Oct 12 — Tomás owes the light a key. He’ll drop it in the pool one day, mark me.”'],
      ]);
      break;
    case 'shelf':
      if (!f.tookOil) { f.tookOil = true; giveItem(state, 'oilcan'); sfx.pickup(); say(state, [['Mara', 'Lamp oil. Half a can is plenty for one small lantern.']]); }
      else say(state, [['Mara', 'Jars, twine, and a tin of tea I’ll drink when the light is lit.']]);
      break;
    case 'tableLantern':
      if (!f.tookLantern) { f.tookLantern = true; giveItem(state, 'lantern'); sfx.pickup(); say(state, [['Mara', 'My hand lantern. Empty belly, though — oil, then flame.']]); }
      else say(state, [['Mara', 'The table’s bare now. Everything useful is in my pockets.']]);
      break;
    case 'towel':
      if (!f.tookCloth) { f.tookCloth = true; giveItem(state, 'cloth'); sfx.pickup(); say(state, [['Mara', 'A clean linen cloth. The great lens will want this.']]); }
      else say(state, [['Mara', 'Just the rail now, and a hook for wet coats.']]);
      break;
    case 'rug':
      if (!f.tookCrank) { f.tookCrank = true; giveItem(state, 'crank'); sfx.pickup(); say(state, [['Mara', 'Under the rug, exactly where past-me hid it: the crank handle.']]); }
      else say(state, [['Mara', 'Floorboards and a knot that looks like a gull. No more secrets.']]);
      break;
    case 'tidepool': searchTidePool(state, sfx); break;
    case 'gull':
      say(state, [['Mara', 'Evening, Captain. No, I have no fish. Yes, the light will be on soon.']]);
      break;
    case 'lampDoor': unlockLampDoor(state, sfx); break;
    case 'lens': cleanLens(state, sfx); break;
    case 'mechanism': windTheLamp(state, sfx); break;
    case 'window':
      say(state, [['Mara', 'Rain walking on the sea, and somewhere out there a small boat steering by hope. Not for long.']]);
      break;
    default: break;
  }
}
