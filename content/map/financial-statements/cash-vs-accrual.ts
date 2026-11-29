import type { MapNode } from "@/lib/map/types";

export default {
  id: "cash-vs-accrual",
  region: "financial-statements",
  title: "Cash Versus Accrual",
  competency: "I can explain why profit and cash are different numbers",
  summary: "Why a company can report a profit and still run short of cash, and the other way round.",
  minutes: 5,
  aliases: ["accrual accounting", "cash basis", "profit vs cash", "why profit is not cash"],
  easierAfter: ["income-statement"],
  get: {
    body: [
      "There are two ways to keep score. Cash accounting records money when it moves in or out of the bank. Accrual accounting records sales when they are earned and costs when they are used up, whatever day the money moves.",
      "Public companies use accruals, because they give a truer picture of each year's work. A big order delivered in December belongs to December's results, even if the customer pays in February.",
      "The catch is that profit and cash drift apart. A growing company that sells on credit can show rising profit while its bank balance shrinks. A company that collects deposits up front can have plenty of cash before it has earned a cent.",
      "That is why analysts read the income statement and the cash flow statement side by side. Each one answers a different question.",
    ],
    analogy: "Think of a babysitter paid at the end of the month. By the third week they have earned a good sum, which is the accrual view. Their wallet is still empty, which is the cash view. Both are true.",
    visual: { kind: "bars", caption: "One year, two scores ($)", items: [{ label: "Accrual profit", value: 300 }, { label: "Cash left over", value: 50 }] },
  },
  work: {
    intro: "A shop sells $1,000 of goods this year, but customers still owe $200 at year end. It uses up $700 of costs and pays out $750 in cash.",
    steps: [
      { label: "Cash collected from customers", formula: "Sales − Increase in receivables", inputs: { Sales: 1000, "Increase in receivables": 200 }, unit: "usd", evaluate: (i) => i.Sales - i["Increase in receivables"], result: 800 },
      { label: "Accrual profit", formula: "Sales − Expenses", inputs: { Sales: 1000, Expenses: 700 }, unit: "usd", evaluate: (i) => i.Sales - i.Expenses, result: 300 },
      { label: "Cash left over", formula: "Cash collected − Cash paid", inputs: { "Cash collected": 800, "Cash paid": 750 }, unit: "usd", evaluate: (i) => i["Cash collected"] - i["Cash paid"], result: 50, note: "Same year, same shop: $300 of profit but only $50 more in the bank." },
    ],
    drills: [],
  },
  prove: [
    {
      stem: "A consultant finishes a job in March and is paid in May. Under accrual accounting, when is the revenue recorded?",
      level: 1, answer: 0,
      options: [
        { text: "March, when the work is done", why: "Right. The revenue is earned when the work is delivered, so it belongs to March." },
        { text: "May, when the money arrives", why: "That is the cash view. Under accruals, the payment in May only settles what the client already owed." },
        { text: "Half in March and half in May", why: "Accrual accounting doesn't split revenue by payment timing. It follows when the work was done." },
      ],
    },
    {
      stem: "A fast-growing company reports record profit but its cash keeps falling. Which is the most likely reason?",
      level: 2, answer: 2,
      options: [
        { text: "Its profit must be made up", why: "Tempting, but there is a normal explanation first. Growth on credit pulls profit and cash apart without any wrongdoing." },
        { text: "It is paying too little tax", why: "Paying less tax would leave more cash, not less." },
        { text: "Customers owe more each year as sales grow", why: "Right. Sales on credit count as profit straight away, but the cash arrives later, so a growing pile of unpaid bills soaks up cash." },
      ],
    },
    {
      stem: "A gym sells a year of membership for $600 cash on 1 July. Its year ends on 31 December. How much revenue does it record this year?",
      level: 3, answer: 1,
      options: [
        { text: "$600, because the cash is in", why: "That is the cash view. Half of the year it owes the member has not been delivered yet." },
        { text: "$300, for the six months delivered", why: "Right. It has earned six of twelve months. The other $300 waits as a liability until the gym delivers it." },
        { text: "$0, until the membership ends", why: "The gym earns the fee month by month as it provides access, so some revenue belongs to this year." },
      ],
    },
  ],
  activities: [],
  furtherReading: { title: "Principles of Finance 2e, 4.1 Cash versus Accrual Accounting (OpenStax)", url: "https://openstax.org/books/principles-finance-2e/pages/4-1-cash-versus-accrual-accounting" },
  sources: [
    { id: "sec-fs-guide", checked: "2026-11-29" },
    { id: "investor-gov-fs", checked: "2026-11-29" },
  ],
  cfa: { module: "FSA.02", outcomes: ["FSA.02.1", "FSA.02.2"], note: "revenue and expense recognition; accrual basis" },
} satisfies MapNode as MapNode;
