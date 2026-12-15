// 008 opener (8 s, 16:9): an ordinary eastern-US suburb at dusk; behind it a windowless data center folds up, and
// a run of transmission towers rises from the street's poles toward it. Built on the papercraft skill's harness.
// WHY one file: scripts/papercraft_clip.py copies this folder next to the skill's lib/ and harness.js at build time.
/* PAPER SPEC
BRIEF    suburb (folded-box gable houses, lit windows, porches, crossed street trees, fences, parked cars, mailboxes,
         wooden poles with sagging wires), dusk; no text, numbers, logos, signs; no sky. 0-1.5 s town standing,
         ~2.0 s data center rises, 3-5 s towers rise in sequence toward it, 5-8 s calm end frame.
SUBJECT  warm lived-in town in focus (front), one cold grey-blue box much bigger than any house behind it (top third)
STOCK    cardstock, quiet fibre; DC on the same stock, printed ribbed metal
PALETTE  ground #c9c7ae / lawn #b4b98f; houses cream #efe1c0, butter #e6c588, brick #b9583f, sage #a5ae84, peach #dca27a;
         roofs umber #5f4b44, oxblood #7b4136; trim #f6edd8; glow #ffc45a; trees #6c8250 #57703f; DC #8a9cb2 / #5d6e88 /
         #d5dde6; steel #8f99a6; ink #2e2420; shadow lilac-navy #58548e
LIGHT    harness dusk (key #ffb38a ~24 deg up from the left, violet fill), leak #58548e, lit panes 1.1, porch lamps
LENS     fov 26, pitch 45 -> 43.5, focus on the middle rows of houses, DC slightly soft; bottom: big blurred trees
LAYOUT   main road bottom-left -> up-right into the DC gate (leading line), a side street off it to the left; lots both
         sides; poles along the road's near side; tower easement on the right up to a substation at the DC's end
MOTION   town risen at t=0 (reset at restart); DC fold 2.0 s, fence/rooftop units/substation 2.4-3.1 s, towers 3.0 + 0.38i;
         wires draw out with each tower's rise; camera one slow push + slight orbit over the full 8 s
LIFE     fireflies over the lawns, a dusk flock, vapour from the cooling units, a cat on a fence, spinning rooftop fans
TYPES    box fold (houses), prism (DC, cooling units, cars, transformers), full cross (trees, poles, towers w/ cut
         lattice holes), layered (shrubs), facing cards (porches, fences, mailboxes, props), printed ground (roads)
*/
import * as P2 from 'papercraft/lib/paperkit-2d.js';
import { makeCard, crossCard, boxFold, prismFold, layeredCard, paperMaterial } from 'papercraft/lib/paperkit-3d.js';
import { glideSchedule, polarCameraPos, checkContinuity } from 'papercraft/lib/paper-motion.js';
import { createLife } from 'papercraft/lib/paper-life.js';
import { createHarness, MOODS } from './harness.js';

const C = {
  ground: '#c3c9a8', lawnA: '#aeb98c', lawnB: '#bcc39a', lawnC: '#b5bd94',
  asphalt: '#8e8781', curb: '#d6cebd', walk: '#e2d9c3', drive: '#d8cdb6', dash: '#ecd9a2', gravel: '#b0b4b8', easement: '#c2c39e',
  walls: ['#efe1c0', '#e6c588', '#b9583f', '#a5ae84', '#dca27a', '#f2e8d4', '#c98b5e'],
  roofs: ['#5f4b44', '#7b4136', '#6c5c50', '#584a48'],
  trim: '#f6edd8', found: '#9c8f80', doors: ['#3e5d47', '#a33a2c', '#334563', '#6b3a2c'], shutters: ['#3e5d47', '#2f3b52', '#6e2f28', '#4e4136'],
  pane: '#ffc45a', paneOff: '#a37f55',
  leaf: ['#6c8250', '#57703f', '#869656', '#7c8a4a'], pine: '#4f6a46', trunk: '#6b4630', bloom: ['#f1d8cf', '#e7a99b', '#f3e6c0'],
  dc: '#7f97b6', dcDark: '#566c8c', dcPale: '#d5dde6', dcBase: '#a9a69e', dcRoof: '#a4b3c4', steel: '#a3a6ab', steelDark: '#6a6d74',
  wood: '#7c5838', wire: '#2b2730', ink: '#2e2420', cars: ['#a8473a', '#e1d4b2', '#4f607c', '#7f8f6a', '#c79a40', '#8a5a44'],
};
const { shade, mix } = P2, D = P2.draw2;
const DUSK = { ...MOODS.dusk, leak: '#4f5590', fill: '#5f6aa8', fi: 1.05, sky: '#9aa0cc', si: 0.85,
  post: { ...MOODS.dusk.post, haze: '#8e96b4', hazeStart: 40, hazeEnd: 100, hazeAmount: 0.32, vignetteColor: '#161a34', shadowTint: '#1c2458', shadowLift: 0.06, aoTint: '#33366a' } };
const H = createHarness({ autoOpen: false, roam: true, ground: C.ground, mood: 'suburb', moods: { ...MOODS, suburb: DUSK },
  view: { pitch: 47, dist: 87, target: [1.5, 1.5, -10.5] }, bounds: { x0: -70, x1: 70, z0: -60, z1: 34 },
  lens: { focusBand: 0.28, ramp: 0.3, maxBlur: 15 } });
const THREE = H.THREE;
let rnd = P2.rng(808);
const between = (a, b) => a + rnd() * (b - a), pick = (a) => a[Math.floor(rnd() * a.length)];
const late = new Set();                    // everything that rises in the film; the rest of the town stands at t = 0
const popup = (pts, paint, o) => H.popup(pts, paint, o);

// ---- 1. lines on the page: the main road (the leading line into the DC gate), a side street, the tower easement ----
const road = P2.pathLine([[-48, 20], [-31, 12.5], [-17, 8], [-6, 3], [2, -2], [6.5, -8.5], [8.6, -14.5], [8, -21]]);
const side = P2.pathLine([[-5, 2.5], [-12, -3.5], [-23, -8], [-37, -10.5], [-58, -12]]);
const court = P2.pathLine([[4, -3.5], [12, 0.5], [21, 3.5], [32, 4.5], [50, 4]]);   // a lane to the right, under the line
const TOWERS = [[13, 0.5], [15.6, -5.8], [18.2, -12], [20.8, -18.2]];
const SUB = { x: 22.5, z: -23.5 };
const DC = { x: 0, z: -23, w: 34, d: 9, h: 8.2 };
const segDist = (x, z, [ax, az], [bx, bz]) => { const vx = bx - ax, vz = bz - az, t = Math.max(0, Math.min(1, ((x - ax) * vx + (z - az) * vz) / (vx * vx + vz * vz))); return Math.hypot(x - ax - vx * t, z - az - vz * t); };
const easeDist = (x, z) => segDist(x, z, [11, 5], [SUB.x, SUB.z]);
const inYard = (x, z) => z < -18.5 && x > -24 && x < 28;
function along(pts, s) {            // point and unit tangent at arc length s
  let acc = 0;
  for (let i = 0; i < pts.length - 1; i++) {
    const [ax, az] = pts[i], [bx, bz] = pts[i + 1], L = Math.hypot(bx - ax, bz - az);
    if (acc + L >= s || i === pts.length - 2) { const t = Math.min(1, (s - acc) / L); return { x: ax + (bx - ax) * t, z: az + (bz - az) * t, tx: (bx - ax) / L, tz: (bz - az) / L }; }
    acc += L;
  }
}
const lengthOf = (pts) => pts.reduce((s, p, i) => (i ? s + Math.hypot(p[0] - pts[i - 1][0], p[1] - pts[i - 1][1]) : 0), 0);
// a house fronts its road: the front wall along the road, turned toward the camera (|yaw| <= 0.75), never its open back
const faceYaw = (tx, tz) => { if (tx < 0) { tx = -tx; tz = -tz; } return Math.max(-0.75, Math.min(0.75, Math.atan2(-tz, tx))); };
const local = (o, u, v) => [o.x + u * Math.cos(o.yaw) + v * Math.sin(o.yaw), o.z - u * Math.sin(o.yaw) + v * Math.cos(o.yaw)];
const keep = [], mark = (x, z, r) => keep.push([x, z, r]);
const free = (x, z, m = 0) => road.dist(x, z) > 4.4 + m && side.dist(x, z) > 4.2 + m && court.dist(x, z) > 4.2 + m && easeDist(x, z) > 3.6 + m && !inYard(x, z)
  && keep.every(([kx, kz, r]) => Math.hypot(x - kx, z - kz) > r + m);

// the lots: along both roads, both sides, only where the camera looks
const lots = [];
for (const [line, sides, s0] of [[road.pts, [-1, 1], 6], [side.pts, [-1, 1], 9], [court.pts, [-1, 1], 7]]) {
  for (let s = s0, L = lengthOf(line); s < L - 5; s += between(8.6, 9.6)) {
    const p = along(line, s);
    for (const sd of sides) {
      const off = between(7.6, 8.4), nx = -p.tz * sd, nz = p.tx * sd, x = p.x + nx * off, z = p.z + nz * off;
      if (!H.inFrame(x, z, 0.0, 4) || road.dist(x, z) < 6.4 || side.dist(x, z) < 6.4 || court.dist(x, z) < 6.4 || easeDist(x, z) < 6 || z < -16.5 || inYard(x, z)) continue;
      if (lots.some((l) => Math.hypot(l.x - x, l.z - z) < 8.6)) continue;
      lots.push({ x, z, yaw: faceYaw(p.tx, p.tz) + between(-0.08, 0.08), rp: [p.x + nx * 3.4, p.z + nz * 3.4], n: [nx, nz], seed: lots.length });
    }
  }
}
for (const l of lots) {   // dims first: the ground print needs the driveways
  const kind = rnd(); l.two = kind < 0.4; l.cape = !l.two && kind < 0.7;
  l.w = l.two ? between(5.8, 6.4) : between(5.6, 6.8); l.d = between(4.2, 4.8);
  l.wallH = l.two ? 4.3 : 3.0; l.roofH = l.cape ? 2.9 : l.two ? 2.3 : 1.9;
  l.side = rnd() < 0.5 ? 1 : -1;                                  // the driveway side
  l.drive = local(l, l.side * (l.w / 2 + 2.0), 0.6);
  mark(l.x, l.z, 4.6);
}

// ---- 2. the printed ground: lawns, roads with curbs and walks, driveways, the gravel yard, the mown easement ---------
H.printGround(({ g, ppu, X, Z, rnd: gr, washes, torn, bandOf, line, drifts }) => {
  washes([C.lawnA, C.lawnB, C.lawnC, C.lawnB]);
  const blob = (x, z, rx, rz, n = 24) => Array.from({ length: n }, (_, i) => { const a = i / n * 6.283, k = 1 + 0.08 * Math.sin(a * 3 + x); return [x + Math.cos(a) * rx * k, z + Math.sin(a) * rz * k]; });
  for (const l of lots) torn(blob(l.x, l.z - 1, 8, 6.5), P2.rgba(C.lawnA, 0.55));        // each lot's mown lawn
  torn(bandOf([[11, 5], [SUB.x, SUB.z]], 3.2), P2.rgba(C.easement, 0.9));                  // the easement under the towers
  torn([[-24, -18.5], [28, -18.5], [28, -40], [-24, -40]], C.gravel, 'rgba(236,236,232,0.6)'); // the data center's gravel yard
  for (let k = 0; k < 2600; k++) { const x = -23 + gr() * 50, z = -19 - gr() * 20; g.fillStyle = gr() < 0.5 ? P2.rgba('#8d9298', 0.5) : P2.rgba('#d6d9dc', 0.6); g.beginPath(); g.arc(X(x), Z(z), (0.04 + gr() * 0.06) * ppu, 0, 7); g.fill(); }
  for (const l of lots) {                                                                    // driveways and front walks
    const [dx, dz] = l.drive, [rx, rz] = [l.drive[0] - l.n[0] * 0, l.drive[1]], tgt = [road, side, court].reduce((b, ln) => (ln.dist(dx, dz) < b.dist(dx, dz) ? ln : b));
    let best = null, bd = 1e9; for (const [px, pz] of tgt.pts) { const d = Math.hypot(px - rx, pz - rz); if (d < bd) { bd = d; best = [px, pz]; } }
    torn(bandOf([[dx, dz], best], 1.35), C.drive);
    const [wx, wz] = local(l, l.side * -0.2, 0.4);
    torn(bandOf([[wx, wz], l.rp], 0.45), P2.rgba(C.walk, 0.95));
  }
  for (const ln of [road, side, court]) {
    torn(bandOf(ln.pts, 3.9), C.walk);                       // sidewalks
    torn(bandOf(ln.pts, 3.15), C.lawnB);                     // the grass strip
    torn(bandOf(ln.pts, 2.45), C.curb);                      // curbs
    torn(bandOf(ln.pts, 2.15), C.asphalt, 'rgba(210,204,192,0.5)');
    line(ln.pts, 0.5, P2.rgba(shade(C.asphalt, -0.12), 0.35));   // the worn tyre tracks' darker middle
  }
  g.setLineDash([1.4 * ppu, 1.2 * ppu]); line(road.pts, 0.16, C.dash); g.setLineDash([]);
  for (let k = 0; k < 900; k++) {                            // patched asphalt and grit
    const p = along(road.pts, gr() * lengthOf(road.pts)), o = (gr() - 0.5) * 3.6;
    g.fillStyle = gr() < 0.5 ? P2.rgba('#6f6964', 0.45) : P2.rgba('#b9b2a8', 0.5);
    g.beginPath(); g.ellipse(X(p.x - p.tz * o), Z(p.z + p.tx * o), 0.12 * ppu, 0.08 * ppu, gr() * 3, 0, 7); g.fill();
  }
  drifts((x, y) => {                                         // grass ticks and clover in drifts
    if (gr() < 0.8) { g.strokeStyle = P2.rgba(gr() < 0.5 ? '#7d8a5a' : '#9aa26c', 0.7); g.lineWidth = 1.4; g.beginPath(); g.moveTo(x, y); g.lineTo(x + (gr() - 0.5) * 3, y - 4 - gr() * 4); g.stroke(); }
    else { g.fillStyle = gr() < 0.6 ? '#efe6cc' : '#d9b3c0'; g.beginPath(); g.arc(x, y, 1.7, 0, 7); g.fill(); }
  });
});

// ---- 3. prints: each a small layered collage in this world's colours ----------------------------------------------
const siding = (P, col) => { P.gradient(shade(col, 0.07), shade(col, -0.08), 0.5); P.felt(0.45); P.marks('stripe', { color: shade(col, -0.16), alpha: 0.45, size: 0.035 }); };
function windowAt(P, cx, y0, ww, wh, lit, shut) {
  P.layer((g) => g.fillRect(cx - ww / 2 - 0.14, y0 - 0.14, ww + 0.28, wh + 0.28), C.trim, { lip: 0.9 });
  P.layer((g) => g.fillRect(cx - ww / 2, y0, ww, wh), lit ? C.pane : C.paneOff, { lip: 0.3, shadow: 0.7 });
  if (lit) P.glow((g) => g.fillRect(cx - ww / 2, y0, ww, wh));
  P.draw((g) => { g.fillStyle = C.trim; g.fillRect(cx - 0.06, y0, 0.12, wh); g.fillRect(cx - ww / 2, y0 + wh * 0.5 - 0.06, ww, 0.12); });
  if (shut) P.layer((g) => { g.fillRect(cx - ww / 2 - 0.52, y0 - 0.06, 0.34, wh + 0.12); g.fillRect(cx + ww / 2 + 0.18, y0 - 0.06, 0.34, wh + 0.12); }, shut, { lip: 0.8 });
  P.layer((g) => g.fillRect(cx - ww / 2 - 0.26, y0 - 0.3, ww + 0.52, 0.17), C.trim, { lip: 0.8 });
}
const paintFront = (l) => (P) => {
  const { box } = P, cx = 0;
  siding(P, l.wall);
  P.layer((g) => g.fillRect(box.x0 - 1, box.y0 - 1, box.w + 2, 1.38), C.found, { lip: 0.8 });                // foundation
  P.layer((g) => { g.fillRect(box.x0 - 1, box.y0, 1.3, box.h + 1); g.fillRect(box.x1 - 0.3, box.y0, 1.3, box.h + 1); }, C.trim, { lip: 0.8 });   // corner boards
  const doorX = cx + (l.two ? 0 : l.side * -0.9);
  const rows = l.two ? [[0.95, 1.15], [2.75, 1.1]] : [[1.0, 1.2]];
  rows.forEach(([y0, wh], r) => {
    const xs = l.two ? (r ? [-box.w * 0.3, 0, box.w * 0.3] : [-box.w * 0.3, box.w * 0.3]) : [doorX - l.side * 1.75, doorX + l.side * 1.9].sort((a, b) => a - b);
    xs.forEach((x, i) => windowAt(P, x, y0, 0.95, wh, P.r() < 0.82, l.shut));
  });
  P.layer((g) => g.fillRect(doorX - 0.6, 0.35, 1.2, 2.0), C.trim, { lip: 0.9 });                         // door casing
  P.layer((g) => g.fillRect(doorX - 0.45, 0.35, 0.9, 1.85), l.door, { lip: 0.6 });
  P.layer((g) => { g.fillRect(doorX - 0.32, 0.6, 0.27, 0.6); g.fillRect(doorX + 0.05, 0.6, 0.27, 0.6); g.fillRect(doorX - 0.32, 1.35, 0.27, 0.6); g.fillRect(doorX + 0.05, 1.35, 0.27, 0.6); }, shade(l.door, -0.15), { lip: 0.5, shadow: 0.5 });
  P.layer((g) => g.fillRect(doorX + 0.62, 1.7, 0.18, 0.28), C.pane, { lip: 0.4 }); P.glow((g) => g.fillRect(doorX + 0.62, 1.7, 0.18, 0.28));   // the porch light
  P.innerShade(shade(l.wall, -0.6), { alpha: 0.28, blurPx: 10 });
};
const paintGable = (l) => (P) => {
  const { box } = P, cx = (box.x0 + box.x1) / 2;
  siding(P, shade(l.wall, -0.04));
  P.layer((g) => g.fillRect(box.x0 - 1, box.y0 - 1, box.w + 2, 1.38), C.found, { lip: 0.8 });
  if (l.two) windowAt(P, cx, 1.0, 0.9, 1.1, P.r() < 0.7, null);
  const ay = l.wallH + l.roofH * 0.22;
  P.layer((g) => { g.beginPath(); g.arc(cx, ay + 0.35, 0.55, 0, 7); g.fill(); }, C.trim, { lip: 0.9 });     // the round attic vent
  P.layer((g) => { g.beginPath(); g.arc(cx, ay + 0.35, 0.38, 0, 7); g.fill(); }, P.r() < 0.5 ? C.pane : shade(l.wall, -0.35), { lip: 0.3 });
  P.layer((g) => g.fillRect(box.x0 - 1, l.wallH - 0.1, box.w + 2, 0.24), C.trim, { lip: 0.8 });            // the rake trim's eave line
  P.innerShade(shade(l.wall, -0.6), { alpha: 0.3, blurPx: 10 });
};
const paintRoof = (col) => (P) => {
  const { box } = P;
  P.gradient(shade(col, 0.1), shade(col, -0.1), 0); P.felt(0.4);
  const rowH = 0.46, rows = (k) => (g) => { for (let y = box.y0 + k * rowH, i = 0; y < box.y1; y += rowH * 2, i++) g.fillRect(box.x0 - 1, y, box.w + 2, rowH * 0.62); };
  P.layer(rows(0), shade(col, 0.07), { lip: 0.7, shadow: 0.9, depth: 0.6 });
  P.layer(rows(1), shade(col, -0.03), { lip: 0.7, shadow: 0.9, depth: 0.6 });
  P.marks('brick', { color: shade(col, -0.4), alpha: 0.35, size: 0.1 });
  P.layer((g) => g.fillRect(box.x0 - 1, box.y1 - 0.3, box.w + 2, 0.32), shade(col, -0.18), { lip: 0.9 });     // ridge cap
  P.innerShade(shade(col, -0.6), { alpha: 0.3, blurPx: 10 });
};
const brick = (P) => { P.gradient('#b4623f', '#8c4630', 0.4); P.marks('brick', { color: '#4e2418', alpha: 0.5, size: 0.14 }); P.layer((g) => g.fillRect(P.box.x0 - 1, P.box.y1 - 0.3, P.box.w + 2, 0.3), '#6b4a40', { lip: 0.8 }); };
const leafPrint = (leaf, bloom = null, trunkTop = 1.6) => (P) => {
  const { box, r } = P, cx = (box.x0 + box.x1) / 2;
  P.gradient(shade(leaf, 0.1), shade(leaf, -0.18), 0.3); P.felt(0.4);
  P.layer((g) => g.fillRect(-0.3, box.y0 - 1, 0.6, trunkTop + 1), C.trunk, { lip: 0.8 });
  const clumps = (n, s, dx, dy) => (g) => { for (let i = 0; i < n; i++) { const a = r() * 6.283, d = Math.sqrt(r()) * 0.8; g.beginPath(); g.ellipse(cx + Math.cos(a) * box.w * 0.36 * d + dx, (trunkTop + box.y1) / 2 + Math.sin(a) * (box.y1 - trunkTop) * 0.36 * d + dy, box.w * s, box.w * s * 0.72, r() * 3, 0, 7); g.fill(); } };
  P.layer(clumps(14, 0.11, 0, 0), shade(leaf, 0.08), { lip: 0.9, shadow: 1 });
  P.layer(clumps(9, 0.08, -box.w * 0.08, box.w * 0.08), shade(leaf, 0.2), { lip: 1, shadow: 0.8 });
  if (bloom) P.layer(clumps(11, 0.035, 0, 0), bloom, { lip: 0.6, shadow: 0.6 });
  else P.marks('leaf', { color: shade(leaf, 0.32), alpha: 0.5, size: 0.07, region: { x0: box.x0, x1: box.x1, y0: trunkTop, y1: box.y1 } });
  P.innerShade(shade(leaf, -0.6), { alpha: 0.35, blurPx: 10 });
};

// ---- 4. pieces --------------------------------------------------------------------------------------------------
function house(l) {
  rnd = P2.rng(900 + l.seed * 17);
  Object.assign(l, { wall: pick(C.walls), roof: pick(C.roofs), door: pick(C.doors), shut: rnd() < 0.6 ? pick(C.shutters) : null });
  const node = boxFold({ w: l.w, d: l.d, wallH: l.wallH, roofH: l.roofH, overhang: 0.3, paper: H.paper, seed: 40 + l.seed * 13, print: H.cardOpts(l.x, l.z),
    paints: { front: paintFront(l), gable: paintGable(l), roof: paintRoof(l.roof) } });
  if (rnd() < 0.6) {   // a brick chimney card riding the ridge frame
    const ch = makeCard(P2.shape.rect(0.8, l.roofH * 0.75), { ...H.cardOpts(l.x, l.z), paint: brick, back: 'kraft', folds: ['bottom'] });
    ch.position.set(l.w * (rnd() < 0.5 ? -0.28 : 0.28), -l.roofH * 0.2, 0); node.userData.ridge.add(ch);
  }
  const h = popup(null, null, { node, height: l.wallH + l.roofH, x: l.x, z: l.z, yaw: l.yaw });
  H.glowing(h.group);
  const doorU = l.two ? 0 : l.side * -0.9, [lx, lz] = local(l, doorU, 1.6);
  H.lamp(lx, 2.2, lz, 0.55, 7);
  if (rnd() < 0.7) porch(l, doorU);
  dressLot(l);
}
function porch(l, u) {    // a porch front: a pediment on posts with a railing, standing just in front of the door
  const pw = l.two ? 3.4 : 2.8, ph = l.two ? 2.7 : 2.4, n = 2, post = 0.24;
  const pts = [[-pw / 2, 0], [pw / 2, 0], [pw / 2, ph], [pw / 2 + 0.2, ph], [0, ph + 0.75], [-pw / 2 - 0.2, ph], [-pw / 2, ph]];
  const holes = []; for (let i = 0; i < n; i++) { const x0 = -pw / 2 + post + i * (pw - post) / n, x1 = -pw / 2 + (i + 1) * (pw - post) / n; holes.push([[x0, 1.0], [x1, 1.0], [x1, ph - 0.32], [x0, ph - 0.32]].reverse()); }
  const paint = (P) => {
    const { box } = P; P.gradient(C.trim, shade(C.trim, -0.1), 0.4); P.felt(0.4);
    P.layer((g) => { g.beginPath(); g.moveTo(-pw / 2 - 0.2, ph); g.lineTo(0, ph + 0.75); g.lineTo(pw / 2 + 0.2, ph); g.closePath(); g.fill(); }, l.roof, { lip: 0.9 });
    P.layer((g) => g.fillRect(box.x0 - 1, ph - 0.32, box.w + 2, 0.32), shade(C.trim, -0.06), { lip: 0.8 });
    P.layer((g) => { for (let x = -pw / 2 + 0.3; x < pw / 2 - 0.2; x += 0.26) g.fillRect(x, 0.32, 0.12, 0.62); }, shade(C.trim, -0.22), { lip: 0.4, shadow: 0.6, depth: 0.5 });
    P.layer((g) => g.fillRect(box.x0 - 1, box.y0 - 1, box.w + 2, 1.32), C.found, { lip: 0.7 });
    P.innerShade(shade(C.trim, -0.6), { alpha: 0.3, blurPx: 8 });
  };
  const [x, z] = local(l, u, 0.95);
  popup(pts, paint, { x, z, yaw: l.yaw, holes });
}
const R = (k) => P2.roughen(k, rnd);
const K = {
  tree: (h = between(8, 10.5), bloom = null) => { const rx = h * between(0.3, 0.36), cy = h * 0.6;
    return [R(P2.shape.radial(rnd, { cx: 0, cy, rx, ry: h - cy, lobes: 8 + Math.floor(rnd() * 3), depth: 0.12, stalk: { w: 0.6, base: 0 } })), leafPrint(pick(C.leaf), bloom, h * 0.22)]; },
  conifer: (h = between(7, 9.5)) => [P2.fromDrawing((g) => { D.rect(g, -0.25, 0, 0.5, 1.4); for (let i = 0; i < 4; i++) { const y = 0.9 + i * (h - 1.2) / 4.4, w = (h * 0.3) * (1 - i * 0.2); D.poly(g, [[-w, y], [w, y], [0, y + (h - 1.2) / 2.2]]); } }, { w: h * 0.7, h: h + 0.3, name: 'conifer' }),
    (P) => { const { box } = P; P.gradient(shade(C.pine, 0.1), shade(C.pine, -0.15), 0.3); P.felt(0.4); P.layer((g) => g.fillRect(-0.25, box.y0 - 1, 0.5, 2.4), C.trunk, { lip: 0.7 });
      P.layer((g) => { for (let i = 0; i < 4; i++) { const y = 0.9 + i * (h - 1.2) / 4.4, w = (h * 0.3) * (1 - i * 0.2); g.beginPath(); g.moveTo(-w, y); g.lineTo(w, y); g.lineTo(w * 0.7, y + 0.5); g.lineTo(-w * 0.7, y + 0.5); g.closePath(); g.fill(); } }, shade(C.pine, -0.14), { lip: 0.5, shadow: 0.8 });
      P.marks('tick', { color: shade(C.pine, 0.3), alpha: 0.45, size: 0.06, angle: 0.4 }); P.innerShade(shade(C.pine, -0.6), { alpha: 0.35, blurPx: 8 }); }],
  picket: () => [P2.fromDrawing((g) => { for (let x = -2.2; x <= 2.21; x += 0.44) D.poly(g, [[x - 0.13, 0], [x + 0.13, 0], [x + 0.13, 1.0], [x, 1.2], [x - 0.13, 1.0]]); D.rect(g, -2.4, 0.28, 4.8, 0.14); D.rect(g, -2.4, 0.78, 4.8, 0.14); }, { w: 5.2, h: 1.4, name: 'picket' }),
    (P) => { P.gradient(C.trim, shade(C.trim, -0.12), 0.3); P.felt(0.3); P.layer((g) => { g.fillRect(P.box.x0 - 1, 0.28, P.box.w + 2, 0.14); g.fillRect(P.box.x0 - 1, 0.78, P.box.w + 2, 0.14); }, shade(C.trim, -0.2), { lip: 0.6 }); P.innerShade('#5a4a3a', { alpha: 0.3, blurPx: 6 }); }],
  privacy: () => [P2.fromDrawing((g) => { for (let x = -2.25; x <= 2.26; x += 0.5) D.poly(g, [[x - 0.26, 0], [x + 0.26, 0], [x + 0.26, 1.75], [x + 0.12, 1.9], [x - 0.12, 1.9], [x - 0.26, 1.75]]); }, { w: 5.2, h: 2.0, name: 'privacy' }),
    (P) => { const c = '#a58a68'; P.gradient(shade(c, 0.08), shade(c, -0.12), 0.3); P.felt(0.4); P.layer((g) => { for (let x = -2.25; x <= 2.26; x += 1.0) g.fillRect(x - 0.24, -1, 0.48, 3); }, shade(c, 0.1), { lip: 0.6, shadow: 0.6, depth: 0.5 }); P.layer((g) => { g.fillRect(P.box.x0 - 1, 0.3, P.box.w + 2, 0.16); g.fillRect(P.box.x0 - 1, 1.45, P.box.w + 2, 0.16); }, shade(c, -0.2), { lip: 0.5 }); P.innerShade('#3a2a1a', { alpha: 0.3, blurPx: 6 }); }],
  mailbox: () => P2.drawnPiece((g, ink) => { g.fillStyle = ink(C.wood); D.rect(g, -0.08, 0, 0.16, 1.0); g.fillStyle = ink(pick(['#3a3c46', '#e8dcc0', '#4a5a48'])); D.rect(g, -0.34, 0.92, 0.68, 0.36, 0.16); g.fillStyle = ink('#b8392b'); D.rect(g, 0.24, 1.0, 0.09, 0.45); D.rect(g, 0.24, 1.33, 0.24, 0.12); }, { w: 1.1, h: 1.6, name: 'mailbox' }),
  bins: () => P2.drawnPiece((g, ink) => { g.fillStyle = ink('#3f5a46'); D.rect(g, -0.75, 0, 0.66, 1.05, 0.08); g.fillStyle = ink('#4a5466'); D.rect(g, 0.0, 0, 0.66, 1.0, 0.08); g.fillStyle = ink('#2f4636'); D.rect(g, -0.8, 1.0, 0.76, 0.14, 0.05); g.fillStyle = ink('#3a4252'); D.rect(g, -0.05, 0.95, 0.76, 0.14, 0.05); }, { w: 1.8, h: 1.3, name: 'bins' }),
  hoop: () => P2.drawnPiece((g, ink) => { g.fillStyle = ink('#5b6068'); D.rect(g, -0.08, 0, 0.16, 3.0); g.fillStyle = ink('#f1ece0'); D.rect(g, -0.6, 2.7, 1.2, 0.8, 0.04); g.fillStyle = ink('#c8582e'); D.rect(g, -0.25, 2.6, 0.5, 0.1); }, { w: 1.5, h: 3.7, name: 'hoop' }),
  swing: () => [P2.fromDrawing((g) => { D.poly(g, [[-1.6, 0], [-1.3, 0], [-0.95, 2.2], [-1.2, 2.2]]); D.poly(g, [[1.6, 0], [1.3, 0], [0.95, 2.2], [1.2, 2.2]]); D.rect(g, -1.3, 2.1, 2.6, 0.2); D.rect(g, -0.62, 0.55, 0.06, 1.6); D.rect(g, -0.18, 0.55, 0.06, 1.6); D.rect(g, -0.72, 0.5, 0.64, 0.12); D.rect(g, 0.3, 0.6, 0.06, 1.55); D.rect(g, 0.74, 0.6, 0.06, 1.55); D.rect(g, 0.2, 0.55, 0.64, 0.12); }, { w: 3.6, h: 2.5, name: 'swing' }),
    (P) => { P.gradient('#c8573e', '#9c3d2c', 0.3); P.layer((g) => g.fillRect(P.box.x0 - 1, 2.1, P.box.w + 2, 0.2), '#e0b04a', { lip: 0.8 }); P.layer((g) => { g.fillRect(-0.74, 0.48, 0.68, 0.16); g.fillRect(0.18, 0.53, 0.68, 0.16); }, '#3e5d47', { lip: 0.6 }); }],
  birdbath: () => P2.drawnPiece((g, ink) => { g.fillStyle = ink('#bdb6a8'); D.rect(g, -0.3, 0, 0.6, 0.15, 0.05); D.rect(g, -0.12, 0.1, 0.24, 0.75); g.fillStyle = ink('#d3cdbf'); D.ell(g, 0, 0.9, 0.55, 0.16); g.fillStyle = ink('#8fa3b5', 'print'); D.ell(g, 0, 0.95, 0.38, 0.06); }, { w: 1.3, h: 1.2, name: 'birdbath' }),
  lamp: () => P2.drawnPiece((g, ink) => { g.fillStyle = ink('#2f3238'); D.rect(g, -0.09, 0, 0.18, 3.4); D.rect(g, -0.25, 0, 0.5, 0.2); g.fillStyle = ink('#3a3e46'); D.poly(g, [[-0.32, 3.3], [0.32, 3.3], [0.22, 3.9], [-0.22, 3.9]]); g.fillStyle = ink('#ffd27a'); D.rect(g, -0.18, 3.38, 0.36, 0.42); g.fillStyle = ink('#2f3238'); D.poly(g, [[-0.38, 3.88], [0.38, 3.88], [0, 4.15]]); }, { w: 1.0, h: 4.3, name: 'lamp' }),
  cat: () => P2.drawnPiece((g, ink) => { g.fillStyle = ink('#3a3432'); D.ell(g, 0, 0.32, 0.36, 0.26); D.ell(g, 0.32, 0.6, 0.18, 0.17); D.poly(g, [[0.2, 0.7], [0.24, 0.9], [0.32, 0.74]]); D.poly(g, [[0.36, 0.74], [0.44, 0.9], [0.48, 0.7]]); D.rect(g, -0.42, 0.25, 0.1, 0.5, 0.05); g.fillStyle = ink('#e8c25a', 'print'); D.ell(g, 0.36, 0.62, 0.035, 0.03); D.ell(g, 0.27, 0.62, 0.035, 0.03); }, { w: 1.1, h: 1.0, name: 'cat' }),
};
function shrub(x, z, { scale = 1, col = pick(C.leaf), bloom = pick(C.bloom) } = {}) {
  const w = between(2.2, 3.2), bushPaint = (c, b) => (P) => { const { box, r } = P; P.gradient(shade(c, 0.08), shade(c, -0.15), 0.3); P.felt(0.4);
    P.layer((g) => { for (let i = 0; i < 9; i++) { g.beginPath(); g.ellipse(box.x0 + r() * box.w, box.y0 + r() * box.h * 0.9, box.w * 0.12, box.w * 0.08, r() * 3, 0, 7); g.fill(); } }, shade(c, 0.16), { lip: 0.9 });
    if (b) P.layer((g) => { for (let i = 0; i < 7; i++) { g.beginPath(); g.arc(box.x0 + box.w * (0.15 + r() * 0.7), box.y0 + box.h * (0.3 + r() * 0.55), box.w * 0.06, 0, 7); g.fill(); } }, b, { lip: 0.7 });
    P.innerShade(shade(c, -0.6), { alpha: 0.35, blurPx: 8 }); };
  const node = layeredCard([{ pts: R(P2.shape.mound(rnd, { w, h: w * 0.55, lobes: 6, depth: 0.2 })), paint: bushPaint(shade(col, -0.12), null) },
    { pts: R(P2.shape.mound(rnd, { w: w * 0.75, h: w * 0.4, lobes: 5, depth: 0.15 })), paint: bushPaint(col, bloom), z: 0.35 }], H.cardOpts(x, z, scale));
  return popup(null, null, { node, height: w * 0.55, x, z, yaw: Math.atan2(H.camera.position.x - x, H.camera.position.z - z) + between(-0.2, 0.2), scale, sway: 0.4 });
}
const tree = (x, z, o = {}) => popup(...K.tree(o.h, o.bloom), { x, z, cross: true, sway: 0.5, scale: o.scale ?? 1 });
const conifer = (x, z, o = {}) => popup(...K.conifer(o.h), { x, z, cross: true, sway: 0.3, scale: o.scale ?? 1 });

// cars: a prism body with a prism cabin riding its lid, printed sides, ends, glass and hood
function car(x, z, yaw, col) {
  const L = 4.2, W = 1.9, hb = 0.85, base = { paper: H.paper, print: H.cardOpts(x, z), center: true, roof: 'flat' };
  const side = (P) => { const { box } = P; P.gradient(shade(col, 0.12), shade(col, -0.12), 0.2); P.felt(0.3);
    P.layer((g) => g.fillRect(box.x0 - 1, 0.5, box.w + 2, 0.08), shade(col, 0.25), { lip: 0.6, shadow: 0.4 });
    P.layer((g) => { for (const f of [0.2, 0.8]) { g.beginPath(); g.arc(box.x0 + box.w * f, 0.28, 0.36, 0, 7); g.fill(); } }, '#2a2628', { lip: 0.3 });
    P.layer((g) => { for (const f of [0.2, 0.8]) { g.beginPath(); g.arc(box.x0 + box.w * f, 0.28, 0.16, 0, 7); g.fill(); } }, '#bdb8ae', { lip: 0.8 });
    P.layer((g) => g.fillRect(box.x0 + box.w * 0.48, 0.62, 0.28, 0.07), shade(col, -0.35), { lip: 0.3 }); P.innerShade(shade(col, -0.6), { alpha: 0.3, blurPx: 6 }); };
  const end = (lights) => (P) => { const { box } = P; P.gradient(shade(col, 0.08), shade(col, -0.12), 0.2);
    P.layer((g) => { g.fillRect(box.x0 + 0.15, 0.45, 0.35, 0.2); g.fillRect(box.x1 - 0.5, 0.45, 0.35, 0.2); }, lights, { lip: 0.6 });
    P.layer((g) => g.fillRect(box.x0 - 1, 0.05, box.w + 2, 0.22), '#4a4648', { lip: 0.5 }); };
  const hood = (P) => { P.gradient(shade(col, 0.15), shade(col, -0.05), 0.5); P.felt(0.3); P.layer((g) => { g.fillRect(-0.5, P.box.y0 - 1, 0.06, P.box.h + 2); g.fillRect(0.44, P.box.y0 - 1, 0.06, P.box.h + 2); }, shade(col, -0.2), { lip: 0.4 }); };
  const glass = (P) => { const { box } = P; P.fill(col); P.layer((g) => g.fillRect(box.x0 + 0.18, 0.08, box.w - 0.36, box.h - 0.18), '#4c566e', { lip: 0.4 }); P.layer((g) => { g.beginPath(); g.moveTo(box.x0 + 0.4, 0.1); g.lineTo(box.x0 + 0.75, 0.1); g.lineTo(box.x0 + 1.05, box.h - 0.12); g.lineTo(box.x0 + 0.7, box.h - 0.12); g.fill(); }, '#8f8cb0', { lip: 0.3, shadow: 0 }); };
  const body = prismFold([[-L / 2, 0], [L / 2, 0], [L / 2, -W], [-L / 2, -W]], { ...base, h: hb, seed: 300 + Math.floor(x * 7 + z * 3), paints: { wall: [side, end('#e8d6a0'), side, end('#b53a2c')], roof: hood } });
  const cab = prismFold([[-1.2, 0], [1.2, 0], [1.2, -1.6], [-1.2, -1.6]], { ...base, h: 0.72, seed: 340 + Math.floor(x * 5 + z * 11), paints: { wall: glass, roof: (P) => { P.gradient(shade(col, 0.1), shade(col, -0.06), 0.5); P.felt(0.3); } } });
  const h = popup(null, null, { node: body, height: hb, x, z, yaw });
  popup(null, null, { node: cab, parent: body.userData.top, x: 0.2, z: 0, height: 0.72, order: h.order + 0.3 });
  return h;
}

// a lot: the house, then 4-7 different pieces round it (driveway car, shrubs at the corners, a tree, a side fence,
// a mailbox at the walk, one backyard or driveway prop)
const PROPS = ['bins', 'hoop', 'swing', 'birdbath', 'flowers'];
let catPlaced = false; const LIFE = { lawns: [], vents: [], cat: null };
function dressLot(l) {
  const sd = l.side;
  const clear = lots.every((o) => o === l || Math.hypot(o.x - l.drive[0], o.z - l.drive[1]) > 6);
  if (clear && rnd() < 0.65) car(l.drive[0], l.drive[1], l.yaw + Math.PI / 2 + between(-0.08, 0.08), pick(C.cars));
  for (const u of [-1, 1]) if (rnd() < 0.8) { const [x, z] = local(l, u * (l.w / 2 + 0.2) * (u === sd ? 0.55 : 1), 0.9); shrub(x, z, { scale: 0.9 }); }
  { const [x, z] = local(l, -sd * (l.w / 2 + 2.6), -l.d * 0.5); if (free(x, z, -5.2)) (rnd() < 0.75 ? tree : conifer)(x, z, { bloom: rnd() < 0.25 ? pick(C.bloom) : null }); }
  { const kind = rnd() < 0.5 ? 'picket' : 'privacy', [x, z] = local(l, -sd * (l.w / 2 + 4.4), -0.8);
    const [fp, fpaint] = K[kind](), fnode = makeCard(fp, { ...H.cardOpts(x, z), paint: fpaint, back: 'mirror' });
    const f = popup(null, null, { node: fnode, height: 2, x, z, yaw: Math.max(-0.65, Math.min(0.65, l.yaw * 0.4 + (rnd() < 0.5 ? 0.45 : -0.45))) });   // never near edge-on
    if (!catPlaced && kind === 'privacy') { catPlaced = true; LIFE.cat = popup(...K.cat(), { parent: f.pivot.children[0], x: 0.6, z: 0.1, yaw: 0, scale: 0.9, order: f.order + 0.2 }); } }
  popup(...K.mailbox(), { x: l.rp[0] + l.n[0] * 0.4 + sd * 1.6, z: l.rp[1] + l.n[1] * 0.4, scale: 1.3 });
  const prop = pick(PROPS), [px, pz] = prop === 'hoop' ? local(l, sd * (l.w / 2 + 3.4), 2.4) : prop === 'bins' ? local(l, sd * (l.w / 2 + 0.7), -0.4) : local(l, -sd * (l.w / 2 + 1.0), 2.3);
  if (prop === 'flowers') shrub(px, pz, { scale: 0.7, bloom: pick(C.bloom) }); else popup(...K[prop](), { x: px, z: pz, scale: prop === 'swing' ? 1.1 : 1.15 });
  LIFE.lawns.push(local(l, 0, 3.2), local(l, -sd * 4, 1));
}

// ---- 5. the town -------------------------------------------------------------------------------------------------
for (const l of lots) house(l);
// utility poles: full crosses (a wooden pole + crossarm + transformer can) along the road's near side, wires between
const wires = [], _a = new THREE.Vector3(), _b = new THREE.Vector3(), _c = new THREE.Vector3(), wireMat = paperMaterial({ color: C.wire });
const anchor = (obj, x, y, z = 0.07) => { const o = new THREE.Object3D(); o.position.set(x, y, z); obj.add(o); return o; };
const poleArt = () => P2.drawnPiece((g, ink) => { g.fillStyle = ink(C.wood); D.rect(g, -0.17, 0, 0.34, 7.5); g.fillStyle = ink(shade(C.wood, -0.2)); D.rect(g, -1.35, 6.55, 2.7, 0.26); g.fillStyle = ink('#9aa0a8'); D.rect(g, 0.17, 5.0, 0.62, 0.95, 0.14); g.fillStyle = ink('#d8d2c4'); for (const x of [-1.15, 1.15]) D.rect(g, x - 0.08, 6.8, 0.16, 0.22); }, { w: 2.9, h: 7.7, name: 'pole' });
const poles = [];
for (let s = 4, L = lengthOf(road.pts); s < L; s += 11.5) {
  const p = along(road.pts, s), x = p.x - p.tz * 3.0, z = p.z + p.tx * 3.0;
  if (x > 7 || !H.inFrame(x, z, -0.05, 6)) continue;
  let tx = p.tx, tz = p.tz; if (tz < 0) { tx = -tx; tz = -tz; }
  const [pts, paint] = poleArt();
  const node = crossCard(pts, { ...H.cardOpts(x, z), paint, second: { pts: P2.shape.rect(0.34, 7.5), paint: (P) => { P.gradient(shade(C.wood, 0.05), shade(C.wood, -0.15), 0); P.marks('tick', { color: shade(C.wood, -0.35), alpha: 0.4, size: 0.05 }); } } });
  const h = popup(null, null, { node, height: 7.5, x, z, yaw: Math.atan2(tx, tz) });
  poles.push({ h, tips: [anchor(node, -1.15, 7.0), anchor(node, 1.15, 7.0)] }); mark(x, z, 1.2);
}
for (let i = 1; i < poles.length; i++) for (let k = 0; k < 2; k++) wires.push({ A: poles[i - 1].tips[k], B: poles[i].tips[k], r: 0.04, sag: 0.05 });
// street lamps: warm pools on the road
for (const s of [18, 44]) { const p = along(road.pts, s), x = p.x + p.tz * 3.3, z = p.z - p.tx * 3.3; if (free(x, z, -4)) { popup(...K.lamp(), { x, z, scale: 1.2 }); H.lamp(x, 4.6, z + 0.4, 0.9, 10); mark(x, z, 1); } }

// fill: trees, conifers and shrub groups wherever a lot did not land, so the sharp band reads as a full town
rnd = P2.rng(2024);
const ph = [rnd() * 6, rnd() * 6, rnd() * 6];
const lush = (x, z) => 0.5 + 0.25 * Math.sin(x * 0.13 + ph[0]) * Math.sin(z * 0.17 + ph[1]) + 0.15 * Math.sin(x * 0.07 - z * 0.21 + ph[2]);
const placed = [];
for (let gz = -18; gz <= 16; gz += 3.4) for (let gx = -44; gx <= 40; gx += 3.4) {
  const x = gx + between(-1.2, 1.2), z = gz + between(-1.2, 1.2), lv = lush(x, z);
  if (!H.inFrame(x, z, 0.06, 4) || !free(x, z, 0.4) || placed.some(([px, pz]) => Math.hypot(px - x, pz - z) < 3.4)) continue;
  placed.push([x, z]);
  const behindDC = z < -15 && x > -20 && x < 20;                    // in front of the DC: only low things, never hide it
  if (lv > 0.58 && !behindDC && z < 9) (rnd() < 0.7 ? tree : conifer)(x, z, { bloom: rnd() < 0.2 ? pick(C.bloom) : null });
  else if (lv > 0.3) { shrub(x, z); if (rnd() < 0.5) shrub(x + 1.6, z + 0.9, { scale: 0.75 }); }
}
// a low hedge row and young trees along the yard fence, short enough that the DC's wall stays readable above them
for (let x = -30; x < -18; x += 3.2) if (free(x, -16.5, -2)) shrub(x, -16.5, { scale: 1.1 });
for (const [x, s] of [[-27, 0.6], [-35, 0.75], [26, 0.65], [31, 0.75]]) if (free(x, -16, -3)) tree(x, -16, { scale: s });
// big blurred trees across the bottom edge sell the miniature
rnd = P2.rng(77);
for (const [sx, dz, s] of [[-0.92, 4.5, 1.5], [-0.35, 6.0, 1.3], [0.55, 5.0, 1.45], [1.02, 6.5, 1.6]]) {
  const p = H.groundAt(sx, -1); if (!p) continue;
  if (sx > 0.4) conifer(p.x, p.z + dz, { scale: s }); else tree(p.x, p.z + dz, { scale: s });
}

// ---- 6. the data center: a long, low, windowless prism, rooftop cooling units, a gravel yard, a substation ----------
const dcWall = (long) => (P) => {
  const { box } = P;
  P.gradient(shade(C.dc, 0.08), shade(C.dc, -0.1), 0.3); P.felt(0.3);
  P.layer((g) => { for (let x = box.x0 + 0.25; x < box.x1; x += 0.95) g.fillRect(x, 0.75, 0.42, box.h - 1.55); }, shade(C.dc, 0.07), { lip: 0.6, shadow: 0.5, depth: 0.5 });   // ribbed metal
  P.layer((g) => g.fillRect(box.x0 - 1, box.y0 - 1, box.w + 2, 1.75), C.dcBase, { lip: 0.8 });                   // concrete plinth
  P.layer((g) => g.fillRect(box.x0 - 1, box.y1 - 0.6, box.w + 2, 0.62), C.dcDark, { lip: 0.9 });                // coping
  if (long) {
    const bays = Math.round(box.w / 5.6);
    for (let i = 0; i < bays; i++) {
      const cx = box.x0 + (i + 0.5) * box.w / bays;
      if (i % 3 === 1) { P.layer((g) => g.fillRect(cx - 1.4, 0.75, 2.8, 3.0), shade(C.dcPale, -0.12), { lip: 0.8 }); P.marks('stripe', { color: shade(C.dcPale, -0.35), alpha: 0.5, size: 0.025, region: { x0: cx - 1.4, x1: cx + 1.4, y0: 0.8, y1: 3.7 } }); }   // roll-up door
      else { P.layer((g) => g.fillRect(cx - 1.6, box.h * 0.55, 3.2, 1.3), C.dcDark, { lip: 0.6 }); P.marks('stripe', { color: shade(C.dcDark, -0.3), alpha: 0.7, size: 0.03, region: { x0: cx - 1.6, x1: cx + 1.6, y0: box.h * 0.55, y1: box.h * 0.55 + 1.3 } }); }   // louvres
    }
  }
  P.marks('rivet', { color: C.dcPale, alpha: 0.7, size: 0.05, region: { x0: box.x0, x1: box.x1, y0: box.y1 - 1.05, y1: box.y1 - 0.7 } });
  P.innerShade(shade(C.dc, -0.55), { alpha: 0.25, blurPx: 14 });
};
const dcRoof = (P) => { P.gradient(shade(C.dcRoof, 0.06), shade(C.dcRoof, -0.08), 0.4); P.felt(0.3); P.marks('panel', { color: shade(C.dcRoof, -0.25), alpha: 0.45, size: 0.14 }); P.layer((g) => { const b = P.box; g.fillRect(b.x0 - 1, b.y0 - 1, b.w + 2, 0.5); g.fillRect(b.x0 - 1, b.y1 - 0.5, b.w + 2, 1.5); }, C.dcDark, { lip: 0.7 }); };
const dcNode = prismFold([[-DC.w / 2, 0], [DC.w / 2, 0], [DC.w / 2, -DC.d], [-DC.w / 2, -DC.d]], { h: DC.h, roof: 'flat', paper: H.paper, seed: 777, print: H.cardOpts(DC.x, DC.z),
  paints: { wall: [dcWall(true), dcWall(false), dcWall(true), dcWall(false)], roof: dcRoof } });
const dc = popup(null, null, { node: dcNode, height: DC.h, x: DC.x, z: DC.z, yaw: 0 }); late.add(dc);
// rooftop cooling units: small prisms on the lid frame, each with a fan disc that turns
const fans = [], units = [];
rnd = P2.rng(4040);
for (let i = 0; i < 6; i++) {
  const ux = -13.5 + i * 5.4, uz = i % 2 ? -1.8 : 1.4;
  const grille = (P) => { P.gradient(shade(C.dcPale, -0.05), shade(C.dcPale, -0.22), 0.3); P.marks('stripe', { color: shade(C.dcDark, 0.1), alpha: 0.55, size: 0.06 }); P.innerShade(C.dcDark, { alpha: 0.3, blurPx: 6 }); };
  const lid = (P) => { P.fill(shade(C.dcPale, -0.1)); P.layer((g) => { for (const fx of [-0.7, 0.7]) { g.beginPath(); g.arc(fx, -1.1, 0.62, 0, 7); g.fill(); } }, C.steelDark, { lip: 0.6 }); };
  const node = prismFold([[-1.6, 0], [1.6, 0], [1.6, -2.2], [-1.6, -2.2]], { h: 1.3, roof: 'flat', center: true, paper: H.paper, seed: 500 + i * 9, print: H.cardOpts(DC.x + ux, DC.z - 4), paints: { wall: grille, roof: lid } });
  for (const fx of [-0.7, 0.7]) {
    const spin = new THREE.Group(); spin.position.set(fx, 0.06, 0); node.userData.top.add(spin);
    const disc = makeCard(P2.shape.ngon(14, 0.55), { ...H.cardOpts(0, -20), back: 'kraft', paint: (P) => { P.fill('#3c4658'); P.layer((g) => { for (let k = 0; k < 4; k++) { g.save(); g.rotate(k * Math.PI / 2); g.beginPath(); g.ellipse(0.25, 0.05, 0.26, 0.1, 0.4, 0, 7); g.fill(); g.restore(); } }, '#b8c2cf', { lip: 0.6 }); } });
    disc.rotation.x = -Math.PI / 2; spin.add(disc); fans.push([spin, rnd() * 6]);
  }
  const u = popup(null, null, { node, parent: dcNode.userData.top, x: ux, z: uz, height: 1.3, order: dc.order + 1 + i * 0.1 });
  late.add(u); units.push(u); LIFE.vents.push({ object: node.userData.top, offset: [0, 0.4, 0] });
}
// the yard fence (chain link) along the front, with a gap at the gate where the road comes in
const chain = (w) => [P2.shape.rect(w, 1.8), (P) => { const { box } = P; P.fill(shade(C.steel, 0.12)); P.marks('hatch', { color: C.steelDark, alpha: 0.55, size: 0.05, angle: 0.8, width: 1.4 }); P.marks('hatch', { color: C.steelDark, alpha: 0.55, size: 0.05, angle: -0.8, width: 1.4 });
  P.layer((g) => { for (let x = box.x0 + 0.05; x < box.x1; x += 2.5) g.fillRect(x, -1, 0.18, 3); g.fillRect(box.x0 - 1, box.y1 - 0.16, box.w + 2, 0.16); }, C.steelDark, { lip: 0.7 }); }];
const fence = [];
for (let x = -22; x < 27; x += 5.2) if (x + 5 < 5.4 || x > 10.5) fence.push(popup(...chain(5.0), { x: x + 2.5, z: -18.8, yaw: 0 }));
fence.forEach((h) => late.add(h));
// the substation: two steel gantries (cut H-frames), transformers, breakers
const gantry = () => { const w = 4.4, hh = 6.2; const pts = P2.shape.rect(w, hh), holes = [[[-w / 2 + 0.4, 0.5], [w / 2 - 0.4, 0.5], [w / 2 - 0.4, hh - 1.0], [-w / 2 + 0.4, hh - 1.0]].reverse()];
  return [pts, (P) => { P.gradient(shade(C.steel, 0.1), shade(C.steel, -0.1), 0.2); P.layer((g) => { g.fillRect(-2.2, hh - 1.0, 4.4, 0.5); }, C.steelDark, { lip: 0.8 }); P.layer((g) => { for (const x of [-1.3, 0, 1.3]) g.fillRect(x - 0.14, hh - 1.9, 0.28, 0.9); }, '#c9b48a', { lip: 0.8 }); }, holes]; };
const sub = [];
const gantries = [[SUB.x - 2.6, SUB.z - 1.5], [SUB.x + 2.4, SUB.z - 1.3]].map(([x, z]) => { const [pts, paint, holes] = gantry(); const h = popup(pts, paint, { x, z, yaw: -0.15, holes }); sub.push(h); return h; });
for (const [dx, dz] of [[-2.2, 1.6], [1.8, 1.9]]) {
  const tPaint = (P) => { P.gradient(shade('#7f8b7a', 0.1), shade('#7f8b7a', -0.12), 0.3); P.marks('stripe', { color: '#5d6858', alpha: 0.6, size: 0.08 }); P.innerShade('#3a4238', { alpha: 0.3, blurPx: 6 }); };
  sub.push(popup(null, null, { node: prismFold([[-1, 0], [1, 0], [1, -1.4], [-1, -1.4]], { h: 1.7, roof: 'flat', center: true, paper: H.paper, seed: 610 + dx * 10, print: H.cardOpts(SUB.x + dx, SUB.z + dz), paints: { wall: tPaint, roof: tPaint } }), height: 1.7, x: SUB.x + dx, z: SUB.z + dz, yaw: -0.15 }));
}
for (const dx of [-0.6, 0.6, 4.6]) sub.push(popup(...P2.drawnPiece((g, ink) => { g.fillStyle = ink(C.steelDark); D.rect(g, -0.1, 0, 0.2, 1.6); g.fillStyle = ink('#c9b48a'); for (let k = 0; k < 4; k++) D.rect(g, -0.26, 1.5 + k * 0.22, 0.52, 0.16, 0.06); }, { w: 0.8, h: 2.5, name: 'insulator' }), { x: SUB.x + dx, z: SUB.z + 0.4, scale: 1.2 }));
sub.forEach((h) => late.add(h));
const gantryTips = gantries.map((h) => { const card = h.pivot.children[0]; return [anchor(card, -1.3, 5.3), anchor(card, 0, 5.3), anchor(card, 1.3, 5.3)]; });

// ---- 7. the transmission towers: tall lattice crosses (cut holes) rising one after another toward the substation -
function towerArt(h = 13) {
  // a tapering lattice: a wide splayed base narrowing (concave) to a slim waist, two slim tapered arms, a peak
  const b = 2.4, a = 0.42, W = 0.7 * h, hw = (y) => (y < W ? a + (b - a) * Math.pow(1 - y / W, 1.7) : a + (0.22 - a) * (y - W) / (h - W));
  const arms = [[0.66 * h, 0.66 * h + 0.55, 2.7], [0.84 * h, 0.84 * h + 0.5, 2.1]], R = [[hw(0), 0]];
  for (const [y0, y1, s] of arms) R.push([hw(y0), y0], [s, y0 + 0.2], [s, y0 + 0.38], [hw(y1), y1]);
  R.push([0.22, h], [0, h + 0.8]);
  const pts = [...R.map(([x, y]) => [x, y]), ...R.slice(0, -1).reverse().map(([x, y]) => [-x, y])];
  const holes = [], lev = [0.35, 0.2 * h, 0.4 * h, 0.62 * h], shrink = (tri) => { const cx = (tri[0][0] + tri[1][0] + tri[2][0]) / 3, cy = (tri[0][1] + tri[1][1] + tri[2][1]) / 3; return tri.map(([x, y]) => [cx + (x - cx) * 0.74, cy + (y - cy) * 0.74]); };
  for (let i = 0; i < lev.length - 1; i++) {
    const y0 = lev[i], y1 = lev[i + 1], BL = [-hw(y0), y0], BR = [hw(y0), y0], TL = [-hw(y1), y1], TR = [hw(y1), y1], M = [0, (y0 + y1) / 2];
    for (const t of [[BL, BR, M], [BR, TR, M], [TR, TL, M], [TL, BL, M]]) holes.push(shrink(t).reverse());
  }
  const body = [...[0, 0.1, 0.2, 0.35, 0.5, 0.7].map((k) => [hw(k * h), k * h]), [0.22, h], [0, h + 0.8], [-0.22, h], ...[0.7, 0.5, 0.35, 0.2, 0.1, 0].map((k) => [-hw(k * h), k * h])];
  const steel = (P) => { P.gradient(shade(C.steel, 0.12), shade(C.steel, -0.1), 0.2); P.felt(0.25); P.marks('rivet', { color: C.dcPale, alpha: 0.6, size: 0.05, density: 0.5 }); P.innerShade(C.steelDark, { alpha: 0.35, blurPx: 6 }); };
  const sidePaint = (P) => { steel(P); P.draw((g) => { g.strokeStyle = C.steelDark; g.lineWidth = 0.1; for (let i = 0; i < lev.length - 1; i++) { const y0 = lev[i], y1 = lev[i + 1]; g.beginPath(); g.moveTo(-hw(y0), y0); g.lineTo(hw(y1), y1); g.moveTo(hw(y0), y0); g.lineTo(-hw(y1), y1); g.moveTo(-hw(y1), y1); g.lineTo(hw(y1), y1); g.stroke(); } }); };
  return { pts, holes, body, steel, sidePaint, tips: [[-arms[0][2] + 0.12, arms[0][0] + 0.2], [arms[0][2] - 0.12, arms[0][0] + 0.2], [-arms[1][2] + 0.12, arms[1][0] + 0.2], [arms[1][2] - 0.12, arms[1][0] + 0.2]] };
}
const towers = TOWERS.map(([x, z], i) => {
  const hgt = 13 + i * 0.4, art = towerArt(hgt);
  const node = crossCard(art.pts, { ...H.cardOpts(x, z), paint: art.steel, holes: art.holes, edgeWidth: 0.06, second: { pts: art.body, paint: art.sidePaint, holes: null, scale: 0.85 } });
  const dir = [TOWERS[Math.max(0, i - 1)][0] - TOWERS[Math.min(3, i + 1)][0], TOWERS[Math.max(0, i - 1)][1] - TOWERS[Math.min(3, i + 1)][1]];
  const h = popup(null, null, { node, height: hgt, x, z, yaw: Math.atan2(dir[0], dir[1]) - 0.15 });
  late.add(h); mark(x, z, 2.5);
  return { h, tips: art.tips.map(([tx, ty]) => anchor(node, tx, ty)) };
});
// the wire runs: the last street pole -> tower 0 (lower arm) -> tower to tower (both arms) -> the gantries
const lastPole = poles.reduce((b, p) => (!b || Math.hypot(p.h.x - TOWERS[0][0], p.h.z - TOWERS[0][1]) < Math.hypot(b.h.x - TOWERS[0][0], b.h.z - TOWERS[0][1]) ? p : b), null);
if (lastPole) for (let k = 0; k < 2; k++) wires.push({ A: lastPole.tips[k], B: towers[0].tips[k], r: 0.045, sag: 0.06, grow: towers[0].h });
for (let i = 1; i < towers.length; i++) for (let k = 0; k < 4; k++) wires.push({ A: towers[i - 1].tips[k], B: towers[i].tips[k], r: 0.05, sag: 0.045, grow: towers[i].h });
for (let k = 0; k < 3; k++) wires.push({ A: towers[3].tips[[0, 2, 1][k]], B: gantryTips[0][k], r: 0.045, sag: 0.05, grow: gantries[0] });
for (let k = 0; k < 3; k++) wires.push({ A: gantryTips[0][k], B: gantryTips[1][k], r: 0.04, sag: 0.03, grow: gantries[1] });
// a wire is a thin dark thread on a sagging curve between two anchors; a run that is still rising draws out from its
// near end as the far piece stands up (its length follows that hinge's progress), so nothing pops in
function updateWires() {
  for (const w of wires) {
    w.A.getWorldPosition(_a); w.B.getWorldPosition(_b);
    const k = w.grow ? Math.max(0, Math.min(1, w.grow.p)) : 1;
    _c.lerpVectors(_a, _b, k);
    const key = `${_a.x.toFixed(2)},${_a.y.toFixed(2)},${_a.z.toFixed(2)},${_c.x.toFixed(2)},${_c.y.toFixed(2)},${_c.z.toFixed(2)}`;
    if (key === w.key) continue;
    w.key = key;
    if (w.mesh) { w.mesh.geometry.dispose(); w.mesh.visible = false; }
    const L = _a.distanceTo(_c); if (L < 0.15) continue;
    const pts = Array.from({ length: 13 }, (_, i) => { const t = i / 12; return new THREE.Vector3().lerpVectors(_a, _c, t).add(new THREE.Vector3(0, -w.sag * L * 4 * t * (1 - t), 0)); });
    const geo = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 24, w.r, 5, false);
    if (!w.mesh) { w.mesh = new THREE.Mesh(geo, wireMat); w.mesh.castShadow = true; H.scene.add(w.mesh); } else w.mesh.geometry = geo;
    w.mesh.visible = true;
  }
}

// ---- 8. life: fireflies over the lawns, a dusk flock, vapour from the cooling units, the cat on the fence -----------
const life = createLife({ scene: H.scene, camera: H.camera, heroHeight: H.heroHeight, seed: 31, wind: [0.9, -0.3] });
life.flyers({ count: 70, glow: 1.6, colors: ['#ffe28a', '#fff0b0', '#ffd36a'], size: 0.07, roam: 1.0, height: [0.25, 0.9], anchors: LIFE.lawns, day: 0, night: 1 });
const vapour = life.puffs({ at: LIFE.vents, perEmitter: 3, life: 4, rise: 0.4, size: [0.25, 0.5], colors: ['#dfe3ea', '#cfd6e0'], night: 1 });
if (LIFE.cat) life.critter(LIFE.cat.group, { behaviour: 'perch' });
life.setNight(0.75);

// ---- 9. the film: the camera, the cues, the town standing from t = 0 ---------------------------------------------
const glide = glideSchedule({ duration: 8, fps: 30, holdStart: 0, easeIn: 1.4, easeOut: 2.4, holdEnd: 0 });
const cam = (t) => {
  const u = glide(Math.max(0, Math.min(8, t)));
  const tgt = [1 + 1.5 * u, 1.5, -9.5 - 2.5 * u], azim = -0.1 + 0.17 * u, dist = 88 - 6 * u, pitchDeg = 47 - 1 * u;
  return { tgt, yaw: azim, dist, pitchDeg, pos: polarCameraPos({ target: tgt, azim, pitchDeg, dist, time: t, drift: 0.08 }) };
};
const check = checkContinuity(cam, { duration: 8, fps: 30 });
if (!check.ok) console.warn('papercraft 008: the camera path jumps', check.issues);
H.setCameraController((t, dt, ctx) => {
  const c = cam(t);
  ctx.target.set(...c.tgt); ctx.camera.position.set(...c.pos); ctx.camera.lookAt(ctx.target);
  ctx.setFocus(c.tgt[0] - 1, 2, -6);   // pinned on the town's middle rows
  ctx.post.o.focusBand = 0.28 - 0.06 * glide(t);   // the push narrows nothing by itself: keep the band from widening          // the middle rows of houses; the DC sits just past the band
  ctx.fitShadow(ctx.lights, ctx.target);
});
const townUp = () => { for (const h of H.hinges) if (!late.has(h)) h.reset(1); };
H.onRestart(townUp);
H.onRestart(() => life.reset(H.target));
H.onStep((t, dt) => { vapour.day = vapour.night = units[0].p > 0.95 ? 1 : 0; for (const [s, p] of fans) s.rotation.y = p + t * 2.6; updateWires(); life.update(dt, H.target); });
H.cue(2.0, () => H.fold(dc));
H.cue(2.0, () => fence.forEach((h, i) => H.fold(h, true, 0.45 + i * 0.05)));
H.cue(2.0, () => units.forEach((h, i) => H.fold(h, true, 0.7 + i * 0.07)));
H.cue(2.0, () => sub.forEach((h, i) => H.fold(h, true, 0.8 + i * 0.06)));
H.cue(3.0, () => towers.forEach((tw, i) => H.fold(tw.h, true, i * 0.38)));
H.start();
townUp(); life.reset(H.target);
