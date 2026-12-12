// Reads a Markdown file's front-matter: a small, strict subset of YAML.
//   key: value            string, number or true/false ("quotes" optional)
//   key: [a, b, c]        inline list
//   key:                  block list, one "  - item" per line
// Anything else (nesting, multi-line strings, anchors) is an error, so a typo never passes silently.

export type FmValue = string | number | boolean | string[];
export type FrontMatter = Record<string, FmValue>;

export interface Parsed {
  data: FrontMatter;
  body: string;
}

const KEY = /^([a-z][a-z0-9_]*):(?:\s+(.*))?$/;
const ITEM = /^\s+-\s+(.*)$/;

function scalar(raw: string): string | number | boolean {
  const s = raw.trim();
  if (/^".*"$/.test(s) || /^'.*'$/.test(s)) return s.slice(1, -1);
  if (s === "true") return true;
  if (s === "false") return false;
  if (/^-?\d+(\.\d+)?$/.test(s)) return Number(s);
  return s;
}

function str(raw: string): string {
  const v = scalar(raw);
  return typeof v === "string" ? v : String(raw.trim());
}

export function parseFrontMatter(text: string): Parsed {
  const lines = text.replace(/^﻿/, "").replace(/\r\n?/g, "\n").split("\n");
  if (lines[0].trim() !== "---") throw new Error("file must start with a --- front-matter line");
  const end = lines.indexOf("---", 1);
  if (end < 0) throw new Error("front-matter has no closing --- line");

  const data: FrontMatter = {};
  let listKey: string | null = null;
  for (let i = 1; i < end; i++) {
    const line = lines[i];
    if (!line.trim() || line.trim().startsWith("#")) continue;
    const item = ITEM.exec(line);
    if (item) {
      if (!listKey) throw new Error(`line ${i + 1}: list item with no key above it`);
      (data[listKey] as string[]).push(str(item[1]));
      continue;
    }
    const kv = KEY.exec(line);
    if (!kv) throw new Error(`line ${i + 1}: expected "key: value", got "${line.trim()}"`);
    const [, key, rest = ""] = kv;
    if (key in data) throw new Error(`line ${i + 1}: "${key}" appears twice`);
    listKey = null;
    const v = rest.trim();
    if (v === "") {
      data[key] = [];
      listKey = key;
    } else if (v.startsWith("[")) {
      if (!v.endsWith("]")) throw new Error(`line ${i + 1}: inline list must end with ]`);
      const inner = v.slice(1, -1).trim();
      data[key] = inner ? inner.split(",").map(str) : [];
    } else {
      data[key] = scalar(v);
    }
  }
  return { data, body: lines.slice(end + 1).join("\n").trim() };
}
