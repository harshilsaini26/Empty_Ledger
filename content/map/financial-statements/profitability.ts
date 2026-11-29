import type { MapNode } from "@/lib/map/types";

export default {
  id: "profitability",
  region: "financial-statements",
  title: "Margins & Common-Size",
  competency: "I can judge how much of each sale a company keeps as profit",
  summary: "Compare companies of any size by expressing every line as a percentage.",
  minutes: 5,
  aliases: ["profit margin", "gross margin", "common size statements", "how profitable is a company"],
  easierAfter: ["income-statement"],
  get: {
    body: [
      "A huge company and a small one are hard to compare in dollars. So analysts turn every line into a share of something. On the income statement, each line becomes a share of sales. On the balance sheet, each line becomes a share of total assets. This is called a common-size statement.",
      "Margins tell you how much of each sale is left at each layer. Gross margin shows pricing power and the cost of making the product. Operating margin also counts staff, offices and research. Net margin also counts interest and tax, so it depends on how the company is financed.",
      "Trends matter as much as levels. If costs grow faster than sales year after year, margins shrink, even while sales hit new highs.",
    ],
    analogy: "Two bakeries both sell bread. One sells a million loaves and one sells a thousand. Asking how many cents each keeps from a single loaf is a fair contest. Asking which made more dollars is not.",
    visual: { kind: "bars", caption: "Gross margin by type of business (typical)", items: [{ label: "Software", value: 80 }, { label: "Drug maker", value: 70 }, { label: "Carmaker", value: 18 }, { label: "Warehouse grocer", value: 12 }] },
  },
  work: {
    intro: "A company sold $1,000 this year.",
    steps: [
      { label: "Gross margin", formula: "Gross profit ÷ Revenue", inputs: { "Gross profit": 400, Revenue: 1000 }, unit: "pct", evaluate: (i) => i["Gross profit"] / i.Revenue, result: 0.4 },
      { label: "Operating margin", formula: "EBIT ÷ Revenue", inputs: { EBIT: 150, Revenue: 1000 }, unit: "pct", evaluate: (i) => i.EBIT / i.Revenue, result: 0.15 },
      { label: "Net margin", formula: "Net income ÷ Revenue", inputs: { "Net income": 90, Revenue: 1000 }, unit: "pct", evaluate: (i) => i["Net income"] / i.Revenue, result: 0.09 },
    ],
    drills: ["gross_margin", "operating_margin"],
    explore: { ticker: "BIGBOX", tab: "statements", prompt: "Compare BigBox Grocers' common-size income statement with Nimbus Cloud's." },
  },
  prove: [
    {
      stem: "In a common-size balance sheet, each line is divided by:",
      level: 1, answer: 1,
      options: [
        { text: "Revenue", why: "Revenue is the base for the income statement. The balance sheet uses its own total." },
        { text: "Total assets", why: "Right. Each balance sheet line is shown as a share of total assets." },
        { text: "Shareholders' equity", why: "Equity is only part of one side. Using total assets lets both sides add up to 100%." },
      ],
    },
    {
      stem: "Which business would you expect to have the lowest gross margin?",
      level: 1, answer: 2,
      options: [
        { text: "A software publisher", why: "Selling one more copy of software costs almost nothing, so gross margins are often very high." },
        { text: "A drug developer", why: "A pill costs little to make next to its price, so gross margins are high. The big costs are research, which sits lower down." },
        { text: "A warehouse grocer", why: "Right. Grocers resell goods at small markups, so gross margins are thin." },
      ],
    },
    {
      stem: "Two firms have the same operating margin. Firm A has much more debt. Which is most likely?",
      level: 2, answer: 0,
      options: [
        { text: "Firm A has a lower net margin", why: "Right. Interest is paid after operating income, so more debt means more interest and less left at the bottom line." },
        { text: "Firm A has a higher gross margin", why: "Debt does not change the cost of making the product, so gross margin is not affected." },
        { text: "Their net margins must be equal", why: "Net margin includes interest and tax, which differ with how each firm is financed." },
      ],
    },
  ],
  activities: ["game:ratio-rush"],
  furtherReading: { title: "Principles of Finance 2e, 6.6 Profitability Ratios and the DuPont Method (OpenStax)", url: "https://openstax.org/books/principles-finance-2e/pages/6-6-profitability-ratios-and-the-dupont-method" },
  sources: [
    { id: "sec-fs-guide", checked: "2026-11-29" },
    { id: "saylor-bus202", checked: "2026-11-29" },
  ],
  cfa: { module: "FSA.11", outcomes: ["FSA.11.2", "FSA.02.5"], note: "common-size statements; margin ratios" },
} satisfies MapNode as MapNode;
