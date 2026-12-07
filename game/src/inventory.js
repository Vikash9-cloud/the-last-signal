// The Last Signal — the inventory strip along the bottom of the screen.
// Two slots: the brass key and the oil can. Click a slot to take the item
// in hand (gold outline), click it again to put it back.

export const SLOTS = [
  { item: 'oilcan', x: 150, y: 656, w: 70, h: 56 },
  { item: 'key', x: 230, y: 656, w: 70, h: 56 },
];

export function slotAt(x, y) {
  for (const slot of SLOTS) {
    if (x >= slot.x && x < slot.x + slot.w && y >= slot.y && y < slot.y + slot.h) return slot;
  }
  return null;
}

export function drawInventory(ctx, s, t) {
  // Strip.
  ctx.fillStyle = '#241a12';
  ctx.fillRect(0, 648, 1280, 72);
  ctx.fillStyle = '#3a2a1a';
  ctx.fillRect(0, 648, 1280, 3);
  ctx.fillStyle = '#c9a227';
  ctx.font = 'bold 15px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText('INVENTORY', 20, 684);
  for (const slot of SLOTS) {
    const has = slot.item === 'oilcan' ? s.hasOilCan : s.hasKey;
    const selected = s.selected === slot.item;
    ctx.fillStyle = has ? '#2e2115' : '#1a130c';
    ctx.fillRect(slot.x, slot.y, slot.w, slot.h);
    ctx.strokeStyle = selected ? '#ffd766' : '#6b4a2f';
    ctx.lineWidth = selected ? 3 : 2;
    ctx.strokeRect(slot.x + 1, slot.y + 1, slot.w - 2, slot.h - 2);
    if (has) drawItemIcon(ctx, slot.item, slot.x + slot.w / 2, slot.y + slot.h / 2, selected, t);
  }
  // Hint: what to do with the item in hand.
  ctx.fillStyle = '#d8c9a3';
  ctx.font = 'italic 16px Georgia, serif';
  const hint = s.selected === 'oilcan'
    ? 'Oil can in hand — click the lamp, or the lever.'
    : s.selected === 'key'
      ? 'Brass key in hand — click the locked drawer.'
      : s.hasOilCan || s.hasKey
        ? 'Click an item to take it in hand, then click where to use it.'
        : 'Click the oil can by the door to pick it up.';
  ctx.fillText(hint, 320, 684);
  // The mystery, kept in sight.
  ctx.fillStyle = '#8a7a5a';
  ctx.font = '15px Georgia, serif';
  ctx.textAlign = 'right';
  ctx.fillText('Goal: find why the 11:40 never came.', 1260, 684);
  ctx.textAlign = 'left';
}

// Small icons of the two items, drawn with the same shapes as in the scene.
export function drawItemIcon(ctx, item, cx, cy, selected, t) {
  ctx.save();
  ctx.translate(cx, cy);
  if (item === 'oilcan') {
    ctx.fillStyle = '#c9a227';
    ctx.beginPath();
    ctx.roundRect(-16, -8, 32, 22, 4);
    ctx.fill();
    ctx.fillStyle = '#8a6d1f';
    ctx.fillRect(-16, -14, 12, 8);
    ctx.strokeStyle = '#c9a227';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(14, -4);
    ctx.lineTo(26, -16);
    ctx.stroke();
  } else {
    ctx.strokeStyle = '#ffd766';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(-6, -4, 9, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(2, 2);
    ctx.lineTo(20, 16);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(14, 10);
    ctx.lineTo(20, 16);
    ctx.lineTo(16, 20);
    ctx.stroke();
  }
  ctx.restore();
}
