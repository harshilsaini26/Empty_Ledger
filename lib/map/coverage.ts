// INTERNAL. How much of the hidden checklist the stars cover. Used by scripts/coverage.ts, never by the UI.
import { MODULES, type TopicCode } from "./curriculum";
import type { MapNode } from "./types";

export interface CoverageRow {
  topic: TopicCode;
  modules: number;
  modulesCovered: number;
  outcomes: number;
  outcomesTagged: number;
  /** A third of the topic's modules, rounded up. */
  target: number;
  meets: boolean;
}

const TOPICS: TopicCode[] = ["QM", "ECO", "CF", "FSA", "EQ", "FI", "DER", "ALT", "PM", "ETH"];

/** A module counts as covered when a star names it or tags one of its outcomes. */
export function coverage(nodes: MapNode[]): CoverageRow[] {
  const modules = new Set<string>();
  const outcomes = new Set<string>();
  for (const n of nodes) {
    modules.add(n.cfa.module);
    for (const o of n.cfa.outcomes) {
      outcomes.add(o);
      modules.add(o.split(".").slice(0, 2).join("."));
    }
  }
  return TOPICS.map((topic) => {
    const mine = MODULES.filter((m) => m.topic === topic);
    const covered = mine.filter((m) => modules.has(m.id)).length;
    const target = Math.ceil(mine.length / 3);
    return {
      topic,
      modules: mine.length,
      modulesCovered: covered,
      target,
      meets: covered >= target,
      outcomes: mine.reduce((s, m) => s + m.outcomes, 0),
      outcomesTagged: [...outcomes].filter((o) => o.startsWith(`${topic}.`)).length,
    };
  });
}
