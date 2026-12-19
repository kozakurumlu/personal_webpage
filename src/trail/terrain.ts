import { blend, Brush, clamp, ellipse, hash, noise, Palette, paper, smooth } from "./paint";
import { finish } from "./finish";
import { runner } from "./runner";

// Ink stamps are generated from seeded branches. The alpha masks are shared
// across depths, with new pigment mixed for each frame's light.
function firs(compact: boolean) {
  const width = compact ? 144 : 240;
  const height = compact ? 324 : 540;
  const mask = paper(4 * width, height);
  mask.scale(width / 240, height / 540);
  const segments = compact ? 12 : 32;
  for (let i = 0; i < 4; i++) {
    mask.save();
    mask.translate(120 + i * 240, 0);
    const width = 65 + 14 * i;
    mask.beginPath();
    mask.moveTo(-5, 540);
    mask.lineTo(0, 0);
    mask.lineTo(5, 540);
    mask.fill();
    for (let j = 1; j < 180; j++) {
      const side = j % 2 ? -1 : 1;
      const y = j * (2.16 + 0.26 * hash(i + 3));
      const reach = side * width * (0.09 + 0.91 * (j / 180) ** 0.7) * (0.4 + 0.6 * hash(j + i * 535));
      const drop = 10 + hash(j + 225) * (10 + Math.abs(reach) * 0.52);
      mask.beginPath();
      mask.moveTo(0, y);
      for (let f = 0; f <= segments; f++) {
        const t = f / segments;
        const length = hash(j * 87 + f) * Math.min(31, 12 + 0.25 * Math.abs(reach)) * (1 - t * 0.7);
        mask.lineTo(reach * t, y + drop * (1 - (1 - t) ** 2) - length);
      }
      for (let f = segments; f >= 0; f--) {
        const t = f / segments;
        mask.lineTo(reach * t, y + drop * (1 - (1 - t) ** 2) + hash(j * 56 + f) * 16);
      }
      mask.fill();
    }
    mask.restore();
  }
  const ink = paper(4 * width, height);
  let lastColor: string;
  const tint = (color: string) => {
    if (color === lastColor) return ink.canvas;
    lastColor = color;
    ink.globalCompositeOperation = "copy";
    ink.drawImage(mask.canvas, 0, 0);
    ink.globalCompositeOperation = "source-in";
    ink.fillStyle = color;
    ink.fillRect(0, 0, 4 * width, height);
    return ink.canvas;
  };
  return { width, height, tint };
}

function grasses() {
  const mask = paper(240, 140);
  for (let j = 1; j < 270; j++) {
    const x = hash(j) * 210 + 15;
    const h = (20 + hash(j + 700) * 112) * (1 - Math.abs(x - 120) / 140);
    const a = hash(j * 865) * 70 - 35;
    mask.beginPath();
    mask.moveTo(x - 3, 140);
    mask.quadraticCurveTo(x - 2, 140 - h * 0.64, x + a, 140 - h);
    mask.quadraticCurveTo(x + 3, 140 - h * 0.61, x + 3, 140);
    mask.fill();
  }
  const tint = paper(240, 140);
  return (color: string) => {
    tint.globalCompositeOperation = "copy";
    tint.drawImage(mask.canvas, 0, 0);
    tint.globalCompositeOperation = "source-in";
    tint.fillStyle = color;
    tint.fillRect(0, 0, 240, 140);
    return tint.canvas;
  };
}

function bend(t: number) {
  return 3.4 * Math.sin(t * 0.218) + 1.8 * Math.sin(t * 0.38 - 1.4) + 5.8 * Math.sin(t * 0.09 + 0.55);
}

export function terrain(compact: boolean) {
  const trees = firs(compact),
    brush = grasses();
  return function foreground(c: Brush, w: number, p: number, colors: Palette, scaleFactor = 1) {
    const fineDetail = scaleFactor > 0.7;
    const { ink, meadow, path, slope, sun, haze } = colors;
    const metres = p * 6.0;
    const camera = bend(metres + 5);
    // Follow the trail tangent so the ground approaches from directly ahead.
    const heading = (bend(metres + 5.5) - bend(metres + 4.5));
    const vanishing = 552;
    const horizontal = Math.min(1.35, w / 950);
    const forest = Math.exp(-((p - 2) ** 2) * 2) + 0.72 * Math.exp(-((p - 6.9) ** 2));
    const daylight = smooth(p - 2) * (1 - smooth(p - 4));
    const night = smooth(p - 6.1);
    const clearing = smooth((p - 7) / 0.55);
    // The gate stands slightly behind the runner at the end of the last leg.
    const gateDepth = 4.58 + (8 - p) * 6;
    const silhouette = trees.tint(ink);
    const tuft = brush(blend(ink, meadow, 0.16));
    const sand = blend(path, haze, 0.22);
    const shadow = blend(path, meadow, 0.44);
    const rock = blend(ink, slope, 0.5);
    const flowers = blend("#ffc969", "#eb6639", smooth(p - 3));
    const meadowDepth = blend(meadow, slope, 0.62);
    const wash = c.createLinearGradient(0, vanishing, 0, 800);
    wash.addColorStop(0, meadowDepth);
    wash.addColorStop(0.42, meadow);
    wash.addColorStop(1, blend(meadow, ink, 0.64));
    const scale = (z: number) => 320 / z;
    const center = (z: number) =>
      w * 0.5 + horizontal * scale(z) *
        (bend(z + metres) - camera - heading * (z - 5) * Math.exp(-(((z - 5) / 5) ** 2)));
    const elevation = (z: number) => vanishing + 806 / z;
    const bank = (offset: number, z: number) =>
      Math.min(1, Math.max(0, offset - 1.4) * 0.21) *
      (13 + 10 * Math.sin(0.19 * (z + metres) + offset * 0.32));
    // The lake comes into view above the tree line, behind the near hillside.
    c.globalAlpha = daylight;
    c.fillStyle = blend("#329eb6", haze, 0.29);
    c.beginPath();
    c.moveTo(0, 505);
    c.quadraticCurveTo(w * 0.55, 499, w, 505);
    c.lineTo(w, 690);
    c.lineTo(0, 690);
    c.fill();
    c.fillStyle = haze;
    c.globalAlpha = daylight * 0.48;
    for (let i = 1; daylight > 0 && i < 185; i += compact ? 3 : 1) {
      c.fillRect(w * (hash(i + 8) * 0.74 + 0.11), 505 + hash(i + 765) * 86, hash(i * 3) * 45, 1);
    }
    c.globalAlpha = 1;
    for (const side of [-1, 1]) {
      c.fillStyle = blend(slope, ink, 0.32);
      c.beginPath();
      for (let i = 0; i <= 200; i++) {
        const t = i / 200;
        c.lineTo(
          w * (0.5 + side * (0.5 - 0.47 * t)),
          454 + 118 * t + noise(t * 9 + side * p) * 29 + noise(t * 116) * 9 + daylight * 13,
        );
      }
      c.lineTo(side < 0 ? 0 : w, 800);
      c.fill();
    }
    c.fillStyle = wash;
    c.beginPath();
    for (let x = 0; x <= w + 4; x += 4) {
      const side = Math.abs(x / w - 0.5);
      c.lineTo(
        x,
        544 + side * (100 * daylight - 54) + noise(x / 110 + p * 3) * 17 + noise(x / 7 + p * 9) * 5,
      );
    }
    c.lineTo(w, 800);
    c.lineTo(0, 800);
    c.fill();
    // Grouped trees along the valley edges, with soft receding contours.
    for (let i = 0; daylight < 1 && i < 380; i += compact ? 3 : 1) {
      const u = (hash(i + 133) + p * 0.036) % 1;
      const edge = smooth((Math.abs(u - 0.5) - 0.09) * 3);
      const y = 551 + edge * 84 + hash(i * 5) * 21;
      const h = edge * (42 + hash(i * 11) * 130);
      if (h < 2) continue;
      c.globalAlpha = edge * (0.72 - daylight * 0.72);
      c.drawImage(silhouette, (i % 4) * trees.width, 0, trees.width, trees.height, u * w - h * 0.2, y - h, h * 0.4, h);
    }
    c.globalAlpha = 1;
    // A tapered ribbon with two rough verges and sunlit worn centre.
    const samples = compact || !fineDetail ? 100 : 260;
    for (const edge of [1.52, 1.27, 0.91]) {
      c.fillStyle = edge > 1.4 ? shadow : edge > 1 ? path : sand;
      c.beginPath();
      for (const side of [-1, 1]) {
        for (let i = 0; i <= samples; i++) {
          const k = side === -1 ? i : samples - i;
          const z = 3.22 * Math.pow(43, k / samples);
          const jag = noise((z + metres) * 4 + side * 247) * 0.26 + noise((z + metres) * 15) * 0.09;
          c.lineTo(center(z) + side * (edge + jag) * scale(z), elevation(z));
        }
      }
      c.fill();
    }

    // Far pines, then nearby trees, scree, grasses and alpine flowers in
    // descending depth. Each sample lives at a fixed position in world space.
    const start = Math.floor((metres + 114) * 8);
    const end = Math.floor((metres + 3.24) * 8);
    // Sample a fixed subset of the world on narrow screens. Aligning to the
    // world grid keeps the same plants in view as the camera advances.
    const step = compact ? 3 : 1;
    for (let i = start - (start % step); i > end; i -= step) {
      const z = i / 8 - metres;
      // Keep the near silhouettes stable. At low resolution the distant
      // trees overlap heavily and the smallest flowers are subpixel.
      if (!fineDetail && z > 36 && i % 2) continue;
      const s = scale(z),
        x = center(z),
        y = elevation(z);
      for (const side of [-1, 1]) {
        c.globalAlpha = smooth((114 - z) / 34);
        const seed = i * side;
        const lateral = 1.65 + hash(seed + 1245) * (0.15 * z + 10);
        const tx = x + side * lateral * s;
        const ty = y - bank(lateral, z) - lateral * s * 0.12;
        const near = smooth((30 - z) / 24);
        const pineHeight = s * (1.2 + hash(seed + 4623) ** 2 * 6.8) * (1 + forest * 0.57);
        const pineWidth = pineHeight * 0.46;
        const cover =
          smooth((0.42 + 0.32 * forest - daylight * 0.34 - near * 0.22 - hash(seed + 14)) * 7) *
          smooth(lateral - 2.1 - near * (2.2 - forest * 1.6)) *
          (1 - clearing * smooth((14 - z) / 7));
        if (tx > -pineWidth && tx < w + pineWidth && cover > 0 && (daylight < 1 || z < 17)) {
          const middle = 1 - clamp(Math.abs(tx - w / 2) / (w * 0.4));
          const treeTop = compact ? 355 + 140 * middle : 190 + 305 * middle;
          const h = Math.min(pineHeight, ty - treeTop);
          c.globalAlpha *=
            (0.3 + 0.7 * smooth((48 - z) / 40)) * cover * (1 - daylight * smooth((z - 9) / 8));
          c.fillStyle = ink + "80";
          ellipse(c, tx, ty, pineWidth * 0.41, h * 0.028);
          c.drawImage(silhouette, (i % 4) * trees.width, 0, trees.width, trees.height, tx - h * 0.21, ty - h, h * 0.42, h);
          c.globalAlpha = smooth((114 - z) / 34);
        }
        if (night > 0 && z > 30 && z < 66 && hash(seed + 4) < 0.57) {
          c.fillStyle = sun;
          c.globalAlpha = night * smooth((z - 30) / 9) * smooth((66 - z) / 9);
          ellipse(c, tx, ty, hash(seed) * 1.9 + 0.35, 1.3);
          c.globalAlpha = 1;
        }
        if (z > 36 || (!fineDetail && z > 14 && i % 2)) continue;
        // Keep vegetation off the cleared strip across the finish chute.
        c.globalAlpha *= 1 - clearing * smooth((6 - z) * 0.85);
        for (let n = 0; n < (z < 14 ? 7 : 2); n++) {
          const key = seed * 211 + n * 73;
          const d = hash(key + 74);
          const dx = d < 0.25 ? d * 5 : 1.21 + ((d - 0.25) * 4.4) ** 2;
          const u = x + side * dx * s,
            v = y - (dx > 1.4 ? bank(dx, z) : 0);
          if (u < -50 || u > w + 50) continue;
          const size = s * (0.06 + hash(key + 46) ** 3 * 0.43) * (1 + smooth((dx - 1.5) / 4) * 1.8);
          if (dx < 1.25) {
            c.fillStyle = hash(key + 34) < 0.34 ? shadow : path;
            ellipse(c, u, v, size * 0.44, size * 0.06);
          } else if (hash(key + 119) < 0.28) {
            c.fillStyle = ink;
            c.beginPath();
            c.moveTo(u - size, v);
            c.lineTo(u - size * 0.44, v - size * 0.62);
            c.lineTo(u + size * 0.53, v - size * 0.4);
            c.lineTo(u + size, v);
            c.fill();
            c.fillStyle = rock;
            c.beginPath();
            c.moveTo(u - size, v);
            c.lineTo(u - size * 0.44, v - size * 0.62);
            c.lineTo(u + size * 0.53, v - size * 0.4);
            c.lineTo(u - size * 0.32, v - size * 0.36);
            c.fill();
          } else {
            c.drawImage(tuft, u - size * 1.4, v - size, size * 2.8, size * 1.16);
            if (hash(key + 13) < 0.27 && night < 0.7 && (fineDetail || z < 10)) {
              c.fillStyle = flowers;
              for (let f = 0; f < 5; f++)
                ellipse(
                  c,
                  u + (hash(f + key) - 0.5) * size * 1.55,
                  v - size * (0.4 + 0.72 * hash(f + 7 + key)),
                  s * 0.036,
                  s * 0.027,
                );
            }
          }
        }
      }
      if (z >= 5 && z < 5 + step / 8) {
        c.globalAlpha = 1;
        if (p > 7.18) finish(c, w, p, center(gateDepth), elevation(gateDepth), gateDepth);
        runner(c, center(5), elevation(5), metres);
      }
    }
    c.globalAlpha = 1;
    // Near silhouettes pass the edges of the lens faster than distant ridges.
    for (const side of [-1, 1]) {
      for (let i = 0; i < 11; i++) {
        const t = (i / 11 + p * 0.47) % 1;
        const fullHeight = (135 + hash(754 + i * side) * 380) * (1 - daylight * 0.66) * (0.6 + t * 0.8);
        const h = compact ? Math.min(fullHeight, 345 + t * 115) : fullHeight;
        const x = w * (0.5 + side * (0.29 + t * 0.4));
        c.globalAlpha = smooth(t * 5) * smooth((1 - t) * 6) * (1 - daylight * 0.5) * (1 - clearing);
        c.drawImage(
          silhouette,
          (i % 4) * trees.width,
          0,
          trees.width,
          trees.height,
          x - h * 0.22,
          700 + t * 115 - h,
          h * 0.44,
          h,
        );
      }
      c.globalAlpha = 1 - clearing * 0.85;
      for (let i = 0; i < 46; i++) {
        const t = (i / 46 + p * 0.18) % 1;
        const x = w * (0.5 + side * (0.19 + t * 0.5));
        const h = (44 + hash(i * side + 34) * 151) * smooth(t * 3) * smooth((1 - t) * 6);
        c.drawImage(tuft, x - h, 838 - h, h * 2, h);
      }
    }
    c.globalAlpha = 1;
  };
}
