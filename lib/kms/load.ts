// Reads the knowledge base from disk (kms/) and builds it. Used by scripts/kms.ts and the tests, never by the UI.
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { CATALOG } from "../../content/map/catalog";
import { buildKms, type BuildResult, type SourceFile } from "./build";

export const KMS_DIR = "kms";
export const FOLDERS = ["topics", "content", "questions"] as const;

function tickers(root: string): Set<string> {
  const out = new Set<string>();
  for (const f of ["pipeline/data/index.json", "pipeline/data/practice/index.json"]) {
    const p = join(root, f);
    if (!existsSync(p)) continue;
    for (const c of JSON.parse(readFileSync(p, "utf8")).companies ?? []) out.add(c.ticker);
  }
  return out;
}

export function loadKms(root = "."): BuildResult & { inbox: number } {
  const dir = join(root, KMS_DIR);
  const files: SourceFile[] = FOLDERS.flatMap((folder) => {
    const d = join(dir, folder);
    if (!existsSync(d)) return [];
    return readdirSync(d)
      .filter((n) => !n.startsWith(".") && n !== "README.md")
      .map((n) => ({ path: `${folder}/${n}`, text: readFileSync(join(d, n), "utf8") }));
  });
  const inboxDir = join(dir, "inbox");
  const inbox = existsSync(inboxDir) ? readdirSync(inboxDir).filter((n) => !n.startsWith(".") && n !== "README.md").length : 0;
  const result = buildKms(readFileSync(join(dir, "taxonomy.txt"), "utf8"), files, {
    stars: new Set(CATALOG.map((c) => c.id)),
    tickers: tickers(root),
  });
  return { ...result, inbox };
}

/** The exact text written to kms/kms.json, so the test can check the committed file is current. */
export const serialize = (r: BuildResult) => JSON.stringify(r.index, null, 1) + "\n";
