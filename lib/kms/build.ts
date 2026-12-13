// Checks every knowledge-base file and folds them into one index (kms/kms.json).
// Pure: takes file texts in, returns the index plus errors and warnings. scripts/kms.ts does the disk work.
import { parseFrontMatter, type FmValue, type FrontMatter } from "./frontmatter";
import {
  CONTENT_TYPES, FORMATS, SKILLS, STATUSES,
  type Content, type KmsIndex, type Option, type Question, type TaxonomyNode, type Topic,
} from "./types";

export interface SourceFile {
  /** Path relative to kms/, e.g. "topics/L1.FSA.11.current-ratio.md". */
  path: string;
  text: string;
}

export interface Refs {
  /** Constellation star ids a topic may name. */
  stars: Set<string>;
  /** Company tickers a question may name. */
  tickers: Set<string>;
}

export interface BuildResult {
  index: KmsIndex;
  errors: string[];
  warnings: string[];
}

const TAX_ID = /^L[1-3](\.[A-Z]{2,4}(\.\d{2})?)?$/;
const TOPIC_ID = /^(L[1-3]\.[A-Z]{2,4}\.\d{2})\.([a-z0-9]+(?:-[a-z0-9]+)*)$/;
const FILE_ID = /^[A-Za-z0-9][A-Za-z0-9.-]*$/;
const OPTION = /^-\s+([A-Z])\)\s+(.+)$/;
const WHY = /^\s+Why:\s*(.+)$/i;

export function parseTaxonomy(text: string, errors: string[]): TaxonomyNode[] {
  const nodes: TaxonomyNode[] = [];
  const seen = new Set<string>();
  text.replace(/\r\n?/g, "\n").split("\n").forEach((raw, i) => {
    const line = raw.trim();
    if (!line || line.startsWith("#")) return;
    const m = /^(\S+)\s+(.+)$/.exec(line);
    const where = `taxonomy.txt:${i + 1}`;
    if (!m || !TAX_ID.test(m[1])) return void errors.push(`${where}: expected "<id> <title>" with an id like L1, L1.FSA or L1.FSA.11`);
    const id = m[1];
    const parts = id.split(".");
    const parent = parts.length > 1 ? parts.slice(0, -1).join(".") : null;
    if (seen.has(id)) return void errors.push(`${where}: ${id} is listed twice`);
    if (parent && !seen.has(parent)) return void errors.push(`${where}: ${id} needs ${parent} listed above it`);
    seen.add(id);
    nodes.push({ id, title: m[2].trim(), kind: (["level", "area", "module"] as const)[parts.length - 1], parent });
  });
  return nodes;
}

/** Typed field reader that records a problem instead of throwing. */
function fields(fm: FrontMatter, where: string, errors: string[]) {
  const get = (k: string): FmValue | undefined => fm[k];
  const fail = (k: string, why: string) => errors.push(`${where}: ${k} ${why}`);
  return {
    str(k: string, required = true): string | undefined {
      const v = get(k);
      if (v === undefined || v === "") return required ? (fail(k, "is required"), undefined) : undefined;
      if (Array.isArray(v)) return fail(k, "must be a single value, not a list"), undefined;
      return String(v);
    },
    num(k: string, min: number, max: number, required = true): number | undefined {
      const v = get(k);
      if (v === undefined) return required ? (fail(k, "is required"), undefined) : undefined;
      if (typeof v !== "number" || !Number.isInteger(v) || v < min || v > max) return fail(k, `must be a whole number from ${min} to ${max}`), undefined;
      return v;
    },
    list(k: string): string[] {
      const v = get(k);
      if (v === undefined) return [];
      if (!Array.isArray(v)) return fail(k, "must be a list, e.g. [a, b]"), [];
      return v;
    },
    oneOf<T extends string>(k: string, allowed: readonly T[], fallback?: T): T | undefined {
      const v = get(k);
      if (v === undefined && fallback) return fallback;
      if (typeof v !== "string" || !allowed.includes(v as T)) return fail(k, `must be one of: ${allowed.join(", ")}`), undefined;
      return v as T;
    },
    manyOf<T extends string>(k: string, allowed: readonly T[], required = true): T[] {
      const v = this.list(k);
      if (required && v.length === 0) fail(k, `needs at least one of: ${allowed.join(", ")}`);
      const bad = v.filter((x) => !allowed.includes(x as T));
      if (bad.length) fail(k, `has unknown value(s) ${bad.join(", ")}; allowed: ${allowed.join(", ")}`);
      return v.filter((x) => allowed.includes(x as T)) as T[];
    },
    unknown(allowed: string[]) {
      for (const k of Object.keys(fm)) if (!allowed.includes(k)) errors.push(`${where}: unknown field "${k}"`);
    },
  };
}

function splitQuestionBody(body: string, where: string, errors: string[]) {
  // Sections: everything before the first "## " heading is the stem and options; then
  // an optional "## Hint" and a required "## Explanation".
  const head: string[] = [];
  const sections: Record<string, string[]> = {};
  let cur: string[] = head;
  for (const line of body.split("\n")) {
    const h = /^##\s+(.+?)\s*$/.exec(line.trim());
    if (h) {
      const name = h[1].toLowerCase();
      if (name !== "hint" && name !== "explanation") errors.push(`${where}: unknown section "## ${h[1]}" (use Hint or Explanation)`);
      if (name in sections) errors.push(`${where}: "## ${h[1]}" appears twice`);
      cur = sections[name] = [];
    } else cur.push(line);
  }
  if (!sections.explanation) errors.push(`${where}: needs an "## Explanation" section`);
  const explanation = (sections.explanation ?? []).join("\n").trim();
  if (sections.explanation && !explanation) errors.push(`${where}: the Explanation section is empty`);
  const hint = (sections.hint ?? []).join("\n").trim();
  if (sections.hint && !hint) errors.push(`${where}: the Hint section is empty`);
  const options: Option[] = [];
  const stem: string[] = [];
  for (const line of head) {
    const o = OPTION.exec(line);
    const w = WHY.exec(line);
    if (o) options.push({ key: o[1], text: o[2].trim() });
    else if (w && options.length) options[options.length - 1].why = w[1].trim();
    else if (options.length && line.trim()) errors.push(`${where}: text after the options must go under "## Hint" or "## Explanation": "${line.trim()}"`);
    else if (!options.length) stem.push(line);
  }
  return { stem: stem.join("\n").trim(), options, explanation, hint };
}

const TOPIC_KEYS = ["id", "title", "stage", "prereqs", "star", "aliases", "summary", "status"];
const CONTENT_KEYS = ["id", "title", "type", "topics", "skills", "source", "status"];
const QUESTION_KEYS = ["id", "topic", "format", "difficulty", "skills", "answer", "tolerance", "unit", "company", "source", "status"];

export function buildKms(taxonomyText: string, files: SourceFile[], refs: Refs): BuildResult {
  const errors: string[] = [];
  const warnings: string[] = [];
  const taxonomy = parseTaxonomy(taxonomyText, errors);
  const modules = new Set(taxonomy.filter((n) => n.kind === "module").map((n) => n.id));
  const topics: Topic[] = [];
  const content: Content[] = [];
  const questions: Question[] = [];
  const ids = new Map<string, string>();

  for (const f of [...files].sort((a, b) => a.path.localeCompare(b.path))) {
    const [folder, name] = f.path.split("/");
    const where = f.path;
    if (!name?.endsWith(".md")) {
      warnings.push(`${where}: skipped (only .md files are read)`);
      continue;
    }
    let parsed;
    try {
      parsed = parseFrontMatter(f.text);
    } catch (e) {
      errors.push(`${where}: ${(e as Error).message}`);
      continue;
    }
    const { data, body } = parsed;
    const r = fields(data, where, errors);
    const id = r.str("id");
    if (!id) continue;
    if (!FILE_ID.test(id)) errors.push(`${where}: id "${id}" may only use letters, digits, dots and hyphens`);
    if (name !== `${id}.md`) errors.push(`${where}: file name must be ${id}.md`);
    if (ids.has(id)) errors.push(`${where}: id ${id} is also used by ${ids.get(id)}`);
    ids.set(id, where);
    const status = r.oneOf("status", STATUSES, "draft")!;

    if (folder === "topics") {
      r.unknown(TOPIC_KEYS);
      const m = TOPIC_ID.exec(id);
      if (!m) errors.push(`${where}: topic id must be <module>.<concept-slug>, e.g. L1.FSA.11.current-ratio`);
      else if (!modules.has(m[1])) errors.push(`${where}: module ${m[1]} is not in taxonomy.txt`);
      const star = r.str("star", false);
      if (star && !refs.stars.has(star)) errors.push(`${where}: star "${star}" is not a constellation star id`);
      topics.push({
        id, title: r.str("title") ?? "", module: m?.[1] ?? "", stage: r.num("stage", 1, 5) ?? 1,
        prereqs: r.list("prereqs"), ...(star ? { star } : {}), aliases: r.list("aliases"),
        summary: r.str("summary") ?? "", status, body,
      });
    } else if (folder === "content") {
      r.unknown(CONTENT_KEYS);
      if (!body) errors.push(`${where}: body is empty`);
      const t = r.list("topics");
      if (!t.length) errors.push(`${where}: topics needs at least one topic id`);
      content.push({
        id, title: r.str("title") ?? "", type: r.oneOf("type", CONTENT_TYPES) ?? "concept", topics: t,
        skills: r.manyOf("skills", SKILLS, false), source: r.str("source") ?? "", status, body,
      });
    } else if (folder === "questions") {
      r.unknown(QUESTION_KEYS);
      const format = r.oneOf("format", FORMATS);
      const { stem, options, explanation, hint } = splitQuestionBody(body, where, errors);
      if (!stem) errors.push(`${where}: the question text (stem) is empty`);
      const keys = options.map((o) => o.key);
      if (new Set(keys).size !== keys.length) errors.push(`${where}: option letters repeat`);
      let answer: Question["answer"] = "";
      const raw = data.answer;
      if (raw === undefined) errors.push(`${where}: answer is required`);
      else if (format === "mcq") {
        if (options.length < 2) errors.push(`${where}: mcq needs at least two "- A) ..." options`);
        if (typeof raw !== "string" || !keys.includes(raw)) errors.push(`${where}: answer must be one of the option letters (${keys.join(", ")})`);
        else answer = raw;
      } else if (format === "numeric") {
        if (options.length) errors.push(`${where}: numeric questions have no options`);
        if (typeof raw !== "number") errors.push(`${where}: answer must be a number`);
        else answer = raw;
      } else if (format === "multi") {
        if (options.length < 3) errors.push(`${where}: multi needs at least three "- A) ..." options`);
        const picks = Array.isArray(raw) ? raw : [];
        if (!picks.length || new Set(picks).size !== picks.length || picks.some((k) => !keys.includes(k)))
          errors.push(`${where}: answer must list each correct option letter once, e.g. [A, C]`);
        else answer = [...picks].sort();
      } else if (format === "ordering") {
        if (options.length < 3) errors.push(`${where}: ordering needs at least three "- A) ..." items`);
        const order = Array.isArray(raw) ? raw : [];
        if (order.length !== keys.length || [...order].sort().join() !== [...keys].sort().join())
          errors.push(`${where}: answer must list every item letter once, in the right order, e.g. [${[...keys].reverse().join(", ")}]`);
        else answer = order;
      }
      const tol = data.tolerance;
      if (tol !== undefined && (format !== "numeric" || typeof tol !== "number" || tol < 0))
        errors.push(`${where}: tolerance is a non-negative number, for numeric questions only`);
      const company = r.str("company", false);
      if (company && !refs.tickers.has(company)) errors.push(`${where}: company "${company}" is not one of the loaded tickers`);
      const unit = r.str("unit", false);
      questions.push({
        id, topic: r.str("topic") ?? "", format: format ?? "mcq", difficulty: r.num("difficulty", 1, 3) ?? 1,
        skills: r.manyOf("skills", SKILLS), answer, ...(typeof tol === "number" ? { tolerance: tol } : {}),
        ...(unit ? { unit } : {}), ...(company ? { company } : {}),
        source: r.str("source") ?? "", status, stem, options, ...(hint ? { hint } : {}), explanation,
      });
    } else {
      warnings.push(`${where}: skipped (not in topics/, content/ or questions/)`);
    }
  }

  // Links between files.
  const topicById = new Map(topics.map((t) => [t.id, t]));
  for (const t of topics) {
    for (const p of t.prereqs) {
      const pre = topicById.get(p);
      if (!pre) errors.push(`topics/${t.id}.md: prereq ${p} is not a topic`);
      else if (pre.stage > t.stage) warnings.push(`topics/${t.id}.md: prereq ${p} sits at a later stage (${pre.stage} > ${t.stage})`);
    }
  }
  for (const cycle of findCycles(topics)) errors.push(`prereq loop: ${cycle.join(" -> ")}`);
  for (const c of content)
    for (const t of c.topics) if (!topicById.has(t)) errors.push(`content/${c.id}.md: topic ${t} is not a topic`);
  for (const q of questions) if (q.topic && !topicById.has(q.topic)) errors.push(`questions/${q.id}.md: topic ${q.topic} is not a topic`);

  const byId = <T extends { id: string }>(a: T, b: T) => a.id.localeCompare(b.id);
  topics.sort(byId);
  content.sort(byId);
  questions.sort(byId);
  const asked = new Set(questions.map((q) => q.topic));
  const questionsByArea: Record<string, number> = {};
  for (const q of questions) {
    const area = q.topic.split(".").slice(0, 2).join(".");
    questionsByArea[area] = (questionsByArea[area] ?? 0) + 1;
  }

  return {
    index: {
      version: 1,
      taxonomy,
      topics,
      content,
      questions,
      stats: {
        topics: topics.length,
        content: content.length,
        questions: questions.length,
        approvedQuestions: questions.filter((q) => q.status === "approved").length,
        topicsWithoutQuestions: topics.filter((t) => !asked.has(t.id)).map((t) => t.id),
        questionsByArea,
      },
    },
    errors,
    warnings,
  };
}

/** Each prereq loop once, as the list of topic ids that form it. */
function findCycles(topics: Topic[]): string[][] {
  const next = new Map(topics.map((t) => [t.id, t.prereqs]));
  const state = new Map<string, 1 | 2>();
  const cycles: string[][] = [];
  const visit = (id: string, path: string[]) => {
    if (state.get(id) === 2) return;
    if (state.get(id) === 1) return void cycles.push([...path.slice(path.indexOf(id)), id]);
    state.set(id, 1);
    for (const p of next.get(id) ?? []) if (next.has(p)) visit(p, [...path, id]);
    state.set(id, 2);
  };
  for (const t of topics) visit(t.id, []);
  return cycles;
}
