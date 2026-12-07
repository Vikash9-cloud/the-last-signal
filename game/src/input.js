// The Last Signal — mouse input: hover (cursor + label), clicks.
// Click order: ending (any click restarts) -> inventory slots -> pickups
// -> Marlow -> the three hotspots. A click on empty cabin does nothing.

import { HOTSPOTS, resetState } from './state.js';
import { clickHotspot, clickPickup, selectItem } from './puzzle.js';
import { slotAt } from './inventory.js';

function hitHotspot(x, y) {
  // Pickups first: they are small and sit on top of other shapes.
  for (const id of ['oilcan', 'key', 'marlow', 'lamp', 'drawer', 'lever']) {
    const r = HOTSPOTS[id];
    if (x >= r.x && x < r.x + r.w && y >= r.y && y < r.y + r.h) return id;
  }
  return null;
}

export function attachInput(canvas, s, draw) {
  const pos = (e) => {
    const rect = canvas.getBoundingClientRect();
    return {
      x: (e.clientX - rect.left) * (canvas.width / rect.width),
      y: (e.clientY - rect.top) * (canvas.height / rect.height),
    };
  };

  canvas.addEventListener('mousemove', (e) => {
    const { x, y } = pos(e);
    s.mouseX = x;
    s.mouseY = y;
    const slot = slotAt(x, y);
    const hot = slot ? null : hitHotspot(x, y);
    s.hover = hot;
    canvas.style.cursor = slot || hot ? 'pointer' : 'default';
    draw();
  });

  canvas.addEventListener('click', (e) => {
    const { x, y } = pos(e);
    s.clicks += 1;
    if (s.ended) {
      resetState(s);
      draw();
      return;
    }
    const slot = slotAt(x, y);
    if (slot) {
      selectItem(s, slot.item);
      draw();
      return;
    }
    const id = hitHotspot(x, y);
    if (!id) return;
    if (id === 'oilcan' && !s.hasOilCan) clickPickup(s, 'oilcan');
    else if (id === 'key' && s.lampLit && !s.hasKey) clickPickup(s, 'key');
    else clickHotspot(s, id);
    draw();
  });
}
