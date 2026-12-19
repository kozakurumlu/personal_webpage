import { Brush, ellipse, mix, smooth, tau } from "./paint";

type Point = [number, number];

// Tapered limbs with round joints, seen directly from behind.
function limb(c: Brush, a: Point, b: Point, r: number, s: number) {
  const angle = Math.atan2(b[1] - a[1], b[0] - a[0]);
  const u = Math.sin(angle),
    v = Math.cos(angle);
  c.beginPath();
  c.moveTo(a[0] + r * u, a[1] - r * v);
  c.lineTo(b[0] + s * u, b[1] - s * v);
  c.lineTo(b[0] - s * u, b[1] + s * v);
  c.lineTo(a[0] - r * u, a[1] + r * v);
  c.fill();
  ellipse(c, ...a, r, r);
  ellipse(c, ...b, s, s);
}

// In a rear view, fore/aft movement changes projected height, not left/right position.
export function runner(c: Brush, x: number, y: number, metres: number) {
  c.save();
  c.translate(x, y);
  c.scale(0.92, 0.92);
  const stride = metres / 3.32 + 0.11;
  const phase = stride * tau;
  const bounce = 1.7 * (1 - Math.cos(2 * (phase - 0.82)));
  const sway = 1.35 * Math.cos(phase - 0.82);
  const height = 53 + bounce;
  c.fillStyle = "#210f2866";
  ellipse(c, 0, 1, 12, 2.5);
  ellipse(c, 0, 5, 7, 6);
  c.translate(sway, -height);
  c.fillStyle = "#160f1c";
  for (const side of [-1, 1]) {
    // Stance, heel lift and recovery in the sagittal plane. Solve for the
    // knee from the ankle target, keeping both leg segments 28 units long.
    const t = (stride + (side < 0 ? 0.5 : 0)) % 1;
    const recovery = Math.sin(Math.PI * smooth((t - 0.28) / 0.67));
    const reach =
      t < 0.28
        ? 14 - 112 * t
        : t < 0.48
          ? -17.36 - 10 * smooth((t - 0.28) / 0.2)
          : t < 0.9
            ? -27.36 + 47 * smooth((t - 0.48) / 0.42)
            : 19.64 - 5.64 * smooth((t - 0.9) / 0.1);
    const lift = 26 * recovery + 5 * Math.sin(Math.PI * smooth((t - 0.7) / 0.3));
    const down = Math.min(height - 6 - lift, Math.sqrt(56 * 56 - reach * reach));
    const bend = Math.sqrt(Math.max(0, 28 ** 2 / (reach ** 2 + down ** 2) - 0.25));
    const hip: Point = [side * 5, 0];
    const kneeDepth = reach * 0.5 + down * bend;
    const knee: Point = [side * (4.7 + 0.9 * recovery), down * 0.5 - reach * bend - 0.17 * kneeDepth];
    const ankle: Point = [side * (3.5 + 4 * recovery) - sway, down - 0.17 * reach];
    limb(c, hip, knee, 5, 3);
    limb(c, knee, ankle, 2.8, 1.9);
    ellipse(
      c,
      mix(knee[0], ankle[0], 0.34),
      mix(knee[1], ankle[1], 0.34),
      3.2,
      5.3,
      Math.atan2(knee[0] - ankle[0], ankle[1] - knee[1]),
    );
    limb(c, hip, [mix(hip[0], knee[0], 0.47), knee[1] * 0.47], 6, 5.5);
    ellipse(c, ankle[0], ankle[1] + 1, 3.3, 5 + recovery, side * 0.1);
  }

  // Shoulders counter-rotate with the hips. The returning elbow swings out
  // while the opposite hand passes in front of the body.
  c.rotate(0.035 * Math.cos(phase - 0.82));
  for (const side of [-1, 1]) {
    const swing = side * Math.cos(phase + 0.45);
    const shoulder: Point = [side * 10, -33 + 1.2 * swing];
    const elbow: Point = [side * (16.5 + 2.6 * swing), -16 - 4 * swing];
    const hand: Point = [side * (10 + 1.6 * swing), -22 + 10 * swing];
    limb(c, shoulder, elbow, 4.1, 2.8);
    limb(c, elbow, hand, 2.9, 2);
    ellipse(c, ...hand, 2.6, 3.4);
  }
  // A single unbroken outline from the neck through the waist.
  c.beginPath();
  c.moveTo(-4, -46);
  c.lineTo(-5, -40);
  c.bezierCurveTo(-17, -37, -14, -34, -9, -12);
  c.lineTo(-11, 3);
  c.quadraticCurveTo(0, 7, 11, 3);
  c.lineTo(9, -12);
  c.bezierCurveTo(14, -34, 17, -37, 5, -40);
  c.lineTo(4, -46);
  c.fill();
  ellipse(c, 0, -51, 7, 8.8);
  c.restore();
}
