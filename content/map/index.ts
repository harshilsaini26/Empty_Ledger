// Server-side content index. Client components must not import this file:
// use ./catalog instead, which carries no hidden tags or functions.
import type { CatalogEntry, MapNode, RegionId } from "@/lib/map/types";
import { REGION_IDS } from "@/lib/map/types";

import incomeStatement from "./financial-statements/income-statement";
import balanceSheet from "./financial-statements/balance-sheet";

const ALL: MapNode[] = [incomeStatement, balanceSheet];

export const NODES: MapNode[] = REGION_IDS.flatMap((r) => ALL.filter((n) => n.region === r));

const BY_ID = new Map(NODES.map((n) => [n.id, n]));

export const nodeById = (id: string): MapNode | undefined => BY_ID.get(id);

export const nodesIn = (region: RegionId): MapNode[] => NODES.filter((n) => n.region === region);

export function toCatalogEntry(n: MapNode): CatalogEntry {
  const e: CatalogEntry = { id: n.id, region: n.region, title: n.title, competency: n.competency, easierAfter: n.easierAfter };
  if (n.badge) e.badge = n.badge;
  return e;
}
