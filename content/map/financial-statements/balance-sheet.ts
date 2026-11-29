import type { MapNode } from "@/lib/map/types";

export default {
  id: "balance-sheet",
  region: "financial-statements",
  title: "The Balance Sheet",
  competency: "I can explain what a company owns, owes and keeps for its owners",
  summary: "A snapshot of what a company owns, what it owes, and what is left for shareholders.",
  minutes: 6,
  aliases: ["statement of financial position", "assets and liabilities", "what does a company own", "book value"],
  easierAfter: [],
  get: {
    body: [
      "A balance sheet is a photo of a company on one day. On one side is everything it owns, called assets. On the other side is how those assets were paid for: with money it owes, called liabilities, and with money that belongs to the owners, called equity.",
      "The two sides always match. If a company borrows cash, its cash goes up and its debt goes up by the same amount. Every deal touches both sides, so the sheet stays in balance.",
      "Items due within a year are called current. Cash, stock on the shelves and unpaid customer bills are current assets. Bills the company must pay soon are current liabilities. The gap between the two is working capital, the cushion that keeps day-to-day business running.",
      "When a company buys another for more than its parts are worth, the extra is called goodwill. It is a real asset on paper, but it can shrink fast if the deal goes badly.",
    ],
    analogy: "Picture your own finances. Your house and savings are assets. Your mortgage is a liability. What you would keep after selling everything and paying off the loan is your equity.",
    visual: { kind: "balance-scale" },
  },
  work: {
    intro: "Here is a small shop's balance sheet at the end of the year.",
    steps: [
      { label: "Total assets", formula: "Liabilities + Equity", inputs: { Liabilities: 600, Equity: 400 }, unit: "usd", evaluate: (i) => i.Liabilities + i.Equity, result: 1000 },
      { label: "Working capital", formula: "Current assets − Current liabilities", inputs: { "Current assets": 350, "Current liabilities": 200 }, unit: "usd", evaluate: (i) => i["Current assets"] - i["Current liabilities"], result: 150 },
      { label: "Debt-to-equity", formula: "Total debt ÷ Equity", inputs: { "Total debt": 300, Equity: 400 }, unit: "x", evaluate: (i) => i["Total debt"] / i.Equity, result: 0.75 },
      { label: "Goodwill", formula: "Purchase price − Fair value of net identifiable assets", inputs: { "Purchase price": 500, "Net identifiable assets": 380 }, unit: "usd", evaluate: (i) => i["Purchase price"] - i["Net identifiable assets"], result: 120, note: "Under US GAAP goodwill is not amortized. It is tested for impairment instead." },
    ],
    drills: ["current_ratio", "debt_to_equity"],
    explore: { ticker: "IRONWK", tab: "statements", prompt: "See how goodwill and debt jumped at Ironworks Machinery after its 2023 acquisition." },
  },
  prove: [
    {
      stem: "A company borrows $100 in cash from a bank. What happens to its balance sheet?",
      level: 1, answer: 1,
      options: [
        { text: "Assets rise $100 and equity rises $100", why: "Tempting, because the company has more cash. But the owners put nothing in. The bank did, so the other side is a debt, not equity." },
        { text: "Assets rise $100 and liabilities rise $100", why: "Right. Cash goes up, and a loan of the same size is recorded. Both sides grow by $100." },
        { text: "Nothing changes until interest is paid", why: "The loan is recorded the day the cash arrives. Interest is a later cost and goes through the income statement." },
      ],
    },
    {
      stem: "Which item is a current liability?",
      level: 1, answer: 0,
      options: [
        { text: "Accounts payable", why: "Right. These are bills from suppliers, usually due within a year." },
        { text: "Retained earnings", why: "Retained earnings is profit kept in the business. It belongs to the owners, so it is equity, not a liability." },
        { text: "Bonds due in ten years", why: "They are a liability, but not a current one. Only the part due within a year counts as current." },
      ],
    },
    {
      stem: "Firm X pays $500 for a company whose net identifiable assets are worth $380. How much goodwill does it record?",
      level: 2, answer: 2,
      options: [
        { text: "$500", why: "That is the whole price. Most of it pays for assets that are recorded at their own fair values." },
        { text: "$0", why: "Goodwill is zero only when the price equals the fair value of what was bought. Here the buyer paid more." },
        { text: "$120", why: "Right. Goodwill is the price paid above the fair value of the net identifiable assets: $500 less $380." },
      ],
    },
    {
      stem: "A profitable company shows negative equity because it has bought back a lot of its own shares. What follows?",
      level: 3, answer: 2,
      options: [
        { text: "It is close to bankruptcy", why: "Tempting, but negative equity here comes from returning cash to owners, not from losses. Steady profits and cash flow say more about distress." },
        { text: "Its return on equity is now very high and meaningful", why: "Dividing by a negative or tiny equity gives a strange number that means little. It is not a sign of great performance." },
        { text: "Ratios built on equity stop being useful, so analysts lean on assets or cash flow", why: "Right. With negative equity, return on equity and debt-to-equity break down, so measures based on assets or operating cash flow work better." },
      ],
    },
  ],
  activities: [],
  furtherReading: { title: "Principles of Finance 2e, 5.2 The Balance Sheet (OpenStax)", url: "https://openstax.org/books/principles-finance-2e/pages/5-2-the-balance-sheet" },
  sources: [
    { id: "sec-fs-guide", checked: "2026-11-29" },
    { id: "investor-gov-fs", checked: "2026-11-29" },
  ],
  cfa: { module: "FSA.03", outcomes: ["FSA.03.1", "FSA.03.2", "FSA.03.4"], note: "balance sheet elements; current versus non-current; goodwill" },
} satisfies MapNode as MapNode;
