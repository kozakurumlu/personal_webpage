import { memo, useLayoutEffect, useRef } from "react";
import { createScene, type View } from "./scene";

function painter(host: HTMLDivElement, initial: View) {
  const canvas = document.createElement("canvas");
  host.replaceChildren(canvas);
  let worker: Worker | undefined;
  let local: ReturnType<typeof createScene> | undefined;
  let view = initial;

  // A transferred canvas can't be reused if a worker fails to load. Replace it
  // with a fresh canvas and keep the scroll position on the main thread.
  function fallback() {
    worker?.terminate();
    worker = undefined;
    const replacement = document.createElement("canvas");
    host.replaceChildren(replacement);
    local = createScene(replacement);
    local.update(view);
  }
  if (
    initial.compact &&
    typeof Worker !== "undefined" &&
    typeof OffscreenCanvas !== "undefined" &&
    typeof canvas.transferControlToOffscreen === "function"
  ) {
    try {
      worker = new Worker(new URL("./scene.worker.ts", import.meta.url), { type: "module" });
      worker.onerror = fallback;
      const surface = canvas.transferControlToOffscreen();
      worker.postMessage({ canvas: surface, view }, [surface]);
    } catch {
      fallback();
    }
  } else {
    local = createScene(canvas);
    local.update(view);
  }
  return {
    update(next: View) {
      view = next;
      if (worker) worker.postMessage({ view });
      else local!.update(view);
    },
    dispose() {
      worker?.terminate();
      local?.dispose();
    },
  };
}

export default memo(function Landscape({ position }: { position: number }) {
  const host = useRef<HTMLDivElement>(null);
  const draw = useRef<(p: number) => void>();
  const current = useRef(position);
  useLayoutEffect(() => {
    const node = host.current!;
    const phone = matchMedia("(max-width: 760px), (max-width: 960px) and (max-height: 500px)");
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    function measure(): View {
      const compact = phone.matches;
      const dpr = Math.min(window.devicePixelRatio, compact ? 1.25 : 1.75, 1800 / node.clientWidth);
      return {
        compact,
        width: Math.max(1, Math.round(node.clientWidth * dpr)),
        height: Math.max(1, Math.round(node.clientHeight * dpr)),
        position: current.current,
        reduced: reduced.matches,
      };
    }
    let view = measure();
    const scene = painter(node, view);
    draw.current = (p) => {
      if (p === view.position && reduced.matches === view.reduced) return;
      view = { ...view, position: p, reduced: reduced.matches };
      scene.update(view);
    };
    function resize() {
      const next = measure();
      if (next.width === view.width && next.height === view.height && next.compact === view.compact) return;
      view = next;
      scene.update(view);
    }
    // Collapsing mobile browser chrome can cause a resize on every scroll tick.
    // Stretch the current frame until the height settles, then rebuild once.
    let timer: number;
    let lastWidth = node.clientWidth;
    const observer = new ResizeObserver(() => {
      clearTimeout(timer);
      if (phone.matches && lastWidth === node.clientWidth) {
        timer = window.setTimeout(resize, 100);
      } else {
        lastWidth = node.clientWidth;
        resize();
      }
    });
    observer.observe(node);
    return () => {
      observer.disconnect();
      clearTimeout(timer);
      scene.dispose();
    };
  }, []);
  useLayoutEffect(() => {
    current.current = position;
    draw.current?.(position);
  }, [position]);
  return <div className="landscape" ref={host} aria-hidden="true" />;
});
