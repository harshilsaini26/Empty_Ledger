import type { MapNode } from "@/lib/map/types";

const R = ["Return 1", "Return 2", "Return 3", "Return 4", "Return 5"] as const;
const vals = (i: Record<string, number>) => R.map((k) => i[k]);

export default {
  id: "describing-returns",
  region: "statistics",
  title: "Describing Returns",
  competency: "I can describe a set of returns by its average, spread, skew and fat tails",
  summary: "Four ideas that sum up how an investment has behaved: its middle, its spread, its lean and its surprises.",
  minutes: 5,
  aliases: ["average return", "standard deviation", "volatility", "mean and median", "fat tails"],
  easierAfter: [],
  get: {
    body: [
      "A list of yearly returns is hard to read on its own. A few numbers can sum it up.",
      "Start with the middle. The mean adds up the returns and shares them out evenly. The median is the return in the middle once you line them up. One wild year pulls the mean a long way but barely moves the median, so when the two differ, an extreme year is hiding in the list.",
      "Next is the spread. Standard deviation measures how far a typical year lands from the average. A savings account has a tiny spread. A single stock has a wide one. Investors often call this spread volatility.",
      "Last is the shape. Returns can lean one way, with a long tail of big losses or big wins. That lean is called skew. Markets also have fat tails, which means huge moves happen more often than a neat bell curve would suggest. A calm average can hide a rough ride.",
    ],
    analogy: "Two towns can share the same average temperature. One is mild all year, and the other swings from freezing to scorching. The average alone won't tell you what to pack.",
    visual: { kind: "bars", caption: "Five years of returns (%)", items: [{ label: "Year 1", value: 12 }, { label: "Year 2", value: -8 }, { label: "Year 3", value: 20 }, { label: "Year 4", value: 2 }, { label: "Year 5", value: 4 }] },
  },
  work: {
    intro: "A fund returned 12%, −8%, 20%, 2% and 4% over five years.",
    steps: [
      { label: "Mean return", formula: "Sum of returns ÷ 5", inputs: { "Return 1": 0.12, "Return 2": -0.08, "Return 3": 0.2, "Return 4": 0.02, "Return 5": 0.04 }, unit: "pct", evaluate: (i) => vals(i).reduce((a, b) => a + b, 0) / 5, result: 0.06 },
      { label: "Median return", formula: "Middle value once sorted", inputs: { "Return 1": 0.12, "Return 2": -0.08, "Return 3": 0.2, "Return 4": 0.02, "Return 5": 0.04 }, unit: "pct", evaluate: (i) => [...vals(i)].sort((a, b) => a - b)[2], result: 0.04, note: "The big 20% year lifts the mean above the median." },
      {
        label: "Standard deviation (sample)",
        formula: "√( Σ(return − mean)² ÷ (5 − 1) )",
        inputs: { "Return 1": 0.12, "Return 2": -0.08, "Return 3": 0.2, "Return 4": 0.02, "Return 5": 0.04 },
        unit: "pct",
        evaluate: (i) => {
          const v = vals(i);
          const m = v.reduce((a, b) => a + b, 0) / v.length;
          return Math.sqrt(v.reduce((a, b) => a + (b - m) ** 2, 0) / (v.length - 1));
        },
        result: 0.1058,
        note: "A typical year lands about 10.6 points away from the 6% average.",
      },
    ],
    drills: [],
  },
  prove: [
    {
      stem: "A fund's yearly returns have a mean of 9% but a median of 5%. What is the most likely reason?",
      level: 2, answer: 1,
      options: [
        { text: "The fund lost money most years", why: "A median of 5% means at least half the years made 5% or more." },
        { text: "One or two very good years pulled the mean up", why: "Right. Extreme years move the mean much more than the median." },
        { text: "The two numbers measure the same thing, so it's a mistake", why: "They measure the middle in different ways, which is why they can differ." },
      ],
    },
    {
      stem: "Fund A and Fund B both average 7% a year. A's standard deviation is 4% and B's is 18%. What does that tell you?",
      level: 1, answer: 0,
      options: [
        { text: "B's returns swing much more from year to year", why: "Right. A bigger standard deviation means a bumpier ride around the same average." },
        { text: "B will earn more in the long run", why: "Both have the same average. More spread is more risk, not more return." },
        { text: "A lost money in more years", why: "A's small spread means its years stay close to 7%, so losses are less likely." },
      ],
    },
    {
      stem: "What does it mean that stock returns have fat tails?",
      level: 2, answer: 2,
      options: [
        { text: "Average returns are higher than they look", why: "Fat tails are about how often extreme moves happen, not about the average." },
        { text: "Prices never move very far in a day", why: "It means the opposite. Big moves are more common than a bell curve suggests." },
        { text: "Very large gains and losses happen more often than a bell curve predicts", why: "Right. Crashes and surges are rarer than normal days, but not as rare as a neat curve implies." },
      ],
    },
  ],
  activities: [],
  sources: [
    { id: "nist-handbook", checked: "2026-11-29" },
    { id: "openintro-stats", checked: "2026-11-29" },
  ],
  cfa: { module: "QM.05", outcomes: ["QM.05.1", "QM.05.2", "QM.05.3"], note: "central tendency; dispersion; skewness and kurtosis" },
} satisfies MapNode as MapNode;
