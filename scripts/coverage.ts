// Prints how much of the hidden checklist the stars cover. Run: npm run coverage:hidden
import { NODES } from "../content/map";
import { coverage } from "../lib/map/coverage";

const rows = coverage(NODES);
const pad = (s: string | number, n: number) => String(s).padEnd(n);
const line = (a: string, b: string, c: string, d: string, e = "", f = "") =>
  console.log(`${pad(a, 7)}${pad(b, 18)}${pad(c, 17)}${pad(d, 16)}${pad(e, 8)}${f}`);

line("Topic", "Modules covered", "Outcomes tagged", "Total outcomes", "Target", "Meets");
for (const r of rows) line(r.topic, `${r.modulesCovered} / ${r.modules}`, String(r.outcomesTagged), String(r.outcomes), String(r.target), r.meets ? "✓" : "·");
const sum = (k: "modules" | "modulesCovered" | "outcomes" | "outcomesTagged") => rows.reduce((s, r) => s + r[k], 0);
line("Total", `${sum("modulesCovered")} / ${sum("modules")}`, String(sum("outcomesTagged")), String(sum("outcomes")));
console.log(`Topics at target: ${rows.filter((r) => r.meets).length}/${rows.length}`);
