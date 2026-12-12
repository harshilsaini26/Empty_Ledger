"use client";
// Full-screen game for one company tab. Stages run in order (e.g. balance sheet,
// then income statement); mistakes cost stars, and finishing pays XP once per
// company and tab.
import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import type { CompanyRecord, RatioMeta } from "@/lib/engine/types";
import { buildGame, type PlayTab } from "@/lib/play/build";
import { useProgress } from "@/lib/game/progress";
import { Confetti, Stamp } from "../fx";
import { SortGame } from "./SortGame";
import { EquationGame } from "./EquationGame";
import { gameKey } from "./gameKey";

const starsFor = (mistakes: number) => (mistakes === 0 ? 3 : mistakes <= 3 ? 2 : 1);

export function PlayOverlay({ rec, tab, catalog, onClose }: { rec: CompanyRecord; tab: PlayTab; catalog: RatioMeta[]; onClose: () => void }) {
  const [seed, setSeed] = useState(() => 1 + Math.floor(Math.random() * 1e6));
  const game = useMemo(() => buildGame(rec, tab, catalog, seed), [rec, tab, catalog, seed]);
  const [stage, setStage] = useState(0);
  const [stageDone, setStageDone] = useState(false);
  const [mistakes, setMistakes] = useState(0);
  const [finished, setFinished] = useState(false);
  const [xp, setXp] = useState(0);
  const scroller = useRef<HTMLDivElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const { p, ready, addXp, setGame } = useProgress();

  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    heading.current?.focus();
    const esc = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", esc);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", esc);
    };
  }, [onClose]);

  if (!game) return null;
  const st = game.stages[stage];
  const lastStage = stage === game.stages.length - 1;
  const stars = starsFor(mistakes);

  const finishStage = () => {
    setStageDone(true);
    if (!lastStage) return;
    const key = gameKey(rec, tab);
    const first = ready && !(key in p.games);
    const earned = first ? 10 + 5 * starsFor(mistakes) : 0;
    setXp(earned);
    if (earned) addXp(earned, `${game.name}: ${rec.name}`);
    if (ready) setGame(key, starsFor(mistakes));
  };

  const restart = () => {
    setSeed((s) => s + 1);
    setStage(0);
    setStageDone(false);
    setMistakes(0);
    setFinished(false);
    setXp(0);
    scroller.current?.scrollTo({ top: 0 });
  };

  const nextStage = () => {
    setStage(stage + 1);
    setStageDone(false);
    scroller.current?.scrollTo({ top: 0, behavior: "smooth" });
  };

  return createPortal(
    <div role="dialog" aria-modal="true" aria-labelledby="play-title" className="fixed inset-0 z-50 flex flex-col bg-bg">
      <header className="flex items-center gap-3 border-b-[1.5px] border-frame/70 px-4 py-3 sm:px-6">
        <div className="min-w-0 flex-1">
          <p className="truncate text-xs font-semibold text-muted">
            {rec.uploaded ? "Your upload" : rec.ticker} · {rec.name}
          </p>
          <h2 id="play-title" ref={heading} tabIndex={-1} className="truncate font-display text-2xl leading-tight outline-none">
            {game.name}
          </h2>
        </div>
        <div className="flex shrink-0 items-center gap-2 text-xs font-bold">
          {game.stages.length > 1 && <span className="chip">Round {stage + 1} of {game.stages.length}</span>}
          <span className={`chip ${mistakes ? "bg-bad-soft text-bad" : ""}`} aria-live="polite">
            {mistakes} miss{mistakes === 1 ? "" : "es"}
          </span>
          <button className="btn btn-sm btn-ghost" onClick={onClose} aria-label="Close the game">
            ✕<span className="hidden sm:inline"> Close</span>
          </button>
        </div>
      </header>

      <div ref={scroller} className="relative flex-1 overflow-y-auto overscroll-contain">
        <div className="mx-auto grid max-w-5xl gap-4 px-4 py-5 pb-16 sm:px-6">
          {finished ? (
            <div className="relative grid justify-items-center gap-4 py-10 text-center">
              <Confetti fire={1} count={34} />
              <div className="relative h-24 w-56">
                <Stamp large sub={rec.uploaded ? "your upload" : rec.ticker}>{stars === 3 ? "Perfect" : stars === 2 ? "Solved" : "Done"}</Stamp>
              </div>
              <p className="text-3xl tracking-widest text-hi-deep" aria-label={`${stars} of 3 stars`}>
                {"★".repeat(stars)}
                <span className="text-line">{"★".repeat(3 - stars)}</span>
              </p>
              <p className="max-w-md text-sm text-muted">
                {mistakes === 0 ? "No misses at all." : `${mistakes} miss${mistakes === 1 ? "" : "es"} along the way.`}{" "}
                {xp ? `+${xp} XP.` : "XP is paid the first time you finish each game."} Play again for a new shuffle.
              </p>
              {st.kind === "sort" && <p className="max-w-xl text-sm font-semibold">{st.done}</p>}
              <div className="flex flex-wrap justify-center gap-3">
                <button className="btn btn-ghost" onClick={restart}>Play again</button>
                <button className="btn btn-primary" onClick={onClose}>Back to the report</button>
              </div>
            </div>
          ) : (
            <>
              <div>
                <p className="eyebrow">{st.title}</p>
                <p className="mt-1 max-w-3xl text-sm">{st.intro}</p>
              </div>
              {st.kind === "sort" ? (
                <SortGame key={`${seed}-${stage}`} stage={st} scroller={scroller} onMistake={() => setMistakes((m) => m + 1)} onDone={finishStage} />
              ) : (
                <EquationGame key={`${seed}-${stage}`} stage={st} scroller={scroller} onMistake={() => setMistakes((m) => m + 1)} onDone={finishStage} />
              )}
              {stageDone && (
                <div className="flex justify-end">
                  {lastStage ? (
                    <button className="btn btn-hi" onClick={() => setFinished(true)} autoFocus>
                      See your score ★
                    </button>
                  ) : (
                    <button className="btn btn-primary" onClick={nextStage} autoFocus>
                      Next round: {game.stages[stage + 1].title} →
                    </button>
                  )}
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>,
    document.body,
  );
}
