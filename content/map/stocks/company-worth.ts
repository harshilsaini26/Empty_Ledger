import type { MapNode } from "@/lib/map/types";

export default {
  id: "company-worth",
  region: "stocks",
  title: "What Is a Company Worth?",
  competency: "I can explain what a discounted cash flow says a company is worth, and why it is only an estimate",
  summary: "Value a company as the cash it will hand back over time, brought back to today.",
  minutes: 7,
  aliases: ["dcf", "discounted cash flow", "intrinsic value", "how to value a stock", "terminal value"],
  easierAfter: ["compounding", "cash-flow"],
  get: {
    body: [
      "A company is worth the cash it will produce for its owners and lenders over its whole life. A discounted cash flow, or DCF, tries to add that cash up.",
      "Cash in the future is worth less than cash today, because money today could be invested and grow. So each year's cash is shrunk back to today's value using a discount rate, the return investors want for taking the risk.",
      "Nobody can forecast every year forever. So analysts forecast a few years in detail, then assume steady growth after that. The value of all the years after the forecast is called the terminal value, and it is often most of the total.",
      "That is the catch. Small changes to the growth rate or the discount rate move the answer a lot. A DCF is a way to make your guesses clear and testable, not a machine that prints the true price.",
    ],
    analogy: "Imagine buying an apple tree. What you should pay depends on how many apples it will grow each year, for how many years, and how much you would rather have apples now than later.",
    visual: { kind: "flow", steps: ["Forecast free cash flow", "Add a terminal value", "Discount to today", "Subtract net debt", "Value per share"] },
  },
  work: {
    intro: "A company will produce free cash flow of $100, $110 and $120 million over three years, then grow 3% a year. Investors want 10%.",
    steps: [
      { label: "Year 1 cash today", formula: "FCF ÷ (1 + r)", inputs: { FCF: 100, r: 0.1 }, unit: "usd", evaluate: (i) => i.FCF / (1 + i.r), result: 90.91 },
      { label: "Terminal value at year 3", formula: "FCF year 3 × (1 + g) ÷ (r − g)", inputs: { "FCF year 3": 120, g: 0.03, r: 0.1 }, unit: "usd", evaluate: (i) => (i["FCF year 3"] * (1 + i.g)) / (i.r - i.g), result: 1765.71 },
      { label: "Company value today", formula: "100 ÷ 1.1 + 110 ÷ 1.1² + (120 + TV) ÷ 1.1³", inputs: { "FCF 1": 100, "FCF 2": 110, "FCF 3": 120, TV: 1765.71, r: 0.1 }, unit: "usd", evaluate: (i) => i["FCF 1"] / (1 + i.r) + i["FCF 2"] / (1 + i.r) ** 2 + (i["FCF 3"] + i.TV) / (1 + i.r) ** 3, result: 1598.58, note: "Most of this comes from the terminal value." },
      { label: "Value per share", formula: "(Company value − Net debt) ÷ Shares", inputs: { "Company value": 1598.58, "Net debt": 200, Shares: 50 }, unit: "usd", evaluate: (i) => (i["Company value"] - i["Net debt"]) / i.Shares, result: 27.97 },
    ],
    drills: [],
    sandbox: "dcf-sensitivity",
  },
  prove: [
    {
      stem: "Why is next year's $100 of cash worth less than $100 today?",
      level: 1, answer: 1,
      options: [
        { text: "Because companies always shrink", why: "The company may grow. Discounting is about the timing of cash, not about decline." },
        { text: "Because money today could be invested and grow, and the future is uncertain", why: "Right. The discount rate reflects both the lost chance to invest and the risk of waiting." },
        { text: "Because of taxes", why: "Taxes are already taken out of free cash flow. Discounting is a separate step." },
      ],
    },
    {
      stem: "In many DCF models, the biggest part of the value comes from:",
      level: 2, answer: 2,
      options: [
        { text: "The first forecast year", why: "One year of cash is a small slice of a company's whole life." },
        { text: "Subtracting net debt", why: "Net debt turns company value into equity value. It is not where most of the value comes from." },
        { text: "The terminal value", why: "Right. It covers every year after the forecast, so it is often well over half the total." },
      ],
    },
    {
      stem: "Raising the discount rate from 10% to 12%, with nothing else changed, will:",
      level: 3, answer: 0,
      options: [
        { text: "Lower the value, often by a lot", why: "Right. Future cash is shrunk more, and the terminal value falls sharply because the gap between the discount rate and growth widens." },
        { text: "Raise the value", why: "A higher discount rate means investors want more return, so they will pay less today." },
        { text: "Leave it unchanged, because the cash flows are the same", why: "The cash is the same, but its value today depends on the rate used to discount it." },
      ],
    },
  ],
  activities: ["walkthrough:dcf"],
  sources: [
    { id: "mit-15401", checked: "2026-11-29" },
    { id: "saylor-bus202", checked: "2026-11-29" },
  ],
  cfa: { module: "EQ.06", outcomes: ["EQ.05.1", "EQ.06.1", "EQ.06.2"], note: "intrinsic value; discounted cash flow models" },
} satisfies MapNode as MapNode;
