import type { MapNode } from "@/lib/map/types";

export default {
  id: "cash-flow",
  region: "financial-statements",
  title: "The Cash Flow Statement",
  competency: "I can tell where a company's cash really came from and went",
  summary: "Where cash actually came from and went: operating, investing and financing.",
  minutes: 6,
  aliases: ["statement of cash flows", "free cash flow", "where did the cash go", "cash vs profit"],
  easierAfter: ["income-statement", "balance-sheet"],
  get: {
    body: [
      "Profit is an opinion, cash is a fact. The cash flow statement shows the real money that came in and went out during the year, sorted into three buckets.",
      "Operating cash flow is cash from running the business: selling, paying staff and suppliers. Investing cash flow is money spent on, or raised from, long-lived things like factories and software. Financing cash flow is money from lenders and owners, and money paid back to them through loan repayments, buybacks and dividends.",
      "Most companies start from net income and work back to cash. They add back costs that used no cash, such as depreciation. Then they adjust for working capital. If customers owe more at year end than at the start, some sales have not turned into cash yet, so operating cash is lower than profit.",
      "Free cash flow is operating cash left after paying for new equipment. It is the cash a company could hand back to its owners without shrinking.",
    ],
    analogy: "Your payslip says what you earned this month, but your bank account says what you can spend. A friend who owes you money makes you richer on paper, not in your wallet, until they pay you back.",
    visual: { kind: "flow", steps: ["Net income", "Add back non-cash costs", "Adjust working capital", "Operating cash flow", "Less capex", "Free cash flow"] },
  },
  work: {
    intro: "Here is how a small company's profit turns into cash.",
    steps: [
      { label: "Operating cash flow", formula: "Net income + Depreciation − Increase in receivables", inputs: { "Net income": 90, Depreciation: 30, "Increase in receivables": 40 }, unit: "usd", evaluate: (i) => i["Net income"] + i.Depreciation - i["Increase in receivables"], result: 80 },
      { label: "Free cash flow", formula: "Operating cash flow − Capital expenditure", inputs: { CFO: 80, Capex: 50 }, unit: "usd", evaluate: (i) => i.CFO - i.Capex, result: 30 },
      { label: "Cash conversion", formula: "Operating cash flow ÷ Net income", inputs: { CFO: 80, "Net income": 90 }, unit: "x", evaluate: (i) => i.CFO / i["Net income"], result: 0.889, note: "Below 1, so some of this year's profit has not turned into cash yet." },
    ],
    drills: ["fcf", "cash_conversion"],
    explore: { ticker: "IRONWK", tab: "quality", prompt: "Ironworks' profit rises while its cash falls. Find the red flags." },
  },
  prove: [
    {
      stem: "Accounts receivable rose by $40 during the year. Working from net income, how does that change operating cash flow?",
      level: 2, answer: 1,
      options: [
        { text: "Add $40", why: "Tempting, because receivables are an asset that grew. But a bigger asset here means cash you have not collected, so it pulls cash down." },
        { text: "Subtract $40", why: "Right. The sales were counted in profit, but $40 of that cash has not arrived yet, so operating cash is $40 lower than net income." },
        { text: "No change, it goes under investing", why: "Receivables come from everyday sales, so they belong in operating cash flow, not investing." },
      ],
    },
    {
      stem: "Under US GAAP, where does a company show the dividends it paid?",
      level: 1, answer: 2,
      options: [
        { text: "Operating", why: "IFRS lets a company choose operating, which is why this is tempting. US GAAP does not." },
        { text: "Investing", why: "Investing is for buying and selling long-lived assets. A dividend is a payment to owners." },
        { text: "Financing", why: "Right. US GAAP puts dividends paid in financing, next to share buybacks and loan repayments." },
      ],
    },
    {
      stem: "Net income has risen for two years while operating cash flow has fallen. What is the most likely concern?",
      level: 2, answer: 0,
      options: [
        { text: "Profit may be booked faster than cash comes in", why: "Right. Profit that does not turn into cash can point to aggressive sales recording or a build-up of stock and unpaid bills." },
        { text: "The company is holding too much cash", why: "Falling operating cash flow is the opposite of piling up cash." },
        { text: "The company has too little debt", why: "Debt sits in financing. It does not explain a gap between profit and operating cash." },
      ],
    },
  ],
  activities: [],
  badge: "three_statements",
  furtherReading: { title: "Principles of Finance 2e, 5.5 The Statement of Cash Flows (OpenStax)", url: "https://openstax.org/books/principles-finance-2e/pages/5-5-the-statement-of-cash-flows" },
  sources: [
    { id: "sec-fs-guide", checked: "2026-11-29" },
    { id: "investor-gov-fs", checked: "2026-11-29" },
  ],
  cfa: { module: "FSA.04", outcomes: ["FSA.04.1", "FSA.04.2", "FSA.05.2"], note: "three activity buckets; indirect method; free cash flow" },
} satisfies MapNode as MapNode;
