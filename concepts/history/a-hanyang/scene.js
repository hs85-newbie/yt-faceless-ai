// Concept still A (history sleep channel): Hanyang, a quiet winter night in the 1790s, as a paper pop-up diorama.
// One frame, no film: every piece stands at t = 0. Built on the papercraft skill's harness (render.py copies lib/ and
// harness.js next to this file at build time; nothing of the skill lives in this repo).
/* PAPER SPEC
BRIEF    Joseon Hanyang, winter night, 1790s: tiled hanok with glowing paper-screen doors, a narrow snowy alley, stone
         walls with tile caps, low ondol chimneys by the walls, pines, a hill behind; one small figure with a lantern.
         Still, warm, sleepy; low contrast, soft fall-off, no harsh highlights. No text, no people crowd, no sky.
SUBJECT  a walled compound whose main hall glows through its lattice doors; a man with a paper lantern walks the alley
         to its gate. Read first: the warm doors + the lantern (one warm cluster, right of centre)
STOCK    cardstock, quiet fibre; cooler stock #eef1f6 so the snow stays blue-white, not beige
PALETTE  snow #d2d5de / drift #b3b9cc; alley earth #ada49a; plaster #e9e2d2; timber #5e4232 / #7a5a44; tile #4f555e /
         #6b717b; stone #8f8c88 #a5a19a; clay #a8987f; straw #b49a68; pine #3c5446 / #587060; pine bark #8a4e36;
         persimmon #e0782f (accent); onggi #5a3a2a; lit paper #ffc45a; ink #2a2430; shadow leak #39417e
LIGHT    moon key #c6d2f2 1.7 from upper left (azimuth ~-55, ~45 up), blue fill 0.7, lilac-navy leak; practicals: lit
         doors (emissive 1.1), 5 warm pools (main hall, side hall, thatched house, east house, the lantern)
LENS     fov 26, pitch 46, dist 49, focus between the walker and the gate (band 0.36 keeps the hall sharp); max blur 15; bottom: near wall, pine, drifts blurred
FORMAT   one 1920x1080 PNG (also legible at 320x180)
GROUND   snow on a printed sheet: an earth alley with thin snow and a trail of footprints, swept yard paths, dry
         earth under every eave, printed drift shadows along walls
LAYOUT   alley enters bottom-left, runs right past compound A's wall, turns up at the right edge (leading line);
         A (tiled main hall + side hall, gate, crocks, persimmon, chimney) centre-right; B (thatched house, brushwood
         fence) left; C (east house) right edge; D roofs and the hill layers at the top, cut by the frame
TYPES    folded boxes (walls, bases, gates, chimneys, wall caps), a bent card loaf (the thatch), hanok roofs from flat planes (two slopes, two hips,
         two gable triangles, a ridge card), full crosses (pines, persimmon, bare trees), layered cards (shrubs, drifts,
         jars, woodpile), one facing card (the figure), stacked sails (hills), printed ground
LIFE     sparse falling snow (chimney smoke off in the still: the kit's spiral puffs read as stickers)
BANNED   look.md 12 tells; Japanese/Chinese roof shapes (no steep gables, no hipped pagoda tiers); modern objects
*/
import * as P2 from 'papercraft/lib/paperkit-2d.js';
import { makeCard, crossCard, prismFold, layeredCard, paperMaterial } from 'papercraft/lib/paperkit-3d.js';
import { createLife } from 'papercraft/lib/paper-life.js';
import { createHarness, MOODS } from './harness.js';

const C = {
  snow: '#d2d5de', snowB: '#c7ccd8', snowC: '#dadce4', drift: '#b3b9cc', earth: '#ada49a', dry: '#9c9a92',
  plaster: '#e9e2d2', wood: '#5e4232', woodL: '#7a5a44', tile: '#4f555e', tileL: '#6b717b', tileD: '#3c4149',
  roofSnow: '#e4e6ee', stone: ['#8f8c88', '#a5a19a', '#7f7b77', '#9a948a'], clay: '#a8987f', earthWall: '#c2ab86',
  straw: '#b49a68', strawD: '#8e7548', pine: '#3c5446', pineL: '#587060', bark: '#8a4e36', persimmon: '#e0782f',
  onggi: '#5a3a2a', onggiL: '#7c5038', pane: '#ffc45a', paneOff: '#b29a74', ink: '#2a2430', coat: '#e6e1d6',
  hill: ['#55607c', '#4a5470', '#3f4964'], brush: '#8a7356', brushD: '#5e4a36', log: '#9a7452',
};
const { shade } = P2, D = P2.draw2;
const WINTER = { key: '#c6d2f2', ki: 1.7, dir: [-0.8, 0.95, 0.55], fill: '#7f96c6', fi: 0.72, sky: '#4c5ea6', skyG: '#2a2c44', si: 0.8,
  leak: '#33497a', wrap: 0.4, glow: 1.1, lamp: 4.0,
  post: { exposure: 0.94, contrast: 1.06, tint: [0.99, 0.985, 1.02], saturation: 1.02, haze: '#1d2850', hazeStart: 22, hazeEnd: 62, hazeAmount: 0.7,
    vignette: 0.24, vignetteColor: '#0c1028', shadowTint: '#1a2250', shadowLift: 0.05 } };
const H = createHarness({ autoOpen: false, ground: C.snow, stock: '#eef1f6', mood: 'winter', moods: { ...MOODS, winter: WINTER },
  view: { pitch: 46, dist: 49, target: [0.5, 1.5, -2.5] }, focus: [6.5, 1.6, 0.5], bounds: { x0: -64, x1: 64, z0: -62, z1: 38 },
  lens: { focusBand: 0.36, ramp: 0.3, maxBlur: 15 } });
const THREE = H.THREE;
let rnd = P2.rng(1790);
const between = (a, b) => a + rnd() * (b - a), pick = (a) => a[Math.floor(rnd() * a.length)];
const R = (k) => P2.roughen(k, rnd);

// ---- 1. the plan: alley, compounds, houses ---------------------------------------------------------------------------
const alley = P2.pathLine([[-34, 22], [-20, 11.5], [-10, 6.4], [0, 4.6], [9, 4.6], [16, 3.8], [19.6, -1.5], [20.6, -10], [19.4, -20], [20.4, -34]]);
const A = { x0: -8, x1: 15, z0: -15, z1: 2.0, gate: [10.5, 2.0] };
const HOUSES = [   // x, z, w (bays x 2.4), d, wall height, roof rise, lit bays, kind
  { id: 'main', x: 4.5, z: -7.2, bays: 4, d: 4.6, wallH: 3.0, rise: 2.6, lit: [1, 1, 1, 0], doors: ['door', 'door', 'door', 'win'], seed: 11 },
  { id: 'side', x: -3.8, z: -2.6, bays: 2, d: 3.8, wallH: 2.7, rise: 2.2, lit: [0, 1], doors: ['wall', 'win'], seed: 23 },
  { id: 'east', x: 30, z: -7.5, bays: 4, d: 4.4, wallH: 2.9, rise: 2.5, lit: [0, 1, 0, 0], doors: ['wall', 'door', 'door', 'wall'], seed: 37, yaw: -0.18 },
  { id: 'back1', x: -12, z: -20, bays: 3, d: 4.2, wallH: 2.8, rise: 2.4, lit: [0, 1, 0], doors: ['wall', 'door', 'wall'], seed: 41, yaw: 0.08 },
  { id: 'back2', x: 5, z: -22, bays: 4, d: 4.4, wallH: 2.9, rise: 2.5, lit: [0, 0, 1, 0], doors: ['wall', 'door', 'door', 'wall'], seed: 53 },
  { id: 'back3', x: 30, z: -24, bays: 3, d: 4.2, wallH: 2.8, rise: 2.4, lit: [1, 0, 0], doors: ['win', 'wall', 'wall'], seed: 67, yaw: -0.1 },
];
const THATCH = { x: -14.6, z: -1.5, w: 5.6, d: 3.8, wallH: 2.5, rise: 1.5, yaw: 0.16 };
const BASE_H = 0.6;

// ---- 2. the printed ground ------------------------------------------------------------------------------------------
const rect = (x0, z0, x1, z1) => [[x0, z0], [x1, z0], [x1, z1], [x0, z1]];
H.printGround(({ g, ppu, X, Z, rnd: gr, washes, torn, bandOf, line, drifts }) => {
  washes([C.snow, C.snowB, C.snowC, '#cdd0dc']);
  // dry earth under every eave (snow does not reach it) and the swept yard paths
  for (const h of HOUSES) { const w = h.bays * 2.4; torn(rect(h.x - w / 2 - 1.3, h.z - h.d / 2 - 1.2, h.x + w / 2 + 1.3, h.z + h.d / 2 + 1.6), P2.rgba(C.dry, 0.85), 'rgba(236,238,244,0.6)'); }
  torn(rect(THATCH.x - THATCH.w / 2 - 1.0, THATCH.z - THATCH.d / 2 - 1.0, THATCH.x + THATCH.w / 2 + 1.0, THATCH.z + THATCH.d / 2 + 1.3), P2.rgba(C.dry, 0.8), 'rgba(236,238,244,0.6)');
  const swept = P2.pathLine([[10.5, 2.4], [9.6, 0.2], [7.2, -1.6], [4.5, -2.4]]);
  torn(bandOf(swept.pts, 0.85), P2.rgba('#a6a49b', 0.75), 'rgba(236,238,244,0.6)');
  torn(bandOf(P2.pathLine([[-12.2, 4.4], [-13.4, 2.6], [-14.6, 1.2]]).pts, 0.6), P2.rgba(C.earth, 0.7), 'rgba(236,238,244,0.6)');
  // the alley: packed earth under a thin, broken snow
  torn(bandOf(alley.pts, 2.05), C.earth, 'rgba(236,238,244,0.75)');
  for (let k = 0; k < 1400; k++) {   // snow lying in patches on the earth
    const i = Math.floor(gr() * (alley.pts.length - 1)), [ax, az] = alley.pts[i], o = (gr() - 0.5) * 3.6;
    const [bx, bz] = alley.pts[i + 1], L = Math.hypot(bx - ax, bz - az) || 1, nx = -(bz - az) / L, nz = (bx - ax) / L;
    g.fillStyle = P2.rgba(gr() < 0.7 ? C.snowC : C.snowB, 0.55 + gr() * 0.3);
    g.beginPath(); g.ellipse(X(ax + nx * o), Z(az + nz * o), (0.25 + gr() * 0.5) * ppu, (0.15 + gr() * 0.3) * ppu, gr() * 3, 0, 7); g.fill();
  }
  // printed drift shadows along the walls' north (far) feet, and soft drifts at their near feet
  const walls = [[A.x0, A.z1, A.x1, A.z1], [A.x0, A.z0, A.x1, A.z0], [-6, 8.2, 18, 8.0]];
  for (const [x0, z0, x1, z1] of walls) { line([[x0, z0 - 0.6], [x1, z1 - 0.6]], 0.9, P2.rgba(C.drift, 0.55)); line([[x0, z0 + 0.7], [x1, z1 + 0.7]], 0.7, P2.rgba('#e3e5ec', 0.6)); }
  for (const x of [A.x0, A.x1]) { line([[x + 0.7, A.z1], [x + 0.7, A.z0]], 0.8, P2.rgba(C.drift, 0.5)); line([[x - 0.7, A.z1], [x - 0.7, A.z0]], 0.6, P2.rgba('#e3e5ec', 0.55)); }
  // a trail of footprints up the alley to where the walker is now
  for (let s = 0, i = 0; ; s += 0.62, i++) {
    const p = alongPts(alley.pts, s); if (!p || p.x > 5.0) break;
    const side = i % 2 ? 1 : -1, nx = -p.tz * side * 0.26, nz = p.tx * side * 0.26;
    g.fillStyle = P2.rgba('#8a8496', 0.55); g.beginPath(); g.ellipse(X(p.x + nx), Z(p.z + nz), 0.17 * ppu, 0.09 * ppu, Math.atan2(p.tz, p.tx), 0, 7); g.fill();
  }
  drifts((x, y) => { g.fillStyle = P2.rgba(gr() < 0.6 ? '#e6e8ee' : '#bcc2d2', 0.5); g.beginPath(); g.ellipse(x, y, 4 + gr() * 6, 2 + gr() * 3, gr() * 3, 0, 7); g.fill(); }, { n: 7000 });
});
function alongPts(pts, s) {
  let acc = 0;
  for (let i = 0; i < pts.length - 1; i++) {
    const [ax, az] = pts[i], [bx, bz] = pts[i + 1], L = Math.hypot(bx - ax, bz - az);
    if (acc + L >= s) { const t = (s - acc) / L; return { x: ax + (bx - ax) * t, z: az + (bz - az) * t, tx: (bx - ax) / L, tz: (bz - az) / L }; }
    acc += L;
  }
  return null;
}

// ---- 3. prints ------------------------------------------------------------------------------------------------------
const plaster = (P, col = C.plaster) => { P.gradient(shade(col, 0.05), shade(col, -0.07), 0.3); P.felt(0.35); };
// a paper-screen door or window: a timber frame, the paper (lit: glowing), the lattice (tti-sal: dense uprights with
// three bands of rails), drawn into the glow map in black so the bars stay dark against the light
function screen(P, x0, y0, x1, y1, lit) {
  P.layer((g) => g.fillRect(x0 - 0.12, y0 - 0.12, x1 - x0 + 0.24, y1 - y0 + 0.24), C.woodL, { lip: 0.8 });
  P.layer((g) => g.fillRect(x0, y0, x1 - x0, y1 - y0), lit ? '#f6dca0' : C.paneOff, { lip: 0.3, shadow: 0.7 });
  const bars = (g) => {
    for (let x = x0 + 0.1; x < x1 - 0.05; x += 0.15) g.fillRect(x, y0, 0.035, y1 - y0);
    for (const yc of [y0 + 0.18, (y0 + y1) / 2, y1 - 0.18]) for (let k = -1; k <= 1; k++) g.fillRect(x0, yc + k * 0.09, x1 - x0, 0.03);
    const mid = (x0 + x1) / 2; g.fillRect(mid - 0.05, y0, 0.1, y1 - y0);   // where the two leaves meet
  };
  if (lit) P.glow((g) => { g.fillRect(x0, y0, x1 - x0, y1 - y0); g.fillStyle = '#000'; bars(g); });
  P.draw((g) => { g.fillStyle = P2.rgba(C.wood, 0.9); bars(g); });
}
const frontWall = (h) => (P) => {
  const { box } = P, bw = box.w / h.bays, top = box.y1;
  plaster(P);
  h.doors.forEach((kind, i) => {
    const x0 = box.x0 + i * bw, lit = !!h.lit[i];
    if (kind === 'door') screen(P, x0 + 0.32, 0.32, x0 + bw - 0.32, top - 0.62, lit);
    else if (kind === 'win') { screen(P, x0 + 0.5, top * 0.42, x0 + bw - 0.5, top - 0.68, lit); P.layer((g) => g.fillRect(x0, top * 0.42 - 0.34, bw, 0.18), C.woodL, { lip: 0.7 }); }
    else { P.layer((g) => g.fillRect(x0, top * 0.46, bw, 0.2), C.woodL, { lip: 0.7 }); P.marks('dab', { color: shade(C.plaster, -0.12), alpha: 0.35, size: 0.12, region: { x0, x1: x0 + bw, y0: 0.3, y1: top - 0.5 } }); }
  });
  P.layer((g) => { for (let i = 0; i <= h.bays; i++) g.fillRect(box.x0 + i * bw - 0.17, box.y0 - 1, 0.34, box.h + 2); }, C.wood, { lip: 0.9 });   // posts
  P.layer((g) => { g.fillRect(box.x0 - 1, top - 0.44, box.w + 2, 0.44); g.fillRect(box.x0 - 1, box.y0 - 1, box.w + 2, 1.24); }, C.wood, { lip: 0.8 });   // beam, sill
  P.layer((g) => g.fillRect(box.x0 - 1, top - 0.72, box.w + 2, 0.16), C.woodL, { lip: 0.6, shadow: 0.5 });
  P.innerShade(shade(C.plaster, -0.6), { alpha: 0.3, blurPx: 10 });
};
const sideWall = (lit) => (P) => {
  const { box } = P, top = box.y1, cx = (box.x0 + box.x1) / 2;
  plaster(P);
  P.layer((g) => g.fillRect(box.x0, top * 0.46, box.w, 0.2), C.woodL, { lip: 0.7 });
  if (lit != null) screen(P, cx - 0.55, top * 0.5, cx + 0.55, top - 0.7, lit);
  P.layer((g) => { for (const x of [box.x0, cx, box.x1]) g.fillRect(x - 0.17, box.y0 - 1, 0.34, box.h + 2); g.fillRect(box.x0 - 1, top - 0.44, box.w + 2, 0.44); g.fillRect(box.x0 - 1, box.y0 - 1, box.w + 2, 1.24); }, C.wood, { lip: 0.8 });
  P.innerShade(shade(C.plaster, -0.6), { alpha: 0.32, blurPx: 10 });
};
const stones = (P, base = C.clay, size = 0.42) => {
  P.gradient(shade(base, 0.04), shade(base, -0.08), 0.3); P.felt(0.4);
  const { box, r } = P;
  for (let k = 0; k < 3; k++) P.layer((g) => {
    for (let y = box.y0 + size * 0.5 + k * size * 0.33; y < box.y1; y += size * 1.05) for (let x = box.x0 + (k * 0.37 + (y * 1.3) % 1) * size; x < box.x1 + size; x += size * 1.15 * 3 / 3)
      if (r() < 0.36) { g.beginPath(); g.ellipse(x, y, size * (0.38 + r() * 0.2), size * (0.26 + r() * 0.12), (r() - 0.5) * 0.5, 0, 7); g.fill(); }
  }, C.stone[k], { lip: 0.9, shadow: 0.9 });
  P.innerShade(shade(base, -0.6), { alpha: 0.3, blurPx: 8 });
};
const granite = (P) => {
  const { box } = P;
  P.fill('#7d7a77');
  P.layer((g) => { for (let y = box.y0, row = 0; y < box.y1; y += 0.3, row++) for (let x = box.x0 - (row % 2) * 0.6; x < box.x1; x += 1.2) g.fillRect(x + 0.04, y + 0.03, 1.12, 0.25); }, '#9c9893', { lip: 0.9, shadow: 0.8 });
  P.marks('dot', { color: '#6a6664', alpha: 0.35, size: 0.05 });
};
const slab = (P) => { P.gradient('#a6a39f', '#928f8b', 0.4); P.felt(0.3); P.marks('panel', { color: '#7a7774', alpha: 0.4, size: 0.5 }); P.marks('dab', { color: C.roofSnow, alpha: 0.5, size: 0.08, density: 0.5 }); };
// roof tiles: rows of round cover tiles running down the slope, end discs along the eave, snow lying on the upper part
const tiles = (sagFn, Sh, snowK = 0.55) => (P) => {
  const { box, r } = P;
  P.gradient(shade(C.tile, 0.06), shade(C.tile, -0.08), 0);
  P.felt(0.3);
  P.layer((g) => { for (let x = box.x0 + 0.1; x < box.x1; x += 0.4) g.fillRect(x, box.y0 - 1, 0.19, box.h + 2); }, C.tileL, { lip: 0.8, shadow: 0.9, depth: 0.6 });
  // snow: the upper slope, its lower edge wavy and lower toward the middle (deeper where the roof is flatter)
  const snowY = (x) => box.y0 + (Sh - box.y0) * snowK + 0.25 * Math.sin(x * 2.1 + r() * 0.3) + 0.15 * Math.sin(x * 5.3);
  P.layer((g) => { g.beginPath(); g.moveTo(box.x0 - 1, box.y1 + 1); for (let x = box.x0 - 1; x <= box.x1 + 1; x += 0.2) g.lineTo(x, snowY(x)); g.lineTo(box.x1 + 1, box.y1 + 1); g.closePath(); g.fill(); }, C.roofSnow, { lip: 0.6, shadow: 0.8, rim: 0.5 });
  P.draw((g) => { g.fillStyle = P2.rgba('#aeb4c4', 0.45); for (let x = box.x0 + 0.1; x < box.x1; x += 0.4) { const y0 = snowY(x); g.fillRect(x + 0.05, y0, 0.08, (box.y1 - y0) * 0.6); } });
  P.layer((g) => { for (let x = box.x0 + 0.2; x < box.x1; x += 0.4) { g.beginPath(); g.arc(x, sagFn(x) + 0.14, 0.13, 0, 7); g.fill(); } }, C.tileD, { lip: 0.9, shadow: 0.6 });   // end tiles
  P.innerShade(shade(C.tile, -0.6), { alpha: 0.25, blurPx: 8 });
};
const thatchPrint = (sagFn, Sh) => (P) => {
  const { box, r } = P;
  P.gradient(shade(C.straw, 0.06), shade(C.straw, -0.1), 0); P.felt(0.5);
  P.marks('tick', { color: C.strawD, alpha: 0.55, size: 0.12, angle: 0.1 });
  // a rope net over the straw, then the snow: a thick rounded blanket, straw showing only at the eave
  P.draw((g) => { g.strokeStyle = P2.rgba(C.strawD, 0.6); g.lineWidth = 0.05; for (let x = box.x0; x < box.x1; x += 0.7) { g.beginPath(); g.moveTo(x, box.y0); g.lineTo(x, box.y1); g.stroke(); } });
  const snowY = (x) => sagFn(x) + 0.55 + 0.22 * Math.sin(x * 1.7 + 1) + 0.1 * Math.sin(x * 4.1);
  P.layer((g) => { g.beginPath(); g.moveTo(box.x0 - 1, box.y1 + 1); for (let x = box.x0 - 1; x <= box.x1 + 1; x += 0.2) g.lineTo(x, snowY(x)); g.lineTo(box.x1 + 1, box.y1 + 1); g.closePath(); g.fill(); }, C.roofSnow, { lip: 0.7, shadow: 1, rim: 0.6 });
  P.marks('dab', { color: '#c9cfdc', alpha: 0.4, size: 0.2, region: { x0: box.x0, x1: box.x1, y0: Sh * 0.4, y1: box.y1 } });
  P.innerShade(shade(C.straw, -0.6), { alpha: 0.25, blurPx: 8 });
};
const gableBoards = (P) => {
  const { box } = P, cx = (box.x0 + box.x1) / 2;
  P.gradient(shade(C.woodL, 0.06), shade(C.woodL, -0.1), 0); P.felt(0.3);
  P.layer((g) => { for (let x = box.x0; x < box.x1; x += 0.32) g.fillRect(x, box.y0 - 1, 0.14, box.h + 2); }, shade(C.woodL, 0.12), { lip: 0.5, shadow: 0.6, depth: 0.5 });
  P.layer((g) => { g.beginPath(); g.moveTo(cx, box.h * 0.25); g.lineTo(cx + 0.35, box.h * 0.42); g.lineTo(cx, box.h * 0.6); g.lineTo(cx - 0.35, box.h * 0.42); g.closePath(); g.fill(); }, C.plaster, { lip: 0.8 });
};
const ridgePrint = (P) => {
  const { box } = P;
  P.fill(C.tileD);
  P.layer((g) => { for (let y = 0.08; y < box.h - 0.15; y += 0.14) g.fillRect(box.x0 - 1, y, box.w + 2, 0.07); }, '#5c626c', { lip: 0.6, shadow: 0.6, depth: 0.5 });
  P.layer((g) => g.fillRect(box.x0 - 1, box.h - 0.2, box.w + 2, 0.4), C.roofSnow, { lip: 0.7 });
};

// ---- 4. constructions -----------------------------------------------------------------------------------------------
// a card laid in any plane: local x along u, local y along v, its printed face toward u x v
const _m4 = new THREE.Matrix4();
function inPlane(card, o, u, v) {
  const U = new THREE.Vector3(...u).normalize(), V = new THREE.Vector3(...v).normalize(), N = new THREE.Vector3().crossVectors(U, V);
  const g = new THREE.Group(); g.quaternion.setFromRotationMatrix(_m4.makeBasis(U, V, N)); g.position.set(...o); g.add(card); return g;
}
const sagCurve = (W, sag, n = 18) => Array.from({ length: n + 1 }, (_, i) => { const u = -W / 2 + W * i / n; return [u, -sag * (1 - (2 * u / W) ** 2)]; });
/**
 * A Korean hip-and-gable roof (paljak) from flat cards: front and back slopes whose eave sags in the middle so the
 * corners read upswept, two hip slopes, two small vertical gable triangles, a ridge card with upturned ends.
 * thatch: a plain hipped mound (chogajip). Returns a Group, origin at the wall centre on the ground.
 */
function hanokRoof({ w, d, ye, rise, over = 1.0, overSide = 0.9, sag = 0.75, thatch = false, print, seed = 1 }) {
  const g = new THREE.Group(), W = w + 2 * overSide, D = d + 2 * over, hz = D / 2;
  const hipRun = thatch ? hz * 0.98 : hz * 0.62, Rl = W - 2 * hipRun, dz = hz - hipRun;
  const tan = rise / hz, ym = ye + hipRun * tan, yr = ye + rise, S = Math.hypot(hz, rise), sm = S * hipRun / hz, sh = Math.hypot(hipRun, ym - ye);
  const o = { ...print, seed, back: 'kraft' };
  const fSag = (x) => -sag * (1 - (2 * x / W) ** 2), hSag = (x) => -sag * 0.6 * (1 - (2 * x / D) ** 2);
  const slopePts = [...sagCurve(W, sag), [Rl / 2, sm], [Rl / 2, S], [-Rl / 2, S], [-Rl / 2, sm]];
  const hipPts = [...sagCurve(D, sag * 0.6), [dz, sh], [-dz, sh]];
  const pr = thatch ? thatchPrint : tiles;
  const card = (pts, paint, k) => makeCard(pts, { ...o, seed: seed + k, paint, folds: ['top'] });
  g.add(inPlane(card(slopePts, pr(fSag, S), 1), [0, ye, hz], [1, 0, 0], [0, rise, -hz]));
  g.add(inPlane(card(slopePts, pr(fSag, S), 2), [0, ye, -hz], [-1, 0, 0], [0, rise, hz]));
  g.add(inPlane(card(hipPts, pr(hSag, sh), 3), [W / 2, ye, 0], [0, 0, -1], [-hipRun, ym - ye, 0]));
  g.add(inPlane(card(hipPts, pr(hSag, sh), 4), [-W / 2, ye, 0], [0, 0, 1], [hipRun, ym - ye, 0]));
  if (!thatch) {
    const tri = [[-dz, 0], [dz, 0], [0, yr - ym]];
    g.add(inPlane(makeCard(tri, { ...o, seed: seed + 5, paint: gableBoards, folds: ['bottom'] }), [Rl / 2 - 0.02, ym, 0], [0, 0, -1], [0, 1, 0]));
    g.add(inPlane(makeCard(tri, { ...o, seed: seed + 6, paint: gableBoards, folds: ['bottom'] }), [-Rl / 2 + 0.02, ym, 0], [0, 0, 1], [0, 1, 0]));
    const L = Rl + 0.5, rp = [[-L / 2, 0], [L / 2, 0], [L / 2 + 0.05, 0.5], [L / 2 + 0.35, 0.95], [L / 2 - 0.2, 0.62], [-L / 2 + 0.2, 0.62], [-L / 2 - 0.35, 0.95], [-L / 2 - 0.05, 0.5]];
    g.add(inPlane(makeCard(rp, { ...o, seed: seed + 7, paint: ridgePrint, folds: [] }), [0, yr - 0.3, 0.02], [1, 0, 0], [0, 1, 0]));
  }
  return g;
}
const box = (w, d, h, paints, print, seed) => prismFold([[-w / 2, 0], [w / 2, 0], [w / 2, -d], [-w / 2, -d]], { h, roof: 'flat', center: true, paper: H.paper, seed, print, paints });
function hanok(h) {
  const w = h.bays * 2.4, g = new THREE.Group(), pr = H.cardOpts(h.x, h.z), lit = h.lit.some(Boolean);
  g.add(box(w + 1.4, h.d + 1.4, BASE_H, { wall: granite, roof: slab }, pr, h.seed));
  const walls = box(w, h.d, h.wallH, { wall: [frontWall(h), sideWall(h.bays > 2 ? !!h.lit[h.bays - 1] : null), sideWall(null), sideWall(null)], roof: (P) => P.fill(C.wood) }, pr, h.seed + 50);
  walls.position.y = BASE_H; g.add(walls);
  const roof = hanokRoof({ w, d: h.d, ye: BASE_H + h.wallH, rise: h.rise, print: pr, seed: h.seed + 100 }); g.add(roof);
  // stepping stone at the middle of the front
  const step = box(1.6, 0.8, 0.3, { wall: granite, roof: slab }, pr, h.seed + 200); step.position.set(-w / 2 + 2.4 * 1.5, 0, h.d / 2 + 1.05); g.add(step);
  const hd = H.popup(null, null, { node: g, height: BASE_H + h.wallH + h.rise, x: h.x, z: h.z, yaw: h.yaw ?? 0, level: true });
  if (lit) H.glowing(hd.group);
  return hd;
}
// chogajip roof: one bent sheet of card, a low soft loaf (superellipse plan, steep thick eave rolling into a flat
// top), printed with a straw band at the eave under a blanket of snow. Slices or flat hips read as ribs or a tent.
function thatchLoaf({ w, d, ye, rise, over = 0.85, print }) {
  const W = w + 2 * over, hz = d / 2 + over, drop = 0.5, Hh = rise + drop, y0 = ye - drop, NU = 64, NV = 16;
  const tex = P2.printCard(P2.shape.rect(16, 4), { pxPerUnit: 64, seed: 330, paint: (P) => {
    const { box: b, r } = P;
    P.gradient(shade(C.straw, 0.05), shade(C.straw, -0.12), 0); P.felt(0.5);
    P.layer((g2) => { for (let x = b.x0; x < b.x1; x += 0.12) g2.fillRect(x, -1, 0.06, 1.55 + r() * 0.15); }, C.strawD, { lip: 0.5, shadow: 0.5, depth: 0.5 });   // cut straw ends
    P.layer((g2) => g2.fillRect(b.x0 - 1, -1, b.w + 2, 1.12), shade(C.strawD, -0.25), { lip: 0.3, shadow: 0 });   // the eave's shadowed underside
    P.layer((g2) => { g2.beginPath(); g2.moveTo(b.x0 - 1, b.y1 + 1); for (let x = b.x0 - 1; x <= b.x1 + 1; x += 0.1) g2.lineTo(x, 1.5 + 0.14 * Math.sin(x * 4.4) + 0.07 * Math.sin(x * 11.3)); g2.lineTo(b.x1 + 1, b.y1 + 1); g2.closePath(); g2.fill(); }, C.roofSnow, { lip: 0.7, shadow: 1, rim: 0.5 });
    P.marks('dab', { color: '#c9cfdc', alpha: 0.35, size: 0.18, units: true, region: { x0: b.x0, x1: b.x1, y0: 2.0, y1: b.y1 } });
  } });
  const t = new THREE.CanvasTexture(tex.canvas); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  const pos = [], uv = [], idx = [], sp = (c, e) => Math.sign(c) * Math.abs(c) ** e;
  for (let j = 0; j <= NV; j++) {
    const v = j / NV, rr = Math.cos(v * Math.PI / 2) ** 0.85, y = y0 + Hh * Math.sin(v * Math.PI / 2) ** 0.75;
    for (let i = 0; i <= NU; i++) { const a = i / NU * Math.PI * 2; pos.push(sp(Math.cos(a), 0.45) * W / 2 * rr, y, sp(Math.sin(a), 0.45) * hz * rr); uv.push(i / NU, v); }
  }
  for (let j = 0; j < NV; j++) for (let i = 0; i < NU; i++) { const k = j * (NU + 1) + i; idx.push(k, k + NU + 1, k + 1, k + 1, k + NU + 1, k + NU + 2); }
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); geo.setIndex(idx); geo.computeVertexNormals();
  const m = new THREE.Mesh(geo, paperMaterial({ map: t, normalMap: H.paper.normalMap, normalScale: 0.5, side: THREE.DoubleSide }));
  m.castShadow = m.receiveShadow = true; void print;
  const g = new THREE.Group(); g.add(m); return g;
}
function thatched(t) {
  const g = new THREE.Group(), pr = H.cardOpts(t.x, t.z);
  const tw = { bays: 3, lit: [0, 1, 0], doors: ['wall', 'door', 'win'] };
  const earthFront = (P) => { frontWall(tw)(P); P.layer((g2) => g2.fillRect(P.box.x0 - 1, 1.1, 0.0, 0.0), C.earthWall); };
  g.add(box(t.w + 0.9, t.d + 0.9, 0.4, { wall: (P) => stones(P, '#8a8478', 0.3), roof: slab }, pr, 301));
  const walls = box(t.w, t.d, t.wallH, { wall: [earthFront, (P) => stones(P, C.earthWall, 0.5), (P) => stones(P, C.earthWall, 0.5), (P) => stones(P, C.earthWall, 0.5)], roof: (P) => P.fill(C.wood) }, pr, 302);
  walls.position.y = 0.4; g.add(walls);
  g.add(thatchLoaf({ w: t.w, d: t.d, ye: 0.4 + t.wallH, rise: t.rise, print: pr }));
  const hd = H.popup(null, null, { node: g, height: 0.4 + t.wallH + t.rise, x: t.x, z: t.z, yaw: t.yaw, level: true });
  H.glowing(hd.group);
  return hd;
}
// a stone-and-clay wall with a tile cap, along a segment
const capPrint = { wall: (P) => { P.fill(C.tileD); P.layer((g) => { for (let x = P.box.x0 + 0.15; x < P.box.x1; x += 0.36) { g.beginPath(); g.arc(x, 0.12, 0.11, 0, 7); g.fill(); } }, C.tileL, { lip: 0.8 }); },
  roof: (P) => { P.fill(C.roofSnow); P.felt(0.3); P.draw((g) => { g.fillStyle = P2.rgba('#a7aebd', 0.5); for (let x = P.box.x0; x < P.box.x1; x += 0.36) g.fillRect(x, P.box.y0, 0.07, P.box.h); }); } };
function wall(ax, az, bx, bz, { h = 1.6, t = 0.5, seed = 1 } = {}) {
  const L = Math.hypot(bx - ax, bz - az), cx = (ax + bx) / 2, cz = (az + bz) / 2, yaw = Math.atan2(-(bz - az), bx - ax), pr = H.cardOpts(cx, cz);
  const g = new THREE.Group();
  g.add(box(L, t, h, { wall: (P) => stones(P), roof: (P) => P.fill(C.clay) }, pr, seed));
  const cap = box(L + 0.3, t + 0.55, 0.32, capPrint, pr, seed + 9); cap.position.y = h; g.add(cap);
  return H.popup(null, null, { node: g, height: h + 0.3, x: cx, z: cz, yaw, level: true });
}
function gate(x, z) {
  const g = new THREE.Group(), pr = H.cardOpts(x, z), w = 2.8, d = 1.0, hh = 2.6;
  const leaves = (P) => {
    const { box: b } = P, cx = (b.x0 + b.x1) / 2;
    P.fill(C.wood);
    P.layer((g2) => { g2.fillRect(b.x0 + 0.32, 0.1, cx - b.x0 - 0.36, hh - 0.6); g2.fillRect(cx + 0.04, 0.1, b.x1 - cx - 0.36, hh - 0.6); }, '#6e4c37', { lip: 0.8 });
    P.layer((g2) => { for (const y of [0.5, 1.2, 1.9]) g2.fillRect(b.x0 + 0.32, y, b.w - 0.64, 0.12); }, '#57392a', { lip: 0.6, shadow: 0.6 });
    P.marks('rivet', { color: '#2c2a2e', alpha: 0.7, size: 0.18, region: { x0: b.x0 + 0.4, x1: b.x1 - 0.4, y0: 0.45, y1: 2.0 } });
    P.layer((g2) => g2.fillRect(cx - 0.04, 0.1, 0.08, hh - 0.6), C.pane, { lip: 0, shadow: 0 });   // light through the gap
    P.glow((g2) => g2.fillRect(cx - 0.04, 0.1, 0.08, hh - 0.6));
  };
  g.add(box(w, d, hh, { wall: [leaves, (P) => stones(P), leaves, (P) => stones(P)], roof: (P) => P.fill(C.wood) }, pr, 401));
  g.add(hanokRoof({ w, d, ye: hh, rise: 1.0, over: 0.45, overSide: 0.45, sag: 0.16, print: pr, seed: 410 }));
  const hd = H.popup(null, null, { node: g, height: hh + 1, x, z, yaw: 0, level: true }); H.glowing(hd.group); return hd;
}
function chimney(x, z, seed) {
  const g = new THREE.Group(), pr = H.cardOpts(x, z);
  g.add(box(0.8, 0.8, 1.7, { wall: (P) => stones(P, C.clay, 0.3), roof: (P) => P.fill('#2e2a2c') }, pr, seed));
  const cap = box(1.1, 1.1, 0.22, capPrint, pr, seed + 3); cap.position.y = 1.95; g.add(cap);
  for (const [px, pz] of [[-0.4, -0.4], [0.4, -0.4], [-0.4, 0.4], [0.4, 0.4]]) { const leg = box(0.12, 0.12, 0.25, { wall: (P) => P.fill(C.clay), roof: (P) => P.fill(C.clay) }, pr, seed + 7); leg.position.set(px, 1.7, pz); g.add(leg); }
  H.popup(null, null, { node: g, height: 2.2, x, z, yaw: 0.1, level: true });
  return { x, y: 2.1, z };
}
// trees: Korean red pine (crossed, flat crown pads with snow), persimmon (bare, orange fruit left for the magpies), bare
const pinePiece = (h = 7, lean = 0.6) => {
  const tx = lean * h * 0.16;
  // flat, wide, umbrella-like crown pads (Korean red pine), the top one smallest, a low bough to one side
  const pads = [[tx * 0.7 - 0.4, h * 0.62, h * 0.34, h * 0.085], [tx + 0.6, h * 0.84, h * 0.25, h * 0.08], [tx * 0.4 - h * 0.21, h * 0.46, h * 0.15, h * 0.065]];
  const trunk = (g) => { P2.fillLimb(g, 0, 0, tx * 0.1, h * 0.45, tx, h * 0.88, 0.6, 0.24); P2.fillLimb(g, tx * 0.4, h * 0.44, tx * 0.2 - h * 0.1, h * 0.47, tx * 0.4 - h * 0.2, h * 0.47, 0.24, 0.12); };
  const padAt = (g, [x, y, rx, ry], k = 1) => { const n = 9; for (let i = 0; i < n; i++) { const t = i / (n - 1) * 2 - 1, rr = ry * (1.25 - 0.45 * t * t) * (0.85 + 0.3 * Math.abs(Math.sin(i * 2.7 + x))) * k; g.beginPath(); g.arc(x + t * rx * 0.86, y + rr * 0.35 * (1 - t * t), rr, 0, 7); g.fill(); } g.beginPath(); g.ellipse(x, y, rx * k, ry * 0.7 * k, 0, 0, 7); g.fill(); };
  const pts = P2.fromDrawing((g) => { trunk(g); for (const p of pads) padAt(g, p); }, { w: h * 1.05, h: h * 1.1, name: 'pine' });
  const paint = (P) => {
    P.fill(C.bark);
    P.layer((g) => trunk(g), C.bark, { lip: 0.8 });
    P.marks('scale', { color: shade(C.bark, -0.25), alpha: 0.4, size: 0.04, region: { x0: -1, x1: 1 + tx, y0: 0, y1: h * 0.6 } });
    P.layer((g) => { for (const p of pads) padAt(g, p); }, C.pine, { lip: 0.6, shadow: 1 });
    P.layer((g) => { for (const [x, y, rx, ry] of pads) padAt(g, [x - rx * 0.05, y + ry * 0.2, rx * 0.8, ry * 0.65]); }, C.pineL, { lip: 0.8, shadow: 0.8 });
    P.marks('tick', { color: shade(C.pineL, 0.25), alpha: 0.5, size: 0.05, angle: -0.5, region: { x0: P.box.x0, x1: P.box.x1, y0: h * 0.4, y1: P.box.y1 } });
    P.layer((g) => { for (const [x, y, rx, ry] of pads) padAt(g, [x, y + ry * 0.75, rx * 0.92, ry * 0.42]); }, C.roofSnow, { lip: 0.8, shadow: 0.7, rim: 0.4 });
    P.innerShade(shade(C.pine, -0.6), { alpha: 0.3, blurPx: 8 });
  };
  return [pts, paint];
};
// a bare tree as one camera-facing card: a trunk that forks two or three ways, four times, limbs tapering, twigs
// bending up; fruit (persimmons left on the tips) only on the outer limbs
const barePiece = (h = 6, fruit = false, seed = 3) => {
  const r = P2.rng(seed), L = [], tips = [];
  const grow = (x, y, ang, len, w, depth) => {
    const x1 = x + Math.sin(ang) * len, y1 = y + Math.cos(ang) * len, bend = (r() - 0.5) * len * 0.25;
    const w1 = Math.max(0.12, w * 0.68);
    L.push([x, y, (x + x1) / 2 + bend, (y + y1) / 2, x1, y1, w, w1]);
    if (depth === 0) { tips.push([x1, y1]); return; }
    const n = depth > 2 ? 2 : r() < 0.5 ? 3 : 2;
    for (let i = 0; i < n; i++) {
      const spread = (n === 2 ? (i ? 1 : -1) * (0.55 + r() * 0.25) : (i - 1) * 0.75) * (depth > 3 ? 0.8 : 1);
      grow(x1, y1, ang * 0.8 + spread + (r() - 0.5) * 0.15, len * (0.7 + r() * 0.14), w1, depth - 1);
    }
  };
  grow(0, 0, (r() - 0.5) * 0.12, h * 0.34, h * 0.085, 4);
  const fr = fruit ? tips.filter(() => r() < 0.55).map(([x, y]) => [x + (r() - 0.5) * 0.3, y - 0.15 - r() * 0.3]) : [];
  const limbs = (g) => { for (const b of L) P2.fillLimb(g, ...b); };
  const pts = P2.fromDrawing((g) => { limbs(g); for (const [x, y] of fr) { g.beginPath(); g.arc(x, y, 0.24, 0, 7); g.fill(); } }, { w: h * 1.8, h: h * 1.3, res: 200, simplify: 0.4, name: 'bare' });
  const paint = (P) => {
    P.fill('#4a3c36');
    P.layer(limbs, '#56473f', { lip: 0.8 });
    P.layer((g) => { for (const [x0, y0, cx, cy, x1, y1, w0, w1] of L) if (Math.abs(x1 - x0) > Math.abs(y1 - y0) * 0.5) P2.fillLimb(g, x0, y0 + w0 * 0.3, cx, cy + w0 * 0.3, x1, y1 + w1 * 0.3, w0 * 0.4, w1 * 0.35); }, C.roofSnow, { lip: 0.6, shadow: 0.5 });   // snow on the flatter limbs
    if (fruit) { P.layer((g) => { for (const [x, y] of fr) { g.beginPath(); g.arc(x, y, 0.24, 0, 7); g.fill(); } }, C.persimmon, { lip: 1, shadow: 0.8 });
      P.layer((g) => { for (const [x, y] of fr) g.fillRect(x - 0.1, y + 0.15, 0.2, 0.08); }, '#3e3a2a', { lip: 0.3 }); }
    P.innerShade('#2a2026', { alpha: 0.3, blurPx: 6 });
  };
  return [pts, paint];
};
const pine = (x, z, h, s = 1, lean = between(-0.8, 0.8)) => H.popup(...pinePiece(h, lean), { x, z, cross: true, scale: s });
const bare = (x, z, h, fruit, s = 1) => H.popup(...barePiece(h, fruit, Math.floor(x * 7 + z * 13)), { x, z, scale: s });
function shrub(x, z, s = 1) {
  const w = between(2.0, 3.0), col = pick(['#4a5c52', '#56665a', '#46544e']);
  const paint = (c, snow) => (P) => { const { box: b, r } = P; P.gradient(shade(c, 0.06), shade(c, -0.12), 0.3); P.felt(0.4);
    P.layer((g) => { for (let i = 0; i < 8; i++) { g.beginPath(); g.ellipse(b.x0 + r() * b.w, b.y0 + r() * b.h * 0.8, b.w * 0.12, b.w * 0.08, r() * 3, 0, 7); g.fill(); } }, shade(c, 0.14), { lip: 0.9 });
    if (snow) P.layer((g) => { g.beginPath(); g.ellipse(0, b.y1 * 0.92, b.w * 0.44, b.h * 0.3, 0, 0, 7); g.fill(); }, C.roofSnow, { lip: 0.8, rim: 0.4 });
    P.innerShade(shade(c, -0.6), { alpha: 0.35, blurPx: 8 }); };
  const node = layeredCard([{ pts: R(P2.shape.mound(rnd, { w, h: w * 0.55, lobes: 6, depth: 0.2 })), paint: paint(shade(col, -0.1), false) },
    { pts: R(P2.shape.mound(rnd, { w: w * 0.78, h: w * 0.42, lobes: 5, depth: 0.15 })), paint: paint(col, true), z: 0.35 }], H.cardOpts(x, z, s));
  return H.popup(null, null, { node, height: w * 0.55, x, z, yaw: Math.atan2(H.camera.position.x - x, H.camera.position.z - z) + between(-0.2, 0.2), scale: s });
}
function driftSails(x, z, w = 5, s = 1) {   // nested snow drifts: 3 sails stepped in value, the back one tallest
  const cols = ['#c3c9d8', '#d0d4e0', '#dfe1e9'];
  const layers = cols.map((c, i) => ({ pts: P2.shape.mound(rnd, { w: w * (1 - i * 0.18), h: w * (0.26 - i * 0.05), lobes: 3, depth: 0.12 }),
    paint: (P) => { P.gradient(shade(c, 0.05), shade(c, -0.06), 0.2); P.felt(0.3); P.marks('dab', { color: shade(c, -0.1), alpha: 0.3, size: 0.12, density: 0.4 }); }, d: i * 0.5, dx: (i - 1) * w * 0.12 }));
  return H.stack(x, z, layers, { scale: s });
}
const jarsPiece = (n, big) => P2.drawnPiece((g, ink) => {
  g.fillStyle = ink('#8e8b86'); D.rect(g, -n * 0.62, 0, n * 1.24, 0.28, 0.05);
  for (let i = 0; i < n; i++) {
    const x = -n * 0.62 + 0.62 + i * 1.24 + (i % 2) * 0.08, s = big ? 1 - (i % 2) * 0.18 : 0.7 + (i % 3) * 0.08;
    g.fillStyle = ink(C.onggi); D.ell(g, x, 0.28 + 0.62 * s, 0.56 * s, 0.62 * s); D.rect(g, x - 0.3 * s, 0.28, 0.6 * s, 0.3, 0.05);
    g.fillStyle = ink(C.onggiL); D.ell(g, x - 0.14 * s, 0.28 + 0.8 * s, 0.22 * s, 0.24 * s);
    g.fillStyle = ink('#4a2e22'); D.rect(g, x - 0.34 * s, 0.28 + 1.16 * s, 0.68 * s, 0.14 * s, 0.05);
    g.fillStyle = ink(C.roofSnow); D.ell(g, x, 0.28 + 1.34 * s, 0.4 * s, 0.12 * s);
  }
}, { w: n * 1.4, h: 2.0, name: 'jars' });
const woodpilePiece = () => P2.drawnPiece((g, ink) => {
  g.fillStyle = ink('#6e5440'); D.rect(g, -1.4, 0, 2.8, 1.5, 0.1);
  for (let row = 0; row < 3; row++) for (let i = 0; i < 6 - row; i++) { g.fillStyle = ink(i % 2 ? C.log : shade(C.log, 0.08)); D.ell(g, -1.15 + row * 0.22 + i * 0.46, 0.25 + row * 0.44, 0.22, 0.2); }
  g.fillStyle = ink(C.roofSnow); D.ell(g, 0, 1.45, 1.35, 0.22);
}, { w: 3.0, h: 1.8, name: 'woodpile' });
const brushFence = (L) => [P2.fromDrawing((g) => { D.rect(g, -L / 2, 0, L, 0.6); for (let x = -L / 2; x < L / 2; x += 0.16) D.rect(g, x, 0, 0.2, 1.3 + 0.07 * Math.sin(x * 9.1) + 0.05 * Math.sin(x * 23.3)); }, { w: L + 0.4, h: 1.6, res: 40, name: 'brush' }),
  (P) => { const { box: b } = P; P.gradient(shade(C.brush, 0.06), shade(C.brush, -0.1), 0); P.marks('stripe', { color: C.brushD, alpha: 0.35, size: 0.01, angle: 1.57 });
    P.draw((g) => { g.fillStyle = P2.rgba(C.brushD, 0.7); for (let x = b.x0; x < b.x1; x += 0.16) g.fillRect(x, 0, 0.03, b.h); });
    P.layer((g) => { g.fillRect(b.x0 - 1, 0.35, b.w + 2, 0.14); g.fillRect(b.x0 - 1, 0.95, b.w + 2, 0.14); }, C.brushD, { lip: 0.6 });
    P.marks('dab', { color: C.roofSnow, alpha: 0.7, size: 0.06, region: { x0: b.x0, x1: b.x1, y0: 1.05, y1: b.y1 } }); P.innerShade('#3a2a1a', { alpha: 0.3, blurPx: 6 }); }];
function fence(ax, az, bx, bz) {
  const L = Math.hypot(bx - ax, bz - az), [pts, paint] = brushFence(L);
  const f = makeCard(pts, { ...H.cardOpts((ax + bx) / 2, (az + bz) / 2), paint, back: 'mirror' });
  return H.popup(null, null, { node: f, height: 1.5, x: (ax + bx) / 2, z: (az + bz) / 2, yaw: Math.atan2(-(bz - az), bx - ax) });
}
// the walker: a man in a white overcoat (durumagi) and a black horsehair hat (gat), a paper lantern on a short pole
const LANTERN = [1.0, 1.5];
function walker(x, z, s) {
  const [pts, paint0] = P2.drawnPiece((g, ink) => {
    g.fillStyle = ink('#3a3434'); D.rect(g, -0.42, 0, 0.36, 0.14, 0.06); D.rect(g, 0.12, 0, 0.36, 0.14, 0.06);   // shoes
    g.fillStyle = ink('#d9d4c8'); D.poly(g, [[-0.3, 0.12], [-0.06, 0.12], [-0.02, 0.6], [-0.3, 0.6]]); D.poly(g, [[0.12, 0.12], [0.38, 0.12], [0.2, 0.6], [-0.02, 0.6]]);   // trousers, leggings
    g.fillStyle = ink(C.coat); D.poly(g, [[-0.62, 0.42], [0.5, 0.42], [0.3, 2.1], [-0.36, 2.1]]);   // the overcoat, flaring
    g.fillStyle = ink('#8a97b0'); D.rect(g, -0.4, 1.42, 0.78, 0.12, 0.04);   // sash
    g.fillStyle = ink(shade(C.coat, -0.08)); D.poly(g, [[0.12, 1.98], [0.32, 1.95], [0.9, 1.42], [0.82, 1.3]]);   // arm forward
    g.fillStyle = ink('#e3c6a3'); D.ell(g, 0.0, 2.36, 0.22, 0.26);   // head
    g.fillStyle = ink('#26242a'); D.ell(g, -0.02, 2.62, 0.52, 0.08); D.rect(g, -0.22, 2.62, 0.42, 0.42, 0.08);   // gat: brim, crown
    g.fillStyle = ink('#6b4a36'); D.rect(g, 0.86, 1.82, 0.08, 0.3); D.rect(g, 0.86, 1.4, 0.08, 0.5);   // pole
    g.fillStyle = ink('#9c3b2e'); D.rect(g, LANTERN[0] - 0.3, LANTERN[1] - 0.44, 0.6, 0.12, 0.03); D.rect(g, LANTERN[0] - 0.3, LANTERN[1] + 0.32, 0.6, 0.12, 0.03);
    g.fillStyle = ink('#f7dc9a'); D.rect(g, LANTERN[0] - 0.28, LANTERN[1] - 0.33, 0.56, 0.66, 0.16);   // the lantern's paper
  }, { w: 2.8, h: 3.3, name: 'walker' });
  const paint = (P) => { paint0(P); P.glow((g) => { g.fillRect(LANTERN[0] - 0.26, LANTERN[1] - 0.3, 0.52, 0.6); }); };
  const card = makeCard(pts, { ...H.cardOpts(x, z, s), paint, back: 'mirror' }), node = new THREE.Group(); node.add(card);
  // the gat's wide brim as a flat black disc at hat height: it reads from above, where the side card shows only a line
  const brim = makeCard(P2.shape.ngon(20, 0.52), { ...H.cardOpts(x, z, s), back: 'kraft', paint: (P) => { P.fill('#24222a'); P.layer((g) => { g.beginPath(); g.arc(0, 0, 0.4, 0, 7); g.fill(); }, '#34323c', { lip: 0.6, shadow: 0.4 }); P.layer((g) => { g.beginPath(); g.arc(0, 0, 0.2, 0, 7); g.fill(); }, '#1c1a20', { lip: 0.8 }); } });
  brim.rotation.x = -Math.PI / 2; brim.position.set(-0.02, 2.66, 0.02); node.add(brim);
  const hd = H.popup(null, null, { node, height: 3, x, z, yaw: Math.atan2(H.camera.position.x - x, H.camera.position.z - z) * 0.6, scale: s });
  H.glowing(hd.group); return hd;
}
function hills() {   // three nested sails behind the town: the near one lowest and lightest, cut by the top of the frame
  HILL.forEach(([z, hgt, col, ph], i) => {
    const W = 120, pts = [[-W / 2, 0], ...Array.from({ length: 61 }, (_, k) => { const x = -W / 2 + W * k / 60; return [x, hgt * (0.7 + 0.22 * Math.sin(x * 0.09 + ph) + 0.1 * Math.sin(x * 0.23 + ph * 2))]; }), [W / 2, 0]];
    const paint = (P) => { const { box: b } = P; P.gradient(shade(col, 0.06), shade(col, -0.08), 0); P.felt(0.3);
      P.layer((g) => { for (let k = 0; k < 40; k++) { const x = b.x0 + P.r() * b.w, y = b.h * (0.25 + P.r() * 0.45); g.beginPath(); g.moveTo(x - 0.9, y); g.lineTo(x, y + 2.2); g.lineTo(x + 0.9, y); g.closePath(); g.fill(); } }, shade(C.pine, -0.1), { lip: 0.5 });
      P.marks('dab', { color: '#c9cfdc', alpha: 0.45, size: 0.6, units: true, density: 0.6 }); };
    H.popup(pts, paint, { x: 0, z, yaw: 0, res: 0.6, effects: 0 });
    void i;
  });
}
const HILL = [[-30, 9, C.hill[2], 0.4], [-27, 6.5, C.hill[1], 2.1], [-24.5, 4.2, C.hill[0], 4.3]];

// ---- 5. the town ----------------------------------------------------------------------------------------------------
for (const h of HOUSES) hanok(h);
thatched(THATCH);
// compound A: stone walls, the gate on the alley, the crock terrace, a persimmon, a woodpile, the chimney by the wall
let ws = 500;
wall(A.x0, A.z1, A.gate[0] - 1.45, A.z1, { seed: ws++ });
wall(A.gate[0] + 1.45, A.z1, A.x1, A.z1, { seed: ws += 20 });
wall(A.x0, A.z1, A.x0, A.z0, { seed: ws += 20 });
wall(A.x1, A.z1, A.x1, A.z0, { seed: ws += 20 });
wall(A.x0, A.z0, A.x1, A.z0, { seed: ws += 20 });
gate(A.gate[0], A.z1);
// compound C's corner and D's walls (far, blurred), the near side of the alley
wall(23.5, 0.5, 23.5, -16, { seed: ws += 20 }); wall(23.5, 0.5, 40, 0.5, { seed: ws += 20 });
wall(-22, -15.5, 16, -15.5, { seed: ws += 20, h: 1.5 });
wall(-4, 8.3, 17.5, 8.0, { seed: ws += 20 });
fence(-27, 9.4, -9.9, 3.6); fence(-9.9, 3.6, -9.2, -13);
const smoke = [chimney(13.9, -9.5, 600), chimney(-10.6, -6.2, 620), chimney(36.5, -10.5, 640), chimney(-4.5, -18.4, 660)];
H.popup(...jarsPiece(4, true), { x: 11.6, z: -2.6, yaw: -0.1 });
H.popup(...jarsPiece(3, false), { x: 12.0, z: -1.2, yaw: -0.05, scale: 0.9 });
H.popup(...woodpilePiece(), { x: -7.0, z: -4.8, scale: 0.9 });
H.popup(...woodpilePiece(), { x: -19.6, z: -2.2, scale: 0.85 });
bare(12.8, -12, 7.5, true);
pine(-6.6, -11.6, 9.5, 1, 0.7);
pine(17.8, -13.5, 8.5, 1, -0.5);
pine(-24.5, -9, 9, 1, 0.4);
bare(-17.5, -9.5, 6.5, false);
bare(26.5, -2.5, 6, true, 0.95);
pine(14.5, 10.5, 9, 1.25, -0.6);    // near: big, blurred, over the bottom edge
shrub(-10.5, 12.2, 1.5); shrub(-8.4, 13.2, 1.3);
// shrubs and drifts in groups along the walls and the alley
for (const [x, z, s] of [[-6.6, 0.6, 0.8], [13.6, 0.4, 0.75], [-9.6, 1.2, 0.9], [16.4, 1.5, 0.8], [22.2, 1.6, 0.8], [-1, 9.6, 1.1], [8.5, 9.8, 1.2], [-13.5, 9.2, 1.1], [-25, 2.6, 0.9], [-12.6, -11.5, 0.9], [24.6, -14, 0.9], [-18.6, 2.2, 0.7], [0.5, -0.6, 0.7]]) shrub(x, z, s);
for (const [x, z, w, s] of [[3.5, 10.6, 6, 1.2], [-5.5, 10.4, 5, 1.1], [18.5, 10.8, 5, 1.2], [-20, 4.6, 4.5, 1], [26, -0.8, 4, 0.9], [-26, -6, 5, 1]]) driftSails(x, z, w, s);
hills();
walker(4.6, 4.75, 1.2);
// warm practicals: the lit doors' pools and the lantern
H.lamp(4.5, 2.4, -3.6, 0.2, 8); H.lamp(-3.8, 2.1, -0.2, 0.3, 7); H.lamp(THATCH.x, 1.8, THATCH.z + 2.6, 0.3, 7);
H.lamp(30, 2.2, -4.4, 0.25, 7); H.lamp(4.6 + LANTERN[0] * 1.2, LANTERN[1] * 1.2, 5.1, 0.7, 7);

// ---- 6. life: chimney smoke, a few falling flakes ---------------------------------------------------------------------
const life = createLife({ scene: H.scene, camera: H.camera, heroHeight: H.heroHeight, seed: 17, wind: [0.6, -0.4] });
void smoke; void (() => life.puffs({ at: smoke.map((p) => [p.x, p.y, p.z]), perEmitter: 3, life: 6, rise: 0.22, drift: 0.12, size: [0.12, 0.3], colors: ['#cdd1dc', '#bfc4d2'], day: 1, night: 1 }));   // smoke off: the spiral discs read as stickers in a still
life.fallers({ count: 36, colors: ['#eef0f6', '#dfe3ec'], cut: 'flake', size: [0.1, 0.16], fall: [0.25, 0.4], sway: 0.4, day: 1, night: 1 });
life.setNight(1);

const standAll = () => { for (const h of H.hinges) h.reset(1); };
H.onRestart(standAll);
H.onRestart(() => life.reset(H.target));
H.onStep((t, dt) => life.update(dt, H.target));
H.start();
standAll(); life.reset(H.target);
