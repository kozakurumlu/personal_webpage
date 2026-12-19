import { createScene, type View } from "./scene";

let scene: ReturnType<typeof createScene>;
self.onmessage = ({ data }: MessageEvent<{ canvas?: OffscreenCanvas; view: View }>) => {
  if (data.canvas) scene = createScene(data.canvas);
  scene.update(data.view);
};
