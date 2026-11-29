// INTERNAL. The hidden coverage checklist. Titles are our own paraphrase; no outline text lives here. Never import this from app/ or components/.

export type TopicCode = "QM" | "ECO" | "CF" | "FSA" | "EQ" | "FI" | "DER" | "ALT" | "PM" | "ETH";

export interface Module {
  id: string;
  topic: TopicCode;
  title: string;
  outcomes: number;
}

type Row = [TopicCode, number, string, number];

const ROWS: Row[] = [
  ["QM", 1, "What returns are and what they're made of", 2],
  ["QM", 2, "Kinds of return and how to calculate them", 1],
  ["QM", 3, "Comparing returns with benchmarks and indexes", 2],
  ["QM", 4, "Valuing future cash flows today", 3],
  ["QM", 5, "Describing returns: centre, spread, shape and co-movement", 4],
  ["QM", 6, "Probability distributions for prices and returns", 4],
  ["QM", 7, "Sampling, confidence and testing ideas with data", 3],
  ["QM", 8, "A portfolio's return and risk", 3],
  ["QM", 9, "Simulating prices and returns", 3],
  ["QM", 10, "Fitting a straight line to financial data", 4],
  ["QM", 11, "Data science and AI in investing", 1],
  ["ECO", 1, "How firms compete in different market structures", 5],
  ["ECO", 2, "The business cycle and how we measure it", 3],
  ["ECO", 3, "Government taxing and spending", 4],
  ["ECO", 4, "Central banks and interest rates", 4],
  ["ECO", 5, "Geopolitics and the institutions of world trade", 6],
  ["ECO", 6, "Why countries trade, and barriers to trade", 3],
  ["ECO", 7, "Capital flows and currency markets", 3],
  ["ECO", 8, "Working with exchange rates", 2],
  ["CF", 1, "Business forms and who owns companies", 3],
  ["CF", 2, "Lenders, shareholders and other stakeholders", 3],
  ["CF", 3, "Governance: conflicts and how companies manage them", 3],
  ["CF", 4, "Working capital and staying liquid", 3],
  ["CF", 5, "Choosing which projects to invest in", 4],
  ["CF", 6, "Mixing debt and equity", 4],
  ["CF", 7, "How businesses make money", 2],
  ["FSA", 1, "What financial analysis is for and where its information comes from", 5],
  ["FSA", 2, "Reading the income statement", 5],
  ["FSA", 3, "Reading the balance sheet", 5],
  ["FSA", 4, "Building and linking the cash flow statement", 4],
  ["FSA", 5, "Analysing cash flows and free cash flow", 2],
  ["FSA", 6, "Inventory accounting and its effects", 3],
  ["FSA", 7, "Long-lived and intangible assets", 3],
  ["FSA", 8, "Leases, pensions and pay in shares", 3],
  ["FSA", 9, "Income taxes in the accounts", 4],
  ["FSA", 10, "How trustworthy the numbers are", 8],
  ["FSA", 11, "Ratio analysis and DuPont", 6],
  ["FSA", 12, "Building a simple forecast model", 5],
  ["EQ", 1, "What a share is", 2],
  ["EQ", 2, "Share classes and voting", 2],
  ["EQ", 3, "How shares are issued and traded", 4],
  ["EQ", 4, "Where shareholders' returns come from", 3],
  ["EQ", 5, "Price versus value", 3],
  ["EQ", 6, "Valuing a company from its future cash", 4],
  ["EQ", 7, "Valuing with multiples and peers", 4],
  ["EQ", 8, "Forecast models for valuation", 3],
  ["EQ", 9, "Sizing up an industry", 4],
  ["EQ", 10, "Sizing up a company", 3],
  ["EQ", 11, "Reading an analyst's report", 3],
  ["EQ", 12, "Required return from risk models", 2],
  ["FI", 1, "What a bond is", 2],
  ["FI", 2, "Bond cash flows and bond types", 2],
  ["FI", 3, "How bonds are issued and traded", 3],
  ["FI", 4, "Company borrowing markets", 3],
  ["FI", 5, "Government borrowing markets", 2],
  ["FI", 6, "Bond prices and yields", 3],
  ["FI", 7, "Yield and spread measures for fixed-rate bonds", 2],
  ["FI", 8, "Yield and spread measures for floating-rate debt", 2],
  ["FI", 9, "The yield curve: spot, par and forward rates", 3],
  ["FI", 10, "How rate changes affect bond returns", 3],
  ["FI", 11, "Duration", 2],
  ["FI", 12, "Convexity and portfolio measures", 3],
  ["FI", 13, "Curve-based and real-world risk measures", 4],
  ["FI", 14, "Credit risk basics", 3],
  ["FI", 15, "Lending to governments: credit analysis", 1],
  ["FI", 16, "Lending to companies: credit analysis", 3],
  ["FI", 17, "Pooling loans into securities", 2],
  ["FI", 18, "Asset-backed securities", 4],
  ["FI", 19, "Mortgage-backed securities", 4],
  ["DER", 1, "What derivatives are and where they trade", 2],
  ["DER", 2, "Forwards, futures, swaps and options", 3],
  ["DER", 3, "Who uses derivatives and why", 2],
  ["DER", 4, "Arbitrage, replication and carrying costs", 2],
  ["DER", 5, "Pricing forward contracts", 2],
  ["DER", 6, "Pricing futures", 2],
  ["DER", 7, "Pricing swaps", 2],
  ["DER", 8, "What drives option values", 3],
  ["DER", 9, "Put-call parity", 2],
  ["DER", 10, "A one-step binomial option model", 2],
  ["ALT", 1, "What makes an investment \"alternative\"", 3],
  ["ALT", 2, "Measuring alternative returns and fees", 2],
  ["ALT", 3, "Private equity and private debt", 3],
  ["ALT", 4, "Real estate and infrastructure", 4],
  ["ALT", 5, "Commodities, farmland and timber", 3],
  ["ALT", 6, "Hedge funds", 3],
  ["ALT", 7, "Digital assets", 4],
  ["PM", 1, "Risk, return and diversification", 7],
  ["PM", 2, "Market risk, CAPM and performance measures", 9],
  ["PM", 3, "The portfolio approach and the asset management industry", 6],
  ["PM", 4, "Planning a portfolio around goals and limits", 8],
  ["PM", 5, "Behavioural biases", 3],
  ["PM", 6, "Managing risk", 7],
  ["ETH", 1, "Ethics and trust in investing", 8],
  ["ETH", 2, "The profession's code and standards", 3],
  ["ETH", 3, "Professionalism", 3],
  ["ETH", 4, "Fair and honest markets", 3],
  ["ETH", 5, "Duties to clients", 3],
  ["ETH", 6, "Duties to employers", 3],
  ["ETH", 7, "Research and recommendations", 3],
  ["ETH", 8, "Conflicts of interest", 3],
  ["ETH", 9, "Responsibilities of members and candidates", 2],
  ["ETH", 10, "Applying the standards", 2],
];

export const MODULES: Module[] = ROWS.map(([topic, n, title, outcomes]) => ({
  id: `${topic}.${String(n).padStart(2, "0")}`,
  topic,
  title,
  outcomes,
}));

const BY_ID = new Map(MODULES.map((m) => [m.id, m]));

export const moduleById = (id: string): Module | undefined => BY_ID.get(id);

/** True when `id` is `<module id>.<n>` with 1 <= n <= that module's outcome count. */
export const isOutcomeId = (id: string): boolean => {
  const m = /^([A-Z]+\.\d{2})\.(\d+)$/.exec(id);
  if (!m) return false;
  const mod = moduleById(m[1]);
  const n = Number(m[2]);
  return !!mod && n >= 1 && n <= mod.outcomes;
};
