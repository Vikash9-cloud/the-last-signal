// The Last Signal — game state: one plain object, created fresh, reset on replay.
// Hotspot rectangles are in canvas pixels (canvas is 1280 x 720).

export const LEVER_SEQUENCE = ['down', 'up', 'down'];

// The three puzzle hotspots (lever, drawer, lamp), the character (Marlow),
// and the two pickups (oil can on the floor, brass key on the chart's hook).
export const HOTSPOTS = {
  lever:  { x: 1090, y: 130, w: 175, h: 320, label: 'Signal lever' },
  drawer: { x: 700,  y: 470, w: 260, h: 70,  label: 'Locked drawer' },
  lamp:   { x: 996,  y: 334, w: 90,  h: 100, label: 'Oil lamp' },
  marlow: { x: 470,  y: 280, w: 170, h: 280, label: 'Old Marlow' },
  oilcan: { x: 135,  y: 520, w: 80,  h: 70,  label: 'Oil can' },
  key:    { x: 905,  y: 240, w: 50,  h: 50,  label: 'Brass key' },
};

export function createState() {
  return {
    hasOilCan: false,   // oil can picked up from the floor
    hasKey: false,      // brass key picked up from the chart's hook
    lampLit: false,     // oil lamp burning; reveals the chart and the key
    drawerOpen: false,  // desk drawer unlocked; logbook read
    leverOiled: false,  // signal lever freed with oil
    leverPos: 'up',     // 'up' | 'down'
    leverProgress: 0,   // how many of the chart's three pulls are done
    logbookRead: false,
    signalGreen: false,
    ended: false,
    selected: null,     // 'oilcan' | 'key' | null — inventory item in hand
    hover: null,        // hotspot id under the cursor
    mouseX: 0, mouseY: 0,
    speaker: 'marlow',  // 'marlow' | 'narrator'
    dialogue: 'Eleven-forty never came. Quiet on this line means trouble.',
    clicks: 0,
  };
}

// Reset in place so every module keeps holding the same state object.
export function resetState(s) {
  Object.assign(s, createState());
}
