import { blend, Brush, clamp, ellipse, gradient, hash, noise, Palette, smooth } from "./paint";

// Coordinates use an 800-unit high viewport throughout.
export function sky(c: Brush, w: number, p: number, light: Palette, compact: boolean) {
  const { sky, haze, sun } = light;
  const night = smooth((p - 6) / 1.1);
  c.fillStyle = gradient(c, 0, 508, sky, blend(sky, haze, 0.38), haze);
  c.fillRect(0, 0, w, 800);

  if (night > 0) {
    c.fillStyle = "#fff7d7";
    const stars = compact ? 145 : 350;
    for (let i = 1; i < stars; i++) {
      c.globalAlpha = night * (0.23 + 0.65 * hash(i + 47));
      const radius = 0.4 + 1.15 * hash(i + 78) ** 5;
      ellipse(c, w * hash(i + 672), 475 * hash(i + 943), radius, radius);
    }
    c.globalAlpha = 1;
    // On phones the space beside the kilometre label stays clear even when
    // the paragraph wraps. Keep the crescent there as the night rolls in.
    const x = compact ? w * (0.08 + 0.045 * night) : w * (0.12 + 0.09 * night);
    const y = compact ? (w > 800 ? 275 : 142 - 24 * night) : 420 - 112 * night;
    c.save();
    c.translate(x, y);
    if (compact) {
      const scale = Math.min(0.75, (0.05 * w) / 28);
      c.scale(scale, scale);
    }
    c.beginPath();
    c.arc(0, 0, 28, -0.65, 3.72);
    c.bezierCurveTo(-22, 14, 13, 19, 28 * Math.cos(-0.65), 28 * Math.sin(-0.65));
    c.fill();
    c.restore();
  }

  const sunX = w * (0.5 + 0.32 * Math.sin(0.88 * p + 0.43));
  const sunY = 348 - 370 * Math.sin((Math.PI * p) / 6.05) - 24 * Math.sin(p * 1.9);
  if (sunY < 550) {
    const glow = c.createRadialGradient(sunX, sunY, 22, sunX, sunY, 290);
    glow.addColorStop(0, sun + "52");
    glow.addColorStop(1, sun + "00");
    c.fillStyle = glow;
    c.fillRect(0, 0, w, 560);
    c.fillStyle = blend(sun, "#fffbca", 0.57);
    ellipse(c, sunX, sunY, 31, 31);
  }

  c.globalAlpha = 0.48 * (1 - night);
  for (let i = 0; night < 1 && i < 20; i++) {
    const x = (((hash(i + 22) * 1.7 + p * 0.063) % 1.7) - 0.35) * w;
    const y = 230 + hash(i + 138) * 179;
    const breadth = 52 + hash(32 + i) * 124;
    if (x + breadth < 0 || x - breadth > w) continue;
    c.fillStyle = i % 3 ? haze : blend(haze, light.far, 0.43);
    c.beginPath();
    for (let n = -55; n <= 55; n += compact ? 2 : 1) {
      const high = Math.max(0, 1 - Math.abs(n) / 55);
      c.lineTo(
        x + (breadth * n) / 55,
        y - (7 + 16 * noise(n * 0.075 + i * 81) + 4 * noise(n * 0.49 + i * 11)) * high,
      );
    }
    c.fill();
  }
  c.globalAlpha = 1;
}

export function birds(c: Brush, w: number, p: number, light: Palette, compact: boolean) {
  if (p >= 6.5) return;
  c.strokeStyle = light.ink;
  c.lineWidth = 1.5;
  const glide = Math.sin(p * 1.25);
  // In portrait the flock crosses the valley below the links. In landscape
  // it stays in the open sky to the left of the wide text panel.
  const sideways = compact && w > 800;
  const lead = sideways
    ? w * (0.121 + 0.014 * glide)
    : compact
      ? w * (0.55 + 0.09 * glide)
      : w * (0.34 + 0.26 * glide);
  for (let i = 0; i < 5; i++) {
    const drift = Math.sin(p * 2 + i * 0.7);
    const x = lead - (compact ? 21 : 26) * i;
    const y = sideways
      ? 268 - i * 9 + 18 * drift
      : compact
        ? 427 - i * 3 + 8 * drift
        : 375 - i * 8 + 23 * drift;
    const flap = 5 * Math.sin(p * 17 + i) - 2;
    c.beginPath();
    c.moveTo(x - 8, y + flap);
    c.quadraticCurveTo(x - 2, y - 3, x, y);
    c.quadraticCurveTo(x + 2, y - 3, x + 8, y + flap);
    c.stroke();
  }
}

function ridge(x: number, seed: number) {
  const n = x + seed * 4821;
  return (
    noise(n / 236) * 0.91 +
    noise(n / 93) * 0.46 +
    noise(n / 34) * 0.2 +
    noise(n / 13) * 0.093 +
    noise(n / 5) * 0.044 +
    noise(n / 2) * 0.02
  );
}

// Build silhouettes and sunlit facets once. Individual ranges translate at
// different rates so the pass opens up as the camera rounds each corner.
export function ridges(w: number) {
  return Array.from({ length: 7 }, (_, layer) => {
    const face = new Path2D(),
      lit = new Path2D(),
      snow = new Path2D();
    const speed = 12 + layer * layer * 1.9;
    const alpine = layer === 1 || layer === 2;
    const step = layer > 3 ? 1 : 2;
    const height = (x: number) => {
      const scale = alpine ? 153 : 78;
      const valley = Math.cos(x / (w * 0.18 + 44) - layer * 0.8);
      const rise = clamp(Math.abs(x - w * 0.5) / (w * 0.47));
      return 450 + 18 * layer - 95 * rise + valley * 23 + ridge(x, layer + 7) * scale;
    };
    face.moveTo(-1, 800);
    for (let x = -1; x < w + speed * 8 + 12; x += step) {
      const y = height(x);
      face.lineTo(x, y - (layer > 3 ? hash(x * 45 + layer) ** 3 * (layer - 2) * 3 : 0));
      if (!alpine) continue;
      const shade = height(x - 7) - height(x + 7);
      const reach = clamp(0.4 + shade / 22 + noise(x / 34)) * (22 + 65 * hash(Math.floor(x / 7)));
      const ice = clamp((431 - y) / 80) * (6 + reach * 0.49) * (0.45 + hash(x));
      for (const path of [lit, snow]) {
        const r = path === lit ? reach : ice;
        if (r < 1) continue;
        path.moveTo(x, y);
        path.lineTo(x + step + 0.5, height(x + step));
        path.lineTo(x - r * 0.28 + step, y + r * 0.43);
        path.lineTo(x - r * 0.88 + noise(x) * 9, y + r);
        path.lineTo(x - r * 0.39, y + r * 0.42);
      }
    }
    face.lineTo(w + speed * 8 + 12, 800);
    face.closePath();
    return { face, lit, snow, speed };
  });
}

export function mountainView(c: Brush, ranges: ReturnType<typeof ridges>, p: number, colors: Palette) {
  const { haze, far, slope, ink } = colors;
  const snowLine = smooth((p - 1.4) / 1.5) * (1 - smooth((p - 4) / 1.8));
  const palette = [
    blend(haze, far, 0.32),
    blend(haze, far, 0.65),
    far,
    blend(far, slope, 0.5),
    slope,
    blend(slope, ink, 0.18),
    blend(slope, ink, 0.44),
  ];
  ranges.forEach(({ face, lit, snow, speed }, i) => {
    c.save();
    c.translate(-speed * p, -snowLine * (i === 1 || i === 2 ? 40 : 0));
    c.fillStyle = gradient(c, 390 + i * 21, 555 + i * 21, palette[i], blend(palette[i], haze, 0.39));
    c.fill(face);
    if (i === 1 || i === 2) {
      c.clip(face);
      c.fillStyle = blend(palette[i], haze, 0.37);
      c.fill(lit);
      c.globalAlpha = 0.18 + 0.76 * snowLine;
      c.fillStyle = blend("#fff7e2", haze, smooth((p - 5) / 2));
      c.fill(snow);
    }
    c.restore();
  });
}
