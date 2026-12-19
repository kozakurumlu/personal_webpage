import { Brush, ellipse, gradient, hash, smooth } from "./paint";

function glow(c: Brush, x: number, y: number, radius: number, color: string) {
  const light = c.createRadialGradient(x, y, 0, x, y, radius);
  light.addColorStop(0, color);
  light.addColorStop(1, "#ff823000");
  c.fillStyle = light;
  c.fillRect(x - radius, y - radius, radius * 2, radius * 2);
}

function bulb(c: Brush, x: number, y: number, size: number) {
  glow(c, x, y, size * 7, "#ffad42bc");
  c.fillStyle = "#fff4bd";
  ellipse(c, x, y, size, size * 1.2);
}

// Small silhouettes in profile. Local positive x always faces the course.
function spectator(c: Brush, seed: number, progress: number) {
  const coat = ["#713338", "#29243a", "#2d4153", "#a75133", "#162033"][seed % 5];
  const ink = "#121326";
  c.lineCap = "round";
  c.lineJoin = "round";
  c.strokeStyle = ink;
  c.fillStyle = ink;
  for (const side of [-1, 1]) {
    const foot = side * (5 + 6 * hash(seed));
    c.lineWidth = 7;
    c.beginPath();
    c.moveTo(side * 4, -43);
    c.lineTo(foot, -3);
    c.lineTo(foot + 5, -2);
    c.stroke();
  }
  c.fillStyle = coat;
  c.beginPath();
  c.moveTo(-13, -38);
  c.lineTo(-10, -70);
  c.quadraticCurveTo(1, -85, 11, -70);
  c.lineTo(13, -38);
  c.fill();
  c.fillStyle = ink;
  ellipse(c, 2, -82, 7.5, 10);
  if (seed % 3 === 0) {
    c.fillStyle = "#bd5739";
    ellipse(c, 1, -88, 9, 5);
    ellipse(c, 0, -94, 3, 3);
  }
  const cheer = hash(seed * 71) > 0.33;
  const wave = Math.sin(progress * 25 + seed) * 5;
  for (const side of [-1, 1]) {
    const elbow = cheer ? side * 14 + 3 : 16 + side * 3;
    const hand = cheer ? side * (13 + hash(seed) * 13) + wave : 24;
    const height = cheer ? -105 + side * wave : -75 + side * wave;
    c.strokeStyle = coat;
    c.lineWidth = 6.5;
    c.beginPath();
    c.moveTo(side * 6, -69);
    c.lineTo(elbow, cheer ? -84 : -58);
    c.lineTo(hand, height);
    c.stroke();
    c.fillStyle = ink;
    ellipse(c, hand, height - 2, 3, 4);
  }
}

export function finish(c: Brush, width: number, p: number, x: number, y: number, depth: number) {
  const half = Math.min(124, width * 0.29);
  const scale = 4.58 / depth;
  c.save();
  c.translate(x, y);
  c.scale(scale, scale);
  c.globalAlpha = smooth((p - 7.18) / 0.35);

  // Pools of light on the trail and in the air behind the spectators.
  glow(c, 0, -81, 218, "#ffa65591");
  c.save();
  c.scale(1, 0.27);
  glow(c, 0, -58, 240, "#ffbd6bd6");
  c.restore();

  for (const side of [-1, 1]) {
    c.save();
    c.scale(side, 1);
    glow(c, half + 35, -74, 117, "#ff9a4688");
    // Festoon cables sag from the finish posts into the trees.
    const span = Math.min(550, width * 0.5);
    const cable = (t: number) => -209 + 232 * t * (1 - t) - 28 * t;
    c.strokeStyle = "#21182b";
    c.lineWidth = 2;
    c.beginPath();
    c.moveTo(half, cable(0));
    c.quadraticCurveTo(half + span / 2, -107, half + span, cable(1));
    c.stroke();
    for (let d = 18; d < span; d += 21) bulb(c, half + d, cable(d / span) + 3, 2.3);

    for (let i = 0; i < 19; i++) {
      const seed = i + (side > 0 ? 29 : 7);
      const front = i >= 10;
      const u = (front ? half + 26 : half * 0.56) + (front ? i - 10 : i) * (front ? 31 : 23);
      const v = (front ? -12 : -43) + hash(seed * 53) * 12;
      const size = (front ? 1.02 : 0.72) + hash(seed * 11) * 0.25;
      c.save();
      c.translate(u, v);
      c.fillStyle = "#120c224f";
      ellipse(c, 0, 0, size * 17, size * 2.5);
      c.scale(-size, size);
      spectator(c, seed, p);
      c.restore();
    }

    c.fillStyle = "#23182a";
    c.fillRect(half - 5, -226, 10, 227);
    c.fillStyle = "#c17a4c";
    c.fillRect(half - 5, -226, 2, 226);
    for (let h = -150; h < 0; h += 17) bulb(c, half, h, 1.9);
    bulb(c, half, -225, 5);
    c.restore();
  }

  // The painted stripe moves just behind the runner's heels at 100K.
  const tile = (half * 2) / 24;
  c.fillStyle = "#fff1c7";
  c.fillRect(-half, -5, half * 2, 10);
  c.fillStyle = "#21172d";
  for (let i = 0; i < 24; i++) c.fillRect(-half + tile * i, i % 2 ? -5 : 0, tile, 5);

  c.fillStyle = gradient(c, -211, -162, "#d35b37", "#982e2c");
  c.strokeStyle = "#ffd397";
  c.lineWidth = 1.5;
  c.beginPath();
  c.moveTo(-half, -213);
  c.quadraticCurveTo(0, -202, half, -213);
  c.lineTo(half, -169);
  c.quadraticCurveTo(0, -154, -half, -169);
  c.closePath();
  c.fill();
  c.stroke();
  c.font = "bold 25px Georgia, serif";
  c.textAlign = "center";
  c.fillStyle = "#fff4d7";
  c.fillText("F I N I S H", 0, -177, half * 1.58);
  for (let i = -6; i <= 6; i++) bulb(c, (half * i) / 7, -211 - 5 * (i / 7) ** 2, 1.7);
  c.restore();
}
