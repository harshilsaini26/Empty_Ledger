import type { MapNode } from "@/lib/map/types";

export default {
  id: "estimating-beta",
  region: "statistics",
  title: "Fitting a Line: Estimating Beta",
  competency: "I can explain what a regression line through returns says, and what beta is",
  summary: "Draw the best straight line through a stock's returns against the market's, and its slope is beta.",
  minutes: 5,
  aliases: ["beta", "regression", "line of best fit", "how much a stock moves with the market"],
  easierAfter: ["describing-returns", "diversification"],
  get: {
    body: [
      "Put a dot on a chart for each month. Its position across shows how the market did that month, and its height shows how one stock did. The dots form a cloud.",
      "A regression finds the straight line that runs closest to all the dots. The line's slope says how much the stock tends to move when the market moves by one point. That slope is called beta.",
      "A beta of one means the stock tends to move in step with the market. A beta above one, say one and a half, means it tends to swing harder in both directions. A beta below one means it tends to move less, like a power company that people need in good times and bad.",
      "The line is fitted to the past, so it is only a guide. If the dots are scattered far from the line, the market explains little of what the stock does. Businesses also change, and so can their beta.",
    ],
    analogy: "Think of a small boat tied behind a big ship. Beta tells you how much the small boat rocks each time the ship rolls on a wave.",
    visual: { kind: "flow", steps: ["Plot the stock's returns against the market's", "Fit the best straight line", "Read its slope: that is beta"] },
  },
  work: {
    intro: "Over five years of monthly data, a stock's returns and the market's returns were measured.",
    steps: [
      { label: "Beta", formula: "Covariance ÷ Market variance", inputs: { Covariance: 0.0024, "Market variance": 0.002 }, unit: "x", evaluate: (i) => i.Covariance / i["Market variance"], result: 1.2, note: "The stock tends to move 1.2 points for each point the market moves." },
      { label: "Expected stock return if the market gains 5%", formula: "Beta × Market return", inputs: { Beta: 1.2, "Market return": 0.05 }, unit: "pct", evaluate: (i) => i.Beta * i["Market return"], result: 0.06, note: "This assumes the line passes through zero." },
    ],
    drills: [],
  },
  prove: [
    {
      stem: "A stock has a beta of 1.5. The market falls 10%. What does the line suggest the stock does?",
      level: 1, answer: 2,
      options: [
        { text: "Falls about 1.5%", why: "That treats beta as a percentage. It is a multiplier on the market's move." },
        { text: "Rises about 15%", why: "A positive beta means the stock moves the same way as the market, not the opposite." },
        { text: "Falls about 15%", why: "Right. 1.5 times a 10% fall is about a 15% fall." },
      ],
    },
    {
      stem: "Which kind of company would you expect to have the lowest beta?",
      level: 2, answer: 0,
      options: [
        { text: "A water utility", why: "Right. People pay for water whatever the economy does, so its shares move less than the market." },
        { text: "A luxury carmaker", why: "Sales of expensive cars rise and fall with the economy, so the beta tends to be high." },
        { text: "A young tech company", why: "Young growth firms often swing more than the market." },
      ],
    },
    {
      stem: "A regression line has a slope of 1.1, but the dots are scattered far from it. What should you conclude?",
      level: 2, answer: 1,
      options: [
        { text: "The stock will move exactly 1.1 times the market", why: "Scattered dots mean the stock often strays from the line." },
        { text: "The market explains only a small part of the stock's moves", why: "Right. A loose cloud means other things drive most of what the stock does." },
        { text: "The beta must be wrong and should be ignored", why: "The slope is still the best line. It just explains less than a tight cloud would." },
      ],
    },
  ],
  activities: [],
  sources: [
    { id: "openintro-stats", checked: "2026-11-29" },
    { id: "mit-15401", checked: "2026-11-29" },
  ],
  cfa: { module: "QM.10", outcomes: ["QM.10.1", "QM.10.2"], note: "simple linear regression; slope interpretation; fit" },
} satisfies MapNode as MapNode;
