import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { parseFrontMatter } from "@/lib/kms/frontmatter";
import { buildKms, parseTaxonomy, type SourceFile } from "@/lib/kms/build";
import { loadKms, serialize } from "@/lib/kms/load";
import { MODULES } from "@/lib/map/curriculum";

describe("knowledge base on disk", () => {
  const r = loadKms(".");
  it("has no errors", () => expect(r.errors).toEqual([]));
  it("matches the committed kms/kms.json (run npm run kms:build)", () =>
    expect(readFileSync("kms/kms.json", "utf8")).toBe(serialize(r)));
  it("lists the same Level I modules, with the same titles, as the hidden registry", () => {
    const mods = r.index.taxonomy.filter((n) => n.kind === "module" && n.id.startsWith("L1."));
    expect(mods.map((n) => [n.id.slice(3), n.title])).toEqual(MODULES.map((m) => [m.id, m.title]));
  });
});

describe("front-matter", () => {
  it("reads scalars, inline lists and block lists", () => {
    const { data, body } = parseFrontMatter("---\r\na: hello\nn: 2.5\nb: true\nl: [x, \"y z\"]\nm:\n  - one\n  - two\n---\nBody\n");
    expect(data).toEqual({ a: "hello", n: 2.5, b: true, l: ["x", "y z"], m: ["one", "two"] });
    expect(body).toBe("Body");
  });
  it("rejects nesting and repeated keys", () => {
    expect(() => parseFrontMatter("---\na:\n  b: 1\n---\n")).toThrow(/expected "key: value"/);
    expect(() => parseFrontMatter("---\na: 1\na: 2\n---\n")).toThrow(/twice/);
    expect(() => parseFrontMatter("no front matter")).toThrow(/must start/);
  });
});

const TAX = "L1 Level I\nL1.FSA Financial statements\nL1.FSA.11 Ratios\n";
const refs = { stars: new Set(["liquidity-solvency"]), tickers: new Set(["AAPL"]) };
const topic = (id: string, extra = "") => ({
  path: `topics/${id}.md`,
  text: `---\nid: ${id}\ntitle: T\nstage: 2\nsummary: S\n${extra}---\nBody`,
});
const question = (id: string, fm: string, body: string): SourceFile => ({
  path: `questions/${id}.md`,
  text: `---\nid: ${id}\ntopic: L1.FSA.11.a\ndifficulty: 1\nskills: [recall]\nsource: test\n${fm}---\n${body}`,
});
const MCQ = "Stem?\n\n- A) one\n  Why: because\n- B) two\n\n## Explanation\nE";
const errs = (files: SourceFile[], tax = TAX) => buildKms(tax, files, refs).errors.join("\n");

describe("buildKms", () => {
  it("builds a clean set, with options, whys and stats", () => {
    const r = buildKms(TAX, [topic("L1.FSA.11.a"), question("q1", "format: mcq\nanswer: A\n", MCQ)], refs);
    expect(r.errors).toEqual([]);
    expect(r.index.questions[0].options[0]).toEqual({ key: "A", text: "one", why: "because" });
    expect(r.index.questions[0].status).toBe("draft");
    expect(r.index.stats.questionsByArea).toEqual({ "L1.FSA": 1 });
  });
  it("checks the taxonomy's shape and order", () => {
    const e: string[] = [];
    parseTaxonomy("L1.FSA Orphan area\nL9 Bad\nL1 Level I\nL1 Again\n", e);
    expect(e.join("\n")).toMatch(/needs L1 listed above/);
    expect(e.join("\n")).toMatch(/expected "<id> <title>"/);
    expect(e.join("\n")).toMatch(/listed twice/);
  });
  it("rejects bad topic ids, unknown modules, unknown stars and unknown fields", () => {
    const e = errs([
      { ...topic("L1.FSA.11.Bad_Slug"), path: "topics/L1.FSA.11.Bad_Slug.md" },
      topic("L1.FSA.12.x"),
      topic("L1.FSA.11.y", "star: nope\ncolour: red\n"),
    ]);
    expect(e).toMatch(/topic id must be/);
    expect(e).toMatch(/module L1.FSA.12 is not in taxonomy/);
    expect(e).toMatch(/star "nope"/);
    expect(e).toMatch(/unknown field "colour"/);
  });
  it("rejects a file name that differs from its id, and duplicate ids", () => {
    const t = topic("L1.FSA.11.a");
    expect(errs([{ ...t, path: "topics/other.md" }])).toMatch(/file name must be L1.FSA.11.a.md/);
    expect(errs([t, { ...topic("L1.FSA.11.a"), path: "content/L1.FSA.11.a.md" }])).toMatch(/also used by/);
  });
  it("rejects missing prereqs and prereq loops, and warns on stage order", () => {
    expect(errs([topic("L1.FSA.11.a", "prereqs: [L1.FSA.11.zzz]\n")])).toMatch(/prereq L1.FSA.11.zzz is not a topic/);
    expect(errs([topic("L1.FSA.11.a", "prereqs: [L1.FSA.11.b]\n"), topic("L1.FSA.11.b", "prereqs: [L1.FSA.11.a]\n")])).toMatch(/prereq loop/);
    const late = { path: "topics/L1.FSA.11.b.md", text: "---\nid: L1.FSA.11.b\ntitle: T\nstage: 4\nsummary: S\n---\n" };
    expect(buildKms(TAX, [topic("L1.FSA.11.a", "prereqs: [L1.FSA.11.b]\n"), late], refs).warnings.join()).toMatch(/later stage/);
  });
  it("rejects orphan questions and content", () => {
    const e = errs([
      question("q1", "format: mcq\nanswer: A\n", MCQ),
      { path: "content/c1.md", text: "---\nid: c1\ntitle: C\ntype: example\ntopics: [L1.FSA.11.gone]\nsource: s\n---\nBody" },
    ]);
    expect(e).toMatch(/q1.md: topic L1.FSA.11.a is not a topic/);
    expect(e).toMatch(/c1.md: topic L1.FSA.11.gone is not a topic/);
  });
  it("reads an optional hint and sorts multi answers", () => {
    const body = "Pick?\n\n- A) a\n- B) b\n- C) c\n\n## Hint\nThink.\n\n## Explanation\nE";
    const r = buildKms(TAX, [topic("L1.FSA.11.a"), question("q1", "format: multi\nanswer: [C, A]\n", body)], refs);
    expect(r.errors).toEqual([]);
    expect(r.index.questions[0]).toMatchObject({ hint: "Think.", answer: ["A", "C"], explanation: "E" });
  });
  it("checks answers against the format", () => {
    const t = topic("L1.FSA.11.a");
    expect(errs([t, question("q1", "format: mcq\nanswer: C\n", MCQ)])).toMatch(/one of the option letters \(A, B\)/);
    expect(errs([t, question("q1", "format: numeric\nanswer: two\n", "Stem?\n\n## Explanation\nE")])).toMatch(/must be a number/);
    const items = "Order?\n\n- A) a\n- B) b\n- C) c\n\n## Explanation\nE";
    expect(errs([t, question("q1", "format: ordering\nanswer: [A, B, C]\n", items)])).toBe("");
    expect(errs([t, question("q1", "format: ordering\nanswer: [A, B]\n", items)])).toMatch(/every item letter once/);
    expect(errs([t, question("q1", "format: mcq\nanswer: A\n", "Stem?\n\n- A) one\n- B) two\nstray line")])).toMatch(/Explanation/);
    expect(errs([t, question("q1", "format: mcq\nanswer: A\ncompany: ZZZ\n", MCQ)])).toMatch(/company "ZZZ"/);
    expect(errs([t, question("q1", "format: mcq\nanswer: A\ntolerance: 1\n", MCQ)])).toMatch(/numeric questions only/);
    expect(errs([t, question("q1", "format: multi\nanswer: [C, A]\n", items)])).toBe("");
    expect(errs([t, question("q1", "format: multi\nanswer: [A, D]\n", items)])).toMatch(/each correct option letter once/);
    expect(errs([t, question("q1", "format: mcq\nanswer: A\n", MCQ.replace("## Explanation", "## Notes"))])).toMatch(/unknown section/);
  });
});
