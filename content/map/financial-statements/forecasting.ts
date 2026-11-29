import type { MapNode } from "@/lib/map/types";

export default {
  id: "forecasting",
  region: "financial-statements",
  title: "Simple Forecasting",
  competency: "I can turn a company's history into a simple, honest forecast",
  summary: "Turn history into a transparent next-year projection, and know its limits.",
  minutes: 5,
  aliases: ["financial forecast", "cagr", "sustainable growth rate", "projecting earnings"],
  easierAfter: ["profitability"],
  get: {
    body: [
      "A good forecast is simple enough that anyone can check it. Most analyst models start the same way: guess next year's sales, apply a sensible margin, and see what profit falls out.",
      "To guess sales, look at how fast they grew in the past. The compound annual growth rate smooths several bumpy years into one steady yearly rate. It is a starting point, not a promise.",
      "A company can only grow so fast on its own money. The sustainable growth rate is the share of profit it keeps, times the return it earns on equity. Growing faster than that needs new borrowing or new shares.",
      "Small changes in the margin move profit a lot. That is why an honest forecast shows a range, not just one number.",
    ],
    analogy: "Planning a road trip, you guess the arrival time from your average speed so far. It is useful, but traffic ahead can change it, so you give a window rather than an exact minute.",
    visual: { kind: "growth", caption: "Sales growing about 10% a year", rate: 0.099, years: 4 },
  },
  work: {
    intro: "Project a company's growth from its history.",
    steps: [
      { label: "Compound annual growth rate", formula: "(End ÷ Start)^(1 ÷ Years) − 1", inputs: { End: 146, Start: 100, Years: 4 }, unit: "pct", evaluate: (i) => Math.pow(i.End / i.Start, 1 / i.Years) - 1, result: 0.0992 },
      { label: "Retention ratio", formula: "1 − Payout ratio", inputs: { "Payout ratio": 0.4 }, unit: "pct", evaluate: (i) => 1 - i["Payout ratio"], result: 0.6 },
      { label: "Sustainable growth", formula: "Retention ratio × ROE", inputs: { "Retention ratio": 0.6, ROE: 0.18 }, unit: "pct", evaluate: (i) => i["Retention ratio"] * i.ROE, result: 0.108 },
      { label: "Next year's net income", formula: "Revenue × (1 + Growth) × Net margin", inputs: { Revenue: 1000, Growth: 0.1, "Net margin": 0.09 }, unit: "usd", evaluate: (i) => i.Revenue * (1 + i.Growth) * i["Net margin"], result: 99 },
    ],
    drills: ["payout", "net_margin"],
    explore: { ticker: "NIMBUS", tab: "forecast", prompt: "Check Nimbus Cloud's projection and its sustainable growth rate." },
  },
  prove: [
    {
      stem: "Return on equity is 18% and the payout ratio is 40%. The sustainable growth rate is:",
      level: 2, answer: 1,
      options: [
        { text: "7.2%", why: "That multiplies by the payout ratio. Growth comes from the profit kept, which is 60%." },
        { text: "10.8%", why: "Right. The company keeps 60% of profit, and 60% of 18% is 10.8%." },
        { text: "18%", why: "That would be true only if the company paid no dividends at all." },
      ],
    },
    {
      stem: "Revenue grew from 100 to 146 over 4 years. The compound annual growth rate is about:",
      level: 2, answer: 0,
      options: [
        { text: "9.9%", why: "Right. The fourth root of 1.46 is about 1.099, so growth is about 9.9% a year." },
        { text: "11.5%", why: "That divides the total 46% gain by four. Growth compounds, so the yearly rate is lower." },
        { text: "46%", why: "That is the total gain over four years, not the yearly rate." },
      ],
    },
    {
      stem: "Why should a forecast show a range rather than one number?",
      level: 1, answer: 2,
      options: [
        { text: "Ranges always turn out right", why: "A range can still miss. It just shows honestly how uncertain the guess is." },
        { text: "Rules require it", why: "No rule requires a range. It is good practice, not a rule." },
        { text: "Small changes in growth or margin move profit a lot", why: "Right. Showing a range makes clear how much the answer depends on the guesses." },
      ],
    },
  ],
  activities: ["walkthrough:model"],
  sources: [
    { id: "mit-15401", checked: "2026-11-29" },
    { id: "saylor-bus202", checked: "2026-11-29" },
  ],
  cfa: { module: "FSA.12", outcomes: ["FSA.12.1", "FSA.11.6"], note: "forecasting from history; sustainable growth" },
} satisfies MapNode as MapNode;
