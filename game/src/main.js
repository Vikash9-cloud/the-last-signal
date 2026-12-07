// The Last Signal — boot: one canvas, one state, one draw loop.
// The game is a single night in a railway signal cabin. Marlow, the night
// signalman, waits for the 11:40 that never came; the player finds why.
//
// ?shot=cover renders a mid-game state (lamp lit, chart read, both items in
// hand) and ?shot=end renders the ending, so the maker can photograph the
// game's own states. ?shot=finale is the green-signal moment without the
// ending panel, so the train light in the rain stays visible.
// The puzzle itself is always played by clicking.

import { createState, resetState, HOTSPOTS } from './state.js';
import { drawScene } from './paint.js';
import { attachInput } from './input.js';
import { SLOTS } from './inventory.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const state = createState();

applyShot(state, new URLSearchParams(location.search).get('shot'));

function draw(t) {
  drawScene(ctx, state, t ?? 0);
}

attachInput(canvas, state, () => draw(performance.now()));

function loop(t) {
  draw(t);
  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);

// Screenshot states: real states of the same game, rendered by its own code.
function applyShot(s, shot) {
  if (shot === 'cover') {
    s.lampLit = true;
    s.hasOilCan = true;
    s.hasKey = true;
    s.drawerOpen = true;
    s.logbookRead = true;
    s.leverOiled = true;
    s.leverPos = 'down';
    s.leverProgress = 1;
    s.speaker = 'narrator';
    s.dialogue =
      "The logbook: '11:40 held at the far signal. Oil the lever, then work it Down, Up, Down.'";
  } else if (shot === 'end') {
    applyShot(s, 'cover');
    s.leverProgress = 3;
    s.signalGreen = true;
    s.ended = true;
    s.speaker = 'marlow';
    s.dialogue = 'The last signal is green. The train is coming home.';
  } else if (shot === 'finale') {
    // The green-signal moment, without the ending panel.
    applyShot(s, 'cover');
    s.leverProgress = 3;
    s.signalGreen = true;
    s.speaker = 'marlow';
    s.dialogue = 'The last signal is green. The train is coming home.';
  }
}

// A small handle for the maker's own playtest: state, hotspot and slot boxes.
window.LASTSIGNAL = {
  state,
  HOTSPOTS,
  SLOTS,
  reset: () => resetState(state),
};
