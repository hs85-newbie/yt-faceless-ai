// @ts-check
// Edo canal, rainy night: the details the plan's flat masses cannot carry. Painted as bake stages AFTER the plan's
// own stages, on the play layer, in px of the 480x270 frame. Every mark here is built in code: no bitmaps.
//   shopfronts  posts, noren (split shop curtains), a lit entrance behind each
//   upper floor mushiko-mado (slatted plaster windows), one lit from inside
//   chochin     the hanging paper lanterns: cord, dark caps, ribs over the glowing body
//   bridge      rails and posts along the arch, legs into the water, the inlet under it opened to water
//   figure      one walker on the crown: umbrella (bangasa), kimono, a carried chochin
//   boat        gunwale, a pole, a mooring post and its rope
//   water       a broken baked mirror of everything above the bank, then rain rings
//   air         rain streaks in front of everything; willow strands hanging into the top-left corner
import { bakeReflection, makeRng, mixHex } from './engine/pixelcore.js';

/** colours the details use that the plan's palette lacks (each snapped as it is) */
export const EXTRA_COLORS = [
  0x2a3656, 0x34426a, 0x1e2638,              // noren indigo
  0xd8a060, 0xb07040, 0x7a5030, 0x4e3626,    // lit interior / shoji glow / lantern ribs
  0x2e241c, 0x3a2c22, 0x22201e,              // dark wood
  0x8a6a48, 0xa8845a, 0x5e4630,              // umbrella oiled paper
  0x5e6c84, 0x75849c, 0x4a5a74, 0x8c9ab0,    // rain
  0x1c2622, 0x26342c, 0x34463a,              // willow
  0x2a2c36, 0x3a3c48, 0x26283a,              // kimono
  0xb07848,                                  // dimmed upper window
  0x3e4a62, 0x56647c, 0x66748c, 0x343f55,    // mist-plane houses: wall, roof (catches the sky), ridge, eave
  0x2e3850, 0x46526a, 0x56627a, 0x262f44,    // roofs-plane houses
  0x343c4e, 0x262e3e, 0x3c4658, 0x1e2534,    // town-plane houses
];

/** the far rows of houses: [plane, base y (share), house width px [lo, hi], wall px [lo, hi], wall, roof, ridge, eave, seed] */
const ROWS = [
  ['mist', 0.27, [20, 40], [3, 8], 0x3e4a62, 0x56647c, 0x66748c, 0x343f55, 11],
  ['roofs', 0.32, [22, 40], [4, 11], 0x2e3850, 0x46526a, 0x56627a, 0x262f44, 12],
  ['town', 0.38, [22, 42], [5, 12], 0x343c4e, 0x262e3e, 0x3c4658, 0x1e2534, 13],
];

/** @param {any} B @param {number} W @param {number} H */
export function detailStages(B, W, H) {
  const play = B.layerOf.play;
  const fy = (f) => Math.round(f * H), fx = (f) => Math.round(f * W);
  const BANK = fy(0.6), WATER = fy(0.645);
  // the bridge deck's top, as the plan's outline gives it (crown at 0.72, 0.458; feet at 0.555 / 0.885, 0.605)
  const CX = fx(0.72), CY = fy(0.458), FOOTL = fx(0.555), FOOTR = fx(0.885), FOOTY = fy(0.605);
  const deckY = (x) => { const s = (x - CX) / ((x < CX ? CX - FOOTL : FOOTR - CX)); return CY + (FOOTY - CY) * Math.pow(Math.abs(s), 1.6); };

  return [{ name: 'edo:sky', paint(ctx) {
    // low rain cloud: long soft bands a step or two off the sky, so the night is not one flat plate
    const K = ctx.layers[B.layerOf.sky];
    if (!K) return;
    const rng = makeRng(77), bands = [[0.02, 0x22304a], [0.06, 0x1e2a40], [0.1, 0x22304a], [0.14, 0x26344e], [0.17, 0x1e2a40]];
    for (const [y0, c] of bands) {
      let x = -rng.int(0, 40);
      while (x < W) {
        const w = rng.int(50, 140), y = fy(y0) + rng.int(-4, 4), h = rng.int(2, 5);
        for (let r = 0; r < h; r++) { const inset = Math.abs(r - (h >> 1)) * 6; for (let i = x + inset; i < x + w - inset; i++) if (i >= 0 && i < W && K.has(i, y + r)) K.put(i, y + r, c); }
        x += w + rng.int(10, 60);
      }
    }
  } }, { name: 'edo:far-houses', paint(ctx) {
    // each back plane: a row of houses in side view, hipped roofs (a trapezoid with a ridge line) and some gable ends
    // (a triangle), overlapping at random heights; the plane's haze fades them by itself
    for (const [plane, base, wr, hr, wall, roof, ridge, eave, seed] of ROWS) {
      const L = ctx.layers[B.layerOf[plane]];
      if (!L) continue;
      const rng = makeRng(seed), yb = fy(base);
      L.brush({ ztest: false, occ: 0, emis: 0, nx: 0, ny: 0, z: ctx.defs[B.layerOf[plane]].z });
      const pl = (flat, c) => L.poly(flat.reduce((a, v, i) => (i % 2 ? a[a.length - 1].push(v) : a.push([v]), a), /** @type {number[][]} */ ([])), c);
      for (let x = -rng.int(0, 10); x < W;) {
        const w = rng.int(wr[0], wr[1]), ey = yb - rng.int(hr[0], hr[1]), rh = Math.max(3, Math.round(w * (0.16 + rng() * 0.08)));
        L.brush({ nx: 0, ny: 0 }); L.rect(x, ey, w, yb - ey + 2, wall);
        L.brush({ nx: 0, ny: -0.8 });   // roofs face the sky: the key models wall and roof apart
        if (rng() < 0.15) {                                              // gable end toward us
          const mx = x + (w >> 1);
          pl([x - 2, ey + 1, mx, ey - rh - 2, x + w + 2, ey + 1], roof);
          L.line(x - 2, ey + 1, mx, ey - rh - 2, ridge); L.line(mx, ey - rh - 2, x + w + 2, ey + 1, ridge);
        } else {                                                         // hipped roof seen from the side
          const inset = Math.round(rh * 0.9);
          pl([x - 2, ey + 1, x + w + 2, ey + 1, x + w - inset, ey - rh, x + inset, ey - rh], roof);
          L.rect(x + inset, ey - rh, w - 2 * inset, 1, ridge);
        }
        L.brush({ nx: 0, ny: 0.5 }); L.rect(x - 2, ey + 1, w + 4, 1, eave);
        x += w - rng.int(0, Math.round(w * 0.25)) + rng.int(0, 3);
      }
    }
  } }, { name: 'edo:details', paint(ctx) {
    const P = ctx.layers[play], z0 = ctx.defs[play].z, rng = makeRng(1820);
    const near = (d) => Math.max(0.05, z0 - d);
    /** flat [x, y, x, y, …] to the [[x, y], …] PixelBuf.poly takes */
    const poly = (flat, c) => P.poly(flat.reduce((a, v, i) => (i % 2 ? a[a.length - 1].push(v) : a.push([v]), a), /** @type {number[][]} */ ([])), c);
    P.brush({ ztest: false, occ: 0, emis: 0, nx: 0, ny: 0, mat: null, z: near(0.01) });

    // ---- inlet under the bridge: the stone bank stops, water runs in under the arch
    const inL = fx(0.585), inR = fx(0.855);
    P.brush({ mat: { reflect: 0.7, gloss: 0, receive: 0.06 }, z: z0 });
    P.rect(inL, BANK, inR - inL, WATER - BANK, 0x1c2838);
    P.brush({ mat: null, z: near(0.01) });
    P.rect(inL - 2, BANK, 2, WATER - BANK, 0x3a3e46); P.rect(inR, BANK, 2, WATER - BANK, 0x3a3e46);   // cut stone ends

    // ---- kura: dark board wainscot on the lower wall, a small barred window
    const kx = fx(0.86);
    P.rect(kx, fy(0.53), W - kx, BANK - fy(0.53), 0x2e241c);
    for (let x = kx + 2; x < W; x += 4) P.rect(x, fy(0.53), 1, BANK - fy(0.53), 0x22201e);
    P.rect(fx(0.92), fy(0.43), 10, 8, 0x22201e); for (let i = 1; i < 10; i += 3) P.rect(fx(0.92) + i, fy(0.43), 1, 8, 0x5e5446);

    // ---- shopfronts: posts, noren, lit entrance
    const shops = [{ x0: 0, x1: fx(0.28), y0: fy(0.48), door: fx(0.2) }, { x0: fx(0.28), x1: fx(0.54), y0: fy(0.49), door: fx(0.33) }];
    for (const s of shops) {
      for (let x = s.x0 + 1; x < s.x1 - 2; x += 22 + rng.int(0, 6)) P.rect(x, s.y0, 2, BANK - s.y0, 0x2e241c);
      P.rect(s.x0, s.y0, s.x1 - s.x0, 2, 0x22201e);                       // the beam under the eave
      const dw = 30, dx = s.door - dw / 2;
      P.brush({ emis: 34 }); P.rect(dx, s.y0 + 2, dw, BANK - s.y0 - 3, 0x7a5030); P.brush({ emis: 0 });
      P.rect(dx, BANK - 2, dw, 1, 0x4e3626);                               // threshold
      for (let i = 0; i < 4; i++) {                                         // noren: four panels, slits between
        const px = dx + i * 7 + 1, h = 11 + (i % 2);
        P.rect(px, s.y0 + 2, 6, h, i % 2 ? 0x2a3656 : 0x34426a);
        P.rect(px, s.y0 + 2 + h - 1, 6, 1, 0x1e2638);
      }
    }

    // ---- upper floors: mushiko-mado, slats over a dark (or lit) opening
    const wins = [[fx(0.05), fy(0.385), 30, 0], [fx(0.17), fy(0.385), 26, 1], [fx(0.34), fy(0.405), 28, 1], [fx(0.45), fy(0.405), 22, 0]];
    for (const [x, y, w, lit] of wins) {
      if (lit) P.brush({ emis: 45 });
      P.rect(x, y, w, 9, lit ? 0xb07848 : 0x22201e);
      P.brush({ emis: 0 });
      for (let i = 0; i < w; i += 3) P.rect(x + i, y, 2, 9, 0x8a7c68);
      P.rect(x - 1, y - 1, w + 2, 1, 0x5e5446); P.rect(x - 1, y + 9, w + 2, 1, 0x5e5446);
    }

    // ---- chochin under the eaves (bodies are the plan's lamp shapes; cord, caps and ribs here)
    const lantern = (x, y, w, h) => {
      P.rect(x + (w >> 1), y - 3, 1, 3, 0x22201e);
      P.rect(x, y, w, 1, 0x22201e); P.rect(x, y + h - 1, w, 1, 0x22201e);
      P.brush({ emis: 96 });
      for (let j = 2; j < h - 1; j += 3) P.rect(x, y + j, w, 1, 0xb07040);
      P.brush({ emis: 0 });
    };
    lantern(fx(0.14), fy(0.5), 8, 8); lantern(fx(0.45), fy(0.505), 8, 8);

    // ---- bridge: posts and rail along the deck, legs into the water
    for (let x = FOOTL + 6; x <= FOOTR - 6; x += 11) {
      const y = Math.round(deckY(x));
      P.rect(x, y - 7, 2, 7, 0x3a2c22);
    }
    for (let x = FOOTL + 6; x <= FOOTR - 5; x++) {
      const y = Math.round(deckY(x)) - 7;
      P.put(x, y, 0x4e3626); P.put(x, y + 1, 0x2e241c);
    }
    for (let x = FOOTL + 4; x <= FOOTR - 4; x++) P.put(x, Math.round(deckY(x)) + 4, 0x2e241c);   // the underside: one beam line
    for (const lx of [fx(0.63), fx(0.665), fx(0.775), fx(0.81)]) {
      const top = Math.round(deckY(lx)) + 5;
      P.rect(lx, top, 2, WATER + 3 - top, 0x2e241c);
    }

    // ---- the walker, a little short of the crown: kimono with legs and geta, a wide oil-paper umbrella with ribs,
    //      a small chochin on a short stick held forward
    const fxc = fx(0.695), foot = Math.round(deckY(fxc)) - 1;
    P.brush({ z: near(0.02) });
    P.rect(fxc - 2, foot - 3, 1, 3, 0x22201e); P.rect(fxc + 1, foot - 3, 1, 3, 0x22201e);      // legs
    P.rect(fxc - 3, foot, 2, 1, 0x22201e); P.rect(fxc + 1, foot, 2, 1, 0x22201e);              // geta
    poly([fxc - 3, foot - 19, fxc + 3, foot - 19, fxc + 4, foot - 12, fxc + 3, foot - 3, fxc - 3, foot - 3, fxc - 4, foot - 12], 0x1e2638);   // kimono
    P.rect(fxc - 4, foot - 12, 8, 2, 0x3a3c48);                                                 // obi
    P.rect(fxc + 3, foot - 17, 2, 5, 0x26283a);                                                 // sleeve
    P.rect(fxc - 1, foot - 23, 4, 4, 0x3a3c48);                                                 // head
    P.rect(fxc + 4, foot - 12, 1, 9, 0x5e4630); P.rect(fxc + 5, foot - 17, 1, 5, 0x5e4630);     // lantern-side edge of the kimono
    const ax = fxc - 1, ay = foot - 31;                                                         // umbrella apex
    P.line(ax, ay, fxc + 2, foot - 14, 0x22201e);                                               // shaft to the hand
    poly([ax, ay, ax + 15, foot - 26, ax + 15, foot - 25, ax - 15, foot - 23, ax - 15, foot - 24], 0x8a6a48);
    poly([ax, ay, ax + 15, foot - 26, ax + 15, foot - 25, ax + 4, foot - 26], 0xa8845a);       // side toward the lantern
    for (const rx of [-15, -9, -4, 5, 10, 15]) P.line(ax, ay, ax + rx, foot - 25 + Math.round(rx / -15), 0x5e4630);   // ribs
    P.line(ax - 15, foot - 23, ax + 15, foot - 25, 0x5e4630);                                  // rim
    P.rect(ax, ay - 1, 1, 1, 0x5e4630);                                                         // finial
    const lx = fx(0.722), ly = fy(0.43);
    P.line(fxc + 4, foot - 13, lx + 2, ly - 3, 0x22201e);                                       // the stick
    P.rect(lx + 2, ly - 3, 1, 3, 0x22201e);                                                     // cord
    P.rect(lx, ly, 5, 1, 0x22201e); P.rect(lx, ly + 5, 5, 1, 0x22201e);                         // lantern caps
    P.brush({ z: near(0.01) });

    // ---- boat: gunwale, pole, mooring post and rope
    const by = fy(0.745);
    P.rect(fx(0.09), by, fx(0.41) - fx(0.09), 1, 0x7a5030);
    P.line(fx(0.15), by - 3, fx(0.36), by + 1, 0x5e4630);
    const post = fx(0.055);
    P.rect(post, fy(0.69), 3, fy(0.8) - fy(0.69), 0x3a2c22); P.rect(post, fy(0.69), 3, 1, 0x5e4630);
    P.line(post + 3, fy(0.70), fx(0.09), by + 1, 0x4e3626);
    P.line(fx(0.09), by + 1, fx(0.1), by + 2, 0x4e3626);
  } }, { name: 'edo:water', paint(ctx) {
    const P = ctx.layers[play];
    // the broken mirror: rows of everything above the bank, one step toward the water's own tone, slipping as they go
    bakeReflection(P, P, { axis: 'y', line: WATER, y: WATER, h: 46, onMat: true, row: 2, jitter: 1, gap: 0.55, stretch: 1, emis: 0.6, seed: 7,
      tone: (c, under, reflect) => mixHex(under, c, reflect * 0.5) });
    const rng = makeRng(42), z0 = ctx.defs[play].z;
    // each lantern's own reflection: broken warm dashes straight under it, reaching its mirrored place and a little past
    P.brush({ ztest: false, occ: 0, mat: { unlit: true }, z: Math.max(0.05, z0 - 0.03) });
    for (const [lx, ly, w] of [[fx(0.722) + 2, fy(0.44), 5], [fx(0.14) + 4, fy(0.515), 4], [fx(0.45) + 4, fy(0.52), 4]]) {
      const yEnd = 2 * WATER - ly + 6;
      for (let y = WATER + 2, k = 0; y < Math.min(H - 1, yEnd); y += 2 + (k % 3 === 0 ? 1 : 0), k++) {
        const dw = Math.max(1, w - Math.floor(k / 5)) + ((k * 7) % 3), dx = ((k * 5) % 5) - 2;
        if (fx(0.08) < lx && lx < fx(0.45) && y > fy(0.73) && y < fy(0.8)) continue;   // hidden by the boat
        P.brush({ emis: 40 }); P.rect(lx + dx - (dw >> 1), y, dw, 1, k % 4 === 0 ? 0xd8a060 : 0xb07040);
      }
    }
    P.brush({ emis: 0 });
    P.brush({ ztest: false, occ: 0, emis: 0, mat: { unlit: true }, z: Math.max(0.05, z0 - 0.06) });
    for (const cx of [fx(0.14) + 4, fx(0.45) + 4, fx(0.722) + 2]) {         // gentle ripples, only where a lamp lights the water
      for (let i = 0; i < 9; i++) {
        const x = cx + rng.int(-22, 22), y = WATER + 4 + rng.int(0, 40);
        if (x > fx(0.08) && x < fx(0.45) && y > fy(0.73) && y < fy(0.8)) continue;   // not on the boat
        P.rect(x, y, rng.int(2, 4), 1, 0x3c4a62);
      }
    }
    // rain: thin slanted streaks, sparse, longer and paler near
    for (let i = 0; i < 150; i++) {
      const x0 = rng.int(-20, W), y0 = rng.int(-6, H), len = rng.int(4, 8), c = rng() < 0.25 ? 0x5e6c84 : 0x4a5a74;
      for (let j = 0; j < len; j++) { const x = x0 + Math.floor((y0 + j) / 4) - Math.floor(y0 / 4), y = y0 + j; if (x >= 0 && x < W && y >= 0 && y < H) P.put(x, y, c); }
    }
    // willow: a leaf mass along the top-left edge and dense strands hanging from it, three tones (the framing layer)
    P.brush({ z: Math.max(0.05, z0 - 0.1) });
    const WT = [0x1c2622, 0x26342c, 0x34463a];
    for (let x = 0; x < 150; x++) {                                         // the crown: a scalloped band
      const d = 10 + Math.round(4 * Math.sin(x / 7) + 3 * Math.sin(x / 3.1)) - Math.floor(x / 14);
      for (let y = 0; y < d; y++) P.put(x, y, WT[(x >> 2) % 3 === 0 && y > d - 4 ? 2 : y < 3 ? 0 : 1]);
    }
    for (let i = 0; i < 46; i++) {
      const sx = 1 + i * 3 + rng.int(0, 2), sy = 6, len = Math.max(14, 120 - i * 2 - rng.int(0, 40));
      const tone = WT[i % 3];
      for (let j = 0; j < len; j++) {
        const x = sx + Math.round(Math.sin(j / 15 + i) * 1.3) + Math.floor(j / 22);
        P.put(x, sy + j, tone); P.put(x + 1, sy + j, tone);
        if (j % 3 === 1 && j > 3) P.put(x + ((i + j) % 2 ? 2 : -1), sy + j, WT[(i + 1) % 3]);   // leaves
      }
    }
  } }];
}
