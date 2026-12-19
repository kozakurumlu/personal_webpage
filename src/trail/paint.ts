export type Brush = CanvasRenderingContext2D | OffscreenCanvasRenderingContext2D;
export const tau = Math.PI * 2;
export const mix = (a: number, b: number, t: number) => a + (b - a) * t;
export const clamp = (x: number) => Math.max(0, Math.min(1, x));
export function smooth(x: number) {
  const t = clamp(x);
  return t * t * (3 - 2 * t);
}

// Integer hash. Geometry must be identical on the return journey.
export function hash(n: number) {
  let a = Math.imul(n ^ (n >>> 16), 0x7feb352d);
  a = Math.imul(a ^ (a >>> 15), 0x846ca68b);
  return ((a ^ (a >>> 16)) >>> 0) / 4294967296;
}

export function noise(x: number) {
  const i = Math.floor(x);
  return mix(hash(i), hash(i + 1), x - i) - 0.5;
}

export function paper(width: number, height: number) {
  if (typeof document === "undefined") return new OffscreenCanvas(width, height).getContext("2d")!;
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  return canvas.getContext("2d")!;
}

export function ellipse(c: Brush, x: number, y: number, rx: number, ry: number, angle = 0) {
  c.beginPath();
  c.ellipse(x, y, rx, ry, angle, 0, tau);
  c.fill();
}

export function gradient(c: Brush, from: number, to: number, ...colors: string[]) {
  const g = c.createLinearGradient(0, from, 0, to);
  colors.forEach((color, i) => g.addColorStop(i / (colors.length - 1), color));
  return g;
}

export function blend(a: string, b: string, t: number) {
  let color = "#";
  for (let i = 1; i < 7; i += 2) {
    const v = mix(parseInt(a.slice(i, i + 2), 16), parseInt(b.slice(i, i + 2), 16), t);
    color += Math.round(v).toString(16).padStart(2, "0");
  }
  return color;
}

// Sky, horizon, distant peaks, slopes, firs, undergrowth, sandstone, light.
const washes = [
  "ffb487 ffdbab d18186 9e556c 391933 7e3449 f7a879 ffe395",
  "f6b780 ffe9b5 d28176 915269 3c2639 944437 fbad66 ffe9ab",
  "98cfc8 ffe8ac 92aaa0 4b8273 123739 48673d eac383 fff4bd",
  "77c3e9 eaf5df 729cc1 37728f 143c45 709041 e6cc96 fff7cf",
  "94cdea fceccc 928fae 466c87 182e44 8a773b fbd89a fff2c2",
  "ffa684 ffd08b c97774 94506d 351936 98383d ffc075 ffd570",
  "f68f9a ffbc74 b05c83 693965 25162f 672642 e29068 ffda84",
  "20285a b083a2 686293 3c4269 11142d 282641 966d76 ffe3ad",
  "081731 42609a 3b5381 223458 080e22 15203a 665363 ffe0a1",
].map((line) => line.split(" ").map((hex) => "#" + hex));

export function light(p: number) {
  const i = Math.min(Math.floor(p), washes.length - 2);
  const [sky, haze, far, slope, ink, meadow, path, sun] = washes[i].map((color, j) =>
    blend(color, washes[i + 1][j], smooth(p - i)),
  );
  return { sky, haze, far, slope, ink, meadow, path, sun };
}
export type Palette = ReturnType<typeof light>;
