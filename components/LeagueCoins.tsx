"use client";
// "Pick your league": four coins, one per league (Bulls, Bears, Analyst, Fixer).
// The coins tilt in 3D toward the pointer (ambient), a glint sweeps across
// them now and then, they spin when hovered, and the one you pick flips,
// hops and throws out a little burst of symbols. Picking one re-colours the
// whole site through <html data-league>.
import { useEffect, useRef, useState } from "react";
import { DEFAULT_LEAGUE, LEAGUES, applyLeague, readLeague, type LeagueId } from "@/lib/league";

export function useLeague() {
  const [league, setLeague] = useState<LeagueId>(DEFAULT_LEAGUE);
  useEffect(() => {
    setLeague(readLeague());
    const on = (e: Event) => setLeague((e as CustomEvent<LeagueId>).detail);
    window.addEventListener("league-change", on);
    return () => window.removeEventListener("league-change", on);
  }, []);
  return league;
}

const BURST = ["+", "%", "Σ", "$", "÷", "▲", "×", "▼"];

export function LeagueCoins({ size = 46, showName = true, className = "" }: { size?: number; showName?: boolean; className?: string }) {
  const league = useLeague();
  const faces = useRef<(HTMLSpanElement | null)[]>([]);
  const [hop, setHop] = useState<{ id: LeagueId; n: number } | null>(null);
  const current = LEAGUES.find((l) => l.id === league) ?? LEAGUES.find((l) => l.id === DEFAULT_LEAGUE)!;

  useEffect(() => {
    let px = -1;
    let py = -1;
    let raf = 0;
    const aim = () => {
      raf = 0;
      faces.current.forEach((face) => {
        if (!face) return;
        const r = face.getBoundingClientRect();
        const dx = px - (r.left + r.width / 2);
        const dy = py - (r.top + r.height / 2);
        const d = Math.hypot(dx, dy) || 1;
        const k = Math.min(1, d / 260);
        face.style.setProperty("--ry", `${((dx / d) * 28 * k).toFixed(1)}deg`);
        face.style.setProperty("--rx", `${((-dy / d) * 28 * k).toFixed(1)}deg`);
      });
    };
    const onMove = (e: PointerEvent) => {
      px = e.clientX;
      py = e.clientY;
      if (!raf) raf = requestAnimationFrame(aim);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  const pick = (id: LeagueId) => {
    setHop((h) => ({ id, n: (h?.n ?? 0) + 1 }));
    applyLeague(id);
  };

  return (
    <div className={`flex flex-wrap items-center gap-x-4 gap-y-3 ${className}`}>
      <div role="group" aria-label="Pick your league colour" className="league-coins flex">
        {LEAGUES.map((l, i) => {
          const on = l.id === league;
          const hopping = hop?.id === l.id;
          return (
            <button
              key={l.id}
              aria-pressed={on}
              aria-label={l.name}
              title={l.name}
              onClick={() => pick(l.id)}
              className={`coin ${on ? "is-on" : ""}`}
              style={{ ["--coin" as string]: l.swatch, ["--size" as string]: `${size}px`, ["--glint-delay" as string]: `${(i * 1.3) % 7}s` }}
            >
              <span
                ref={(el) => {
                  faces.current[i] = el;
                }}
                className="coin-tilt"
                aria-hidden
              >
                <span key={hopping ? hop.n : 0} className={`coin-face ${hopping ? "coin-flip" : ""}`}>
                  <span className="coin-symbol">{l.symbol}</span>
                  <span className="coin-glint" />
                </span>
              </span>
              {hopping && (
                <span key={`b${hop.n}`} className="coin-burst" aria-hidden>
                  {BURST.map((s, j) => (
                    <span key={j} style={{ ["--a" as string]: `${(j / BURST.length) * 360 + hop.n * 17}deg` }}>
                      {s}
                    </span>
                  ))}
                </span>
              )}
            </button>
          );
        })}
      </div>
      {showName && (
        <div className="min-w-0 leading-tight" aria-live="polite">
          <div key={current.id} className="league-name">
            <span className="block text-sm font-semibold">{current.name}</span>
            <span className="block text-xs text-muted">{current.motto}</span>
          </div>
        </div>
      )}
    </div>
  );
}
