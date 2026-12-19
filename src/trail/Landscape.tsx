import { memo, useLayoutEffect, useRef } from "react";
import { clamp, light, paper } from "./paint";
import { mountainView, ridges, sky } from "./skyline";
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

export default memo(function Landscape({ position }: { position: number }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const draw = useRef<(p: number) => void>();
  const current = useRef(position);
  useLayoutEffect(() => {
    const node = canvas.current!;
    const c = node.getContext("2d", { alpha: false })!;
    const foreground = terrain();
    const texture = c.createPattern(grain(), "repeat")!;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let lastTime = 0;
    let progress = current.current;
    let target = progress;
    let w = 0;
    let ranges: ReturnType<typeof ridges>;

    function render(time: number) {
      frame = 0;
      const dt = clamp((time - lastTime) / 60);
      lastTime = time;
      const diff = target - progress;
      const speed = Math.max(0.084, Math.abs(diff) * 0.2);
      progress += Math.sign(diff) * Math.min(speed * dt, Math.abs(diff) * (1 - Math.exp(-dt * 0.95)));
      if (reduced.matches || Math.abs(target - progress) < 0.0005) progress = target;
      const colors = light(progress);
      c.setTransform(node.height / 800, 0, 0, node.height / 800, 0, 0);
      sky(c, w, progress, colors);
      mountainView(c, ranges, progress, colors);
      foreground(c, w, progress, colors);
      c.resetTransform();
      c.fillStyle = texture;
      c.fillRect(0, 0, node.width, node.height);
      if (progress !== target) frame = requestAnimationFrame(render);
    }
    draw.current = (p) => {
      target = reduced.matches ? Math.round(p) : p;
      if (!frame && target !== progress) frame = requestAnimationFrame(render);
    };
    function resize() {
      const dpr = Math.min(window.devicePixelRatio, 1.75, 1800 / node.clientWidth);
      node.width = Math.max(1, Math.round(node.clientWidth * dpr));
      node.height = Math.max(1, Math.round(node.clientHeight * dpr));
      w = (800 * node.width) / node.height;
      ranges = ridges(w);
      cancelAnimationFrame(frame);
      render(performance.now());
    }
    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(node);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);
  useLayoutEffect(() => {
    current.current = position;
    draw.current?.(position);
  }, [position]);
  return <canvas className="landscape" ref={canvas} aria-hidden="true" />;
});
