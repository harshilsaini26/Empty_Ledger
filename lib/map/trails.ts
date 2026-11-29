// Trails: short, ordered routes through the map that answer one learner question.
import type { Trail } from "./types";

export const TRAILS: Trail[] = [
  {
    id: "company-health",
    title: "Is this company healthy?",
    question: "Eight stars from the income statement to a distress score.",
    stars: ["income-statement", "cash-vs-accrual", "balance-sheet", "cash-flow", "profitability", "liquidity-solvency", "earnings-quality", "distress-scores"],
  },
  {
    id: "company-worth",
    title: "What is a company worth?",
    question: "Five stars from a year's profit to a price for the whole company.",
    stars: ["income-statement", "cash-flow", "forecasting", "compounding", "company-worth"],
  },
  {
    id: "beginner-investor",
    title: "How should a beginner invest?",
    question: "Four stars on growing savings, spreading risk and making the money last.",
    stars: ["compounding", "diversification", "index-funds", "retirement-spending"],
  },
  {
    id: "rates",
    title: "Why does everything fall when rates go up?",
    question: "Five stars from a central bank's decision to the price of a company.",
    stars: ["central-banks-rates", "bond-prices-yields", "duration", "credit-risk", "company-worth"],
  },
];

const BY_ID = new Map(TRAILS.map((t) => [t.id, t]));

export const trailById = (id: string): Trail | undefined => BY_ID.get(id);
