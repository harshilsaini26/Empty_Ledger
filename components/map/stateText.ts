import type { StarState } from "@/lib/map/types";

/** How each star state reads in words, so state never depends on colour alone. */
export const STATE_TEXT: Record<StarState, string> = {
  unexplored: "Not started",
  visited: "Visited",
  practised: "Worked through",
  proven: "Proven",
};

export const STATE_CHIP: Record<StarState, string> = {
  unexplored: "border-line text-muted",
  visited: "border-frame text-ink",
  practised: "border-accent bg-accent-soft text-accent",
  proven: "border-[var(--hi-deep)] bg-hi text-[#221e1a]",
};
