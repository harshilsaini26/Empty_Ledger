import type { MapNode } from "@/lib/map/types";

export default {
  id: "government-bonds",
  region: "bonds",
  title: "Government and Inflation-Linked Bonds",
  competency: "I can explain how government bonds and inflation-protected bonds differ",
  summary: "Ordinary government bonds pay fixed dollars. Inflation-linked ones grow with prices, so you know what you'll be able to buy.",
  minutes: 5,
  aliases: ["treasuries", "TIPS", "inflation-linked bonds", "real yield", "breakeven inflation", "gilts"],
  easierAfter: ["what-is-a-bond"],
  get: {
    body: [
      "A strong government that borrows in its own currency is about the safest borrower there is. In America, its short loans are called bills, middle-length ones notes and long ones bonds. They are often used as the safe yardstick other lending is measured against.",
      "Safe from default is not the same as safe from inflation. An ordinary government bond pays a fixed number of dollars. If prices rise faster than you expected, those dollars buy less, and you are poorer in real terms.",
      "An inflation-linked bond fixes that. In America these are called Treasury Inflation-Protected Securities, or TIPS. The amount you lent grows with consumer prices, and each interest payment is worked out on that larger amount.",
      "Because TIPS protect against inflation, their yield is called a real yield. The gap between an ordinary bond's yield and a TIPS yield of the same length shows roughly how much inflation the market expects. It can also include some extra pay for risk, so treat it as a rough guide.",
    ],
    analogy: "An ordinary bond promises you ten loaves' worth of money at today's prices. An inflation-linked bond promises you ten loaves, whatever bread costs by then.",
    visual: { kind: "flow", steps: ["Prices rise", "The amount you lent grows to match", "Interest is paid on the bigger amount", "What you get keeps its buying power"] },
  },
  work: {
    intro: "You buy $1,000 of an inflation-linked bond with a 1.5% coupon. Prices rise 3% over the year.",
    steps: [
      { label: "Principal after a year of 3% inflation", formula: "Principal × (1 + Inflation)", inputs: { Principal: 1000, Inflation: 0.03 }, unit: "usd", evaluate: (i) => i.Principal * (1 + i.Inflation), result: 1030 },
      { label: "Coupon on the adjusted principal", formula: "Adjusted principal × Coupon rate", inputs: { "Adjusted principal": 1030, "Coupon rate": 0.015 }, unit: "usd", evaluate: (i) => i["Adjusted principal"] * i["Coupon rate"], result: 15.45, note: "Without the inflation step, the coupon would have been $15.00." },
      { label: "Inflation the market expects", formula: "Nominal yield − Real yield", inputs: { "Nominal yield": 0.043, "Real yield": 0.019 }, unit: "pct", evaluate: (i) => i["Nominal yield"] - i["Real yield"], result: 0.024, note: "Example yields. If inflation beats 2.4%, the inflation-linked bond comes out ahead." },
    ],
    drills: [],
  },
  prove: [
    {
      stem: "Why might an ordinary government bond still lose you money, even though the government always pays?",
      level: 1, answer: 1,
      options: [
        { text: "Governments often skip interest payments", why: "A strong government borrowing in its own currency very rarely misses a payment." },
        { text: "Inflation can shrink what the fixed payments will buy", why: "Right. You get every dollar promised, but each dollar may buy less." },
        { text: "Government bonds pay no interest", why: "They do pay interest, though often less than riskier bonds." },
      ],
    },
    {
      stem: "Prices rise 5% this year. What happens to the principal of an inflation-protected bond?",
      level: 1, answer: 2,
      options: [
        { text: "It stays the same, and only the coupon changes", why: "With TIPS it's the principal that grows, and the coupon follows from it." },
        { text: "It falls by 5%", why: "It moves with prices, so rising prices push it up, not down." },
        { text: "It grows by about 5%", why: "Right. The amount you lent rises with consumer prices." },
      ],
    },
    {
      stem: "A ten-year ordinary bond yields 4%. A ten-year inflation-protected bond yields 1.5%. What does the gap suggest?",
      level: 2, answer: 0,
      options: [
        { text: "The market expects inflation of roughly 2.5% a year", why: "Right. The gap is a rough read on expected inflation, plus a little extra pay for risk." },
        { text: "The inflation-protected bond is a worse deal", why: "Not necessarily. It wins if inflation turns out higher than about 2.5%." },
        { text: "Inflation will be exactly 2.5%", why: "It's what the market expects now, and that guess can be wrong." },
      ],
    },
  ],
  activities: [],
  sources: [
    { id: "fed-tips", checked: "2026-11-29" },
    { id: "investor-gov-treasuries", checked: "2026-11-29" },
    { id: "investor-gov-bonds", checked: "2026-11-29" },
  ],
  cfa: { module: "FI.05", outcomes: ["FI.05.1", "FI.05.2"], note: "government debt markets; inflation-linked securities" },
} satisfies MapNode as MapNode;
