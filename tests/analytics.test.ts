import { describe, expect, it } from "vitest";
import { eventPath, openSource } from "../lib/analytics";

describe("analytics", () => {
  it("builds event paths", () => {
    expect(eventPath("star-open", "map")).toBe("ev/star-open/map");
    expect(eventPath("map-first-visit")).toBe("ev/map-first-visit");
  });
  it("reads where a star was opened from", () => {
    expect(openSource("?from=trail", "")).toBe("trail");
    expect(openSource("?from=weird", "https://x.test")).toBe("link");
    expect(openSource("", "")).toBe("direct");
  });
});
