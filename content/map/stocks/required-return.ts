import type { MapNode } from "@/lib/map/types";

export default {
  id: "required-return",
  region: "stocks",
  title: "The Return Shareholders Require",
  competency: "I can estimate a cost of equity with CAPM, and say why it's only an estimate",
  summary: "Shareholders want a safe return plus extra for risk. CAPM is one way to guess how much extra.",
  minutes: 5,
  aliases: ["cost of equity", "CAPM", "required return", "discount rate", "equity risk premium", "hurdle rate"],
  easierAfter: ["estimating-beta", "central-banks-rates"],
  get: {
    body: [
      "Shareholders could put their money in safe government bonds. To own a company's shares instead, they want more. The return they need to make holding the shares worthwhile is called the cost of equity, or required return.",
      "A common way to estimate it is the capital asset pricing model, or CAPM. Start with the safe rate. Then add extra pay for taking on the risk of the market as a whole. Finally, scale that extra pay by the share's beta, how strongly it tends to move with the market.",
      "A share with a beta above one swings more than the market, so its owners ask for more. A share with a low beta, like a water company, needs less. Risk that can be spread away by owning many shares earns no extra pay in this model.",
      "Every input is a guess. The safe rate changes, nobody knows the market's true extra return, and beta comes from the past. Small changes in the guesses move the answer a lot, so treat a CAPM figure as a sensible estimate, not a fact.",
    ],
    analogy: "A lender charges a shaky borrower more than a safe one. CAPM is a rule of thumb for how much more shareholders should charge a company for its kind of risk.",
    visual: { kind: "flow", steps: ["Start with the safe rate", "Add the market's extra return", "Scale it by the share's beta", "That's the return shareholders require"] },
  },
  work: {
    intro: "Safe government bonds yield 4%. Shares as a whole are expected to earn 5% a year more than that. A company's beta is 1.2.",
    steps: [
      { label: "Required return at a beta of 1.2", formula: "Risk-free rate + Beta × Market's extra return", inputs: { "Risk-free rate": 0.04, Beta: 1.2, "Market's extra return": 0.05 }, unit: "pct", evaluate: (i) => i["Risk-free rate"] + i.Beta * i["Market's extra return"], result: 0.1 },
      { label: "Required return at a beta of 0.8", formula: "Risk-free rate + Beta × Market's extra return", inputs: { "Risk-free rate": 0.04, Beta: 0.8, "Market's extra return": 0.05 }, unit: "pct", evaluate: (i) => i["Risk-free rate"] + i.Beta * i["Market's extra return"], result: 0.08, note: "A calmer share needs a lower return." },
      { label: "Beta of 1.2 with a 6% extra return", formula: "Risk-free rate + Beta × Market's extra return", inputs: { "Risk-free rate": 0.04, Beta: 1.2, "Market's extra return": 0.06 }, unit: "pct", evaluate: (i) => i["Risk-free rate"] + i.Beta * i["Market's extra return"], result: 0.112, note: "One point more in a guess moves the answer by more than a point. That's why it's only an estimate." },
    ],
    drills: [],
  },
  prove: [
    {
      stem: "The safe rate is 3%, the market's extra return is 5% and a share's beta is 1. What does CAPM give?",
      level: 1, answer: 1,
      options: [
        { text: "5%", why: "That leaves out the safe rate you start from." },
        { text: "8%", why: "Right. 3% plus 1 times 5% is 8%." },
        { text: "3%", why: "That's only the safe rate, with no pay for risk." },
      ],
    },
    {
      stem: "Two companies are alike except that one has a beta of 1.5 and the other 0.7. Which do shareholders require more from?",
      level: 1, answer: 0,
      options: [
        { text: "The one with a beta of 1.5", why: "Right. It swings more with the market, so owners want more pay for the risk." },
        { text: "The one with a beta of 0.7", why: "A lower beta means less market risk, so a lower required return." },
        { text: "Both the same, because they are alike", why: "In CAPM, beta is exactly what makes their required returns differ." },
      ],
    },
    {
      stem: "Why should you treat a CAPM cost of equity as an estimate, not a fact?",
      level: 2, answer: 2,
      options: [
        { text: "Because shareholders always get exactly that return", why: "The required return is what they want, not what they're sure to get." },
        { text: "Because beta never changes", why: "Beta does change. That's one of the reasons the answer is uncertain." },
        { text: "Because its inputs are guesses, and small changes move the answer a lot", why: "Right. The safe rate, the market's extra return and beta are all uncertain." },
      ],
    },
  ],
  activities: [],
  sources: [
    { id: "mit-15401", checked: "2026-11-29" },
    { id: "saylor-bus202", checked: "2026-11-29" },
  ],
  cfa: { module: "EQ.12", outcomes: ["EQ.12.1", "EQ.12.2"], note: "CAPM; cost of equity estimation; limitations" },
} satisfies MapNode as MapNode;
