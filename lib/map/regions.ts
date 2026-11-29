import type { RegionId } from "./types";

export interface Region {
  id: RegionId;
  name: string;
  /** Shown on regions that have stars. */
  blurb: string;
  /** Shown on charted regions with no stars yet. */
  teaser: string;
  /** Position in the 1000 x 640 sky. */
  x: number;
  y: number;
  /** A star built in phase 1 to point to from here. */
  nearest: string;
}

export const REGIONS: Region[] = [
  {
    id: "financial-statements",
    name: "Financial Statements",
    blurb: "How to read what a company reports, and what the numbers say about its health.",
    teaser: "How to read what a company reports, and what the numbers say about its health.",
    x: 180,
    y: 170,
    nearest: "income-statement",
  },
  {
    id: "time-value",
    name: "Time Value of Money",
    blurb: "Why a dollar today is worth more than a dollar next year, and how that shapes every price.",
    teaser: "Compounding, discounting, loans and annuities, one picture at a time.",
    x: 420,
    y: 110,
    nearest: "compounding",
  },
  {
    id: "statistics",
    name: "Statistics for Finance",
    blurb: "How to describe risk with numbers, and when a pattern is real.",
    teaser: "How to describe risk with numbers, and when a pattern is real.",
    x: 650,
    y: 140,
    nearest: "diversification",
  },
  {
    id: "investing",
    name: "How to Think About Investing",
    blurb: "Risk, return and the simple habits that decide most investors' results.",
    teaser: "Risk, return and the simple habits that decide most investors' results.",
    x: 860,
    y: 230,
    nearest: "index-funds",
  },
  {
    id: "financial-manager",
    name: "The Financial Manager",
    blurb: "How a company plans, funds its day-to-day cash and picks its projects.",
    teaser: "How a company plans, funds its day-to-day cash and picks its projects.",
    x: 300,
    y: 330,
    nearest: "budget-vs-actual",
  },
  {
    id: "managing-risk",
    name: "Managing Risk",
    blurb: "How companies protect themselves against swings in prices, rates and currencies.",
    teaser: "How companies protect themselves against swings in prices, rates and currencies.",
    x: 560,
    y: 300,
    nearest: "diversification",
  },
  {
    id: "stocks",
    name: "Stocks and Stock Valuation",
    blurb: "What a share is, how markets price it, and how to estimate what a company is worth.",
    teaser: "What a share is, how markets price it, and how to estimate what a company is worth.",
    x: 780,
    y: 420,
    nearest: "company-worth",
  },
  {
    id: "bonds",
    name: "Bonds and Bond Valuation",
    blurb: "Why bond prices fall when interest rates rise, and what a yield really tells you.",
    teaser: "Why bond prices fall when interest rates rise, and what a yield really tells you.",
    x: 520,
    y: 500,
    nearest: "compounding",
  },
  {
    id: "economics",
    name: "Economic Foundations",
    blurb: "What central banks do, and how booms, busts and trade move markets.",
    teaser: "What central banks do, and how booms, busts and trade move markets.",
    x: 220,
    y: 520,
    nearest: "compounding",
  },
  {
    id: "alternatives",
    name: "Alternative Investments",
    blurb: "Private equity, property, hedge funds and crypto: what they are and what they cost.",
    teaser: "Private equity, property, hedge funds and crypto: what they are and what they cost.",
    x: 880,
    y: 560,
    nearest: "index-funds",
  },
  {
    id: "ethics",
    name: "Why Ethics Matter",
    blurb: "Why trust is the whole business, and what you owe the people whose money you handle.",
    teaser: "Why trust is the whole business, and what you owe the people whose money you handle.",
    x: 80,
    y: 360,
    nearest: "earnings-quality",
  },
];

const BY_ID = new Map(REGIONS.map((r) => [r.id, r]));

export const regionById = (id: RegionId): Region => {
  const r = BY_ID.get(id);
  if (!r) throw new Error(`Unknown region: ${id}`);
  return r;
};
