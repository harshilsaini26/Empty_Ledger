// Knowledge base: check every file, and write kms/kms.json.
//   npm run kms:check    report problems, change nothing
//   npm run kms:build    check, then write kms/kms.json (refuses while there are errors)
import { writeFileSync } from "node:fs";
import { KMS_DIR, loadKms, serialize } from "../lib/kms/load";

const mode = process.argv[2] ?? "check";
const r = loadKms(".");
for (const w of r.warnings) console.log(`warning  ${w}`);
for (const e of r.errors) console.log(`ERROR    ${e}`);
const s = r.index.stats;
console.log(
  `\n${s.topics} topics, ${s.content} content, ${s.questions} questions (${s.approvedQuestions} approved), ` +
    `${s.topicsWithoutQuestions.length} topics with no questions, ${r.inbox} file(s) waiting in inbox/`,
);
if (r.errors.length) {
  console.log(`${r.errors.length} error(s).${mode === "build" ? " kms.json not written." : ""}`);
  process.exit(1);
}
if (mode === "build") {
  writeFileSync(`${KMS_DIR}/kms.json`, serialize(r));
  console.log(`Wrote ${KMS_DIR}/kms.json`);
} else console.log("No errors.");
