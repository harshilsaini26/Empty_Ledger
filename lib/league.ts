// The league colour the reader picks. It is a per-browser preference, stored in
// localStorage and applied as <html data-league="...">. The inline script in
// app/layout.tsx applies it before first paint so the page never flashes.
export const LEAGUES = [
  { id: "gold", symbol: "▲", name: "The Bulls", swatch: "#e0a23a", motto: "Revenue up and to the right." },
  { id: "red", symbol: "▼", name: "The Bears", swatch: "#d8645a", motto: "Every thesis gets stress-tested." },
  { id: "green", symbol: "Σ", name: "The Analyst", swatch: "#4e9a72", motto: "Every number ties out." },
  { id: "blue", symbol: "%", name: "The Fixer", swatch: "#5b85d0", motto: "Find what's broken and fix it." },
] as const;

/** The league a new reader starts in. */
export const DEFAULT_LEAGUE = "green";

export type LeagueId = (typeof LEAGUES)[number]["id"];
export const LEAGUE_KEY = "lol-league";

export function readLeague(): LeagueId {
  try {
    const v = localStorage.getItem(LEAGUE_KEY);
    if (v && LEAGUES.some((l) => l.id === v)) return v as LeagueId;
  } catch {}
  return DEFAULT_LEAGUE;
}

export function applyLeague(id: LeagueId) {
  document.documentElement.dataset.league = id;
  try {
    localStorage.setItem(LEAGUE_KEY, id);
  } catch {}
  window.dispatchEvent(new CustomEvent("league-change", { detail: id }));
}

/** Runs inline in <head> before paint: marks JS as available and applies the saved league (if it still exists). */
export const BOOT_SCRIPT = `(function(){var d=document.documentElement;d.classList.add('js');try{var v=localStorage.getItem('${LEAGUE_KEY}');if(${JSON.stringify(LEAGUES.map((l) => l.id))}.indexOf(v)>=0)d.dataset.league=v;}catch(e){}})();`;
