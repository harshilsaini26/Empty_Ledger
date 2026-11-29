// Where each star sits inside its constellation.

const GOLDEN_ANGLE = 2.399963; // radians

/** A golden-angle spiral: even spacing for any count, always inside `radius`. */
export function starPositions(n: number, cx: number, cy: number, radius: number): { x: number; y: number }[] {
  return Array.from({ length: n }, (_, i) => {
    const d = radius * Math.sqrt((i + 0.5) / n);
    const a = i * GOLDEN_ANGLE;
    return { x: cx + d * Math.cos(a), y: cy + d * Math.sin(a) };
  });
}
