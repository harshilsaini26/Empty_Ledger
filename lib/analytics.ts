// Privacy-friendly event counts with GoatCounter: no cookies, no learner IDs.
// When NEXT_PUBLIC_GOATCOUNTER_CODE is unset, the script never loads and track() does nothing.

export type EventName = "map-first-visit" | "star-open" | "first-star-under-2m" | "depth" | "proven" | "trail-start" | "trail-done";
export type OpenSource = "map" | "trail" | "continue" | "start-here" | "link" | "direct";

const SOURCES: OpenSource[] = ["map", "trail", "continue", "start-here"];

export function eventPath(name: EventName, detail?: string): string {
  return detail ? `ev/${name}/${detail}` : `ev/${name}`;
}

/** Where a star page was opened from: our own `?from=` tag, else another page, else typed or bookmarked. */
export function openSource(search: string, referrer: string): OpenSource {
  const from = new URLSearchParams(search).get("from");
  if (from && (SOURCES as string[]).includes(from)) return from as OpenSource;
  return referrer ? "link" : "direct";
}

declare global {
  interface Window {
    goatcounter?: { count: (o: { path: string; title?: string; event?: boolean }) => void };
  }
}

export function track(name: EventName, detail?: string): void {
  try {
    if (typeof window === "undefined" || !window.goatcounter?.count) return;
    const path = eventPath(name, detail);
    window.goatcounter.count({ path, title: path, event: true });
  } catch {
    /* counting must never break the page */
  }
}
