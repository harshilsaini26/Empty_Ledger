// The league colour the reader picks. It is a per-browser preference, stored in
// localStorage and applied as <html data-league="...">. The inline script in
// app/layout.tsx applies it before first paint so the page never flashes.
export const LEAGUES = [
  { id: "green", symbol: "$", name: "The Auditors", swatch: "#4e9a72", motto: "Every number ties out." },
  { id: "gold", symbol: "₹", name: "The Bulls", swatch: "#e0a23a", motto: "Revenue up and to the right." },
  { id: "teal", symbol: "€", name: "The Cash Cows", swatch: "#4db3a3", motto: "Free cash flow, every quarter." },
  { id: "blue", symbol: "£", name: "The Blue Chips", swatch: "#5b85d0", motto: "Steady compounding." },
  { id: "plum", symbol: "¥", name: "The Dividend Club", swatch: "#a06bc0", motto: "Paid to wait." },
  { id: "red", symbol: "%", name: "The Red Pens", swatch: "#d8645a", motto: "We find the red flags." },
] as const;

export type LeagueId = (typeof LEAGUES)[number]["id"];
export const LEAGUE_KEY = "lol-league";

export function readLeague(): LeagueId {
  try {
    const v = localStorage.getItem(LEAGUE_KEY);
    if (v && LEAGUES.some((l) => l.id === v)) return v as LeagueId;
  } catch {}
  return "green";
}

export function applyLeague(id: LeagueId) {
  document.documentElement.dataset.league = id;
  try {
    localStorage.setItem(LEAGUE_KEY, id);
  } catch {}
  window.dispatchEvent(new CustomEvent("league-change", { detail: id }));
}

/** Runs inline in <head> before paint: marks JS as available and applies the saved league. */
export const BOOT_SCRIPT = `(function(){var d=document.documentElement;d.classList.add('js');try{var v=localStorage.getItem('${LEAGUE_KEY}');if(v)d.dataset.league=v;}catch(e){}})();`;
