// The map's content model (spec §7). Star files `satisfies MapNode`.

export const REGION_IDS = [
  "financial-statements",
  "time-value",
  "statistics",
  "investing",
  "financial-manager",
  "managing-risk",
  "stocks",
  "bonds",
  "economics",
  "alternatives",
  "ethics",
] as const;
export type RegionId = (typeof REGION_IDS)[number];

export type Depth = "get" | "work" | "prove";

export const STATE_ORDER = ["unexplored", "visited", "practised", "proven"] as const;
export type StarState = (typeof STATE_ORDER)[number];

export type Visual =
  | { kind: "balance-scale" }
  | { kind: "flow"; steps: string[] }
  | { kind: "bars"; caption: string; items: { label: string; value: number }[] }
  | { kind: "growth"; caption: string; rate: number; years: number };

export type SandboxId = "compounding" | "bond-price-yield" | "dcf-sensitivity";

export type ActivityId =
  | `game:${string}`
  | `research:${string}`
  | `bogleheads:${string}`
  | `walkthrough:${"dcf" | "model" | "variance"}`;

export interface WorkStep {
  label: string;
  /** Shown as typed. */
  formula: string;
  inputs: Record<string, number>;
  unit: "usd" | "pct" | "x" | "plain" | "years";
  /** The test calls this. */
  evaluate: (inputs: Record<string, number>) => number;
  /** Must equal evaluate(inputs) within 0.5%. */
  result: number;
  note?: string;
}

/** Why it's tempting, and why it's right or wrong. */
export interface Opt {
  text: string;
  why: string;
}

export interface ProveQ {
  stem: string;
  options: [Opt, Opt, Opt];
  answer: 0 | 1 | 2;
  level: 1 | 2 | 3;
}

/** A sources-register id and the ISO date it was checked. */
export interface SourceRef {
  id: string;
  checked: string;
}

export interface Explore {
  ticker: string;
  tab: string;
  prompt: string;
}

export interface MapNode {
  /** Kebab-case, unique across the map; also the URL segment. */
  id: string;
  region: RegionId;
  /** Learner-facing, plain words. */
  title: string;
  /** An "I can ..." sentence. */
  competency: string;
  /** One line for the map. */
  summary: string;
  /** Get it reading time. */
  minutes: number;
  /** Everyday phrasings. */
  aliases: string[];
  /** Star ids; soft, never a lock. */
  easierAfter: string[];
  get: { body: string[]; analogy: string; visual: Visual };
  work: { intro: string; steps: WorkStep[]; drills: string[]; explore?: Explore; sandbox?: SandboxId };
  /** 3 to 6 questions. */
  prove: ProveQ[];
  activities: ActivityId[];
  /** Badge earned when this star is proven. */
  badge?: string;
  furtherReading?: { title: string; url: string };
  /** At least 2. */
  sources: SourceRef[];
  /** HIDDEN: never rendered. */
  cfa: { module: string; outcomes: string[]; note: string };
}

export interface Trail {
  id: string;
  title: string;
  question: string;
  stars: string[];
}

export interface CatalogEntry {
  id: string;
  region: RegionId;
  title: string;
  competency: string;
  easierAfter: string[];
  badge?: string;
}
