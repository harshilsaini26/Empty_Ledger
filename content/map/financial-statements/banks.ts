import type { MapNode } from "@/lib/map/types";

export default {
  id: "banks",
  region: "financial-statements",
  title: "Reading a Bank",
  competency: "I can read a bank's results, which work differently from other companies'",
  summary: "Banks earn a spread, are funded by deposits and are judged on capital and credit quality.",
  minutes: 6,
  aliases: ["bank accounts", "net interest margin", "how do banks make money", "bank efficiency ratio"],
  easierAfter: ["income-statement", "balance-sheet"],
  get: {
    body: [
      "A bank makes most of its money on a spread. It pays savers interest on their deposits and charges borrowers more on their loans. The difference is net interest income, and it is a bank's main source of revenue. Fees for services add the rest.",
      "That flips the balance sheet around. Loans are the bank's biggest assets. Deposits, which it owes back to savers, are its biggest liabilities. The owners' stake is thin, often around a tenth of assets, so banks run with far more leverage than most companies.",
      "Analysts judge banks with their own tools. The net interest margin shows how wide the spread is. The efficiency ratio shows how much the bank spends to earn each dollar of revenue, and lower is better. Provisions show how much it expects to lose on bad loans. Capital ratios show how much loss it could absorb.",
      "Tools built for other companies, such as the current ratio or gross margin, mean little for a bank.",
    ],
    analogy: "A bank is like a shop that rents money. It borrows from savers at one price, lends to borrowers at a higher price, and keeps the gap, as long as the borrowers pay it back.",
    visual: { kind: "flow", steps: ["Savers deposit", "Bank pays deposit interest", "Bank lends", "Borrowers pay loan interest", "Net interest income"] },
  },
  work: {
    intro: "A small bank's year, in millions of dollars.",
    steps: [
      { label: "Net interest income", formula: "Interest earned − Interest paid", inputs: { "Interest earned": 500, "Interest paid": 200 }, unit: "usd", evaluate: (i) => i["Interest earned"] - i["Interest paid"], result: 300 },
      { label: "Efficiency ratio", formula: "Non-interest expense ÷ (Net interest income + Non-interest income)", inputs: { "Non-interest expense": 224, NII: 300, "Non-interest income": 100 }, unit: "pct", evaluate: (i) => i["Non-interest expense"] / (i.NII + i["Non-interest income"]), result: 0.56 },
      { label: "Loan-to-deposit", formula: "Loans ÷ Deposits", inputs: { Loans: 8000, Deposits: 10000 }, unit: "pct", evaluate: (i) => i.Loans / i.Deposits, result: 0.8 },
      { label: "Return on assets", formula: "Net income ÷ Average assets", inputs: { "Net income": 120, "Average assets": 12000 }, unit: "pct", evaluate: (i) => i["Net income"] / i["Average assets"], result: 0.01, note: "About 1% is typical for a bank." },
    ],
    drills: ["efficiency_ratio", "loan_to_deposit"],
    explore: { ticker: "HARBOR", tab: "ratios", prompt: "Open Harbor National Bank's bank-specific ratios." },
  },
  prove: [
    {
      stem: "A bank's efficiency ratio falls from 62% to 56%. That means:",
      level: 1, answer: 0,
      options: [
        { text: "It spends less to earn each dollar of revenue", why: "Right. The ratio is costs over revenue, so lower is better." },
        { text: "It made fewer loans", why: "The ratio compares costs with revenue. It does not count loans." },
        { text: "Its loan losses rose", why: "Loan losses show up in provisions, which are kept out of this ratio." },
      ],
    },
    {
      stem: "Why is a bank's return on assets often only around 1%?",
      level: 2, answer: 2,
      options: [
        { text: "Banks are rarely profitable", why: "Many banks are steadily profitable. The low number comes from their size, not losses." },
        { text: "Banks pay no tax", why: "Banks do pay tax, and paying none would raise returns, not lower them." },
        { text: "Their balance sheets are huge next to their equity", why: "Right. With assets around ten times equity, a 1% return on assets becomes roughly a 10% return on equity." },
      ],
    },
    {
      stem: "Which measure is least useful when analysing a bank?",
      level: 2, answer: 1,
      options: [
        { text: "Net interest margin", why: "This is a core bank measure. It shows the spread the bank earns." },
        { text: "Inventory turnover", why: "Right. Banks hold no inventory, so the ratio has no meaning for them." },
        { text: "Capital ratio", why: "Capital is central for banks. It shows how much loss the bank can absorb." },
      ],
    },
  ],
  activities: [],
  sources: [
    { id: "fdic-qbp", checked: "2026-11-29" },
    { id: "sec-edgar", checked: "2026-11-29" },
    { id: "sec-fs-guide", checked: "2026-11-29" },
  ],
  cfa: { module: "FSA.11", outcomes: ["FSA.11.5"], note: "analysis of financial institutions" },
} satisfies MapNode as MapNode;
