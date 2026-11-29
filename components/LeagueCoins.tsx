"use client";
// "Pick your league": six coins with eyes. The eyes follow the pointer (ambient),
// blink now and then, and all turn to look at the coin you pick. Picking one
// re-colours the whole site through <html data-league>.
import { useEffect, useRef, useState } from "react";
import { LEAGUES, applyLeague, readLeague, type LeagueId } from "@/lib/league";

export function useLeague() {
  const [league, setLeague] = useState<LeagueId>("green");
  useEffect(() => {
    setLeague(readLeague());
    const on = (e: Event) => setLeague((e as CustomEvent<LeagueId>).detail);
    window.addEventListener("league-change", on);
    return () => window.removeEventListener("league-change", on);
  }, []);
  return league;
}

export function LeagueCoins({ size = 46, showName = true, className = "" }: { size?: number; showName?: boolean; className?: string }) {
  const league = useLeague();
  const eyes = useRef<(HTMLSpanElement | null)[]>([]);
  const coins = useRef<(HTMLButtonElement | null)[]>([]);
  const lookAt = useRef<{ x: number; y: number; until: number } | null>(null);
  const [hop, setHop] = useState<{ id: LeagueId; n: number } | null>(null);
  const current = LEAGUES.find((l) => l.id === league) ?? LEAGUES[0];

  useEffect(() => {
    let px = window.innerWidth / 2;
    let py = window.innerHeight / 2;
    let raf = 0;
    const aim = () => {
      raf = 0;
      const forced = lookAt.current && performance.now() < lookAt.current.until ? lookAt.current : null;
      eyes.current.forEach((eye, i) => {
        const coin = coins.current[i];
        if (!eye || !coin) return;
        const r = coin.getBoundingClientRect();
        const cx = r.left + r.width / 2;
        const cy = r.top + r.height / 2;
        const tx = forced ? forced.x : px;
        const ty = forced ? forced.y : py;
        const dx = tx - cx;
        const dy = ty - cy;
        const dist = Math.hypot(dx, dy) || 1;
        const reach = Math.min(1, dist / 140) * (size * 0.11);
        eye.style.setProperty("--ex", `${(dx / dist) * reach}px`);
        eye.style.setProperty("--ey", `${(dy / dist) * reach}px`);
      });
      if (forced) raf = requestAnimationFrame(aim);
    };
    const onMove = (e: PointerEvent) => {
      px = e.clientX;
      py = e.clientY;
      if (!raf) raf = requestAnimationFrame(aim);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(aim);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("league-change", onScroll);
    aim();
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("league-change", onScroll);
    };
  }, [size]);

  const pick = (id: LeagueId, i: number) => {
    const r = coins.current[i]?.getBoundingClientRect();
    if (r) lookAt.current = { x: r.left + r.width / 2, y: r.top + r.height / 2, until: performance.now() + 900 };
    setHop((h) => ({ id, n: (h?.n ?? 0) + 1 }));
    applyLeague(id);
  };

  return (
    <div className={`flex flex-wrap items-center gap-x-4 gap-y-3 ${className}`}>
      <div role="group" aria-label="Pick your league colour" className="league-coins flex">
        {LEAGUES.map((l, i) => {
          const on = l.id === league;
          return (
            <button
              key={l.id}
              ref={(el) => {
                coins.current[i] = el;
              }}
              aria-pressed={on}
              aria-label={`${l.name}`}
              title={l.name}
              onClick={() => pick(l.id, i)}
              className={`coin ${on ? "is-on" : ""}`}
              style={{ ["--coin" as string]: l.swatch, ["--size" as string]: `${size}px`, ["--blink-delay" as string]: `${(i * 1.7) % 6}s` }}
            >
              <span key={hop?.id === l.id ? hop.n : 0} className={`coin-face ${hop?.id === l.id ? "coin-hop" : ""}`} aria-hidden>
                <span
                  ref={(el) => {
                    eyes.current[i] = el;
                  }}
                  className="coin-eye"
                >
                  <span className="coin-pupil" />
                  <span className="coin-lid" />
                </span>
              </span>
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
