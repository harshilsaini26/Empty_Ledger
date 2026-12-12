"use client";
// Fill the slots of a formula (or a set of labelled slots) from a pool of chips.
// Drag a chip onto a slot, or tap it to drop it into the next empty slot. When
// every slot is full the answer is checked: in "eval" mode the formula must
// reproduce the company's real number, in "match" mode each slot has one home.
import { useMemo, useState } from "react";
import { chipAmount, close, evaluate, fmtNum } from "@/lib/play/build";
import type { EquationStage, Puzzle } from "@/lib/play/types";
import { Chip, Floating, useDragDrop } from "./DragKit";

function PuzzleBoard({
  puzzle,
  scroller,
  onMistake,
  onSolved,
}: {
  puzzle: Puzzle;
  scroller: React.RefObject<HTMLElement | null>;
  onMistake: () => void;
  onSolved: () => void;
}) {
  const n = puzzle.answer.length;
  const [slots, setSlots] = useState<(string | null)[]>(() => Array(n).fill(null));
  const [bad, setBad] = useState<{ ids: Set<number>; text: string; k: number } | null>(null);
  const [solved, setSolved] = useState(false);
  const byId = useMemo(() => Object.fromEntries(puzzle.pool.map((c) => [c.id, c])), [puzzle]);

  const check = (next: (string | null)[]) => {
    if (next.some((s) => !s)) return;
    const chips = next.map((id) => byId[id as string]);
    let ok: boolean;
    if (puzzle.mode === "eval") ok = close(evaluate(chips.map((c) => c.num ?? NaN), puzzle.ops ?? []), puzzle.target as number);
    else ok = chips.every((c, i) => chipAmount(c) === chipAmount(byId[puzzle.answer[i]]));
    if (ok) {
      setSolved(true);
      setBad(null);
      onSolved();
      return;
    }
    onMistake();
    const ans = new Set(puzzle.answer);
    const wrong = new Set<number>();
    next.forEach((id, i) => {
      if (puzzle.mode === "match" ? chipAmount(byId[id as string]) !== chipAmount(byId[puzzle.answer[i]]) : !ans.has(id as string)) wrong.add(i);
    });
    const text =
      puzzle.mode === "match"
        ? `${wrong.size} of these ${wrong.size === 1 ? "is" : "are"} in the wrong spot. Tap a red one to send it back.`
        : wrong.size === 0
          ? "Right pieces, wrong places. Try swapping them."
          : `${wrong.size === 1 ? "One piece doesn't" : `${wrong.size} pieces don't`} belong in this formula. Tap the red ${wrong.size === 1 ? "one" : "ones"} to send ${wrong.size === 1 ? "it" : "them"} back.`;
    setBad({ ids: wrong, text, k: (bad?.k ?? 0) + 1 });
  };

  const placeAt = (id: string, i: number) => {
    if (solved) return;
    const next = slots.map((s) => (s === id ? null : s));
    next[i] = id;
    setSlots(next);
    setBad(null);
    check(next);
  };
  const remove = (id: string) => {
    if (solved) return;
    setSlots((s) => s.map((x) => (x === id ? null : x)));
    setBad(null);
  };
  const tapPool = (id: string) => {
    const i = slots.indexOf(null);
    if (i >= 0) placeAt(id, i);
  };

  const { drag, grab } = useDragDrop({
    scroller,
    onDrop: (id, zone) => {
      if (zone === "pool") remove(id);
      else if (zone.startsWith("slot-")) placeAt(id, Number(zone.slice(5)));
    },
    onTap: (id) => (slots.includes(id) ? remove(id) : tapPool(id)),
  });

  const filled = slots.map((id) => (id ? byId[id] : null));
  const live = puzzle.mode === "eval" && filled.every(Boolean) ? evaluate(filled.map((c) => c!.num ?? NaN), puzzle.ops ?? []) : null;
  const pool = puzzle.pool.filter((c) => !slots.includes(c.id));
  const draggingChip = drag?.moved ? byId[drag.id] : undefined;

  const slot = (i: number) => {
    const c = filled[i];
    const isBad = bad?.ids.has(i);
    return (
      <div
        key={`s${i}`}
        data-drop={`slot-${i}`}
        className={`pg-slot ${drag?.moved ? "is-armed" : ""} ${drag?.over === `slot-${i}` ? "is-over" : ""} ${c ? "is-full" : ""} ${solved ? "is-solved" : ""} ${isBad ? "is-bad" : ""}`}
      >
        {c ? (
          <span key={isBad ? `b${bad?.k}` : "ok"} className={isBad ? "shake inline-flex" : "inline-flex"}>
            <Chip chip={c} grab={grab} onKey={remove} ghost={drag?.moved && drag.id === c.id} tone={isBad ? "is-wrong" : solved ? "is-right" : "is-placed"} label={`${c.label} ${chipAmount(c)}, in slot ${i + 1}. Press Enter to take it out.`} />
          </span>
        ) : (
          <span className="text-xs text-muted">{puzzle.mode === "match" ? "drop" : "?"}</span>
        )}
      </div>
    );
  };

  return (
    <div className="grid gap-4">
      <div className="card p-4">
        <h4 className="font-display text-xl">{puzzle.title}</h4>
        {puzzle.mode === "eval" ? (
          <>
            <div className="mt-3 flex flex-wrap items-center gap-2">
              <span className="font-bold">{puzzle.result} =</span>
              {Array.from({ length: n }, (_, i) => (
                <span key={i} className="contents">
                  {slot(i)}
                  {i < n - 1 && <span className="font-mono text-xl font-bold text-muted">{puzzle.ops?.[i]}</span>}
                </span>
              ))}
            </div>
            <div className="mt-3 flex flex-wrap items-baseline gap-x-4 gap-y-1 text-sm">
              <span>
                Target: <b className="num font-mono">{fmtNum(puzzle.target, puzzle.unit)}</b>
              </span>
              <span className={live === null ? "text-muted" : solved ? "font-bold text-good" : "text-bad"}>
                Your formula: <b className="num font-mono">{live === null ? "…" : fmtNum(live, puzzle.unit)}</b>
              </span>
            </div>
          </>
        ) : (
          <div className="mt-3 grid gap-2 sm:grid-cols-2">
            {Array.from({ length: n }, (_, i) => (
              <div key={i} className="flex items-center justify-between gap-3 rounded-md border border-line bg-panel-2/60 px-3 py-2">
                <span className="text-sm font-bold">{puzzle.captions?.[i]}</span>
                {slot(i)}
              </div>
            ))}
          </div>
        )}
      </div>

      {bad && <p aria-live="polite" className="rounded-md border-l-4 border-bad bg-bad-soft px-3 py-2 text-sm">{bad.text}</p>}
      {solved && <p aria-live="polite" className="rounded-md border-l-4 border-good bg-accent-soft px-3 py-2 text-sm">{puzzle.why}</p>}

      {!solved && (
        <div data-drop="pool" className={`pg-tray ${drag?.moved && drag.over === "pool" ? "is-over" : ""}`}>
          <p className="mb-1.5 text-xs text-muted">Drag a piece into a slot, or tap it to fill the next empty slot.</p>
          <div className="flex flex-wrap gap-1.5">
            {pool.map((c) => (
              <Chip key={c.id} chip={c} grab={grab} onKey={tapPool} ghost={drag?.moved && drag.id === c.id} label={`${c.label} ${chipAmount(c)}. Press Enter to put it in the next empty slot.`} />
            ))}
          </div>
        </div>
      )}
      <Floating drag={drag} chip={draggingChip} />
    </div>
  );
}

export function EquationGame({
  stage,
  scroller,
  onMistake,
  onDone,
}: {
  stage: EquationStage;
  scroller: React.RefObject<HTMLElement | null>;
  onMistake: () => void;
  onDone: () => void;
}) {
  const [i, setI] = useState(0);
  const [solved, setSolved] = useState(false);
  const last = i === stage.puzzles.length - 1;
  const next = () => {
    setSolved(false);
    setI(i + 1);
    scroller.current?.scrollTo({ top: 0, behavior: "smooth" });
  };
  return (
    <div className="grid gap-3">
      <div className="flex items-center gap-1.5" aria-label={`Puzzle ${i + 1} of ${stage.puzzles.length}`}>
        {stage.puzzles.map((p, k) => (
          <span key={p.id} className={`h-1.5 flex-1 rounded-full ${k < i || (k === i && solved) ? "bg-accent" : k === i ? "bg-frame/40" : "bg-panel-2"}`} />
        ))}
      </div>
      <PuzzleBoard
        key={stage.puzzles[i].id}
        puzzle={stage.puzzles[i]}
        scroller={scroller}
        onMistake={onMistake}
        onSolved={() => {
          setSolved(true);
          if (last) onDone();
        }}
      />
      {solved && !last && (
        <div className="flex justify-end">
          <button className="btn btn-primary" onClick={next} autoFocus>
            Next puzzle →
          </button>
        </div>
      )}
    </div>
  );
}
