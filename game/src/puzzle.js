// The Last Signal — the puzzle: one chain, no dead ends.
//   oil can (floor) -> lamp -> chart + brass key -> drawer -> logbook
//   -> oil can on lever -> pull the lever Down, Up, Down -> green signal.
// Clicking a hotspot with the right inventory item selected uses it;
// clicking with nothing selected examines it and hints at what it needs.

import { LEVER_SEQUENCE } from './state.js';
import * as D from './dialogue.js';

function say(s, speaker, line) {
  s.speaker = speaker;
  s.dialogue = line;
}

// Pick up an item lying in the scene.
export function clickPickup(s, id) {
  if (id === 'oilcan' && !s.hasOilCan) {
    s.hasOilCan = true;
    say(s, 'narrator', D.OILCAN_TAKEN);
    return;
  }
  if (id === 'key' && s.lampLit && !s.hasKey) {
    s.hasKey = true;
    say(s, 'narrator', D.KEY_TAKEN);
  }
}

// The character: he answers, and his answer changes with what you have done.
export function clickMarlow(s) {
  say(s, 'marlow', D.marlowLine(s));
}

// Use the selected inventory item on a hotspot, or examine the hotspot.
export function clickHotspot(s, id) {
  if (id === 'marlow') return clickMarlow(s);
  if (id === 'lamp') return clickLamp(s);
  if (id === 'drawer') return clickDrawer(s);
  if (id === 'lever') return clickLever(s);
}

function clickLamp(s) {
  if (s.lampLit) return say(s, 'narrator', D.lampLine(s));
  if (s.selected === 'oilcan') {
    s.lampLit = true;
    s.selected = null;
    return say(s, 'narrator', D.LAMP_LIT);
  }
  if (s.selected) return say(s, 'narrator', D.wrongItemLine(s.selected, 'lamp'));
  return say(s, 'narrator', D.lampLine(s));
}

function clickDrawer(s) {
  if (s.drawerOpen) return say(s, 'narrator', D.drawerLine(s));
  if (s.selected === 'key') {
    s.drawerOpen = true;
    s.logbookRead = true;
    s.selected = null;
    return say(s, 'narrator', D.DRAWER_OPENED);
  }
  if (s.selected) return say(s, 'narrator', D.wrongItemLine(s.selected, 'drawer'));
  return say(s, 'narrator', D.drawerLine(s));
}

function clickLever(s) {
  if (!s.leverOiled) {
    if (s.selected === 'oilcan') {
      s.leverOiled = true;
      s.selected = null;
      return say(s, 'marlow', D.LEVER_OILED);
    }
    if (s.selected) return say(s, 'narrator', D.wrongItemLine(s.selected, 'lever'));
    return say(s, 'narrator', D.leverLine(s));
  }
  if (s.ended) return;
  if (s.selected) return say(s, 'narrator', D.LEVER_HANDS);
  pullLever(s);
}

// One pull of the freed lever. The chart's order is Down, Up, Down; the lever
// toggles, so the pulls must land on the chart's marks in order.
function pullLever(s) {
  s.leverPos = s.leverPos === 'up' ? 'down' : 'up';
  if (s.leverPos === LEVER_SEQUENCE[s.leverProgress]) {
    s.leverProgress += 1;
    if (s.leverProgress === LEVER_SEQUENCE.length) {
      s.signalGreen = true;
      s.ended = true;
      return say(s, 'marlow', D.ENDING_LINE);
    }
    return say(s, 'narrator', D.leverPullLine(s.leverProgress));
  }
  s.leverProgress = 0;
  return say(s, 'narrator', D.LEVER_WRONG);
}

// Select (or put back) an inventory item.
export function selectItem(s, item) {
  if (item === 'oilcan' && !s.hasOilCan) return;
  if (item === 'key' && !s.hasKey) return;
  s.selected = s.selected === item ? null : item;
}
