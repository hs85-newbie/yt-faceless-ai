// Concept still (pitch frame, not an episode): the Western Front, Christmas Eve 1914, the truce. A wide paper diorama
// seen from a high three-quarter view: two sandbag breastworks across a snowy no-man's land, candle-lit trees on the
// German parapet, a few soldiers meeting by a lantern in the middle, bare trees, a broken farm fence, a pale moon.
// Built on the papercraft skill's harness (MIT); the build copies lib/ and harness.js next to this file (README.md).
/* PAPER SPEC
BRIEF    Flanders-style front line, 24 Dec 1914, night, frost and thin snow; hushed, cold, gentle, sleepy. Must: two trench
         lines with sandbags, a few candle-lit trees on parapets, snowy no-man's land, broken fence, bare trees, pale
         moon, faint stars, a few tiny soldiers meeting. Must not: fighting, weapons pointed, bodies, text, steel helmets.
SUBJECT  the meeting in the middle of no-man's land: a handshake by a lantern, the one warm pool in a blue field;
         the eye goes there first, then to the row of candle trees on the far parapet, then the moon.
STOCK    cool white cardstock (#eef1f6), quiet fibre; hessian-tan sandbags, khaki and field-grey cloth prints
PALETTE  snow #d3d9e3 / #c8cfdb / #dde1e9; churned earth #8a7f78, trench floor #4d4640, duckboard #7a6650;
         sandbags #b29b76 / #a18a68, seam #5c4c3c; snow cap #eef0f4; khaki #8f7d55, feldgrau #7b8170, cap band #a3412f;
         conifer #3f5a4c; bark #5e5652; sky #27315c -> #56649a; moon #efe8d2; candle #ffc45a; ink #2a2430; shadow #2a3264
LIGHT    moon key #c4d0f0 from the left and a little behind (dir -0.72, 0.58, -0.36, ~35 deg up), fill #7f8fc8 at ~0.4,
         shadow tint navy; practicals: 5 candle trees, the lantern, 2 braziers (warm #ffb070 pools, small)
LENS     fov 26, pitch 38 (lower than law 6's 40: the brief wants the moon, so a sky flat closes the top), yaw -22 (three-quarter), sharp band ~0.36 on the meeting; far parapet just soft, the sky flat
         and poplars blurred; bottom edge: big blurred sandbags, a stump and a crate of the near (British) line
GROUND   frozen snow over churned earth: torn mud bands along both lines, trench floors with duckboards, shell holes with
         ice, two trodden paths that converge on the meeting (the leading line), sparse frost sparkle in drifts
LAYOUT   British breastwork near (z ~ 11), German far (z ~ -15), both crenellated (bays + traverses); meeting at (-2, -1)
         off-centre; broken farm fence diagonal across no-man's land; 4 bare trees, stumps, drift sails, a ruined farm
         behind the German line, a poplar row flat, then the night-sky flat with moon and stars (brief over law 6)
MOTION   none shipped (a still); hinges rise as the harness default so the build can later be filmed
LIFE     a thin low mist over no-man's land (a still: smoke tried and cut, it read as grey discs)
WIRE     low thin coils on stakes-free runs in front of both lines, gaps at the paths and the meeting (tube geometry)
TYPES    prism folds (breastwork bays, traverses, parados, crates), full crosses (bare trees, Christmas trees, stakes),
         single cards (soldiers, fence runs, stumps, lantern, farm walls), stacks (snow drifts), layered flats (poplars,
         sky), printed ground (trenches, craters, paths)
BANNED   look.md 12 tells; text, rifles in hands, helmets, bodies, fire, bright saturated colour, a grey fog over everything
QA       1920x1080 still at t = 3.2 (risen); key-only diag; 320x180 thumbnail read
*/
import * as P2 from 'papercraft/lib/paperkit-2d.js';
import { crossCard, prismFold, paperMaterial } from 'papercraft/lib/paperkit-3d.js';
import { createLife } from 'papercraft/lib/paper-life.js';
import { createHarness, MOODS } from './harness.js';

const C = {
  snowA: '#d3d9e3', snowB: '#c8cfdb', snowC: '#dde1e9', snowCap: '#eef0f4', ice: '#b9c6d6',
  mud: '#8a7f78', mudDark: '#6a605a', floor: '#4d4640', duck: '#7a6650', trod: '#aeb1ba',
  bagA: '#a98d63', bagB: '#957a55', seam: '#5c4c3c',
  khaki: '#8a6638', puttee: '#6f5434', feld: '#6c8584', cover: '#8d9c98', band: '#a3412f', boot: '#2e2a28', face: '#ecc8ae',
  brass: '#d6bc6a', belt: '#5a4632',
  pine: '#3f5a4c', bark: '#5e5652', wood: '#6e5a48', woodDark: '#4c3e32', plaster: '#c9c2b6', brick: '#94604c',
  candle: '#f3e6c6', flame: '#ffc45a', sky0: '#27315c', sky1: '#56649a', star: '#e9e4cf', moon: '#f5f0e0',
  poplar: '#3d4668', farHill: '#59658e', ink: '#2a2430', wire: '#35323a',
};
const { shade } = P2, D = P2.draw2;
// the night of the truce: cool moon from the left, a little behind (shadows fall right and slightly toward us)
const TRUCE = { ...MOODS.night, key: '#c4d0f0', ki: 1.9, dir: [-0.72, 0.58, -0.36], fill: '#7f8fc8', fi: 0.75, sky: '#4a5a98', skyG: '#2a2c44', si: 0.8,
  leak: '#2e3c80', wrap: 0.4, glow: 1.5, lamp: 5,
  post: { ...MOODS.night.post, exposure: 1.02, contrast: 1.04, saturation: 0.92, haze: '#33406e', hazeStart: 95, hazeEnd: 170, hazeAmount: 0.45,
    vignette: 0.14, vignetteColor: '#0c1030', shadowTint: '#1c2452', shadowLift: 0.06 } };
const MEET = [-2, -1];
const H = createHarness({ ground: C.snowA, stock: '#eef1f6', mood: 'truce', moods: { ...MOODS, truce: TRUCE },
  view: { pitch: 38, dist: 88, yaw: -22, fov: 26, target: [MEET[0] + 1, 1.5, MEET[1] - 1] },
  bounds: { x0: -110, x1: 110, z0: -52, z1: 36 }, lens: { focusBand: 0.36, ramp: 0.3, maxBlur: 14 } });
const THREE = H.THREE;
let rnd = P2.rng(1914);
const between = (a, b) => a + rnd() * (b - a), pick = (a) => a[Math.floor(rnd() * a.length)];
const seen = (x, z, m = 0.05, h = 4) => H.inFrame(x, z, m, h);

// ---- 1. the two lines: crenellated breastworks (Flanders' wet ground: built up, not dug down) --------------------
const BAY = 6.6, JOG = 1.4;
function bays(zf, phase) {
  const out = [];
  for (let i = 0, x = -96; x < 96; x += BAY, i++) out.push({ x0: x, x1: x + BAY, cx: x + BAY / 2, z: zf(x + BAY / 2) + ((i + phase) % 2 ? JOG : 0), i });
  return out;
}
const LINES = {
  brit: { f: -1, bays: bays((x) => 11 + 1.6 * Math.sin(x * 0.05 + 0.7), 0) },   // faces -z (toward the Germans)
  ger: { f: 1, bays: bays((x) => -15 + 1.8 * Math.sin(x * 0.045 + 2.1), 1) },   // faces +z
};
const trenchPts = (L) => L.bays.flatMap((b) => [[b.x0 + 0.4, b.z], [b.x1 - 0.4, b.z]]);
// the trodden paths: out of a gap in each parapet, bending twice, meeting at the lantern (the leading line)
const pathB = P2.pathLine([[-14.5, 12.5], [-12, 8], [-7.5, 4.5], [-5.5, 1.5], [MEET[0] - 0.8, MEET[1] + 0.6]]);
const pathG = P2.pathLine([[8.5, -16], [8, -11.5], [4.5, -7.5], [2.5, -3.5], [MEET[0] + 0.8, MEET[1] - 0.4]]);
const CRATERS = [[-22, -3, 2.6], [14, 2, 2.2], [-34, 3.5, 1.8], [24, -6.5, 2.8], [-12, -8, 1.6], [33, 3, 1.7], [-28, -9.5, 2.0], [6, 5.5, 1.3]];
const keep = [];
const mark = (x, z, r) => keep.push([x, z, r]);
const free = (x, z, m = 0) => keep.every(([kx, kz, r]) => Math.hypot(x - kx, z - kz) > r + m) && pathB.dist(x, z) > 1.6 + m && pathG.dist(x, z) > 1.6 + m;
for (const [x, z, r] of CRATERS) mark(x, z, r + 0.4);
mark(MEET[0], MEET[1], 4.2);

// ---- 2. the printed ground -----------------------------------------------------------------------------------------
H.printGround(({ g, ppu, X, Z, rnd: gr, washes, torn, bandOf, line, drifts }) => {
  washes([C.snowA, C.snowB, C.snowC, C.snowA]);
  for (const L of Object.values(LINES)) {                     // churned, half-frozen earth along each line
    const p = trenchPts(L);
    torn(bandOf(p.map(([x, z]) => [x, z + L.f * 1.2]), 5.2), P2.rgba(C.mud, 0.22));
    torn(bandOf(p, 3.6), P2.rgba(C.mud, 0.55));
    torn(bandOf(p, 1.0), C.floor, 'rgba(200,190,175,0.5)');  // the trench floor
    g.strokeStyle = C.duck; g.lineWidth = 0.14 * ppu;         // duckboards: slats across the floor
    for (const b of L.bays) for (let x = b.x0 + 0.7; x < b.x1 - 0.5; x += 0.42) { g.beginPath(); g.moveTo(X(x), Z(b.z - 0.55)); g.lineTo(X(x), Z(b.z + 0.55)); g.stroke(); }
  }
  // a communication trench running back from the British line toward us (bends twice)
  const comm = P2.pathLine([[-17, 13], [-19.5, 17], [-17.5, 21], [-21, 26], [-20, 34]]);
  torn(bandOf(comm.pts, 2.4), P2.rgba(C.mud, 0.5)); torn(bandOf(comm.pts, 0.8), C.floor, 'rgba(200,190,175,0.5)');
  for (const [cx, cz, r] of CRATERS) {                        // shell holes: a torn earth ring, a snow slope, ice
    const ring = (k, n = 22) => Array.from({ length: n }, (_, i) => { const a = i / n * 6.283; return [cx + Math.cos(a) * r * k * (1 + 0.1 * Math.sin(a * 3 + cx)), cz + Math.sin(a) * r * k * 0.8]; });
    torn(ring(1.25), P2.rgba(C.mudDark, 0.45)); torn(ring(0.95), C.snowB); torn(ring(0.6), C.ice, 'rgba(240,246,252,0.8)');
    g.strokeStyle = 'rgba(244,248,252,0.75)'; g.lineWidth = 0.05 * ppu;
    for (let k = 0; k < 4; k++) { let px = cx + (gr() - 0.5) * r * 0.6, pz = cz + (gr() - 0.5) * r * 0.4; g.beginPath(); g.moveTo(X(px), Z(pz)); for (let s = 0; s < 3; s++) { px += (gr() - 0.5) * r * 0.4; pz += (gr() - 0.5) * r * 0.3; g.lineTo(X(px), Z(pz)); } g.stroke(); }
  }
  for (const pth of [pathB, pathG]) {                         // trodden snow and boot prints
    torn(bandOf(pth.pts, 0.95), P2.rgba(C.trod, 0.75), 'rgba(240,244,250,0.6)');
    for (let i = 2; i < pth.pts.length - 1; i += 2) {
      const [x, z] = pth.pts[i], [x2, z2] = pth.pts[i + 1], a = Math.atan2(z2 - z, x2 - x), s = (i % 4 ? 1 : -1) * 0.28;
      g.fillStyle = P2.rgba('#8e919c', 0.55); g.beginPath(); g.ellipse(X(x - Math.sin(a) * s), Z(z + Math.cos(a) * s), 0.16 * ppu, 0.09 * ppu, a, 0, 7); g.fill();
    }
  }
  g.fillStyle = P2.rgba('#f4e0b0', 0.3); g.beginPath(); g.ellipse(X(MEET[0]), Z(MEET[1]), 3.2 * ppu, 2.4 * ppu, 0, 0, 7); g.fill();   // the meeting's trampled patch
  drifts((x, y) => { g.fillStyle = gr() < 0.7 ? 'rgba(246,248,252,0.8)' : 'rgba(150,160,182,0.5)'; g.beginPath(); g.arc(x, y, 1.2 + gr() * 1.6, 0, 7); g.fill(); });
});

// ---- 3. prints ---------------------------------------------------------------------------------------------------
// hessian sandbags: rounded pillows in staggered courses, each sagging a little, tones varying bag to bag; the dark
// between them is only the pinched corners (no mortar grid), a snow cap along the top
function pillow(g, x, y, w, h) {
  g.moveTo(x + 0.16 * w, y + 0.04 * h);
  g.bezierCurveTo(x + 0.4 * w, y - 0.1 * h, x + 0.6 * w, y - 0.1 * h, x + 0.84 * w, y + 0.04 * h);
  g.bezierCurveTo(x + 1.06 * w, y + 0.2 * h, x + 1.06 * w, y + 0.8 * h, x + 0.86 * w, y + 0.96 * h);
  g.bezierCurveTo(x + 0.62 * w, y + 0.84 * h, x + 0.38 * w, y + 0.84 * h, x + 0.14 * w, y + 0.98 * h);   // the sag along the top
  g.bezierCurveTo(x - 0.06 * w, y + 0.8 * h, x - 0.06 * w, y + 0.2 * h, x + 0.16 * w, y + 0.04 * h);
}
const sandbags = (seed) => (P) => {
  const { box } = P, rowH = 0.66, bw = 1.65, hh = 0.84, rr = P2.rng(seed * 31 + 7);
  P.fill(shade(C.bagB, -0.16));
  const rows = [];
  for (let row = 0, y = box.y0 - 0.06; y < box.y1; y += rowH, row++) {
    const bags = [];
    for (let x = box.x0 - bw - (row % 2) * bw / 2 + ((seed * 0.37) % bw); x < box.x1 + bw; x += bw) bags.push([x + (rr() - 0.5) * 0.06, y + (rr() - 0.5) * 0.04, bw * (0.96 + rr() * 0.08), rowH * (1.14 + rr() * 0.12), Math.floor(rr() * 3)]);
    rows.push(bags);
  }
  rows.forEach((bags) => {                                                 // bottom course first: each lies over the one below
    for (const tone of [0, 1, 2]) P.layer((g) => { g.beginPath(); for (const [x, y, w, h, t] of bags) if (t === tone) pillow(g, x, y, w, Math.min(h, hh)); g.fill(); },
      [C.bagA, C.bagB, P2.mix(C.bagA, '#c2ab84', 0.5)][tone], { lip: 0.7, shadow: 1, depth: 0.8 });
  });
  P.marks('tick', { color: shade(C.bagB, -0.3), alpha: 0.25, size: 0.04, density: 0.7 });           // the weave, quiet
  P.marks('dab', { color: shade(C.bagA, 0.12), alpha: 0.18, size: 0.08, density: 0.4 });
  P.layer((g) => { g.beginPath(); g.moveTo(box.x0 - 1, box.y1 + 1); for (let x = box.x0 - 1; x <= box.x1 + 1; x += 0.25) g.lineTo(x, box.y1 - 0.22 - 0.16 * (1 + Math.sin(x * 2.3 + seed)) - (P.r() < 0.12 ? 0.15 : 0)); g.lineTo(box.x1 + 1, box.y1 + 1); g.fill(); }, C.snowCap, { lip: 0.9, shadow: 0.8 });
  P.innerShade(shade(C.seam, -0.4), { alpha: 0.3, blurPx: 10 });
};
const snowLid = (P) => { const { box } = P; P.gradient(C.snowCap, shade(C.snowCap, -0.06), 0.4); P.felt(0.3);
  P.layer((g) => { g.beginPath(); for (let i = 0; i < 5; i++) pillow(g, box.x0 + P.r() * box.w, box.y0 + P.r() * box.h * 0.8, 0.9, 0.42); g.fill(); }, P2.mix(C.bagA, C.snowCap, 0.5), { lip: 0.5, shadow: 0.5 }); };
const wallPaints = (s) => [sandbags(s), sandbags(s + 1), sandbags(s + 2), sandbags(s + 3)];
function box(x, z, L, d, h, yaw = 0, paints = null, roof = snowLid) {
  const node = prismFold([[-L / 2, 0], [L / 2, 0], [L / 2, -d], [-L / 2, -d]], { h, roof: 'flat', center: true, paper: H.paper, seed: Math.floor(between(1, 9999)), print: H.cardOpts(x, z),
    paints: { wall: paints || wallPaints(Math.floor(between(0, 50))), roof } });
  return { node, h: H.popup(null, null, { node, height: h, x, z, yaw }) };
}

// ---- 4. the breastworks -----------------------------------------------------------------------------------------
const tops = [];   // German parapet lids, left to right, for the trees
for (const [name, L] of Object.entries(LINES)) {
  const ph = name === 'ger' ? 3.1 : 2.9, pd = 1.6;   // breastworks about shoulder high on a 4.2-unit soldier
  L.bays.forEach((b, i) => {
    const pz = b.z + L.f * 1.55, nz = b.z - L.f * 1.75;
    if (!seen(b.cx, pz, 0.15, 4)) return;
    const gapB = name === 'brit' && Math.abs(b.cx - -14.5) < 3.3, gapG = name === 'ger' && Math.abs(b.cx - 8.5) < 3.3;   // the two gaps the paths go through
    if (!gapB && !gapG) {
      const p = box(b.cx, pz, BAY - 1.1, pd, ph + between(-0.15, 0.15));
      if (name === 'ger') tops.push({ x: b.cx, z: pz, node: p.node, h: p.h, ph });
    } else {   // a broken stretch: two low stubs either side of the way out
      box(b.x0 + 1.2, pz, 1.4, pd, 1.2); box(b.x1 - 1.2, pz, 1.4, pd, 1.0);
    }
    const nb = L.bays[i + 1];
    if (nb) { const z2 = nb.z + L.f * 1.55, z0 = Math.min(pz, z2) - pd / 2, z1 = Math.max(pz, z2) + pd / 2;   // the traverse between two bays
      if (!(gapB || gapG)) box(b.x1, (z0 + z1) / 2, 1.0, z1 - z0, ph - 0.25); }
    if (seen(b.cx, nz, 0.1, 2) && b.i % 4 !== 1) box(b.cx + between(-0.4, 0.4), nz, BAY - between(1.0, 2.4), 1.2, 1.25 + between(-0.1, 0.15));   // the parados
    mark(b.cx, pz, 3.6); mark(b.cx, b.z, 3.2);
  });
}

// ---- 5. Christmas trees with candles on the German parapet ---------------------------------------------------------
function xmasArt(h = 2.7) {
  const tiers = 4, tier = (i) => { const y = 0.3 + i * (h - 0.55) / (tiers + 0.4), w = h * 0.36 * (1 - i * 0.19); return { y, w, top: y + (h - 0.3) / 2.6 }; };
  const pts = P2.fromDrawing((g) => { D.rect(g, -0.13, 0, 0.26, 0.5); for (let i = 0; i < tiers; i++) { const t = tier(i); D.poly(g, [[-t.w, t.y], [t.w, t.y], [0, t.top]]); } }, { w: h * 0.8, h: h + 0.15, name: 'xmas' });
  const tips = []; for (let i = 0; i < tiers; i++) { const t = tier(i); tips.push([-t.w * 0.82, t.y + 0.05], [t.w * 0.82, t.y + 0.05]); if (i === 1) tips.push([0, t.y + 0.25]); }
  tips.push([0, tier(tiers - 1).top - 0.12]);
  const paint = (P) => {
    P.gradient(shade(C.pine, 0.12), shade(C.pine, -0.16), 0.3); P.felt(0.35);
    P.layer((g) => g.fillRect(-0.13, -1, 0.26, 1.4), C.wood, { lip: 0.6 });
    P.layer((g) => { for (let i = 0; i < tiers; i++) { const t = tier(i); D.poly(g, [[-t.w, t.y], [t.w, t.y], [t.w * 0.6, t.y + 0.32], [-t.w * 0.6, t.y + 0.32]]); } }, shade(C.pine, -0.14), { lip: 0.5, shadow: 0.8 });
    P.layer((g) => { for (let i = 0; i < tiers; i++) { const t = tier(i); D.poly(g, [[-t.w * 0.35, t.top - (t.top - t.y) * 0.35], [0, t.top + 0.05], [t.w * 0.35, t.top - (t.top - t.y) * 0.35], [0, t.top - (t.top - t.y) * 0.22]]); } }, C.snowCap, { lip: 0.9, shadow: 0.7 });
    P.layer((g) => { for (const [x, y] of tips) D.rect(g, x - 0.05, y, 0.1, 0.2); }, C.candle, { lip: 0.6, shadow: 0.6 });
    P.layer((g) => { for (const [x, y] of tips) D.ell(g, x, y + 0.3, 0.07, 0.11); }, C.flame, { lip: 0.3, shadow: 0, shade: 0 });
    P.glow((g) => { for (const [x, y] of tips) { D.ell(g, x, y + 0.3, 0.09, 0.13); g.fillRect(x - 0.05, y, 0.1, 0.2); } });
    P.innerShade(shade(C.pine, -0.6), { alpha: 0.35, blurPx: 8 });
  };
  return [pts, paint];
}
// five trees, a bay or two apart, only on lids the camera sees
const treeTops = tops.filter((t) => Math.abs(t.x - 0) < 40);
const lit = [];
treeTops.filter((_, i) => i % 2 === 0).slice(0, 5).forEach((t, i) => {
  const [pts, paint] = xmasArt(between(3.1, 3.5));
  const node = crossCard(pts, { ...H.cardOpts(t.x, t.z, 1, true), paint });
  const u = between(-1.2, 1.2);
  const h = H.popup(null, null, { node, parent: t.node.userData.top, x: u, z: 0.1, yaw: 0.35, height: 2.7, order: t.h.order + 0.5 });
  H.glowing(h.group); lit.push(h);
  H.lamp(t.x + u, t.ph + 2.0, t.z + 1.0, 0.5 + 0.04 * i, 7);
});

// ---- 6. the soldiers: small printed cards; 1914 kit (soft caps, covered Pickelhauben, greatcoats, no helmets) -----
function soldier(g, ink, cx, kind, hat, reach = 0) {
  const coat = kind === 'brit' ? C.khaki : C.feld, dark = shade(coat, -0.16), hem = kind === 'brit' ? 1.0 : 0.72;
  g.fillStyle = ink(C.boot); D.rect(g, cx - 0.37, 0, 0.32, 0.36, 0.07); D.rect(g, cx + 0.05, 0, 0.32, 0.36, 0.07);
  g.fillStyle = ink(kind === 'brit' ? C.puttee : C.boot); D.rect(g, cx - 0.33, 0.3, 0.25, hem - 0.22); D.rect(g, cx + 0.08, 0.3, 0.25, hem - 0.22);
  g.fillStyle = ink(coat); D.poly(g, [[cx - 0.64, hem], [cx + 0.64, hem], [cx + 0.53, 2.9], [cx + 0.3, 3.06], [cx - 0.3, 3.06], [cx - 0.53, 2.9]]);
  g.fillStyle = ink(dark);
  for (const s of [-1, 1]) {
    if (reach === s) D.poly(g, [[cx + s * 0.4, 2.95], [cx + s * 0.62, 2.72], [cx + s * 1.12, 2.2], [cx + s * 0.98, 2.02], [cx + s * 0.42, 2.45]]);
    else D.poly(g, [[cx + s * 0.44, 2.95], [cx + s * 0.7, 2.78], [cx + s * 0.76, 1.55], [cx + s * 0.52, 1.5], [cx + s * 0.46, 2.4]]);
  }
  g.fillStyle = ink(C.face); for (const s of [-1, 1]) if (reach === s) D.ell(g, cx + s * 1.12, 2.12, 0.13, 0.12); else D.ell(g, cx + s * 0.64, 1.48, 0.12, 0.12);
  g.fillStyle = ink(C.belt); D.rect(g, cx - 0.56, 1.86, 1.12, 0.15);
  g.fillStyle = ink(shade(coat, 0.12)); D.poly(g, [[cx - 0.34, 3.04], [cx + 0.34, 3.04], [cx + 0.2, 2.78], [cx - 0.2, 2.78]]);   // the turned-up collar
  g.fillStyle = ink(C.brass, 'print'); for (let k = 0; k < 4; k++) { D.ell(g, cx - 0.17, 2.1 + k * 0.22, 0.045, 0.045); D.ell(g, cx + 0.17, 2.1 + k * 0.22, 0.045, 0.045); }
  g.fillStyle = ink(C.face); D.ell(g, cx, 3.36, 0.27, 0.3);
  g.fillStyle = ink(C.ink, 'print'); D.ell(g, cx - 0.09, 3.38, 0.03, 0.035); D.ell(g, cx + 0.09, 3.38, 0.03, 0.035);
  if (hat === 'cap') { g.fillStyle = ink(coat); D.ell(g, cx, 3.62, 0.35, 0.17); D.rect(g, cx - 0.3, 3.48, 0.6, 0.18); g.fillStyle = ink(shade(coat, -0.32)); D.rect(g, cx - 0.33, 3.44, 0.66, 0.09); }
  if (hat === 'pickel') { g.fillStyle = ink(C.cover); D.ell(g, cx, 3.6, 0.31, 0.25); D.poly(g, [[cx - 0.06, 3.78], [cx + 0.06, 3.78], [cx, 4.12]]); g.fillStyle = ink(C.boot); D.rect(g, cx - 0.36, 3.45, 0.72, 0.08); }
  if (hat === 'mutze') { g.fillStyle = ink(C.feld); D.rect(g, cx - 0.34, 3.5, 0.68, 0.28, 0.08); g.fillStyle = ink(C.band); D.rect(g, cx - 0.34, 3.5, 0.68, 0.1); g.fillStyle = ink(C.brass, 'print'); D.ell(g, cx, 3.69, 0.04, 0.04); }
}
const figure = (kind, hat, reach = 0) => P2.drawnPiece((g, ink) => soldier(g, ink, 0, kind, hat, reach), { w: reach ? 2.4 : 1.7, h: 4.2, name: `${kind}-${hat}` });
const pair = () => P2.drawnPiece((g, ink) => { soldier(g, ink, -0.86, 'brit', 'cap', 1); soldier(g, ink, 0.86, 'ger', 'pickel', -1); }, { w: 3.6, h: 4.2, name: 'handshake' });
// the meeting (British left of the handshake, a covered Pickelhaube right; a German with a Feldmütze, a British soldier, and the lantern on the snow between them
H.popup(...pair(), { x: MEET[0], z: MEET[1], scale: 1.25 });
H.popup(...figure('ger', 'mutze'), { x: MEET[0] + 3.4, z: MEET[1] - 1.6, scale: 1.2 });
H.popup(...figure('brit', 'cap'), { x: MEET[0] - 3.3, z: MEET[1] - 1.2, scale: 1.2 });
H.popup(...figure('ger', 'pickel'), { x: MEET[0] + 1.0, z: MEET[1] - 3.6, scale: 1.15 });
{ const [pts, paint] = P2.drawnPiece((g, ink) => { g.fillStyle = ink(C.woodDark); D.rect(g, -0.32, 0, 0.64, 0.14, 0.04); D.rect(g, -0.3, 0.84, 0.6, 0.12, 0.04); D.poly(g, [[-0.26, 0.95], [0.26, 0.95], [0, 1.18]]);
    g.fillStyle = ink('#f6d690'); D.rect(g, -0.22, 0.13, 0.44, 0.72); g.fillStyle = ink(C.woodDark); D.rect(g, -0.04, 0.13, 0.08, 0.72); D.rect(g, -0.06, 1.12, 0.12, 0.2); }, { w: 0.9, h: 1.4, name: 'lantern' });
  const lx = MEET[0] + 0.15, lz = MEET[1] + 0.9;
  const h = H.popup(pts, (P) => { paint(P); P.glow((g) => { g.fillRect(-0.22, 0.13, 0.18, 0.72); g.fillRect(0.04, 0.13, 0.18, 0.72); }); }, { x: lx, z: lz, scale: 1.1 });
  H.glowing(h.group); H.lamp(lx, 1.5, lz + 0.4, 1.3, 11);
}
// two more coming out along each path, and a few watching from the parapets
H.popup(...figure('brit', 'cap'), { x: -7.2, z: 4.2, scale: 0.98 });
H.popup(...figure('ger', 'mutze'), { x: 4.0, z: -7.6 });
H.popup(...figure('brit', 'cap'), { x: -10.6, z: 8.4 });

// ---- 7. no-man's land: bare trees, stumps, a broken farm fence, drifts, crater rims ---------------------------------
function bareArt(h, seed, broken = false) {
  const r = P2.rng(seed), limbs = [], lean = (r() - 0.5) * h * 0.08, top = broken ? h * 0.58 : h * 0.72;
  limbs.push([0, 0, lean * 0.5, top * 0.5, lean, top, h * 0.075, h * 0.035]);
  const nb = broken ? 2 : 4;
  for (let i = 0; i < nb; i++) {
    const s = i % 2 ? 1 : -1, y0 = top * (0.42 + 0.14 * i + r() * 0.06), L = h * (0.24 + r() * 0.12) * (broken ? 0.6 : 1), a = s * (0.5 + r() * 0.45);
    const x0 = lean * y0 / top, x1 = x0 + Math.sin(a) * L, y1 = y0 + Math.cos(a) * L;
    limbs.push([x0, y0, x0 + Math.sin(a) * L * 0.4, y0 + Math.cos(a) * L * 0.65, x1, y1, h * 0.032, h * 0.014]);
    if (!broken) { const a2 = a - s * 0.6, L2 = L * 0.5; limbs.push([x1 - Math.sin(a) * L * 0.35, y1 - Math.cos(a) * L * 0.35, x1, y1 + L2 * 0.4, x1 + Math.sin(a2) * L2, y1 + Math.cos(a2) * L2, h * 0.016, h * 0.011]); }
  }
  if (!broken) limbs.push([lean, top - 0.2, lean, top + h * 0.12, lean + h * 0.04, top + h * 0.24, h * 0.03, h * 0.012]);
  const drawL = (g, w = 1, dy = 0) => { for (const [x0, y0, cx, cy, x1, y1, w0, w1] of limbs) P2.fillLimb(g, x0, y0 + dy, cx, cy + dy, x1, y1 + dy, w0 * w, Math.max(0.06, w1 * w)); };
  const pts = P2.fromDrawing((g) => { drawL(g); if (broken) D.poly(g, [[lean - h * 0.036, top - 0.3], [lean - h * 0.02, top + 0.35], [lean + 0.02, top + 0.05], [lean + h * 0.02, top + 0.45], [lean + h * 0.036, top - 0.3]]); }, { w: h * 1.4, h: h * 1.15, name: 'bare' });
  const paint = (P) => { P.gradient(shade(C.bark, 0.1), shade(C.bark, -0.12), 0.2); P.felt(0.35);
    P.marks('tick', { color: shade(C.bark, -0.3), alpha: 0.5, size: 0.04, density: 0.8 });
    P.layer((g) => drawL(g, 0.5, 0.08), shade(C.bark, 0.12), { lip: 0.6, shadow: 0.6 });
    P.layer((g) => drawL(g, 0.45, h * 0.016), C.snowCap, { lip: 0.8, shadow: 0.6 });   // snow along the upper sides
    P.innerShade(shade(C.bark, -0.6), { alpha: 0.35, blurPx: 6 }); };
  return [pts, paint];
}
const bare = (x, z, h, broken = false, scale = 1) => { mark(x, z, 1.6 * scale); return H.popup(...bareArt(h, Math.floor(x * 13 + z * 7 + 500), broken), { x, z, cross: true, scale }); };
bare(-17, -5.5, 8.5); bare(11.5, 6.5, 6.2, true); bare(21, -1.5, 7.4); bare(-31, -1.0, 5.2, true);
bare(-8, -21.5, 9.5); bare(17, -21.5, 8.2); bare(-38, -20, 7.5, true);   // behind the German line
const stump = (x, z, s = 1) => { mark(x, z, 0.8); return H.popup(...P2.drawnPiece((g, ink) => { g.fillStyle = ink(C.bark); D.poly(g, [[-0.42, 0], [0.42, 0], [0.34, 1.0], [0.2, 1.35], [0.08, 1.05], [-0.08, 1.5], [-0.22, 1.1], [-0.36, 1.2]]);
  g.fillStyle = ink(shade(C.bark, 0.14)); D.poly(g, [[0.06, 0.1], [0.24, 0.1], [0.2, 1.0], [0.1, 1.0]]); g.fillStyle = ink(C.snowCap); D.poly(g, [[-0.5, 0], [0.5, 0], [0.48, 0.18], [-0.48, 0.22]]); }, { w: 1.1, h: 1.6, name: 'stump' }), { x, z, scale: s }); };
stump(-24, 4.5); stump(3.5, -9.8, 0.9); stump(28, 1.5, 1.1); stump(-4.5, 3.4, 0.8);

// the farm fence: post-and-rail runs, broken (rails down, posts leaning), across the field on a slant
function fenceArt(v) {
  const post = (g, x, h, lean = 0) => D.poly(g, [[x - 0.13, 0], [x + 0.13, 0], [x + 0.13 + lean, h - 0.1], [x + lean, h + 0.08], [x - 0.13 + lean, h - 0.1]]);
  const draw = (g) => {
    post(g, -1.6, 1.8, v === 2 ? 0.35 : 0); post(g, 1.6, 1.7, v === 1 ? -0.2 : 0);
    if (v === 0) { D.rect(g, -1.75, 1.3, 3.5, 0.18); D.rect(g, -1.75, 0.7, 3.5, 0.18); }
    if (v === 1) { D.rect(g, -1.75, 0.7, 3.5, 0.18); D.poly(g, [[-1.7, 1.25], [-1.5, 1.43], [0.9, 0.06], [0.7, -0.0]]); }   // the top rail hangs to the snow
    if (v === 2) { D.poly(g, [[-1.6, 1.0], [-1.5, 1.18], [1.7, 0.75], [1.68, 0.57]]); }
  };
  const pts = P2.fromDrawing(draw, { w: 4.0, h: 2.1, name: `fence${v}` });
  const paint = (P) => { P.gradient(shade(C.wood, 0.1), shade(C.wood, -0.12), 0.3); P.felt(0.3);
    P.marks('stripe', { color: shade(C.wood, -0.25), alpha: 0.35, size: 0.03, angle: 0 });
    P.layer((g) => { g.fillRect(-2, 1.42, 4, 0.08); g.fillRect(-2, 0.84, 4, 0.06); g.fillRect(-1.75, 1.72, 0.3, 0.12); g.fillRect(1.45, 1.62, 0.3, 0.12); }, C.snowCap, { lip: 0.7, shadow: 0.5 });
    P.innerShade(shade(C.wood, -0.6), { alpha: 0.3, blurPx: 6 }); };
  return [pts, paint];
}
const fenceLine = [[-36, -5.4], [-30, -4.5], [-21, -2.5], [-12, -0.2]];   // breaks off before the meeting, picks up past it
const fenceLine2 = [[9, 1.2], [18, 3.0], [26, 4.4], [32, 5.4]];
for (const ln of [fenceLine, fenceLine2]) {
  const P = P2.pathLine(ln), L = P.pts.reduce((s, p, i) => (i ? s + Math.hypot(p[0] - P.pts[i - 1][0], p[1] - P.pts[i - 1][1]) : 0), 0);
  let acc = 0, k = 0;
  for (let i = 1; i < P.pts.length; i++) {
    const [ax, az] = P.pts[i - 1], [bx, bz] = P.pts[i]; acc += Math.hypot(bx - ax, bz - az);
    if (acc < 4.3) continue; acc = 0; k++;
    const x = (ax + bx) / 2, z = (az + bz) / 2;
    if (k % 5 === 3 || !free(x, z, -0.6)) continue;   // a missing panel now and then
    const v = k % 3 === 0 ? 0 : k % 3, yaw = Math.max(-0.7, Math.min(0.7, Math.atan2(-(bz - az), bx - ax) + 0.38));   // never near edge-on
    H.popup(...fenceArt(v), { x, z, yaw });
  }
  void L;
}
// snow drifts: nested low sails, stepped in value, giving the flat field some volume
const driftPaint = (col) => (P) => { P.gradient(shade(col, 0.05), shade(col, -0.07), 0); P.felt(0.3); P.layer((g) => { const b = P.box; g.beginPath(); g.moveTo(b.x0 - 1, b.y0 - 1); for (let x = b.x0 - 1; x <= b.x1 + 1; x += 0.3) g.lineTo(x, b.y0 + b.h * (0.3 + 0.08 * Math.sin(x * 1.7))); g.lineTo(b.x1 + 1, b.y0 - 1); g.fill(); }, shade(col, -0.05), { lip: 0.6, shadow: 0.6 }); P.innerShade('#5a6488', { alpha: 0.25, blurPx: 10 }); };
const drift = (x, z, w) => { mark(x, z, w * 0.4); return H.stack(x, z, [0, 1, 2].map((i) => ({ pts: P2.roughen(P2.shape.mound(rnd, { w: w * (1 - i * 0.22), h: w * 0.2 * (1 - i * 0.25), lobes: 4, depth: 0.12 }), rnd), paint: driftPaint(shade(C.snowB, i * 0.04)), d: i * 0.5, dx: (i - 1) * 0.4 }))); };
drift(-26, -6.5, 5); drift(17, -3.5, 4.4); drift(-9, 2.6, 3.4); drift(30, -9, 5.2); drift(-40, 1.5, 4.6); drift(4, -12.5, 3);
// low crater rims (a torn card each side of the two biggest holes)
for (const [cx, cz, r] of [CRATERS[0], CRATERS[3]]) H.stack(cx, cz - r * 0.75, [{ pts: P2.roughen(P2.shape.mound(rnd, { w: r * 2, h: r * 0.35, lobes: 5, depth: 0.2 }), rnd), paint: driftPaint(C.snowB) }]);

// ---- 8. behind the lines: a ruined farm, crates, braziers ------------------------------------------------------
{ const fx = -24, fz = -24;
  const wall = (w, h, cuts, jag) => { const pts = [[-w / 2, 0], [w / 2, 0], ...jag.map(([u, v]) => [u * w - w / 2, v * h])]; return pts; };
  const farmPaint = (P) => { const { box } = P; P.gradient(shade(C.plaster, 0.05), shade(C.plaster, -0.12), 0.3); P.felt(0.4);
    P.layer((g) => { for (let i = 0; i < 4; i++) D.rect(g, box.x0 + P.r() * box.w * 0.8, box.y0 + 0.3 + P.r() * box.h * 0.6, 1.4 + P.r(), 0.8 + P.r() * 0.6, 0.1); }, C.brick, { lip: 0.6, shadow: 0.6 });
    P.marks('brick', { color: shade(C.brick, -0.35), alpha: 0.45, size: 0.08, region: { x0: box.x0, x1: box.x1, y0: box.y0, y1: box.y0 + 1.0 } });
    P.layer((g) => g.fillRect(box.x0 - 1, box.y0 - 1, box.w + 2, 1.1), shade(C.plaster, -0.22), { lip: 0.6 });
    P.innerShade('#3a3848', { alpha: 0.3, blurPx: 10 }); };
  const front = wall(9, 4.6, 0, [[1, 0.62], [0.86, 0.8], [0.7, 0.66], [0.55, 1.0], [0.42, 0.74], [0.25, 0.86], [0.1, 0.55], [0, 0.6]]);
  H.popup(front, farmPaint, { x: fx, z: fz, yaw: 0.1, holes: [[[-3.2, 1.0], [-1.8, 1.0], [-1.8, 2.5], [-3.2, 2.5]].reverse(), [[0.8, 0], [2.2, 0], [2.2, 2.4], [0.8, 2.4]].reverse()] });
  const side = wall(6, 5.2, 0, [[1, 0.5], [0.75, 0.7], [0.5, 1.0], [0.3, 0.62], [0, 0.82]]);
  H.popup(side, farmPaint, { x: fx + 4.6, z: fz - 3.0, yaw: 1.2, holes: [[[-1.2, 1.2], [0.2, 1.2], [0.2, 2.4], [-1.2, 2.4]].reverse()] });
  mark(fx, fz, 6); }
const crate = (x, z, s = 1, yaw = 0.2) => { const wood = (P) => { P.gradient(shade(C.wood, 0.1), shade(C.wood, -0.1), 0.3); P.felt(0.3); P.layer((g) => { const b = P.box; g.fillRect(b.x0 - 1, b.y0 + 0.08, b.w + 2, 0.16); g.fillRect(b.x0 - 1, b.y1 - 0.24, b.w + 2, 0.16); }, shade(C.wood, -0.18), { lip: 0.6 }); P.innerShade(C.woodDark, { alpha: 0.3, blurPx: 6 }); };
  return box(x, z, 1.5 * s, 1.1 * s, 1.0 * s, yaw, [wood, wood, wood, wood], snowLid); };
crate(-6, 15.8, 1.2); crate(-4.3, 16.6, 1.0, -0.3); crate(13, -19.5, 1.0); crate(-15.5, -19.2, 1.1, 0.5);
// braziers: a pierced drum with an orange glow, one in each line; smoke rises from both
const brazierArt = () => { const [pts, paint] = P2.drawnPiece((g, ink) => { g.fillStyle = ink('#3a3638'); D.rect(g, -0.45, 0.2, 0.9, 1.0, 0.08); D.rect(g, -0.4, 0, 0.12, 0.3); D.rect(g, 0.28, 0, 0.12, 0.3); g.fillStyle = ink('#e08a3a'); for (const [x, y] of [[-0.2, 0.55], [0.15, 0.5], [0, 0.85], [-0.22, 0.95], [0.2, 0.9]]) D.ell(g, x, y, 0.07, 0.07); g.fillStyle = ink('#f0a048'); D.ell(g, 0, 1.2, 0.42, 0.1); }, { w: 1.1, h: 1.4, name: 'brazier' });
  return [pts, (P) => { paint(P); P.glow((g) => { for (const [x, y] of [[-0.2, 0.55], [0.15, 0.5], [0, 0.85], [-0.22, 0.95], [0.2, 0.9]]) D.ell(g, x, y, 0.07, 0.07); D.ell(g, 0, 1.2, 0.4, 0.09); })}]; };

for (const [x, z] of [[-27, 11.6], [21, -14.2]]) { const h = H.popup(...brazierArt(), { x, z, scale: 1.1 }); H.glowing(h.group); H.lamp(x, 1.4, z + 0.4, 0.35, 5); }

// ---- 9. the near foreground (big, blurred: sells the miniature) and the far flats ----------------------------------
box(-3, 22.5, 4.2, 1.8, 1.7, 0.25); box(9, 24, 3.2, 1.6, 1.4, -0.2);       // loose sandbag piles behind the British line
stump(18, 21.5, 1.8); bare(-30, 23, 9, true, 1.3);
// the far flats stand parallel to the lines, behind the German side; they cast no shadow (backdrops, lit by the room)
// both run on a slight slant (nearer on the right, where the German line comes up the frame), cards overlapping
const SLANT = 0.035;
const flat = (x, z, painter, outline) => { const h = H.popup(outline, painter, { x, z: z + SLANT * x, yaw: -Math.atan(SLANT), res: 0.6 }); h.group.traverse((o) => { o.castShadow = false; }); return h; };
// a far tree line: rounded bare crowns of different heights on short trunks, with a few tall poplars
const treeline = (w, h, seed) => P2.fromDrawing((g) => { const r = P2.rng(seed); D.rect(g, -w / 2, 0, w, h * 0.22);
  for (let x = -w / 2 + 1; x < w / 2 - 1; x += 1.6 + r() * 2.2) { const tall = r() < 0.25, ch = h * (tall ? 0.85 + r() * 0.15 : 0.4 + r() * 0.25), cw = tall ? 0.9 + r() * 0.3 : 1.6 + r() * 1.4;
    D.rect(g, x - 0.15, 0, 0.3, ch * 0.5); D.ell(g, x, ch - cw * (tall ? 1.6 : 0.7), cw, tall ? cw * 2.2 : cw * 0.8); } }, { w: w + 4, h: h * 1.35, res: 30, name: 'treeline' });
const treelinePaint = (P) => { P.gradient(shade(C.poplar, 0.12), shade(C.poplar, -0.08), 0); P.felt(0.3);
  P.marks('hatch', { color: shade(C.poplar, 0.25), alpha: 0.3, size: 0.05, angle: 1.2 }); P.marks('hatch', { color: shade(C.poplar, 0.25), alpha: 0.3, size: 0.05, angle: -1.2 });
  P.layer((g) => { const b = P.box; g.fillRect(b.x0 - 1, b.y0 - 1, b.w + 2, b.h * 0.2 + 1); }, shade(C.poplar, 0.08), { lip: 0.6 });
  P.innerShade('#141a34', { alpha: 0.3, blurPx: 10 }); };
flat(-10, -24.5, treelinePaint, treeline(196, 7, 5));   // one long card: no seams between flats
// the night sky: a tall flat across the back, deep blue with pinprick stars and a pasted paper moon (upper left)
const skyPaint = (moonU) => (P) => { const { box, r } = P;
  P.gradient(C.sky0, C.sky1, 0); P.felt(0.25);
  P.layer((g) => { g.beginPath(); g.moveTo(box.x0 - 1, box.y0 - 1); for (let x = box.x0 - 1; x <= box.x1 + 1; x += 0.8) g.lineTo(x, box.y0 + 6 + 1.2 * Math.sin(x * 0.11) + 0.6 * Math.sin(x * 0.37)); g.lineTo(box.x1 + 1, box.y0 - 1); g.fill(); }, C.farHill, { lip: 0.5, shadow: 0.6 });
  P.layer((g) => { for (let i = 0; i < 240; i++) { const x = box.x0 + r() * box.w, y = box.y0 + 9 + r() * (box.h - 9), s = 0.06 + r() * 0.08; D.ell(g, x, y, s, s); } }, C.star, { lip: 0.2, shadow: 0, shade: 0 });
  P.layer((g) => { for (let i = 0; i < 30; i++) { const x = box.x0 + r() * box.w, y = box.y0 + 11 + r() * (box.h - 11), s = 0.28; D.poly(g, [[x, y + s], [x + s * 0.25, y + s * 0.25], [x + s, y], [x + s * 0.25, y - s * 0.25], [x, y - s], [x - s * 0.25, y - s * 0.25], [x - s, y], [x - s * 0.25, y + s * 0.25]]); } }, C.star, { lip: 0.3, shadow: 0.3 });
  if (moonU != null) {
    const mx = moonU, my = box.y0 + box.h * 0.38;
    P.layer((g) => D.ell(g, mx, my, 3.3, 3.3), P2.mix(C.sky1, C.moon, 0.18), { lip: 0.3, shadow: 0.4 });   // a faint halo disc
    P.layer((g) => D.ell(g, mx, my, 2.0, 2.0), C.moon, { lip: 0.9, shadow: 1 });
    P.draw((g) => { g.globalAlpha = 0.07; g.fillStyle = shade(C.moon, -0.25); for (const [dx, dy, r] of [[-0.45, 0.35, 0.95], [0.55, -0.4, 0.7]]) for (let k = 0; k < 5; k++) D.ell(g, mx + dx, my + dy, r * (1 - k * 0.15), r * (0.85 - k * 0.12)); });   // two faint soft patches
  }
  P.innerShade('#0c1030', { alpha: 0.25, blurPx: 14 }); };
flat(-10, -27.4, skyPaint(-7), P2.shape.rect(200, 30));

// ---- 9b. barbed wire: low dark coils on the far side of each parapet, broken where the paths go through ------------
const wireMat = paperMaterial({ color: C.wire });
function coil(x0, x1, zf) {
  const pts = [], loops = (x1 - x0) / 0.8;
  for (let i = 0; i <= loops * 14; i++) { const t = i / 14, a = t * Math.PI * 2, x = x0 + (x1 - x0) * i / (loops * 14); const r = 0.3 + 0.06 * Math.sin(x * 2.9) + 0.04 * Math.sin(i * 0.37); pts.push(new THREE.Vector3(x + 0.18 * Math.sin(a * 0.5 + x), 0.3 + r * Math.sin(a), zf(x) + r * 1.1 * Math.cos(a) + 0.15 * Math.sin(x * 0.8))); }
  const m = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), pts.length * 2, 0.026, 4, false), wireMat);
  m.castShadow = true; H.scene.add(m);
}
const zWB = (x) => 11 + 1.6 * Math.sin(x * 0.05 + 0.7) - 4.4, zWG = (x) => -15 + 1.8 * Math.sin(x * 0.045 + 2.1) + 5.0;
for (const [a, b] of [[-60, -18], [2, 60]]) for (let x = a; x < b; x += 7.5) coil(x, Math.min(b, x + 6.2), zWB);   // gap at the British path
for (const [a, b] of [[-60, -15], [13, 60]]) for (let x = a; x < b; x += 7.5) coil(x, Math.min(b, x + 6.2), zWG);   // gap at the German path

// ---- 10. life: smoke from the braziers, a thin low mist on no-man's land ----------------------------------------
const life = createLife({ scene: H.scene, camera: H.camera, heroHeight: H.heroHeight, seed: 24, wind: [0.6, -0.2], box: { w: 80, d: 40, h: 8 } });
life.mist({ count: 8, size: [8, 12], y: 0.5, alpha: 0.08, color: '#cfd6e6', night: 1 });
life.setNight(1);
H.onRestart(() => life.reset(H.target));
H.onStep((t, dt) => life.update(dt, H.target));
H.start();
life.reset(H.target);
window.__truce = { lit: lit.length, H };
