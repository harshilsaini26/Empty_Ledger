// Flags any run of 10+ words our star text shares with the OpenStax books.
// Put plain-text copies of the books in a folder outside the repo and run:
//   OPENSTAX_DIR=/path/to/texts npm run check:originality
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { NODES } from "../content/map";
import { sharedRuns } from "../lib/map/originality";

const dir = process.env.OPENSTAX_DIR;
if (!dir || !existsSync(dir)) {
  console.log("OPENSTAX_DIR not set: originality check skipped");
  process.exit(0);
}

const books = readdirSync(dir)
  .filter((f) => f.endsWith(".txt"))
  .map((f) => ({ name: f, text: readFileSync(join(dir, f), "utf8") }));

const learnerText = (n: (typeof NODES)[number]): string[] => [
  ...n.get.body,
  n.get.analogy,
  n.work.intro,
  ...n.work.steps.flatMap((s) => (s.note ? [s.note] : [])),
  ...n.prove.flatMap((q) => [q.stem, ...q.options.flatMap((o) => [o.text, o.why])]),
];

let hits = 0;
for (const n of NODES) {
  const ours = learnerText(n).join("\n");
  for (const b of books) {
    for (const run of sharedRuns(ours, b.text, 10)) {
      hits++;
      console.log(`${n.id} shares with ${b.name}: "${run}"`);
    }
  }
}

console.log(hits ? `${hits} shared run(s) of 10+ words found.` : `No shared runs of 10+ words across ${books.length} book file(s).`);
process.exit(hits ? 1 : 0);
