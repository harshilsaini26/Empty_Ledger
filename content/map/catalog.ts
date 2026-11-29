// The light list of stars that client code may import. Written by hand in NODES order;
// tests/content.test.ts keeps it in step with content/map/index.ts.
import type { CatalogEntry } from "@/lib/map/types";

export const CATALOG: CatalogEntry[] = [
  { id: "income-statement", region: "financial-statements", title: "The Income Statement", competency: "I can walk an income statement from sales down to profit per share", easierAfter: [] },
  { id: "balance-sheet", region: "financial-statements", title: "The Balance Sheet", competency: "I can explain what a company owns, owes and keeps for its owners", easierAfter: [] },
  { id: "cash-flow", region: "financial-statements", title: "The Cash Flow Statement", competency: "I can tell where a company's cash really came from and went", easierAfter: ["income-statement", "balance-sheet"], badge: "three_statements" },
  { id: "profitability", region: "financial-statements", title: "Margins & Common-Size Statements", competency: "I can judge how much of each sale a company keeps as profit", easierAfter: ["income-statement", "balance-sheet"] },
  { id: "liquidity-solvency", region: "financial-statements", title: "Liquidity & Solvency", competency: "I can tell whether a company can pay its bills this year and its debts later", easierAfter: ["balance-sheet"] },
  { id: "efficiency", region: "financial-statements", title: "Activity & the Cash Cycle", competency: "I can explain how fast a company turns stock and invoices into cash", easierAfter: ["balance-sheet", "income-statement"] },
  { id: "returns-dupont", region: "financial-statements", title: "Returns & DuPont", competency: "I can break return on equity into margin, turnover and leverage", easierAfter: ["profitability", "efficiency"], badge: "dupont" },
  { id: "earnings-quality", region: "financial-statements", title: "Earnings Quality & Red Flags", competency: "I can spot when reported profit may not be what it seems", easierAfter: ["cash-flow"] },
  { id: "distress-scores", region: "financial-statements", title: "Distress & Strength Scores", competency: "I can explain what a distress score says about a company and where it misleads", easierAfter: ["liquidity-solvency"] },
  { id: "banks", region: "financial-statements", title: "Reading a Bank", competency: "I can read a bank's results, which work differently from other companies'", easierAfter: ["income-statement", "balance-sheet"] },
  { id: "forecasting", region: "financial-statements", title: "Simple Forecasting", competency: "I can turn a company's history into a simple, honest forecast", easierAfter: ["profitability"] },
  { id: "cash-vs-accrual", region: "financial-statements", title: "Cash Versus Accrual", competency: "I can explain why profit and cash are different numbers", easierAfter: ["income-statement"] },
  { id: "capitalize-or-expense", region: "financial-statements", title: "Capitalize or Expense?", competency: "I can explain when a cost goes on the balance sheet instead of the income statement", easierAfter: ["income-statement", "balance-sheet"] },
  { id: "compounding", region: "time-value", title: "Compounding", competency: "I can explain how compounding turns small, early savings into large sums", easierAfter: [] },
  { id: "describing-returns", region: "statistics", title: "Describing Returns", competency: "I can describe a set of returns by its average, spread, skew and fat tails", easierAfter: [] },
  { id: "estimating-beta", region: "statistics", title: "Fitting a Line: Estimating Beta", competency: "I can explain what a regression line through returns says, and what beta is", easierAfter: ["describing-returns", "diversification"] },
  { id: "diversification", region: "investing", title: "Spreading Your Bets", competency: "I can explain why owning many different assets lowers risk without giving up return", easierAfter: ["compounding"] },
  { id: "index-funds", region: "investing", title: "Index Funds", competency: "I can explain why low-cost index funds are hard for most investors to beat", easierAfter: ["diversification"] },
  { id: "retirement-spending", region: "investing", title: "Spending in Retirement", competency: "I can explain the trade-offs in turning savings into an income that lasts", easierAfter: ["compounding"] },
  { id: "budget-vs-actual", region: "financial-manager", title: "Budget Versus Actual", competency: "I can explain why actual results differ from the plan, line by line", easierAfter: ["income-statement"] },
  { id: "company-worth", region: "stocks", title: "What Is a Company Worth?", competency: "I can explain what a discounted cash flow says a company is worth, and why it is only an estimate", easierAfter: ["compounding", "cash-flow"] },
  { id: "what-is-a-bond", region: "bonds", title: "What a Bond Is", competency: "I can explain what a bond promises: face value, coupon and maturity", easierAfter: [] },
  { id: "bond-prices-yields", region: "bonds", title: "Bond Prices and Yields", competency: "I can explain why a bond's price falls when market yields rise", easierAfter: ["compounding", "what-is-a-bond"] },
  { id: "duration", region: "bonds", title: "Duration", competency: "I can estimate how much a bond's price moves when rates change", easierAfter: ["bond-prices-yields"] },
  { id: "credit-risk", region: "bonds", title: "Credit Risk and Ratings", competency: "I can explain why riskier borrowers pay a wider spread", easierAfter: ["bond-prices-yields"] },
  { id: "market-structures", region: "economics", title: "How Markets Compete", competency: "I can explain how market structure shapes a firm's pricing power and margins", easierAfter: ["profitability"] },
  { id: "business-cycle", region: "economics", title: "The Business Cycle", competency: "I can read GDP, unemployment and inflation to say where an economy is in its cycle", easierAfter: [] },
  { id: "central-banks-rates", region: "economics", title: "Central Banks and Interest Rates", competency: "I can explain how a central bank's rate moves reach loans, bonds and share prices", easierAfter: ["business-cycle", "bond-prices-yields"] },
];
