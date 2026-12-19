import { type Brush, clamp, light, paper } from "./paint";
import { birds, mountainView, ridges, sky } from "./skyline";
import { terrain } from "./terrain";

function grain() {
  const c = paper(256, 256);
  const pixels = c.createImageData(256, 256);
  for (let i = 0; i < pixels.data.length; i += 4) {
    const n = Math.random();
    pixels.data[i] = pixels.data[i + 1] = pixels.data[i + 2] = n > 0.5 ? 255 : 0;
    pixels.data[i + 3] = Math.floor(Math.abs(n - 0.5) ** 2 * 110);
  }
  c.putImageData(pixels, 0, 0);
  return c.canvas;
}

export type View = {
  width: number;
  height: number;
  compact: boolean;
  reduced: boolean;
  position: number;
};

// The same painter runs in a worker on supported phones and locally elsewhere.
export function createScene(node: HTMLCanvasElement | OffscreenCanvas) {
  const c = node.getContext("2d", { alpha: false }) as Brush;
  const texture = c.createPattern(grain(), "repeat")!;
  let view: View;
  let foreground: ReturnType<typeof terrain>;
  let ranges: ReturnType<typeof ridges>;
  let frame = 0;
  let lastTime = 0;
  let progress = 0;
  let w = 0;

  function render(time: number) {
    frame = 0;
    const { compact, reduced, position } = view;
    const target = reduced ? Math.round(position) : position;
    const dt = clamp((time - lastTime) / 60);
    lastTime = time;
    const diff = target - progress;
    if (compact) {
      // Ease in real time so a dropped frame doesn't slow the entire journey.
      progress += diff * (1 - Math.exp(-dt * 1.2));
    } else {
      const speed = Math.max(0.084, Math.abs(diff) * 0.2);
      progress += Math.sign(diff) * Math.min(speed * dt, Math.abs(diff) * (1 - Math.exp(-dt * 0.95)));
    }
    if (reduced || Math.abs(target - progress) < (compact ? 0.002 : 0.0005)) progress = target;
    const colors = light(progress);
    c.setTransform(node.height / 800, 0, 0, node.height / 800, 0, 0);
    sky(c, w, progress, colors, compact);
    if (!compact) birds(c, w, progress, colors, false);
    mountainView(c, ranges, progress, colors);
    if (compact) birds(c, w, progress, colors, true);
    foreground(c, w, progress, colors);
    c.resetTransform();
    c.fillStyle = texture;
    c.fillRect(0, 0, node.width, node.height);
    if (progress !== target) frame = requestAnimationFrame(render);
  }

  function update(next: View) {
    const resize = !view || next.width !== view.width || next.height !== view.height;
    if (!view) progress = next.position;
    if (next.compact !== view?.compact) foreground = terrain(next.compact);
    view = next;
    if (resize) {
      node.width = next.width;
      node.height = next.height;
      w = (800 * node.width) / node.height;
      ranges = ridges(w);
      if (frame) cancelAnimationFrame(frame);
      render(performance.now());
    } else if (!frame && (next.reduced ? Math.round(next.position) : next.position) !== progress) {
      lastTime = performance.now();
      frame = requestAnimationFrame(render);
    }
  }
  return { update, dispose: () => cancelAnimationFrame(frame) };
}
