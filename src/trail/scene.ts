import { type Brush, light, paper } from "./paint";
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

// The same painter runs in the worker and the main-thread fallback.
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

  let motionScale = 1;
  let missedFrames = 0;
  let restoreTimer: ReturnType<typeof setTimeout>;

  // The geometry stays in world coordinates when the pixel budget changes.
  function paint(scale: number) {
    const { width, height, compact } = view;
    const pixelWidth = Math.max(1, Math.round(width * scale));
    const pixelHeight = Math.max(1, Math.round(height * scale));
    if (node.width !== pixelWidth || node.height !== pixelHeight) {
      node.width = pixelWidth;
      node.height = pixelHeight;
    }
    const colors = light(progress);
    c.setTransform(pixelWidth / w, 0, 0, pixelHeight / 800, 0, 0);
    sky(c, w, progress, colors, compact);
    if (!compact) birds(c, w, progress, colors, false);
    mountainView(c, ranges, progress, colors);
    if (compact) birds(c, w, progress, colors, true);
    foreground(c, w, progress, colors, scale);
    c.resetTransform();
    c.fillStyle = texture;
    c.fillRect(0, 0, pixelWidth, pixelHeight);
  }

  function render(time: number) {
    frame = 0;
    const { width, height, reduced, position } = view;
    const target = reduced ? Math.round(position) : position;
    const elapsed = time - lastTime;
    lastTime = time;
    // Only lower resolution during motion if frames repeatedly miss budget.
    if (elapsed > 0 && elapsed < 150) {
      // Tolerate isolated stalls, but respond to alternating 16/33 ms frames.
      missedFrames = Math.max(0, missedFrames + (elapsed > 25 ? 1 : -0.25));
      if (missedFrames >= 3) {
        const floor = Math.min(1, Math.max(0.45, Math.sqrt(360000 / (width * height))));
        motionScale = Math.max(floor, motionScale * 0.68);
        missedFrames = 0;
      }
    }
    // Native scrolling already eases the input. Only smooth out wheel jitter.
    progress += (target - progress) * (1 - Math.exp(-Math.max(0, elapsed) / 34));
    if (reduced || Math.abs(target - progress) < 0.002) progress = target;
    paint(reduced ? 1 : motionScale);
    if (progress !== target) {
      frame = requestAnimationFrame(render);
    } else if (!reduced && motionScale < 1) {
      restoreTimer = setTimeout(() => paint(1), 90);
    }
  }

  function update(next: View) {
    const resize =
      !view || next.width !== view.width || next.height !== view.height || next.compact !== view.compact;
    if (next.compact !== view?.compact) foreground = terrain(next.compact);
    view = next;
    const target = next.reduced ? Math.round(next.position) : next.position;
    if (resize) {
      motionScale = 1;
      missedFrames = 0;
      w = (800 * next.width) / next.height;
      ranges = ridges(w);
    }
    // Restart at sunrise without animating backwards through every stop.
    if (resize || (target === 0 && (progress !== 0 || frame))) {
      cancelMotion();
      progress = target;
      paint(1);
    } else if (!frame && target !== progress) {
      clearTimeout(restoreTimer);
      lastTime = performance.now();
      frame = requestAnimationFrame(render);
    }
  }

  function cancelMotion() {
    cancelAnimationFrame(frame);
    frame = 0;
    clearTimeout(restoreTimer);
  }
  return { update, dispose: cancelMotion };
}
