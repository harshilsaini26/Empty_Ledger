import type { MapNode } from "@/lib/map/types";

const npv = (rate: number, cost: number, cash: number, years: number) => {
  let v = -cost;
  for (let t = 1; t <= years; t++) v += cash / Math.pow(1 + rate, t);
  return v;
};

/** The rate that makes NPV zero, found by halving the search range. */
const irr = (cost: number, cash: number, years: number) => {
  let lo = 0;
  let hi = 1;
  for (let k = 0; k < 100; k++) {
    const mid = (lo + hi) / 2;
    if (npv(mid, cost, cash, years) > 0) lo = mid;
    else hi = mid;
  }
  return lo;
};

export default {
  id: "npv-irr",
  region: "financial-manager",
  title: "Choosing Projects: NPV and IRR",
  competency: "I can rank projects by net present value and explain where IRR misleads",
  summary: "A project is worth doing if the cash it brings back, valued today, beats what it costs.",
  minutes: 6,
  aliases: ["net present value", "NPV", "internal rate of return", "IRR", "capital budgeting", "is this project worth it"],
  easierAfter: ["compounding"],
  get: {
    body: [
      "A company has more ideas than money. It could build a factory, buy a machine or launch a product. Each one costs cash now and should bring cash back later. The question is which ones are worth doing.",
      "Money later is worth less than money now, because money now could be earning a return. So the company shrinks each future amount back to today's value, using the return its investors expect. This is called discounting.",
      "Add up today's value of everything coming back and take away the cost. What's left is the net present value, or NPV. If it is above zero, the project adds value. Among projects that can't all be done, pick the one that adds the most.",
      "The internal rate of return, or IRR, is the return that makes NPV exactly zero. It's easy to talk about, but it can mislead. A small project can have a high IRR and add little value, while a bigger one with a lower IRR adds far more.",
    ],
    analogy: "Paying $100 today for a voucher worth $110 next year is a good deal only if you couldn't earn more than 10% somewhere else. NPV does that check for every year of a project at once.",
    visual: { kind: "flow", steps: ["List the cash out now and the cash back later", "Shrink each future amount to today's value", "Subtract the cost", "Above zero adds value"] },
  },
  work: {
    intro: "A machine costs $1,000 today and brings in $400 at the end of each of the next three years. The company's investors expect 8% a year.",
    steps: [
      { label: "Net present value at 8%", formula: "−Cost + Cash ÷ 1.08 + Cash ÷ 1.08² + Cash ÷ 1.08³", inputs: { Cost: 1000, "Cash each year": 400, Rate: 0.08 }, unit: "usd", evaluate: (i) => npv(i.Rate, i.Cost, i["Cash each year"], 3), result: 30.84, note: "Above zero, so the machine adds value." },
      { label: "Internal rate of return", formula: "The rate that makes NPV zero", inputs: { Cost: 1000, "Cash each year": 400 }, unit: "pct", evaluate: (i) => irr(i.Cost, i["Cash each year"], 3), result: 0.097, note: "About 9.7%, which clears the 8% investors expect. Both tests agree here." },
    ],
    drills: [],
  },
  prove: [
    {
      stem: "A project's NPV is −$200 at the return investors expect. What does that mean?",
      level: 1, answer: 1,
      options: [
        { text: "It will lose exactly $200 in cash", why: "NPV is in today's money and allows for the return investors could get elsewhere. The project may still bring back more cash than it costs." },
        { text: "It earns less than investors could get elsewhere, so it destroys value", why: "Right. Below zero means the money would do better elsewhere." },
        { text: "It is a good project with a small cost", why: "A negative NPV means the project falls short, not that it's cheap." },
      ],
    },
    {
      stem: "Why is $100 a year from now worth less than $100 today?",
      level: 1, answer: 0,
      options: [
        { text: "Money today could be earning a return in the meantime", why: "Right. That missed return is what discounting takes away." },
        { text: "Banks charge fees on future money", why: "Fees aren't the reason. The reason is the return you give up by waiting." },
        { text: "It isn't. A dollar is a dollar", why: "A dollar today can grow, so it's worth more than a dollar later." },
      ],
    },
    {
      stem: "Project A costs $100 and has an IRR of 50% and an NPV of $40. Project B costs $5,000 and has an IRR of 15% and an NPV of $600. You can only do one. Which should you pick?",
      level: 2, answer: 2,
      options: [
        { text: "A, because its IRR is higher", why: "A high IRR on a small project adds little value. This is where IRR misleads." },
        { text: "Neither, because they can't be compared", why: "NPV puts both in today's dollars, so they can be compared." },
        { text: "B, because it adds more value", why: "Right. When you must choose, pick the higher NPV." },
      ],
    },
  ],
  activities: [],
  sources: [
    { id: "mit-15401", checked: "2026-11-29" },
    { id: "saylor-bus202", checked: "2026-11-29" },
  ],
  cfa: { module: "CF.05", outcomes: ["CF.05.1", "CF.05.2", "CF.05.3"], note: "capital allocation; NPV and IRR; ranking conflicts" },
} satisfies MapNode as MapNode;
