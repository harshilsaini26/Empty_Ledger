import { describe, expect, it } from "vitest";
import { starPositions } from "../lib/map/layout";

describe("starPositions", () => {
  it.each([1, 3, 6, 11, 14])("places %i stars inside the radius, apart from each other", (n) => {
    const pts = starPositions(n, 500, 300, 56);
    expect(pts).toHaveLength(n);
    for (const p of pts) expect(Math.hypot(p.x - 500, p.y - 300)).toBeLessThanOrEqual(56);
    for (let i = 0; i < n; i++)
      for (let j = i + 1; j < n; j++) expect(Math.hypot(pts[i].x - pts[j].x, pts[i].y - pts[j].y)).toBeGreaterThan(56 * 0.2);
  });
});
