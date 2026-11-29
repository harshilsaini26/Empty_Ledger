import type { MapNode } from "@/lib/map/types";

export default {
  id: "yield-curve",
  region: "bonds",
  title: "The Yield Curve",
  competency: "I can read a yield curve and say what its shape suggests",
  summary: "Line up what a government pays to borrow for one month up to thirty years, and the shape tells a story.",
  minutes: 5,
  aliases: ["yield curve", "inverted yield curve", "term structure", "long rates vs short rates", "forward rates"],
  easierAfter: ["bond-prices-yields", "central-banks-rates"],
  get: {
    body: [
      "A government borrows for many lengths of time, from a few weeks to thirty years. If you plot what it pays for each length, from shortest to longest, you get a line called the yield curve.",
      "Most of the time the line slopes up. Lenders usually want more to tie their money up for longer, because more can go wrong over thirty years than over three months.",
      "Sometimes short loans pay more than long ones, and the curve slopes down. This is called an inverted curve. It often shows up when a central bank has pushed short rates up to fight inflation, and buyers expect rates to fall later.",
      "The curve also hides a guess about the future. If two years of lending pays much more than one, the market is in effect expecting next year's one-year rate to be higher. That guess is only a guess, though. The curve is not a forecast, and it can be wrong.",
    ],
    analogy: "Renting a flat for one month or for five years comes at different prices. The landlord's price list for every length of lease is like a yield curve.",
    visual: { kind: "bars", caption: "An example of an upward-sloping curve", items: [{ label: "3 months", value: 3.6 }, { label: "2 years", value: 3.9 }, { label: "5 years", value: 4.1 }, { label: "10 years", value: 4.4 }, { label: "30 years", value: 4.7 }] },
  },
  work: {
    intro: "These are example rates, not today's. Suppose a ten-year government bond yields 4.2% and a two-year bond yields 4.6%.",
    steps: [
      { label: "Spread between long and short rates", formula: "Ten-year rate − Two-year rate", inputs: { "Ten-year rate": 0.042, "Two-year rate": 0.046 }, unit: "pct", evaluate: (i) => i["Ten-year rate"] - i["Two-year rate"], result: -0.004, note: "A negative spread means the curve is inverted." },
      { label: "One-year rate expected a year from now", formula: "(1 + Two-year rate)² ÷ (1 + One-year rate) − 1", inputs: { "Two-year rate": 0.045, "One-year rate": 0.04 }, unit: "pct", evaluate: (i) => Math.pow(1 + i["Two-year rate"], 2) / (1 + i["One-year rate"]) - 1, result: 0.05, note: "Lending for two years at 4.5% matches lending for one year at 4% and then one more year at about 5%." },
    ],
    drills: [],
  },
  prove: [
    {
      stem: "A yield curve slopes upward. What does that mean?",
      level: 1, answer: 0,
      options: [
        { text: "Longer loans pay higher yields than shorter ones", why: "Right. Lenders usually want more to lock their money up for longer." },
        { text: "Rates will definitely rise next year", why: "The curve holds a guess about future rates, not a promise." },
        { text: "Bond prices are going up", why: "The curve compares yields across lengths of time. It says nothing on its own about price moves." },
      ],
    },
    {
      stem: "Two-year bonds yield more than ten-year bonds. What is this called?",
      level: 1, answer: 2,
      options: [
        { text: "A normal curve", why: "A normal curve slopes up, with longer bonds paying more." },
        { text: "A flat curve", why: "A flat curve has yields about the same at every length, not short ones on top." },
        { text: "An inverted curve", why: "Right. Short rates above long rates turn the usual shape upside down." },
      ],
    },
    {
      stem: "One year of lending pays 4% and two years pays 4.5% a year. What does the curve suggest about next year's one-year rate?",
      level: 2, answer: 1,
      options: [
        { text: "About 4%, the same as today", why: "If it stayed at 4%, two years would pay about 4% too, not 4.5%." },
        { text: "About 5%", why: "Right. Only a rate near 5% next year makes two single years match one two-year loan." },
        { text: "About 4.5%, the two-year rate", why: "4.5% is the average over both years. The second year has to be higher to pull the average up." },
      ],
    },
    {
      stem: "Why should you be careful about treating the yield curve as a forecast?",
      level: 2, answer: 0,
      options: [
        { text: "Yields also include extra pay for risk, and markets can guess wrong", why: "Right. The curve mixes expectations with extra pay for lending longer, and the guess is often wrong." },
        { text: "Governments set every point on the curve by law", why: "Central banks steer short rates, but longer yields are set by buyers and sellers in the market." },
        { text: "The curve changes only once a year", why: "Yields move every trading day." },
      ],
    },
  ],
  activities: [],
  sources: [
    { id: "treasury-rates-faq", checked: "2026-11-29" },
    { id: "mit-15401", checked: "2026-11-29" },
    { id: "investor-gov-rate-risk", checked: "2026-11-29" },
  ],
  cfa: { module: "FI.09", outcomes: ["FI.09.1", "FI.09.2", "FI.09.3"], note: "yield curve shapes; spot and forward rates; expectations" },
} satisfies MapNode as MapNode;
