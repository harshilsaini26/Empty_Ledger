import type { MapNode } from "@/lib/map/types";

export default {
  id: "retirement-spending",
  region: "investing",
  title: "Spending in Retirement",
  competency: "I can explain the trade-offs in turning savings into an income that lasts",
  summary: "How much you can take out each year, and why being flexible helps savings last.",
  minutes: 6,
  aliases: ["4% rule", "safe withdrawal rate", "how long will my savings last", "retirement income"],
  easierAfter: ["compounding"],
  get: {
    body: [
      "Saving for retirement is one problem. Spending the savings is another, and it can be harder. Take out too much and you may run out. Take out too little and you live poorer than you needed to.",
      "A common rule of thumb starts by spending four percent of your savings in the first year. Each year after that, you raise the amount with inflation. In past markets this often lasted thirty years, but it is a rough guide, not a promise.",
      "The order of returns matters. A market crash early in retirement does more damage than the same crash later, because you are selling investments while they are cheap.",
      "Flexibility helps a lot. Most people can trim spending on wants, such as travel, in a bad year, even if needs like food and rent stay fixed. Plans that let spending bend with markets tend to last longer.",
    ],
    analogy: "Your savings are like a well. You can draw a steady bucket each day, but in a dry spell it pays to draw a little less, so the well has time to refill.",
    visual: { kind: "growth", caption: "A $40,000 yearly withdrawal rising 3% a year with inflation", rate: 0.03, years: 30 },
  },
  work: {
    intro: "Plan spending from $1,000,000 of savings.",
    steps: [
      { label: "First-year spending", formula: "Savings × Withdrawal rate", inputs: { Savings: 1000000, "Withdrawal rate": 0.04 }, unit: "usd", evaluate: (i) => i.Savings * i["Withdrawal rate"], result: 40000 },
      { label: "Second-year spending", formula: "Last year's spending × (1 + Inflation rate)", inputs: { "Last year's spending": 40000, "Inflation rate": 0.03 }, unit: "usd", evaluate: (i) => i["Last year's spending"] * (1 + i["Inflation rate"]), result: 41200 },
      { label: "Spending in year 10", formula: "First-year spending × (1 + Inflation rate)^9", inputs: { "First-year spending": 40000, "Inflation rate": 0.03 }, unit: "usd", evaluate: (i) => i["First-year spending"] * Math.pow(1 + i["Inflation rate"], 9), result: 52190.93 },
    ],
    drills: [],
  },
  prove: [
    {
      stem: "Under the four percent rule of thumb, what do you spend in year one from $500,000 of savings?",
      level: 1, answer: 0,
      options: [
        { text: "$20,000", why: "Right. Four percent of $500,000 is $20,000." },
        { text: "$40,000", why: "That is four percent of $1,000,000, not of $500,000." },
        { text: "$5,000", why: "That is one percent. The rule starts at four percent." },
      ],
    },
    {
      stem: "Two retirees get the same average returns, but one hits a crash in year one and the other in year twenty. Who is more at risk of running out?",
      level: 3, answer: 2,
      options: [
        { text: "Neither, because the average return is the same", why: "Tempting, because averages feel like they decide everything. But when you are withdrawing, the order of returns matters." },
        { text: "The one with the late crash", why: "By year twenty much of the spending is done, so a late crash hurts less." },
        { text: "The one with the early crash", why: "Right. Selling investments while prices are low early on leaves less to recover when markets bounce back." },
      ],
    },
    {
      stem: "Why does flexible spending help savings last?",
      level: 2, answer: 1,
      options: [
        { text: "It earns a higher return", why: "Flexibility doesn't change what investments earn. It changes how much you sell." },
        { text: "Cutting back in bad years means selling fewer investments while they are cheap", why: "Right. Trimming wants in a downturn protects the savings that need time to recover." },
        { text: "It avoids all taxes", why: "Taxes are a separate question. Flexibility helps because of timing, not tax." },
      ],
    },
  ],
  activities: ["research:retirement-income"],
  sources: [
    { id: "investor-gov-intro", checked: "2026-11-29" },
    { id: "mit-15401", checked: "2026-11-29" },
  ],
  cfa: { module: "PM.04", outcomes: ["PM.04.3", "PM.04.5"], note: "investor objectives and constraints; spending needs" },
} satisfies MapNode as MapNode;
