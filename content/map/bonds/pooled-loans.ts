import type { MapNode } from "@/lib/map/types";

export default {
  id: "pooled-loans",
  region: "bonds",
  title: "Turning Loans into Securities",
  competency: "I can explain how loans are pooled into securities, and what went wrong in 2008",
  summary: "Bundle thousands of loans, slice the payments into safer and riskier pieces, and sell the pieces.",
  minutes: 6,
  aliases: ["securitization", "mortgage-backed securities", "MBS", "tranches", "CMO", "2008 financial crisis", "subprime"],
  easierAfter: ["credit-risk"],
  get: {
    body: [
      "A bank that makes a home loan usually waits years to be paid back. Instead, it can sell the loan. A buyer gathers thousands of similar loans into one pool and sells investors a claim on the payments coming in. This is called securitization.",
      "The pool can be sliced into pieces, often called tranches. The senior slice is paid first and takes losses last. The junior slice is paid last and takes the first losses. In return for that risk, the junior slice is promised a higher yield.",
      "Pooling helps when it works. Banks get their money back to lend again, and investors can pick the slice that suits them. Home loans also carry a quieter risk: when rates fall, people repay early, and investors get their money back just when they can only reinvest it at lower rates.",
      "Before the 2008 crisis, many loans were made to borrowers who could not keep up the payments. The people making the loans sold them on, so they had less reason to care. Ratings on many senior slices proved far too kind. When house prices fell, losses spread through banks and funds around the world.",
    ],
    analogy: "Think of a pool of loans as a cake. The first slices go to the senior holders, who are almost sure to get theirs. If the cake comes out smaller than planned, the people at the back of the queue go hungry first.",
    visual: { kind: "flow", steps: ["Many loans are bundled into a pool", "Payments are split into slices", "Senior slices are paid first", "Junior slices take the first losses"] },
  },
  work: {
    intro: "A pool of home loans is split into a senior slice (80%) and a junior slice (20%). The junior slice takes losses first.",
    steps: [
      { label: "Loss that falls on the junior slice", formula: "Pool loss rate ÷ Junior share", inputs: { "Pool loss rate": 0.15, "Junior share": 0.2 }, unit: "pct", evaluate: (i) => i["Pool loss rate"] / i["Junior share"], result: 0.75, note: "A 15% loss on the whole pool wipes out three quarters of the junior slice." },
      { label: "Loss on the senior slice", formula: "max(0, Pool loss rate − Junior share) ÷ (1 − Junior share)", inputs: { "Pool loss rate": 0.15, "Junior share": 0.2 }, unit: "pct", evaluate: (i) => Math.max(0, i["Pool loss rate"] - i["Junior share"]) / (1 - i["Junior share"]), result: 0, note: "The senior slice is untouched until pool losses pass 20%." },
      { label: "Loss on the senior slice in a bad year", formula: "max(0, Pool loss rate − Junior share) ÷ (1 − Junior share)", inputs: { "Pool loss rate": 0.3, "Junior share": 0.2 }, unit: "pct", evaluate: (i) => Math.max(0, i["Pool loss rate"] - i["Junior share"]) / (1 - i["Junior share"]), result: 0.125, note: "Once the junior slice is gone, the 'safe' slice starts losing too." },
    ],
    drills: [],
  },
  prove: [
    {
      stem: "Why might a bank sell its home loans into a pool instead of keeping them?",
      level: 1, answer: 1,
      options: [
        { text: "Pooled loans never lose money", why: "Pools can lose money. 2008 showed how much." },
        { text: "It gets cash back now to make new loans", why: "Right. Selling the loans frees the bank's money to lend again." },
        { text: "The law forbids banks from holding loans", why: "Banks can hold loans. Selling them is a choice." },
      ],
    },
    {
      stem: "A pool loses 10% of its value. Which slice feels the loss first?",
      level: 1, answer: 2,
      options: [
        { text: "The senior slice", why: "The senior slice is paid first and loses last." },
        { text: "Every slice equally", why: "Slicing exists so that losses are not shared equally." },
        { text: "The junior slice", why: "Right. The junior slice takes the first losses, which is why it's promised a higher yield." },
      ],
    },
    {
      stem: "Why did the 'sell the loan on' model add to the 2008 crisis?",
      level: 2, answer: 0,
      options: [
        { text: "Lenders who didn't keep the loans had less reason to check borrowers could pay", why: "Right. If someone else carries the risk, it's tempting to lend carelessly." },
        { text: "Selling loans made house prices fall", why: "House prices fell for many reasons. The problem was who held the risk when they did." },
        { text: "Investors in junior slices were paid too little", why: "The deeper problem was that risks were underpriced and badly rated across the board." },
      ],
    },
    {
      stem: "Interest rates fall and many homeowners refinance. What happens to investors in a pool of home loans?",
      level: 2, answer: 1,
      options: [
        { text: "They earn more, because they get paid back sooner", why: "They get their money back sooner, but they lose the higher interest they were counting on." },
        { text: "They get money back early and must reinvest it at lower rates", why: "Right. This is called prepayment risk." },
        { text: "Nothing changes, because the loans are pooled", why: "Pooling doesn't stop homeowners repaying early." },
      ],
    },
  ],
  activities: [],
  sources: [
    { id: "investor-gov-mbs", checked: "2026-11-29" },
    { id: "fcic-report", checked: "2026-11-29" },
    { id: "mit-15401", checked: "2026-11-29" },
  ],
  cfa: { module: "FI.17", outcomes: ["FI.17.1", "FI.17.2"], note: "securitization process; parties; benefits and risks" },
} satisfies MapNode as MapNode;
