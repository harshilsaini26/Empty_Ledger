// Everything a star can point to for more practice, built from the existing registries
// so a new game, paper or chapter shows up here automatically.
import { GAMES } from "@/components/games/registry";
import { PAPERS } from "@/lib/research/papers";
import { CHAPTERS } from "@/lib/bogleheads/chapters";
import type { ActivityId } from "./types";

export interface Activity {
  id: ActivityId;
  kind: "game" | "research" | "bogleheads" | "walkthrough";
  label: string;
  href: string;
  blurb: string;
}

const WALKTHROUGHS = [
  { tab: "dcf", label: "Price a company (DCF)", blurb: "Turn a forecast of free cash flow into a value per share, one step at a time." },
  { tab: "model", label: "Build a 3-statement model", blurb: "Link the income statement, balance sheet and cash flow so they move together." },
  { tab: "variance", label: "Budget versus actual", blurb: "Compare the plan with what happened and explain each gap." },
] as const;

const ACTIVITIES: Activity[] = [
  ...GAMES.map((g): Activity => ({ id: `game:${g.id}`, kind: "game", label: g.name, href: `/play/${g.id}`, blurb: g.pitch })),
  ...PAPERS.map((p): Activity => ({ id: `research:${p.id}`, kind: "research", label: p.title, href: `/research/${p.id}`, blurb: p.oneLiner })),
  ...CHAPTERS.map((c): Activity => ({ id: `bogleheads:${c.id}`, kind: "bogleheads", label: c.title, href: `/bogleheads/${c.id}`, blurb: c.oneLiner })),
  ...WALKTHROUGHS.map((w): Activity => ({ id: `walkthrough:${w.tab}`, kind: "walkthrough", label: w.label, href: `/company/NIMBUS?tab=${w.tab}`, blurb: w.blurb })),
];

const BY_ID = new Map<string, Activity>(ACTIVITIES.map((a) => [a.id, a]));

export const ALL_ACTIVITY_IDS: ActivityId[] = ACTIVITIES.map((a) => a.id);

export function activity(id: string): Activity | undefined {
  return BY_ID.get(id);
}
