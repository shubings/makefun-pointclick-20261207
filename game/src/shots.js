// Screenshot staging: ?shot=cover|cottage|lamp|end puts the real game into that story moment —
// same state, same painters — so every screenshot is a true render of play, never a mock-up.
import { giveItem, say } from './state.js';
import { SCENE_COTTAGE, SCENE_DOCK, SCENE_LAMP } from './story.js';

export function stageShot(name, state) {
  state.screen = 'play';
  state.startedAt = performance.now() - 240000;
  if (name === 'cottage') {
    state.scene = SCENE_COTTAGE;
    state.flags.metTomas = true;
    state.flags.tookMatches = true;
    state.flags.tookLantern = true;
    giveItem(state, 'matches');
    giveItem(state, 'lantern');
    state.mara.x = 650; state.mara.targetX = 650; state.mara.facing = 1;
    state.mouse = { x: 655, y: 215 };
    say(state, [['Mara', 'Oil on the shelf, matches in the drawer. Oil first, then flame — keeper’s order.']]);
    return;
  }
  if (name === 'lamp') {
    state.scene = SCENE_LAMP;
    Object.assign(state.flags, {
      metTomas: true, lanternFilled: true, lanternLit: true, keyFound: true,
      lampUnlocked: true, crankFitted: true, lensClean: true,
      tookMatches: true, tookOil: true, tookLantern: true, tookCloth: true, tookCrank: true,
    });
    giveItem(state, 'lanternLit');
    giveItem(state, 'cloth');
    giveItem(state, 'brassKey');
    state.mara.x = 820; state.mara.targetX = 820; state.mara.facing = 1;
    state.mouse = { x: 995, y: 405 };
    say(state, [['Mara', 'Crank fitted, lens clear. One good winding and Gullrock shines again.']]);
    return;
  }
  if (name === 'end') {
    state.scene = SCENE_DOCK;
    Object.assign(state.flags, {
      metTomas: true, lanternLit: true, keyFound: true, lampUnlocked: true,
      crankFitted: true, lensClean: true, lampLit: true, ended: true,
    });
    state.endingAt = performance.now() - 7000;
    state.lampBeamAngle = 2.75;
    giveItem(state, 'lanternLit');
    giveItem(state, 'brassKey');
    state.mara.x = 300; state.mara.targetX = 300; state.mara.facing = -1;
    state.mouse = { x: 215, y: 330 };
    state.screen = 'play';
    say(state, [['Tomás', 'There she burns! Look at that beam cut the rain, Mara.']]);
    return;
  }
  // cover: the dock at dusk, Tomás mid-warning, lantern and matches in hand
  state.scene = SCENE_DOCK;
  state.flags.metTomas = true;
  state.flags.tookMatches = true;
  state.flags.tookLantern = true;
  state.flags.lanternFilled = true;
  state.flags.lanternLit = true;
  giveItem(state, 'lanternLit');
  giveItem(state, 'matches');
  state.mara.x = 320; state.mara.targetX = 320; state.mara.facing = -1;
  state.mouse = { x: 215, y: 330 };
  say(state, [['Tomás', 'I dropped the lamp-room key in the tide pool, Mara. Bring it light!']]);
}
