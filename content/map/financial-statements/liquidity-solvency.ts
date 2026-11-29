import type { MapNode } from "@/lib/map/types";

export default {
  id: "liquidity-solvency",
  region: "financial-statements",
  title: "Liquidity & Solvency",
  competency: "I can tell whether a company can pay its bills this year and its debts later",
  summary: "Can the company pay its bills this year, and can it carry its debt over time?",
  minutes: 5,
  aliases: ["current ratio", "quick ratio", "can a company pay its debts", "interest coverage", "leverage"],
  easierAfter: ["balance-sheet"],
  get: {
    body: [
      "Liquidity asks a short question: can the company pay the bills due this year? Solvency asks a longer one: can it carry its debt for years to come?",
      "For liquidity, compare what turns into cash soon with what must be paid soon. The current ratio counts all current assets. The quick ratio leaves out stock on the shelves, which can be slow to sell. The cash ratio keeps only cash and near-cash.",
      "For solvency, look at how much of the business is paid for with borrowed money, and how easily profits cover the interest. Interest coverage compares operating profit with the interest bill. A company that earns its interest only a couple of times over has little room if sales dip.",
    ],
    analogy: "Liquidity is whether you can pay this month's rent. Solvency is whether you can keep up with your mortgage for the next twenty years. You can be fine on one and in trouble on the other.",
    visual: { kind: "bars", caption: "The liquidity ladder for one retailer", items: [{ label: "Current ratio", value: 1.4 }, { label: "Quick ratio", value: 0.3 }, { label: "Cash ratio", value: 0.1 }] },
  },
  work: {
    intro: "A retailer's year-end numbers, in millions of dollars.",
    steps: [
      { label: "Current ratio", formula: "Current assets ÷ Current liabilities", inputs: { "Current assets": 280, "Current liabilities": 200 }, unit: "x", evaluate: (i) => i["Current assets"] / i["Current liabilities"], result: 1.4 },
      { label: "Quick ratio", formula: "(Cash + Short-term investments + Receivables) ÷ Current liabilities", inputs: { Cash: 20, "Short-term investments": 10, Receivables: 30, "Current liabilities": 200 }, unit: "x", evaluate: (i) => (i.Cash + i["Short-term investments"] + i.Receivables) / i["Current liabilities"], result: 0.3 },
      { label: "Interest coverage", formula: "EBIT ÷ Interest expense", inputs: { EBIT: 150, "Interest expense": 30 }, unit: "x", evaluate: (i) => i.EBIT / i["Interest expense"], result: 5 },
      { label: "Debt-to-equity", formula: "Total debt ÷ Equity", inputs: { "Total debt": 300, Equity: 400 }, unit: "x", evaluate: (i) => i["Total debt"] / i.Equity, result: 0.75 },
    ],
    drills: ["current_ratio", "debt_to_equity", "interest_coverage"],
    explore: { ticker: "SUNRAY", tab: "ratios", prompt: "SunRay Power is heavily indebted. Check its coverage and leverage ratios." },
  },
  prove: [
    {
      stem: "A retailer has a current ratio of 1.4 and a quick ratio of 0.3. What does that tell you?",
      level: 2, answer: 0,
      options: [
        { text: "Most of its current assets are stock on the shelves", why: "Right. The quick ratio drops inventory, so a big gap between the two ratios is mostly inventory." },
        { text: "It holds too much cash", why: "A quick ratio of 0.3 means very little cash and receivables next to its bills, not too much." },
        { text: "It is insolvent", why: "Tempting, because 0.3 looks low. But many retailers sell stock fast and run like this safely. Solvency is a longer-term question about debt." },
      ],
    },
    {
      stem: "Which ratio best shows whether operating profit comfortably pays the interest bill?",
      level: 1, answer: 2,
      options: [
        { text: "Current ratio", why: "The current ratio is about short-term bills, not interest on debt." },
        { text: "Debt-to-assets", why: "It shows how much debt there is, but not whether profits can pay for it." },
        { text: "Interest coverage", why: "Right. It divides operating profit by interest expense, so it shows how many times over the interest is earned." },
      ],
    },
    {
      stem: "Interest coverage falls from 8 times to 2 times while debt-to-equity barely moves. What is the most likely cause?",
      level: 3, answer: 1,
      options: [
        { text: "The company borrowed a lot more", why: "More borrowing would push debt-to-equity up too, and it barely moved." },
        { text: "Operating profit fell sharply, or rates on its debt rose", why: "Right. Coverage can fall when profit drops or when interest costs rise, even if the amount of debt stays about the same." },
        { text: "The company issued new shares", why: "New shares raise equity but do not change interest or operating profit, so coverage would not drop because of them." },
      ],
    },
  ],
  activities: ["game:higher-lower"],
  furtherReading: { title: "Principles of Finance 2e, 6.3 Liquidity Ratios (OpenStax)", url: "https://openstax.org/books/principles-finance-2e/pages/6-3-liquidity-ratios" },
  sources: [
    { id: "sec-fs-guide", checked: "2026-11-29" },
    { id: "saylor-bus202", checked: "2026-11-29" },
  ],
  cfa: { module: "FSA.11", outcomes: ["FSA.11.2", "FSA.03.5"], note: "liquidity, solvency and coverage ratios" },
} satisfies MapNode as MapNode;
