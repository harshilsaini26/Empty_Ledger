import type { MapNode } from "@/lib/map/types";

export default {
  id: "credit-risk",
  region: "bonds",
  title: "Credit Risk and Ratings",
  competency: "I can explain why riskier borrowers pay a wider spread",
  summary: "Some borrowers might not pay you back, so they must pay more than a safe government does.",
  minutes: 5,
  aliases: ["credit rating", "junk bonds", "high yield", "credit spread", "default risk"],
  easierAfter: ["bond-prices-yields"],
  get: {
    body: [
      "Credit risk is the chance that a borrower pays late, pays less or never pays at all. A strong government that borrows in its own currency is about as safe as lending gets. A young company with a lot of debt is much less safe.",
      "Lenders want to be paid for taking that risk. So a risky borrower has to offer a higher yield than a safe one. The gap between a company's yield and a government's yield on a similar bond is called the spread.",
      "Rating agencies study borrowers and give them letter grades. The top grades are called investment grade. Lower grades are called high yield, or junk. A rating is an opinion, not a promise, and ratings can be cut when a borrower weakens.",
      "When a borrower does default, lenders usually get some money back, often by selling what the company owns. What you expect to lose depends on both the chance of default and how much you would get back.",
    ],
    analogy: "Lending to a friend with a steady job feels safer than lending to one who keeps missing rent, so you would want more in return from the second friend.",
    visual: { kind: "flow", steps: ["More chance of not being repaid", "Lenders ask for more", "A wider spread over government bonds"] },
  },
  work: {
    intro: "A company's five-year bond yields 6.5%. A government bond of the same length yields 4.5%.",
    steps: [
      { label: "Credit spread", formula: "Corporate yield − Treasury yield", inputs: { "Corporate yield": 0.065, "Treasury yield": 0.045 }, unit: "pct", evaluate: (i) => i["Corporate yield"] - i["Treasury yield"], result: 0.02 },
      { label: "Expected loss each year", formula: "Probability × (1 − Recovery)", inputs: { Probability: 0.02, Recovery: 0.4 }, unit: "pct", evaluate: (i) => i.Probability * (1 - i.Recovery), result: 0.012, note: "A 2% yearly chance of default with 40% recovered costs about 1.2% a year. The rest of the spread pays for the uncertainty." },
    ],
    drills: [],
  },
  prove: [
    {
      stem: "Why does a company usually pay a higher yield than its government on a similar bond?",
      level: 1, answer: 0,
      options: [
        { text: "Lenders want extra pay for the chance the company won't repay", why: "Right. That extra pay is the credit spread." },
        { text: "Companies are required by law to pay more", why: "No law sets the gap. Lenders demand it because of the risk." },
        { text: "Government bonds are harder to buy", why: "Government bonds are usually the easiest bonds to buy and sell." },
      ],
    },
    {
      stem: "A rating agency cuts a company from investment grade to high yield. What usually happens to its bonds?",
      level: 2, answer: 2,
      options: [
        { text: "Their prices rise, because the yield is now higher", why: "The yield rises because the price falls. Lower quality means buyers pay less." },
        { text: "Nothing, because ratings are only opinions", why: "Ratings are opinions, but many investors act on them, and some funds must sell." },
        { text: "Their prices fall and their spread widens", why: "Right. Buyers want more for the extra risk, so the price drops." },
      ],
    },
    {
      stem: "Bond A has a 3% yearly chance of default with 60% recovered. Bond B has a 2% chance with none recovered. Which has the larger expected loss?",
      level: 2, answer: 1,
      options: [
        { text: "Bond A, because it is more likely to default", why: "A defaults more often, but lenders get most of their money back." },
        { text: "Bond B", why: "Right. A loses about 1.2% a year and B about 2%, because B returns nothing." },
        { text: "They are the same", why: "The two numbers differ once you count what gets recovered." },
      ],
    },
  ],
  activities: [],
  sources: [
    { id: "investor-gov-corp-bonds", checked: "2026-11-29" },
    { id: "mit-15401", checked: "2026-11-29" },
  ],
  cfa: { module: "FI.14", outcomes: ["FI.14.1", "FI.14.2", "FI.14.3"], note: "default probability and loss severity; ratings; spreads" },
} satisfies MapNode as MapNode;
