/** A point in SVG user units. */
export type Point = readonly [x: number, y: number];

const fmt = (n: number) => String(Math.round(n * 100) / 100);

/**
 * An SVG path through points joined by horizontal and vertical segments, with
 * each 90° corner rounded by a quarter-circle arc of `radius` (smaller when a
 * segment is too short for it). Consecutive points must share x or y.
 */
export function orthogonalPath(points: readonly Point[], radius: number): string {
  if (points.length < 2) throw new Error("An orthogonal path needs at least two points.");
  for (let i = 1; i < points.length; i++) {
    const [ax, ay] = points[i - 1]!;
    const [bx, by] = points[i]!;
    if (ax !== bx && ay !== by) throw new Error(`Segment ${i} is not horizontal or vertical.`);
  }
  const [sx, sy] = points[0]!;
  let d = `M${fmt(sx)} ${fmt(sy)}`;
  for (let i = 1; i < points.length - 1; i++) {
    const prev = points[i - 1]!;
    const [cx, cy] = points[i]!;
    const next = points[i + 1]!;
    const inLength = Math.hypot(cx - prev[0], cy - prev[1]);
    const outLength = Math.hypot(next[0] - cx, next[1] - cy);
    const r = Math.min(radius, inLength / 2, outLength / 2);
    const inX = Math.sign(cx - prev[0]);
    const inY = Math.sign(cy - prev[1]);
    const outX = Math.sign(next[0] - cx);
    const outY = Math.sign(next[1] - cy);
    // Straight on (no turn): no arc.
    if (inX === outX && inY === outY) {
      d += ` L${fmt(cx)} ${fmt(cy)}`;
      continue;
    }
    const sweep = inX * outY - inY * outX > 0 ? 1 : 0;
    d += ` L${fmt(cx - inX * r)} ${fmt(cy - inY * r)}`;
    d += ` A${fmt(r)} ${fmt(r)} 0 0 ${sweep} ${fmt(cx + outX * r)} ${fmt(cy + outY * r)}`;
  }
  const [ex, ey] = points[points.length - 1]!;
  return `${d} L${fmt(ex)} ${fmt(ey)}`;
}
