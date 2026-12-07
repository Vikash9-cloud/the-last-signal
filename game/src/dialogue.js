// The Last Signal — every line of dialogue. Marlow remembers what you did:
// his greeting changes as the lamp, the drawer and the lever are dealt with.

export function marlowLine(s) {
  if (s.ended) return 'There she is. The last signal is green.';
  if (s.leverOiled) return "She moves. Down, up, down — that's the road home.";
  if (s.drawerOpen) return 'The logbook never lies. Oil the lever, then work it as the chart says.';
  if (s.lampLit) return 'Light helps. Now — the chart on the wall. Read it.';
  return 'Eleven-forty never came. Quiet on this line means trouble.';
}

export function lampLine(s) {
  if (s.lampLit) return 'The lamp burns steady, warm against the night.';
  if (s.hasOilCan) return 'The lamp is dry. Select the oil can first, then the lamp.';
  return 'The lamp is dry. It needs oil — the can by the door, perhaps.';
}

export function drawerLine(s) {
  if (s.drawerOpen) return 'The logbook lies open. Down, up, down.';
  if (s.hasKey) return 'Locked. Select the brass key first, then the drawer.';
  return 'Locked. The key must be somewhere in this cabin.';
}

export function leverLine(s) {
  if (!s.leverOiled) {
    if (s.hasOilCan) return 'Jammed fast. Select the oil can first, then the lever.';
    return 'Jammed fast. It needs oil before it will move.';
  }
  return 'Work it as the chart says: Down, Up, Down.';
}

export function wrongItemLine(item, target) {
  const itemName = item === 'oilcan' ? 'The oil can' : 'The brass key';
  return `${itemName} doesn't fit the ${target}.`;
}

export const LAMP_LIT =
  'The lamp catches. On the wall, the signal chart — and a brass key on its hook.';
export const KEY_TAKEN =
  "A brass key, warm from the lamp's light. It must fit the drawer.";
export const OILCAN_TAKEN =
  'An oil can, half full. Good for stiff hinges — and lamps.';
export const DRAWER_OPENED =
  "The logbook: '11:40 held at the far signal. The storm jammed the lever — oil it, then work it Down, Up, Down, as the chart says.'";
export const LEVER_OILED =
  'Oil on the hinges. The lever moves again — work it as the chart says: Down, Up, Down.';
export const LEVER_WRONG =
  'Wrong pull — the chart reads Down, Up, Down. Start again.';
export const LEVER_HANDS = 'Put that away — the lever needs both hands.';
export const ENDING_LINE = 'The last signal is green. The train is coming home.';

export function leverPullLine(progress) {
  if (progress === 1) return 'Down. The chart’s first mark.';
  if (progress === 2) return 'Up. One more pull.';
  return 'Down. The signal answers…';
}
