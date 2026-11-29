import type { MapNode } from "@/lib/map/types";

export default {
  id: "business-cycle",
  region: "economics",
  title: "The Business Cycle",
  competency: "I can read GDP, unemployment and inflation to say where an economy is in its cycle",
  summary: "Economies grow, peak, shrink and recover. Three numbers tell you roughly where you are.",
  minutes: 5,
  aliases: ["recession", "GDP growth", "unemployment rate", "inflation", "boom and bust"],
  easierAfter: [],
  get: {
    body: [
      "Economies don't grow in a straight line. They speed up, slow down, shrink for a while and then recover. This rhythm is called the business cycle.",
      "In an expansion, firms hire, people spend and profits rise. At the peak, growth is strong but prices often climb fast too. In a contraction, spending and hiring fall. A long, deep contraction is called a recession. The trough is the low point before things pick up again.",
      "Three gauges help you place the economy. Gross domestic product, or GDP, is the value of everything a country produces in a year. The unemployment rate is the share of people who want work and can't find it. Inflation is how fast prices are rising.",
      "Growth can be counted two ways. Nominal growth uses today's prices, so it rises with inflation. Real growth strips inflation out and shows whether the country is truly producing more.",
    ],
    analogy: "The cycle is like the seasons on a farm. There are times to plant, grow, harvest and rest, though the economy's seasons are far less regular.",
    visual: { kind: "flow", steps: ["Expansion", "Peak", "Contraction", "Trough"] },
  },
  work: {
    intro: "Read three gauges for an economy.",
    steps: [
      { label: "GDP growth", formula: "GDP this year ÷ GDP last year − 1", inputs: { "GDP this year": 22.0, "GDP last year": 21.4 }, unit: "pct", evaluate: (i) => i["GDP this year"] / i["GDP last year"] - 1, result: 0.028, note: "GDP in trillions of dollars, at today's prices." },
      { label: "Real growth", formula: "Nominal growth − Inflation", inputs: { "Nominal growth": 0.055, Inflation: 0.03 }, unit: "pct", evaluate: (i) => i["Nominal growth"] - i.Inflation, result: 0.025, note: "This shortcut is close enough when inflation is low." },
      { label: "Unemployment rate", formula: "Unemployed ÷ Labour force", inputs: { Unemployed: 8.4, "Labour force": 168 }, unit: "pct", evaluate: (i) => i.Unemployed / i["Labour force"], result: 0.05, note: "Both in millions of people." },
    ],
    drills: [],
  },
  prove: [
    {
      stem: "Prices rose 4% this year and nominal GDP grew 3%. What happened to real output?",
      level: 2, answer: 0,
      options: [
        { text: "It shrank by about 1%", why: "Right. Strip out 4% inflation from 3% growth and real output fell." },
        { text: "It grew by about 7%", why: "That adds inflation instead of taking it away." },
        { text: "It grew by 3%", why: "3% is the nominal figure, which still includes rising prices." },
      ],
    },
    {
      stem: "Firms are cutting jobs, spending is falling and output has dropped for several months. Which phase is this?",
      level: 1, answer: 1,
      options: [
        { text: "An expansion", why: "An expansion has rising output and hiring, the opposite of this." },
        { text: "A contraction", why: "Right. Falling output, jobs and spending mark a contraction." },
        { text: "A peak", why: "A peak is the high point before things turn down, when output is still strong." },
      ],
    },
    {
      stem: "Someone who has stopped looking for work is not counted as unemployed. What does that mean for the unemployment rate?",
      level: 2, answer: 2,
      options: [
        { text: "It counts everyone without a job", why: "The rate only counts people without a job who are looking for one." },
        { text: "It always overstates how many people are out of work", why: "If anything, leaving out people who gave up can make the rate look better than things are." },
        { text: "It can fall even if no one new finds work, as people give up looking", why: "Right. People who stop looking leave the labour force, which lowers the rate without anyone being hired." },
      ],
    },
  ],
  activities: [],
  sources: [
    { id: "bea-gdp", checked: "2026-11-29" },
    { id: "bls-unemployment", checked: "2026-11-29" },
  ],
  cfa: { module: "ECO.02", outcomes: ["ECO.02.1", "ECO.02.2", "ECO.02.3"], note: "cycle phases; indicators; real vs nominal" },
} satisfies MapNode as MapNode;
