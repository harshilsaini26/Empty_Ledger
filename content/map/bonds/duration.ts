import type { MapNode } from "@/lib/map/types";

export default {
  id: "duration",
  region: "bonds",
  title: "Duration",
  competency: "I can estimate how much a bond's price moves when rates change",
  summary: "One number that tells you how hard a bond gets hit when interest rates move.",
  minutes: 5,
  aliases: ["bond duration", "interest rate risk", "why long bonds fall more", "rate sensitivity"],
  easierAfter: ["bond-prices-yields"],
  get: {
    body: [
      "All fixed-rate bonds fall when yields rise, but not by the same amount. Duration is the number that tells you how much.",
      "A handy rule is that a bond loses about its duration in percent for each full point that yields rise. A bond with a duration of seven loses about seven percent if yields climb by one point. It gains about the same if yields fall by one point.",
      "Longer bonds have longer durations, because more of their money arrives far in the future, where a change in yield matters most. Bigger coupons shorten duration a little, since more cash comes back early. A zero-coupon bond pays everything at the end, so its duration equals its time to maturity.",
      "The rule is an estimate. For large moves in yields it is a little off, and the real price change is slightly kinder than the rule says.",
    ],
    analogy: "Duration is like the length of a lever. A long lever swings a long way when you push the other end, and a short one barely moves.",
    visual: { kind: "bars", caption: "Price drop when yields rise one point, by duration (%)", items: [{ label: "Duration 2", value: 2 }, { label: "Duration 7", value: 7 }, { label: "Duration 15", value: 15 }] },
  },
  work: {
    intro: "A $1,000 bond has a duration of 7, and yields rise by one point.",
    steps: [
      { label: "Estimated price change", formula: "−Duration × Yield change", inputs: { Duration: 7, "Yield change": 0.01 }, unit: "pct", evaluate: (i) => -i.Duration * i["Yield change"], result: -0.07 },
      { label: "Estimated new price", formula: "Price × (1 − Duration × Yield change)", inputs: { Price: 1000, Duration: 7, "Yield change": 0.01 }, unit: "usd", evaluate: (i) => i.Price * (1 - i.Duration * i["Yield change"]), result: 930 },
    ],
    drills: [],
  },
  prove: [
    {
      stem: "A bond fund has a duration of 6. Yields rise by one point. Roughly how much does the fund lose?",
      level: 1, answer: 1,
      options: [
        { text: "About 1%", why: "That ignores duration. The loss is scaled up by the duration." },
        { text: "About 6%", why: "Right. Duration times the yield change gives about a 6% fall." },
        { text: "About 60%", why: "That is ten times too much. One point is 0.01, not 0.1." },
      ],
    },
    {
      stem: "Which bond's price moves most when yields change?",
      level: 2, answer: 0,
      options: [
        { text: "A 30-year zero-coupon bond", why: "Right. All its money comes at the very end, so its duration is 30, the longest here." },
        { text: "A 30-year bond with a high coupon", why: "Its coupons return cash early, so its duration is shorter than the zero's." },
        { text: "A 2-year bond with a high coupon", why: "Short bonds have short durations and barely move." },
      ],
    },
    {
      stem: "You expect interest rates to fall soon. Which holding gains most if you are right?",
      level: 2, answer: 2,
      options: [
        { text: "Cash in a savings account", why: "Cash doesn't rise in price when rates fall. Its interest just gets smaller." },
        { text: "A short-term bond fund", why: "Short duration means only a small gain when yields fall." },
        { text: "A long-term bond fund", why: "Right. Long duration means a bigger price rise when yields fall, though also a bigger fall if you're wrong." },
      ],
    },
  ],
  activities: [],
  sources: [
    { id: "investor-gov-rate-risk", checked: "2026-11-29" },
    { id: "mit-15401", checked: "2026-11-29" },
  ],
  cfa: { module: "FI.11", outcomes: ["FI.11.1", "FI.11.2"], note: "duration as price sensitivity; drivers of duration" },
} satisfies MapNode as MapNode;
