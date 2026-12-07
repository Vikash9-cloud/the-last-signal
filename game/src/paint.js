// The Last Signal — the painting: one hand-drawn railway signal cabin at night.
// Everything is drawn with canvas shapes and gradients, no images, no assets.
// The scene is 1280 x 720: a title bar, the cabin, a dialogue bar, the inventory.

import { HOTSPOTS } from './state.js';
import { drawInventory } from './inventory.js';

const W = 1280, H = 720;
const SCENE_TOP = 46, SCENE_BOTTOM = 596;

// Off-screen lightmap: the night is painted dark, then the lamp, the window
// and the stove punch holes of warm light into it.
const lightmap = document.createElement('canvas');
lightmap.width = W;
lightmap.height = H;

export function drawScene(ctx, s, t) {
  drawWall(ctx);
  drawWindow(ctx, s, t);
  drawDoor(ctx);
  drawShelf(ctx);
  drawTimetable(ctx);
  drawFlag(ctx);
  drawChart(ctx, s);
  drawKeyOnHook(ctx, s);
  drawStove(ctx, s, t);
  drawMarlow(ctx, s, t);
  drawDesk(ctx, s, t);
  drawLever(ctx, s, t);
  drawOilCan(ctx, s);
  drawLight(ctx, s, t);
  drawHotspotHints(ctx, s, t);
  drawTopBar(ctx);
  drawDialogueBar(ctx, s);
  drawInventory(ctx, s, t);
  if (s.hover) drawHoverLabel(ctx, s);
  if (s.ended) drawEnding(ctx, s, t);
}

function plankWall(ctx, x, y, w, h, base, seam) {
  ctx.fillStyle = base;
  ctx.fillRect(x, y, w, h);
  ctx.strokeStyle = seam;
  ctx.lineWidth = 1;
  for (let px = x + 64; px < x + w; px += 64) {
    ctx.beginPath(); ctx.moveTo(px, y); ctx.lineTo(px, y + h); ctx.stroke();
  }
}

function drawWall(ctx) {
  plankWall(ctx, 0, SCENE_TOP, W, SCENE_BOTTOM - SCENE_TOP, '#4a3220', 'rgba(0,0,0,0.35)');
  // Floor.
  ctx.fillStyle = '#33241a';
  ctx.fillRect(0, 520, W, SCENE_BOTTOM - 520);
  ctx.strokeStyle = 'rgba(0,0,0,0.4)';
  for (let py = 540; py < SCENE_BOTTOM; py += 22) {
    ctx.beginPath(); ctx.moveTo(0, py); ctx.lineTo(W, py); ctx.stroke();
  }
  // Ceiling beam.
  ctx.fillStyle = '#2e1e12';
  ctx.fillRect(0, SCENE_TOP, W, 14);
}

function drawWindow(ctx, s, t) {
  const x = 70, y = 78, w = 240, h = 212;
  // Night sky.
  const sky = ctx.createLinearGradient(0, y, 0, y + h);
  sky.addColorStop(0, '#0a1830');
  sky.addColorStop(1, '#1c3358');
  ctx.fillStyle = sky;
  ctx.fillRect(x, y, w, h);
  // Stars.
  ctx.fillStyle = 'rgba(255,255,255,0.85)';
  const stars = [[95, 100], [150, 130], [210, 95], [260, 150], [120, 180], [280, 200], [180, 90], [240, 230]];
  for (const [sx, sy] of stars) ctx.fillRect(sx, sy, 2, 2);
  // Rain, falling.
  ctx.save();
  ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip();
  ctx.strokeStyle = 'rgba(180,200,230,0.5)';
  ctx.lineWidth = 1;
  for (let i = 0; i < 22; i++) {
    const rx = x + ((i * 53) % w);
    const ry = y + ((i * 97 + t * 0.35) % h);
    ctx.beginPath(); ctx.moveTo(rx, ry); ctx.lineTo(rx - 5, ry + 13); ctx.stroke();
  }
  // The distant signal, on its post in the dark.
  const sigX = 190, sigY = 150;
  ctx.strokeStyle = '#0a0a0a';
  ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(sigX, sigY + 30); ctx.lineTo(sigX, y + h); ctx.stroke();
  const glow = ctx.createRadialGradient(sigX, sigY, 2, sigX, sigY, 34);
  const sigColor = s.signalGreen ? '#2ecc71' : '#e63946';
  glow.addColorStop(0, sigColor);
  glow.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = glow;
  ctx.fillRect(sigX - 34, sigY - 34, 68, 68);
  ctx.fillStyle = sigColor;
  ctx.beginPath(); ctx.arc(sigX, sigY, 8, 0, Math.PI * 2); ctx.fill();
  // A warm train light answers in the far dark once the signal is green.
  if (s.signalGreen) {
    const tg = ctx.createRadialGradient(265, 235, 2, 265, 235, 32);
    tg.addColorStop(0, 'rgba(255,215,102,0.9)');
    tg.addColorStop(1, 'rgba(255,215,102,0)');
    ctx.fillStyle = tg;
    ctx.fillRect(233, 203, 64, 64);
    ctx.fillStyle = '#ffd766';
    ctx.beginPath(); ctx.arc(265, 235, 5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#fff3c4';
    ctx.beginPath(); ctx.arc(265, 235, 2.5, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();
  // Frame and mullions.
  ctx.strokeStyle = '#2e1e12';
  ctx.lineWidth = 10;
  ctx.strokeRect(x, y, w, h);
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(x + w / 2, y); ctx.lineTo(x + w / 2, y + h);
  ctx.moveTo(x, y + h / 2); ctx.lineTo(x + w, y + h / 2);
  ctx.stroke();
}

function drawDoor(ctx) {
  ctx.fillStyle = '#3d2817';
  ctx.fillRect(20, 300, 100, 260);
  ctx.strokeStyle = 'rgba(0,0,0,0.4)';
  ctx.lineWidth = 1;
  for (let py = 330; py < 560; py += 46) {
    ctx.beginPath(); ctx.moveTo(20, py); ctx.lineTo(120, py); ctx.stroke();
  }
  ctx.fillStyle = '#c9a227';
  ctx.beginPath(); ctx.arc(106, 430, 6, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#c9a227';
  ctx.font = 'bold 11px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('SIGNAL CABIN', 70, 322);
  ctx.textAlign = 'left';
}

function drawShelf(ctx) {
  ctx.fillStyle = '#2e1e12';
  ctx.fillRect(140, 330, 170, 10);
  ctx.fillStyle = '#5a3a22';
  ctx.fillRect(160, 296, 22, 34);
  ctx.fillStyle = '#6b4a2f';
  ctx.fillRect(200, 300, 18, 30);
  ctx.fillStyle = '#7a5a34';
  ctx.fillRect(240, 292, 26, 38);
  ctx.fillStyle = '#8a6d3f';
  ctx.fillRect(278, 302, 16, 28);
}

function drawTimetable(ctx) {
  // A pinned timetable card: the 11:40, held.
  ctx.fillStyle = '#e8d9b0';
  ctx.fillRect(598, 102, 50, 64);
  ctx.strokeStyle = '#2e1e12';
  ctx.lineWidth = 2;
  ctx.strokeRect(598, 102, 50, 64);
  ctx.fillStyle = '#c9a227';
  ctx.beginPath(); ctx.arc(623, 104, 3, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#2a1f14';
  ctx.font = 'bold 12px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('11:40', 623, 126);
  ctx.font = '9px Georgia, serif';
  ctx.fillText('LAST TRAIN', 623, 140);
  ctx.fillText('— HELD —', 623, 154);
  ctx.textAlign = 'left';
}

function drawFlag(ctx) {
  // A red signal flag on its staff, hung by the window.
  ctx.strokeStyle = '#6b4a2f';
  ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(332, 116); ctx.lineTo(332, 170); ctx.stroke();
  ctx.fillStyle = '#a02020';
  ctx.fillRect(332, 120, 38, 26);
  ctx.fillStyle = '#e8d9b0';
  ctx.fillRect(332, 131, 38, 5);
  ctx.fillStyle = '#c9a227';
  ctx.beginPath(); ctx.arc(332, 116, 3, 0, Math.PI * 2); ctx.fill();
}

function drawChart(ctx, s) {
  ctx.strokeStyle = '#2e1e12';
  ctx.lineWidth = 8;
  ctx.strokeRect(660, 85, 280, 145);
  if (!s.lampLit) {
    // A frame hangs here, unreadable in the dark.
    ctx.fillStyle = '#14100c';
    ctx.fillRect(668, 93, 264, 129);
    return;
  }
  ctx.fillStyle = '#e8d9b0';
  ctx.fillRect(668, 93, 264, 129);
  ctx.fillStyle = '#2a1f14';
  ctx.font = 'bold 17px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('SIGNAL CHART', 800, 122);
  ctx.font = 'bold 19px Georgia, serif';
  ctx.fillText('DOWN  ·  UP  ·  DOWN', 800, 158);
  // Three marks that fill as the lever is worked in order.
  for (let i = 0; i < 3; i++) {
    ctx.beginPath();
    ctx.arc(740 + i * 60, 192, 10, 0, Math.PI * 2);
    ctx.fillStyle = i < s.leverProgress ? '#c9a227' : '#fff';
    ctx.fill();
    ctx.strokeStyle = '#2a1f14';
    ctx.lineWidth = 2;
    ctx.stroke();
  }
  ctx.textAlign = 'left';
}

function drawKeyOnHook(ctx, s) {
  if (!s.lampLit || s.hasKey) return;
  ctx.strokeStyle = '#8a6d1f';
  ctx.lineWidth = 3;
  ctx.beginPath(); ctx.arc(930, 252, 8, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(930, 260); ctx.lineTo(930, 282); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(930, 274); ctx.lineTo(940, 282); ctx.stroke();
}

function drawStove(ctx, s, t) {
  // Pipe.
  ctx.fillStyle = '#1c1c1c';
  ctx.fillRect(385, 90, 16, 320);
  // Body.
  ctx.fillStyle = '#222';
  ctx.beginPath();
  ctx.roundRect(330, 400, 120, 150, 26);
  ctx.fill();
  // Ember door, breathing.
  const ember = 0.7 + 0.3 * Math.sin(t / 500);
  const eg = ctx.createRadialGradient(390, 480, 4, 390, 480, 42);
  eg.addColorStop(0, `rgba(255,120,30,${0.85 * ember})`);
  eg.addColorStop(1, 'rgba(255,120,30,0)');
  ctx.fillStyle = eg;
  ctx.fillRect(348, 438, 84, 84);
  ctx.fillStyle = '#ff7a1e';
  ctx.beginPath(); ctx.roundRect(372, 462, 36, 30, 5); ctx.fill();
  ctx.strokeStyle = '#111';
  ctx.lineWidth = 3;
  ctx.strokeRect(372, 462, 36, 30);
  // Kettle.
  ctx.fillStyle = '#3a3a3a';
  ctx.beginPath(); ctx.arc(390, 392, 22, Math.PI, 0); ctx.fill();
  ctx.fillRect(368, 392, 44, 8);
}

function drawMarlow(ctx, s, t) {
  // Stool.
  ctx.fillStyle = '#3a2a1a';
  ctx.fillRect(500, 470, 110, 14);
  ctx.fillRect(512, 484, 10, 76);
  ctx.fillRect(588, 484, 10, 76);
  // Coat: a weathered railway greatcoat, hunched, readable by silhouette.
  ctx.fillStyle = '#2a2f3a';
  ctx.beginPath();
  ctx.moveTo(492, 480);
  ctx.quadraticCurveTo(486, 380, 520, 348);
  ctx.quadraticCurveTo(560, 330, 596, 352);
  ctx.quadraticCurveTo(616, 400, 610, 480);
  ctx.closePath();
  ctx.fill();
  // Wear: darker patches, a frayed hem, a centre crease.
  ctx.fillStyle = 'rgba(0,0,0,0.28)';
  ctx.beginPath(); ctx.ellipse(520, 420, 26, 14, 0.3, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(592, 450, 20, 10, -0.4, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = 'rgba(216,201,163,0.5)';
  ctx.lineWidth = 1.5;
  for (let i = 0; i < 6; i++) {
    const hx = 498 + i * 20;
    ctx.beginPath(); ctx.moveTo(hx, 480); ctx.lineTo(hx + 4, 474); ctx.stroke();
  }
  ctx.strokeStyle = 'rgba(0,0,0,0.25)';
  ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(556, 366); ctx.lineTo(554, 478); ctx.stroke();
  // Collar, turned up against the night.
  ctx.fillStyle = '#232733';
  ctx.beginPath();
  ctx.moveTo(528, 352); ctx.lineTo(552, 338); ctx.lineTo(576, 352);
  ctx.lineTo(566, 364); ctx.lineTo(538, 364);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(216,201,163,0.35)';
  ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(528, 352); ctx.lineTo(552, 338); ctx.lineTo(576, 352); ctx.stroke();
  // Epaulette on the lamp-side shoulder.
  ctx.fillStyle = '#c9a227';
  ctx.fillRect(588, 356, 22, 6);
  ctx.beginPath(); ctx.arc(592, 359, 3, 0, Math.PI * 2); ctx.fill();
  // Pocket flap and brass buttons.
  ctx.fillStyle = '#232733';
  ctx.fillRect(516, 420, 30, 12);
  for (const by of [392, 420, 448]) {
    ctx.fillStyle = '#c9a227';
    ctx.beginPath(); ctx.arc(556, by, 3.5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.55)';
    ctx.beginPath(); ctx.arc(555, by - 1, 1.2, 0, Math.PI * 2); ctx.fill();
  }
  // Head, in three-quarter profile, facing the lamp (right).
  ctx.fillStyle = '#d9a066';
  ctx.beginPath(); ctx.arc(552, 316, 27, 0, Math.PI * 2); ctx.fill();
  // Nose, on the lamp side.
  ctx.fillStyle = '#cf9460';
  ctx.beginPath();
  ctx.moveTo(574, 308); ctx.lineTo(583, 318); ctx.lineTo(574, 326);
  ctx.closePath(); ctx.fill();
  // Ear, on the shadow side.
  ctx.fillStyle = '#c98f5c';
  ctx.beginPath(); ctx.arc(526, 318, 6, 0, Math.PI * 2); ctx.fill();
  // Weathered cheek and a forehead wrinkle.
  ctx.fillStyle = 'rgba(180,90,50,0.22)';
  ctx.beginPath(); ctx.ellipse(568, 330, 9, 6, 0, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = 'rgba(90,50,20,0.5)';
  ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(540, 298); ctx.quadraticCurveTo(552, 296, 564, 299); ctx.stroke();
  // White beard and moustache, with a few strands.
  ctx.fillStyle = '#e8e4da';
  ctx.beginPath();
  ctx.moveTo(526, 322);
  ctx.quadraticCurveTo(552, 374, 578, 322);
  ctx.quadraticCurveTo(564, 350, 552, 352);
  ctx.quadraticCurveTo(540, 350, 526, 322);
  ctx.fill();
  ctx.fillStyle = '#efe9dc';
  ctx.beginPath(); ctx.ellipse(562, 332, 12, 4, -0.15, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = 'rgba(120,110,90,0.6)';
  ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(540, 340); ctx.lineTo(538, 356); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(556, 344); ctx.lineTo(556, 360); ctx.stroke();
  // The near eye, with brow and crow's foot.
  ctx.strokeStyle = '#2a1a10';
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(558, 304); ctx.lineTo(572, 302); ctx.stroke();
  ctx.fillStyle = '#1a1a1a';
  ctx.beginPath(); ctx.arc(566, 312, 2.8, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#fff';
  ctx.beginPath(); ctx.arc(567, 311, 0.9, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = 'rgba(90,50,20,0.5)';
  ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(572, 310); ctx.lineTo(577, 308); ctx.stroke();
  // Flat cap, peak pointing toward the lamp, with a brass band.
  ctx.fillStyle = '#1e222c';
  ctx.beginPath();
  ctx.arc(552, 302, 28, Math.PI, 0);
  ctx.fill();
  ctx.fillRect(522, 300, 58, 6);
  ctx.fillStyle = '#2a2f3a';
  ctx.beginPath();
  ctx.moveTo(578, 300); ctx.lineTo(598, 304); ctx.lineTo(578, 308);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#c9a227';
  ctx.fillRect(524, 296, 56, 3);
  // Warm lamp light on the lamp side of his face (only once the lamp burns).
  if (s.lampLit) {
    ctx.save();
    ctx.beginPath(); ctx.arc(552, 316, 27, 0, Math.PI * 2); ctx.clip();
    const wg = ctx.createLinearGradient(552, 316, 584, 316);
    wg.addColorStop(0, 'rgba(255,190,100,0)');
    wg.addColorStop(1, 'rgba(255,190,100,0.55)');
    ctx.fillStyle = wg;
    ctx.fillRect(552, 288, 34, 56);
    ctx.restore();
    // Warm rim along the lamp-side edge of the coat.
    ctx.strokeStyle = 'rgba(255,200,120,0.55)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(600, 356);
    ctx.quadraticCurveTo(614, 400, 608, 476);
    ctx.stroke();
  }
  // Arm and mug.
  ctx.strokeStyle = '#2a2f3a';
  ctx.lineWidth = 14;
  ctx.beginPath(); ctx.moveTo(596, 380); ctx.lineTo(622, 428); ctx.stroke();
  ctx.fillStyle = '#8a5a33';
  ctx.beginPath(); ctx.roundRect(612, 420, 22, 28, 4); ctx.fill();
  // Steam, drifting.
  ctx.strokeStyle = 'rgba(220,220,220,0.5)';
  ctx.lineWidth = 2;
  const wob = Math.sin(t / 600) * 3;
  ctx.beginPath();
  ctx.moveTo(623 + wob, 414);
  ctx.quadraticCurveTo(628 + wob, 400, 622 + wob, 388);
  ctx.stroke();
}

function drawDesk(ctx, s, t) {
  // Top and legs.
  ctx.fillStyle = '#5a3a22';
  ctx.fillRect(660, 430, 490, 18);
  ctx.fillStyle = '#4a2e1a';
  ctx.fillRect(672, 448, 14, 112);
  ctx.fillRect(1124, 448, 14, 112);
  // Papers and inkwell.
  ctx.fillStyle = '#e8e0c8';
  ctx.save();
  ctx.translate(730, 438); ctx.rotate(-0.06); ctx.fillRect(0, 0, 70, 8); ctx.restore();
  ctx.save();
  ctx.translate(800, 440); ctx.rotate(0.05); ctx.fillRect(0, 0, 60, 8); ctx.restore();
  ctx.fillStyle = '#1c1c1c';
  ctx.fillRect(880, 424, 18, 16);
  // The dead telegraph key: part of the story, not a hotspot.
  ctx.fillStyle = '#3a3a3a';
  ctx.fillRect(1100, 420, 46, 10);
  ctx.fillStyle = '#c9a227';
  ctx.beginPath(); ctx.arc(1123, 414, 7, 0, Math.PI * 2); ctx.fill();
  drawWatch(ctx);
  // Drawer front, with a brass pull handle and a keyhole that reads as locked.
  const open = s.drawerOpen ? 14 : 0;
  ctx.fillStyle = '#6b4423';
  ctx.fillRect(700, 470 + open, 260, 70);
  ctx.strokeStyle = '#2e1e12';
  ctx.lineWidth = 3;
  ctx.strokeRect(700, 470 + open, 260, 70);
  // Brass escutcheon and keyhole, high on the front.
  ctx.fillStyle = '#6b4a1f';
  ctx.beginPath(); ctx.roundRect(812, 478 + open, 36, 28, 6); ctx.fill();
  ctx.strokeStyle = '#c9a227';
  ctx.lineWidth = 5;
  ctx.beginPath(); ctx.arc(830, 492 + open, 11, 0, Math.PI * 2); ctx.stroke();
  ctx.fillStyle = '#c9a227';
  ctx.beginPath(); ctx.arc(830, 492 + open, 3.5, 0, Math.PI * 2); ctx.fill();
  // Keyhole.
  ctx.fillStyle = '#1a120a';
  ctx.fillRect(828, 503 + open, 4, 9);
  // Brass pull handle across the bottom of the front.
  ctx.fillStyle = '#8a6d1f';
  ctx.beginPath(); ctx.arc(762, 533 + open, 5, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(898, 533 + open, 5, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#c9a227';
  ctx.beginPath(); ctx.roundRect(758, 527 + open, 144, 11, 5); ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.4)';
  ctx.fillRect(762, 528 + open, 136, 2);
  if (s.drawerOpen) {
    // The logbook, open in the drawer.
    ctx.fillStyle = '#e8d9b0';
    ctx.fillRect(720, 488, 90, 34);
    ctx.strokeStyle = '#8a7a5a';
    ctx.lineWidth = 1;
    for (let i = 0; i < 3; i++) {
      ctx.beginPath(); ctx.moveTo(726, 498 + i * 8); ctx.lineTo(804, 498 + i * 8); ctx.stroke();
    }
  }
  // The oil lamp on the desk.
  drawLamp(ctx, s, t);
}

function drawWatch(ctx) {
  // A pocket watch on the desk, stopped at 11:40.
  ctx.strokeStyle = '#c9a227';
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(972, 424); ctx.quadraticCurveTo(985, 430, 994, 425); ctx.stroke();
  ctx.fillStyle = '#c9a227';
  ctx.beginPath(); ctx.arc(960, 418, 12, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#f5efdc';
  ctx.beginPath(); ctx.arc(960, 418, 9, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#2a1f14';
  ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.moveTo(960, 418); ctx.lineTo(958, 409); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(960, 418); ctx.lineTo(953, 424); ctx.stroke();
  ctx.fillStyle = '#2a1f14';
  ctx.beginPath(); ctx.arc(960, 418, 1.5, 0, Math.PI * 2); ctx.fill();
}

function drawLamp(ctx, s, t) {
  const x = 1040, baseY = 430;
  // A warm halo behind the lamp, so it reads as the light source.
  if (s.lampLit) {
    const halo = ctx.createRadialGradient(x, baseY - 48, 4, x, baseY - 48, 78);
    halo.addColorStop(0, 'rgba(255,200,110,0.5)');
    halo.addColorStop(1, 'rgba(255,200,110,0)');
    ctx.fillStyle = halo;
    ctx.fillRect(x - 78, baseY - 126, 156, 156);
  }
  // Brass base, wider and brighter.
  ctx.fillStyle = '#8a6d1f';
  ctx.beginPath();
  ctx.moveTo(x - 36, baseY);
  ctx.lineTo(x - 22, baseY - 28);
  ctx.lineTo(x + 22, baseY - 28);
  ctx.lineTo(x + 36, baseY);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#c9a227';
  ctx.fillRect(x - 36, baseY - 3, 72, 3);
  // Brass burner collar and a carry handle loop.
  ctx.fillStyle = '#6b4a1f';
  ctx.fillRect(x - 18, baseY - 36, 36, 10);
  ctx.strokeStyle = '#c9a227';
  ctx.lineWidth = 3;
  ctx.beginPath(); ctx.arc(x + 30, baseY - 18, 12, -Math.PI / 2, Math.PI / 2); ctx.stroke();
  // Glass chimney.
  ctx.fillStyle = s.lampLit ? 'rgba(255,220,150,0.9)' : 'rgba(140,140,140,0.5)';
  ctx.beginPath();
  ctx.roundRect(x - 16, baseY - 82, 32, 52, 9);
  ctx.fill();
  // Brass cap on the chimney.
  ctx.fillStyle = '#8a6d1f';
  ctx.beginPath();
  ctx.moveTo(x - 12, baseY - 82);
  ctx.lineTo(x - 8, baseY - 92);
  ctx.lineTo(x + 8, baseY - 92);
  ctx.lineTo(x + 12, baseY - 82);
  ctx.closePath();
  ctx.fill();
  if (s.lampLit) {
    // Flame, flickering, bigger than before.
    const fl = 1 + 0.12 * Math.sin(t / 130) + 0.06 * Math.sin(t / 47);
    ctx.fillStyle = '#ffb347';
    ctx.beginPath();
    ctx.moveTo(x, baseY - 78);
    ctx.quadraticCurveTo(x + 10 * fl, baseY - 56, x, baseY - 46);
    ctx.quadraticCurveTo(x - 10 * fl, baseY - 56, x, baseY - 78);
    ctx.fill();
    ctx.fillStyle = '#ffe9a8';
    ctx.beginPath(); ctx.arc(x, baseY - 58, 6, 0, Math.PI * 2); ctx.fill();
  } else {
    // A dry wick stub: the lamp is unlit and waiting for oil.
    ctx.strokeStyle = '#1a120a';
    ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(x, baseY - 40); ctx.lineTo(x, baseY - 30); ctx.stroke();
  }
}

function drawLever(ctx, s, t) {
  // Quadrant plate on the right wall.
  ctx.fillStyle = '#3a3a3a';
  ctx.beginPath(); ctx.roundRect(1170, 140, 80, 300, 10); ctx.fill();
  ctx.strokeStyle = '#c9a227';
  ctx.lineWidth = 3;
  ctx.strokeRect(1170, 140, 80, 300);
  // UP / DOWN, big and high-contrast on dark chips, left of the plate,
  // so they read even at thumbnail size.
  ctx.font = 'bold 19px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  for (const [label, cy] of [['UP', 170], ['DOWN', 420]]) {
    ctx.fillStyle = '#0a0f1c';
    ctx.beginPath(); ctx.roundRect(1088, cy - 16, 76, 32, 6); ctx.fill();
    ctx.strokeStyle = '#c9a227';
    ctx.lineWidth = 2;
    ctx.strokeRect(1088, cy - 16, 76, 32);
    ctx.fillStyle = '#ffd766';
    ctx.fillText(label, 1126, cy + 1);
  }
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  // Arm: pivot at (1210, 300), brass handle up or down.
  const handleY = s.leverPos === 'up' ? 175 : 425;
  ctx.strokeStyle = '#8a6d1f';
  ctx.lineWidth = 14;
  ctx.beginPath(); ctx.moveTo(1210, 300); ctx.lineTo(1210, handleY); ctx.stroke();
  // Brass handle: a big knob with a bright top.
  ctx.fillStyle = '#c9a227';
  ctx.beginPath(); ctx.arc(1210, handleY, 20, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#ffe9a8';
  ctx.beginPath(); ctx.arc(1204, handleY - 6, 6, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#8a6d1f';
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(1210, handleY, 20, 0, Math.PI * 2); ctx.stroke();
  ctx.fillStyle = '#8a6d1f';
  ctx.beginPath(); ctx.arc(1210, 300, 12, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#c9a227';
  ctx.beginPath(); ctx.arc(1210, 300, 5, 0, Math.PI * 2); ctx.fill();
  if (!s.leverOiled) {
    ctx.fillStyle = '#a02020';
    ctx.beginPath(); ctx.roundRect(1180, 330, 60, 24, 4); ctx.fill();
    ctx.fillStyle = '#fff';
    ctx.font = 'bold 12px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText('JAMMED', 1210, 346);
    ctx.textAlign = 'left';
  }
}

function drawOilCan(ctx, s) {
  if (s.hasOilCan) return;
  ctx.fillStyle = '#c9a227';
  ctx.beginPath(); ctx.roundRect(140, 540, 56, 36, 5); ctx.fill();
  ctx.fillStyle = '#8a6d1f';
  ctx.fillRect(152, 528, 18, 14);
  ctx.strokeStyle = '#c9a227';
  ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(192, 552); ctx.lineTo(212, 532); ctx.stroke();
}

function drawLight(ctx, s, t) {
  const lm = lightmap.getContext('2d');
  lm.clearRect(0, 0, W, H);
  lm.globalCompositeOperation = 'source-over';
  // The cabin stays in shadow; the lamp only pools light where it falls.
  lm.fillStyle = s.lampLit ? 'rgba(5,9,20,0.55)' : 'rgba(5,9,20,0.62)';
  lm.fillRect(0, SCENE_TOP, W, SCENE_BOTTOM - SCENE_TOP);
  lm.globalCompositeOperation = 'destination-out';
  const punch = (x, y, r, a) => {
    const g = lm.createRadialGradient(x, y, 4, x, y, r);
    g.addColorStop(0, `rgba(255,255,255,${a})`);
    g.addColorStop(1, 'rgba(255,255,255,0)');
    lm.fillStyle = g;
    lm.fillRect(x - r, y - r, r * 2, r * 2);
  };
  // Cool moonlight through the window (kept blue, never warmed).
  punch(190, 180, 170, 0.45);
  // Ember glow from the stove.
  punch(390, 480, 110, 0.4);
  if (s.lampLit) {
    // One warm pool on the desk, reaching the lever.
    const fl = 280 + 14 * Math.sin(t / 300);
    punch(1000, 400, fl, 0.95);
    // The lever, at the pool's far edge, gets its own light.
    punch(1210, 300, 120, 0.7);
    // Warm light reaching Marlow's lamp side.
    punch(560, 380, 170, 0.6);
    // The chart hangs in the lamplight, so it stays readable.
    punch(800, 160, 150, 0.5);
  }
  ctx.save();
  ctx.beginPath(); ctx.rect(0, SCENE_TOP, W, SCENE_BOTTOM - SCENE_TOP); ctx.clip();
  ctx.drawImage(lightmap, 0, 0);
  ctx.restore();
}

function drawHotspotHints(ctx, s, t) {
  const pulse = 0.22 + 0.09 * Math.sin(t / 350);
  const outline = (r, a) => {
    ctx.strokeStyle = `rgba(255,215,102,${a})`;
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.roundRect(r.x - 4, r.y - 4, r.w + 8, r.h + 8, 10); ctx.stroke();
  };
  outline(HOTSPOTS.lever, pulse);
  outline(HOTSPOTS.drawer, pulse);
  outline(HOTSPOTS.lamp, pulse);
  if (!s.hasOilCan) outline(HOTSPOTS.oilcan, pulse + 0.08);
  if (s.lampLit && !s.hasKey) outline(HOTSPOTS.key, pulse + 0.08);
  if (s.hover && HOTSPOTS[s.hover]) outline(HOTSPOTS[s.hover], 0.85);
}

function drawTopBar(ctx) {
  ctx.fillStyle = '#0a0f1c';
  ctx.fillRect(0, 0, W, SCENE_TOP);
  ctx.fillStyle = '#c9a227';
  ctx.font = 'bold 22px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText('THE LAST SIGNAL', 20, 24);
  ctx.fillStyle = '#8a7a5a';
  ctx.font = '15px Georgia, serif';
  ctx.textAlign = 'right';
  ctx.fillText("Marlow's Cabin — 11:40 PM", 1260, 24);
  ctx.textAlign = 'left';
  ctx.fillStyle = '#c9a227';
  ctx.fillRect(0, SCENE_TOP - 2, W, 2);
}

function drawDialogueBar(ctx, s) {
  ctx.fillStyle = '#e8d9b0';
  ctx.fillRect(20, 600, 1240, 44);
  ctx.strokeStyle = '#8a6d1f';
  ctx.lineWidth = 2;
  ctx.strokeRect(20, 600, 1240, 44);
  ctx.fillStyle = '#2a1f14';
  ctx.font = (s.speaker === 'marlow' ? 'bold ' : 'italic ') + '19px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  const prefix = s.speaker === 'marlow' ? 'Marlow: ' : '';
  ctx.fillText(prefix + s.dialogue, 36, 623, 1210);
}

function drawHoverLabel(ctx, s) {
  const r = HOTSPOTS[s.hover];
  if (!r) return;
  const label = r.label;
  ctx.font = 'bold 14px Georgia, serif';
  const w = ctx.measureText(label).width + 20;
  const x = Math.min(Math.max(s.mouseX + 14, 8), W - w - 8);
  const y = Math.max(s.mouseY - 34, SCENE_TOP + 4);
  ctx.fillStyle = 'rgba(10,15,28,0.92)';
  ctx.beginPath(); ctx.roundRect(x, y, w, 26, 6); ctx.fill();
  ctx.fillStyle = '#ffd766';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText(label, x + 10, y + 14);
}

function drawEnding(ctx, s, t) {
  ctx.fillStyle = 'rgba(4,8,16,0.72)';
  ctx.fillRect(0, 0, W, H);
  ctx.strokeStyle = '#c9a227';
  ctx.lineWidth = 2;
  ctx.strokeRect(290, 210, 700, 300);
  ctx.fillStyle = '#0a0f1c';
  ctx.fillRect(290, 210, 700, 300);
  ctx.fillStyle = '#c9a227';
  ctx.font = 'bold 44px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('THE LAST SIGNAL', 640, 300);
  ctx.fillStyle = '#e8d9b0';
  ctx.font = 'italic 22px Georgia, serif';
  ctx.fillText('— case closed —', 640, 348);
  ctx.font = '20px Georgia, serif';
  ctx.fillText('The last signal is green. The train is coming home.', 640, 402);
  ctx.fillStyle = '#8a7a5a';
  ctx.font = '16px Georgia, serif';
  ctx.fillText('Click anywhere to play again.', 640, 462);
  ctx.textAlign = 'left';
}
