import type { MapNode } from "@/lib/map/types";

export default {
  id: "distress-scores",
  region: "financial-statements",
  title: "Distress & Strength Scores",
  competency: "I can explain what a distress score says about a company and where it misleads",
  summary: "Altman's Z-score for distress and Piotroski's F-score for fundamental strength.",
  minutes: 5,
  aliases: ["altman z score", "piotroski f score", "bankruptcy prediction", "is this company healthy"],
  easierAfter: ["liquidity-solvency"],
  get: {
    body: [
      "Some scores try to sum up a company's health in one number. They are quick screens that tell you where to look harder.",
      "Edward Altman's Z-score mixes four signs of strength: working capital, profits kept from past years, operating profit and the owners' stake, each compared with the size of the company. The version for non-manufacturers puts scores above about 2.6 in a safe zone and below about 1.1 in a danger zone.",
      "Joseph Piotroski's F-score runs nine pass or fail tests on profit, debt, liquidity and efficiency. Each pass earns a point. High scores point to improving businesses. He built it to pick out the stronger firms among cheap stocks.",
      "Both were built on particular kinds of companies. Utilities and banks often look weak on Altman's score simply because borrowing heavily is part of how they work.",
    ],
    analogy: "A blood pressure reading is a quick check, not a diagnosis. A high number sends you for more tests. It doesn't tell you what is wrong, and a marathon runner and a weightlifter can read very differently and both be healthy.",
    visual: { kind: "bars", caption: "Altman Z'' zones", items: [{ label: "Distress below", value: 1.1 }, { label: "Safe above", value: 2.6 }] },
  },
  work: {
    intro: "Score a company with the four-part Altman Z''.",
    steps: [
      { label: "Altman Z''", formula: "6.56 × WC/TA + 3.26 × RE/TA + 6.72 × EBIT/TA + 1.05 × BE/TL", inputs: { "WC/TA": 0.1, "RE/TA": 0.2, "EBIT/TA": 0.08, "BE/TL": 0.5 }, unit: "plain", evaluate: (i) => 6.56 * i["WC/TA"] + 3.26 * i["RE/TA"] + 6.72 * i["EBIT/TA"] + 1.05 * i["BE/TL"], result: 2.371, note: "Between 1.1 and 2.6: the grey zone." },
      { label: "Piotroski F", formula: "Tests passed out of 9", inputs: { Passed: 7 }, unit: "plain", evaluate: (i) => i.Passed, result: 7, note: "Seven or more is usually read as strong." },
    ],
    drills: ["interest_coverage", "current_ratio"],
    explore: { ticker: "SUNRAY", tab: "quality", prompt: "See why SunRay lands in Altman's distress zone." },
  },
  prove: [
    {
      stem: "A regulated utility scores 1.0 on Altman's Z''. What is the best reading?",
      level: 3, answer: 1,
      options: [
        { text: "It will default soon", why: "Tempting, because 1.0 is in the danger zone. But the score was not built for firms that borrow heavily by design." },
        { text: "Its heavy, debt-funded model drags the score down, so check coverage and regulation", why: "Right. The model has to fit the business. Look at interest coverage and the rules that protect its income." },
        { text: "The score must have been worked out wrongly", why: "The arithmetic can be right and still mislead. The problem is applying the model to the wrong kind of company." },
      ],
    },
    {
      stem: "Which is one of Piotroski's nine tests?",
      level: 1, answer: 0,
      options: [
        { text: "No new shares were issued", why: "Right. Not diluting owners is one of the tests." },
        { text: "The dividend went up", why: "Dividends are not among the nine tests." },
        { text: "The share price beat its average", why: "The tests use the financial statements only, not share prices." },
      ],
    },
    {
      stem: "A firm's Z'' rose from 1.5 to 2.0 in a year. What is the safest conclusion?",
      level: 2, answer: 2,
      options: [
        { text: "It is now safe", why: "2.0 is still below the safe zone, which starts around 2.6." },
        { text: "It is worse off than before", why: "A higher Z'' means stronger, not weaker." },
        { text: "Its health improved, but it is still in the grey zone", why: "Right. The direction is good, but 2.0 sits between the distress and safe cut-offs." },
      ],
    },
  ],
  activities: ["game:red-flag-hunt"],
  furtherReading: { title: "Principles of Finance 2e, 6.4 Solvency Ratios (OpenStax)", url: "https://openstax.org/books/principles-finance-2e/pages/6-4-solvency-ratios" },
  sources: [
    { id: "sec-fs-guide", checked: "2026-11-29" },
    { id: "saylor-bus202", checked: "2026-11-29" },
  ],
  cfa: { module: "FSA.11", outcomes: ["FSA.11.1", "FSA.10.8"], note: "ratio-based screening; credit and distress models" },
} satisfies MapNode as MapNode;
