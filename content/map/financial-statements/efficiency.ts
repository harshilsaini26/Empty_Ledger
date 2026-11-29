import type { MapNode } from "@/lib/map/types";

export default {
  id: "efficiency",
  region: "financial-statements",
  title: "Activity & the Cash Cycle",
  competency: "I can explain how fast a company turns stock and invoices into cash",
  summary: "How fast a company turns inventory and receivables into cash, and how long it takes to pay suppliers.",
  minutes: 5,
  aliases: ["cash conversion cycle", "days sales outstanding", "inventory turnover", "working capital cycle"],
  easierAfter: ["balance-sheet", "income-statement"],
  get: {
    body: [
      "Every business ties up cash while it waits. It buys stock, waits for it to sell, then waits again for customers to pay. Activity ratios measure how long each wait is.",
      "A turnover ratio says how many times a year something is used up and refilled. Divide the days in a year by that number and you get the average wait in days. Fewer days on the shelf and fewer days waiting for customers mean cash comes back sooner.",
      "The cash conversion cycle adds the days stock sits and the days customers take to pay, then takes away the days the company takes to pay its own suppliers. Some grocers have a negative cycle: they sell the food and collect the cash before the supplier's bill is due.",
      "The sales figure covers the whole year, but the balance sheet is one day. So analysts use the average of the opening and closing balances.",
    ],
    analogy: "A market stall buys fruit on credit from a farmer, sells it within days for cash, and pays the farmer a month later. For most of that month, the farmer's money is funding the stall.",
    visual: { kind: "flow", steps: ["Buy stock", "Days on the shelf", "Sell on credit", "Days waiting for customers", "Cash in"] },
  },
  work: {
    intro: "A shop's year, using average balances.",
    steps: [
      { label: "Inventory turnover", formula: "COGS ÷ Average inventory", inputs: { COGS: 600, "Average inventory": 100 }, unit: "x", evaluate: (i) => i.COGS / i["Average inventory"], result: 6 },
      { label: "Days inventory on hand", formula: "365 ÷ Inventory turnover", inputs: { Days: 365, "Inventory turnover": 6 }, unit: "plain", evaluate: (i) => i.Days / i["Inventory turnover"], result: 60.833, note: "About 61 days." },
      { label: "Days sales outstanding", formula: "365 ÷ (Revenue ÷ Average receivables)", inputs: { Days: 365, Revenue: 1000, "Average receivables": 100 }, unit: "plain", evaluate: (i) => i.Days / (i.Revenue / i["Average receivables"]), result: 36.5 },
      { label: "Cash conversion cycle", formula: "DSO + DOH − DPO", inputs: { DSO: 36.5, DOH: 60.8, DPO: 45 }, unit: "plain", evaluate: (i) => i.DSO + i.DOH - i.DPO, result: 52.3, note: "Days between paying suppliers and collecting from customers." },
    ],
    drills: ["dso", "dio", "asset_turnover"],
    explore: { ticker: "BIGBOX", tab: "ratios", prompt: "Find BigBox Grocers' cash conversion cycle under Efficiency." },
  },
  prove: [
    {
      stem: "Inventory turnover rises from 6 times to 8 times a year. What happens to days inventory on hand?",
      level: 2, answer: 1,
      options: [
        { text: "It rises from about 46 to about 61 days", why: "The numbers are right but the direction is reversed. Faster turnover means stock sits for less time." },
        { text: "It falls from about 61 to about 46 days", why: "Right. Days on hand is 365 divided by turnover: 365 over 6 is about 61, and 365 over 8 is about 46." },
        { text: "It stays the same", why: "Days on hand is built from turnover, so when turnover changes, so do the days." },
      ],
    },
    {
      stem: "A negative cash conversion cycle means:",
      level: 1, answer: 0,
      options: [
        { text: "Customers pay before the company must pay its suppliers", why: "Right. The company holds its customers' cash before the supplier bill is due, so suppliers fund its stock." },
        { text: "The company is losing money", why: "The cycle measures timing, not profit. Many profitable grocers run negative cycles." },
        { text: "The company has negative inventory", why: "Inventory can't be below zero. A negative cycle comes from paying suppliers late compared with collecting from customers." },
      ],
    },
    {
      stem: "Why do analysts use the average of opening and closing receivables in days sales outstanding?",
      level: 2, answer: 2,
      options: [
        { text: "Because receivables are always higher at year end", why: "They are not always higher. The point is matching time periods, not a direction." },
        { text: "Because it makes the ratio smaller", why: "An average can be bigger or smaller than the year-end figure, so it does not lean one way." },
        { text: "Because sales cover a whole year but a balance sheet is one day", why: "Right. Averaging the two balance sheets gives a better match for a full year of sales." },
      ],
    },
  ],
  activities: ["game:ratio-rush"],
  furtherReading: { title: "Principles of Finance 2e, 6.2 Operating Efficiency Ratios (OpenStax)", url: "https://openstax.org/books/principles-finance-2e/pages/6-2-operating-efficiency-ratios" },
  sources: [
    { id: "sec-fs-guide", checked: "2026-11-29" },
    { id: "saylor-bus202", checked: "2026-11-29" },
  ],
  cfa: { module: "FSA.11", outcomes: ["FSA.11.2", "CF.04.1"], note: "activity ratios; cash conversion cycle" },
} satisfies MapNode as MapNode;
