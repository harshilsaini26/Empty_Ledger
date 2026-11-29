// The ratio catalog as the app shows it. The pipeline also writes an internal
// reading tag per ratio; it stays out of anything sent to the browser.
import type { RatioMeta } from "./types";

type RawMeta = RatioMeta & { cfa_reading?: string };

export function publicCatalog(raw: RawMeta[]): RatioMeta[] {
  return raw.map((m) => {
    const out: RawMeta = { ...m };
    delete out.cfa_reading;
    return out;
  });
}
