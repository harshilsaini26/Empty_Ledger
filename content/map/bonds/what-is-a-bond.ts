import type { MapNode } from "@/lib/map/types";

export default {
  id: "what-is-a-bond",
  region: "bonds",
  title: "What a Bond Is",
  competency: "I can explain what a bond promises: face value, coupon and maturity",
  summary: "A bond is a loan you make, with the interest and the repayment date written down in advance.",
  minutes: 4,
  aliases: ["what is a bond", "coupon", "face value", "maturity date", "fixed income"],
  easierAfter: [],
  get: {
    body: [
      "When you buy a bond, you are lending money. The borrower might be a government, a city or a company. In return, the borrower promises to pay you interest and to hand your money back on a set date.",
      "Three numbers describe the promise. The face value is the amount you get back at the end, often a thousand dollars. The coupon is the yearly interest, shown as a share of the face value. The maturity is the date the loan ends and the face value is repaid.",
      "Governments borrow to pay for roads, schools and the gap between taxes and spending. Companies borrow to build factories or buy other firms. Loans to a strong government are seen as very safe. Loans to a shaky company are riskier, so they must pay more.",
      "Some bonds pay no coupon at all. A zero-coupon bond is sold for less than its face value, and your whole reward is the gap between what you paid and what you get back.",
    ],
    analogy: "A bond is like an IOU from a friend that says how much they will pay you each year and the exact day they will give your money back.",
    visual: { kind: "flow", steps: ["Lend $1,000", "Receive $50 a year", "Get $1,000 back at maturity"] },
  },
  work: {
    intro: "A ten-year bond has a face value of $1,000 and a 5% coupon.",
    steps: [
      { label: "Yearly coupon", formula: "Face × Coupon rate", inputs: { Face: 1000, "Coupon rate": 0.05 }, unit: "usd", evaluate: (i) => i.Face * i["Coupon rate"], result: 50 },
      { label: "Everything you receive", formula: "Coupon × Years + Face", inputs: { Coupon: 50, Years: 10, Face: 1000 }, unit: "usd", evaluate: (i) => i.Coupon * i.Years + i.Face, result: 1500, note: "Ten coupons of $50, plus the $1,000 back at the end." },
    ],
    drills: [],
  },
  prove: [
    {
      stem: "A bond has a $1,000 face value and a 4% coupon. How much interest does it pay each year?",
      level: 1, answer: 1,
      options: [
        { text: "$4", why: "That reads the coupon as dollars. The coupon is a percentage of the face value." },
        { text: "$40", why: "Right. 4% of $1,000 is $40 a year." },
        { text: "$400", why: "That is 40%, ten times too much." },
      ],
    },
    {
      stem: "What happens on a bond's maturity date?",
      level: 1, answer: 0,
      options: [
        { text: "The borrower repays the face value and the loan ends", why: "Right. Maturity is when the borrower hands back the amount it borrowed." },
        { text: "The coupon rate is reset to the market rate", why: "A fixed-rate bond keeps the same coupon for its whole life." },
        { text: "The bond starts paying interest", why: "Coupons are paid along the way, not only at the end." },
      ],
    },
    {
      stem: "A zero-coupon bond with a $1,000 face value is bought for $820. Where does the buyer's return come from?",
      level: 2, answer: 2,
      options: [
        { text: "From yearly coupon payments", why: "A zero-coupon bond pays no coupons at all." },
        { text: "From selling it for more than $1,000 later", why: "At maturity it pays exactly its face value, not more." },
        { text: "From the $180 gap between the price paid and the face value", why: "Right. The whole reward is getting back more than you paid." },
      ],
    },
  ],
  activities: [],
  sources: [
    { id: "investor-gov-bonds", checked: "2026-11-29" },
    { id: "investor-gov-corp-bonds", checked: "2026-11-29" },
  ],
  cfa: { module: "FI.01", outcomes: ["FI.01.1", "FI.01.2", "FI.02.1"], note: "bond features; issuers; coupon structures incl. zero-coupon" },
} satisfies MapNode as MapNode;
