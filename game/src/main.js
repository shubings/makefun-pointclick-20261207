// Boot and the one loop for The Last Light of Gullrock: walk Mara, turn the lamp beam,
// watch for the ending, and paint. ?shot=cover|cottage|lamp|end stages a screenshot moment.
import { createState } from './state.js';
import { createAudio } from './audio.js';
import { createInput, hotspotAt } from './input.js';
import { drawGame } from './render.js';
import { walkMara } from './character.js';
import { stageShot } from './shots.js';
import { SCENE_DOCK } from './story.js';
import { goToScene } from './puzzles.js';
import { say } from './state.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const status = document.getElementById('status');
const state = createState();
window.__gullrock = state; // lets a playtest read the story state; harmless in play
const sfx = createAudio();
const params = new URLSearchParams(window.location.search);
const shot = params.get('shot');

function restart() {
  const fresh = createState();
  Object.assign(state, fresh);
  state.screen = 'title';
}

if (shot) {
  stageShot(shot, state);
  state.hover = hotspotAt(state, state.mouse.x, state.mouse.y);
  let painted = 0;
  function paintShot() {
    // let the typewriter finish so the dialogue line reads whole
    state.dialogueShownAt = performance.now() - 60000;
    drawGame(ctx, state, 3.2);
    painted += 1;
    if (painted < 3) requestAnimationFrame(paintShot);
    else window.__shotReady = true;
  }
  requestAnimationFrame(paintShot);
} else {
  createInput(canvas, state, sfx, restart);
  let last = performance.now();
  let t = 0;
  function frame(now) {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    t += dt;
    if (state.screen === 'play') {
      walkMara(state, dt);
      if (state.flags.lampLit) state.lampBeamAngle += dt * 0.55;
      // the ending: beam lit for a few seconds in the lamp room, then dawn on the dock
      if (state.flags.lampLit && !state.flags.ended && now - state.endingAt > 5200 && state.dialogue.length === 0) {
        state.flags.ended = true;
        goToScene(state, SCENE_DOCK, 320);
        state.mara.facing = -1;
        say(state, [
          ['Tomás', 'There she burns! Look at that beam cut the rain, Mara.'],
          ['Tomás', 'My boy’s boat will see it from ten miles out. You’ve saved more than a lamp tonight.'],
          ['Mara', 'Then we keep it burning, Tomás. Tea’s on me.'],
        ]);
      }
      if (state.flags.ended && state.dialogue.length === 0 && state.screen === 'play') {
        state.screen = 'ending';
      }
      status.textContent = state.dialogue.length ? `${state.dialogue[0][0]}: ${state.dialogue[0][1]}` : '';
    }
    drawGame(ctx, state, t);
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}
