import type { MapNode } from "@/lib/map/types";

export default {
  id: "budget-vs-actual",
  region: "financial-manager",
  title: "Budget Versus Actual",
  competency: "I can explain why actual results differ from the plan, line by line",
  summary: "Split the gap between plan and reality into price, volume and cost effects.",
  minutes: 5,
  aliases: ["variance analysis", "budget variance", "why did we miss the plan", "favourable unfavourable"],
  easierAfter: ["income-statement"],
  get: {
    body: [
      "At the start of the year, a company writes a budget: what it expects to sell, at what price, and what it expects to spend. At the end, it compares the plan with what really happened. The gaps are called variances.",
      "A gap that helps profit is favourable. One that hurts profit is unfavourable. Saying sales were short of plan is only the start. The useful part is finding out why.",
      "Sales can miss for two reasons. The company sold a different number of units than planned, which is the volume effect. Or it sold them at a different price, which is the price effect. The two can pull in opposite directions and partly cancel out.",
      "Costs get the same treatment. Splitting each gap into its causes tells managers what to fix, and stops one good number hiding a bad one.",
    ],
    analogy: "You planned to spend a hundred dollars on groceries and spent ninety. Was it because you bought less food, or because prices fell? The answer changes what you plan next week.",
    visual: { kind: "bars", caption: "Revenue gap split into causes ($)", items: [{ label: "Price effect", value: 900 }, { label: "Volume effect", value: -1000 }, { label: "Total gap", value: -100 }] },
  },
  work: {
    intro: "The plan was 1,000 units at $10. The company sold 900 units at $11.",
    steps: [
      { label: "Price variance", formula: "(Actual price − Budget price) × Actual units", inputs: { "Actual price": 11, "Budget price": 10, "Actual units": 900 }, unit: "usd", evaluate: (i) => (i["Actual price"] - i["Budget price"]) * i["Actual units"], result: 900, note: "Favourable: higher prices added $900." },
      { label: "Volume variance", formula: "(Actual units − Budget units) × Budget price", inputs: { "Actual units": 900, "Budget units": 1000, "Budget price": 10 }, unit: "usd", evaluate: (i) => (i["Actual units"] - i["Budget units"]) * i["Budget price"], result: -1000, note: "Unfavourable: selling fewer units cost $1,000." },
      { label: "Total revenue variance", formula: "Actual revenue − Budget revenue", inputs: { "Actual revenue": 9900, "Budget revenue": 10000 }, unit: "usd", evaluate: (i) => i["Actual revenue"] - i["Budget revenue"], result: -100, note: "The price and volume effects add up to the total gap." },
    ],
    drills: [],
  },
  prove: [
    {
      stem: "Actual costs came in below budget. That variance is:",
      level: 1, answer: 0,
      options: [
        { text: "Favourable", why: "Right. Lower costs than planned help profit." },
        { text: "Unfavourable", why: "Tempting, because missing the plan sounds bad. But spending less than planned raises profit." },
        { text: "Neither, because only sales have variances", why: "Every line in the budget can have a variance, including costs." },
      ],
    },
    {
      stem: "The plan was 1,000 units at $10. The company sold 900 units at $11. What is the volume variance?",
      level: 2, answer: 2,
      options: [
        { text: "$900 favourable", why: "That is the price variance: $1 more on each of the 900 units sold." },
        { text: "$100 unfavourable", why: "That is the total revenue gap, which mixes the price and volume effects." },
        { text: "$1,000 unfavourable", why: "Right. 100 fewer units at the budget price of $10 is $1,000 less revenue." },
      ],
    },
    {
      stem: "Revenue landed almost exactly on budget. Why might a manager still dig deeper?",
      level: 2, answer: 1,
      options: [
        { text: "Because a revenue match is always a mistake", why: "Hitting the plan can be genuine. The point is to check what is underneath." },
        { text: "Because a big price gain could be hiding a big fall in units sold", why: "Right. Opposite effects can cancel out, so the total can look fine while the business is changing." },
        { text: "Because budgets are never used again", why: "Budgets guide the next plan, which is why understanding the gaps matters." },
      ],
    },
  ],
  activities: ["walkthrough:variance"],
  sources: [
    { id: "saylor-bus202", checked: "2026-11-29" },
    { id: "sec-edgar", checked: "2026-11-29" },
  ],
  cfa: { module: "FSA.11", outcomes: ["FSA.11.1"], note: "comparing results with plans" },
} satisfies MapNode as MapNode;
