// The light list of stars that client code may import. Written by hand in NODES order;
// tests/content.test.ts keeps it in step with content/map/index.ts.
import type { CatalogEntry } from "@/lib/map/types";

export const CATALOG: CatalogEntry[] = [
  { id: "income-statement", region: "financial-statements", title: "The Income Statement", competency: "I can walk an income statement from sales down to profit per share", easierAfter: [] },
  { id: "balance-sheet", region: "financial-statements", title: "The Balance Sheet", competency: "I can explain what a company owns, owes and keeps for its owners", easierAfter: [] },
];
