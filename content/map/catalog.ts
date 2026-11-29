// The light list of stars that client code may import. Written by hand in NODES order;
// tests/content.test.ts keeps it in step with content/map/index.ts.
import type { CatalogEntry } from "@/lib/map/types";

export const CATALOG: CatalogEntry[] = [
  { id: "income-statement", region: "financial-statements", title: "The Income Statement", competency: "I can walk an income statement from sales down to profit per share", easierAfter: [] },
  { id: "balance-sheet", region: "financial-statements", title: "The Balance Sheet", competency: "I can explain what a company owns, owes and keeps for its owners", easierAfter: [] },
  { id: "cash-flow", region: "financial-statements", title: "The Cash Flow Statement", competency: "I can tell where a company's cash really came from and went", easierAfter: ["income-statement", "balance-sheet"], badge: "three_statements" },
  { id: "profitability", region: "financial-statements", title: "Margins & Common-Size", competency: "I can judge how much of each sale a company keeps as profit", easierAfter: ["income-statement"] },
  { id: "liquidity-solvency", region: "financial-statements", title: "Liquidity & Solvency", competency: "I can tell whether a company can pay its bills this year and its debts later", easierAfter: ["balance-sheet"] },
  { id: "efficiency", region: "financial-statements", title: "Activity & the Cash Cycle", competency: "I can explain how fast a company turns stock and invoices into cash", easierAfter: ["balance-sheet", "income-statement"] },
  { id: "returns-dupont", region: "financial-statements", title: "Returns & DuPont", competency: "I can break return on equity into margin, turnover and leverage", easierAfter: ["profitability", "efficiency"], badge: "dupont" },
  { id: "earnings-quality", region: "financial-statements", title: "Earnings Quality & Red Flags", competency: "I can spot when reported profit may not be what it seems", easierAfter: ["cash-flow"] },
  { id: "distress-scores", region: "financial-statements", title: "Distress & Strength Scores", competency: "I can explain what a distress score says about a company and where it misleads", easierAfter: ["liquidity-solvency"] },
  { id: "banks", region: "financial-statements", title: "Reading a Bank", competency: "I can read a bank's results, which work differently from other companies'", easierAfter: ["income-statement", "balance-sheet"] },
  { id: "forecasting", region: "financial-statements", title: "Simple Forecasting", competency: "I can turn a company's history into a simple, honest forecast", easierAfter: ["profitability"] },
];
