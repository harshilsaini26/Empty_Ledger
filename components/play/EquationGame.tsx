"use client";
// Fill the slots of a formula (or a set of labelled slots) from a pool of chips.
// Each drop is checked at once: a right piece locks into its slot in green, a
// wrong one is refused and returns to the tray. Pieces that can swap places
// (a × b, a + b) are accepted in either slot. Tap a chip and then a slot works
// too, with a finger or the keyboard.
import { useEffect, useMemo, useState } from "react";
import { chipAmount, evaluate, fmtNum, slotAccepts } from "@/lib/play/build";
import type { EquationStage, Puzzle } from "@/lib/play/types";
import { Chip, Floating, LockedChip, useDragDrop } from "./DragKit";

function PuzzleBoard({
  puzzle,
  scroller,
  onMistake,
  onSolved,
  onHint,
}: {
  puzzle: Puzzle;
  scroller: React.RefObject<HTMLElement | null>;
  onMistake: () => void;
  onSolved: () => void;
  onHint: (hint: string | null) => void;
}) {
  const n = puzzle.answer.length;
  const [slots, setSlots] = useState<(string | null)[]>(() => Array(n).fill(null));
  const [sel, setSel] = useState<string | null>(null);
  const [msg, setMsg] = useState<{ text: string; good: boolean } | null>(null);
  const [bounce, setBounce] = useState<{ id: string; slot: number; n: number } | null>(null);
  const [landed, setLanded] = useState<number | null>(null);
  const byId = useMemo(() => Object.fromEntries(puzzle.pool.map((c) => [c.id, c])), [puzzle]);
  const solved = slots.every(Boolean);

  useEffect(() => {
    onHint(solved ? null : (puzzle.hint ?? null));
  }, [puzzle.id, solved]); // eslint-disable-line react-hooks/exhaustive-deps

  const placeAt = (id: string, i: number) => {
    setSel(null);
    if (solved || slots[i] || slots.includes(id)) return;
    const c = byId[id];
    const where = puzzle.mode === "match" ? `the ${puzzle.captions?.[i]} slot` : "that slot";
    if (!slotAccepts(puzzle, slots, i, id)) {
      setBounce({ id, slot: i, n: (bounce?.n ?? 0) + 1 });
      setMsg({ text: `✕ ${c.label || chipAmount(c)} doesn't belong in ${where}. It's back in the tray.`, good: false });
      onMistake();
      return;
    }
    const next = [...slots];
    next[i] = id;
    setSlots(next);
    setLanded(i);
    if (next.every(Boolean)) {
      setMsg(null);
      onSolved();
    } else {
      setMsg({ text: `✓ ${c.label || chipAmount(c)} is right. ${next.filter((s) => !s).length} to go.`, good: true });
    }
  };
  const tapPool = (id: string) => setSel((s) => (s === id ? null : id));

  const { drag, grab } = useDragDrop({
    scroller,
    onDrop: (id, zone) => {
      if (zone.startsWith("slot-")) placeAt(id, Number(zone.slice(5)));
    },
    onTap: tapPool,
  });

  const filled = slots.map((id) => (id ? byId[id] : null));
  const live = puzzle.mode === "eval" && solved ? evaluate(filled.map((c) => c!.num ?? NaN), puzzle.ops ?? []) : null;
  const pool = puzzle.pool.filter((c) => !slots.includes(c.id));
  const draggingChip = drag?.moved ? byId[drag.id] : undefined;
  const armed = drag?.moved || !!sel;

  const slot = (i: number) => {
    const c = filled[i];
    const caption = puzzle.mode === "match" ? puzzle.captions?.[i] : `slot ${i + 1}`;
    if (c)
      return (
        <div key={`s${i}`} className="pg-slot is-full">
          <LockedChip chip={c} landed={landed === i} where={caption ?? ""} />
        </div>
      );
    const shaking = bounce?.slot === i;
    return (
      <div
        key={shaking ? `s${i}-${bounce.n}` : `s${i}`}
        data-drop={`slot-${i}`}
        onClick={() => sel && placeAt(sel, i)}
        onKeyDown={(e) => {
          if (sel && (e.key === "Enter" || e.key === " ")) {
            e.preventDefault();
            placeAt(sel, i);
          }
        }}
        tabIndex={sel ? 0 : -1}
        role={sel ? "button" : undefined}
        aria-label={sel ? `Place ${byId[sel]?.label || chipAmount(byId[sel])} in ${caption}` : `Empty ${caption}`}
        className={`pg-slot ${armed ? "is-armed" : ""} ${drag?.over === `slot-${i}` ? "is-over" : ""} ${sel ? "is-pickable" : ""} ${shaking ? "shake is-bad" : ""}`}
      >
        <span className="text-xs text-muted" aria-hidden>
          {sel ? "tap here" : puzzle.mode === "match" ? "drop" : "?"}
        </span>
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
                  {i < n - 1 && <span className="font-mono text-xl font-bold text-muted" aria-label={{ "×": "times", "÷": "divided by", "+": "plus", "−": "minus" }[puzzle.ops?.[i] ?? "×"]}>{puzzle.ops?.[i]}</span>}
                </span>
              ))}
            </div>
            <div className="mt-3 flex flex-wrap items-baseline gap-x-4 gap-y-1 text-sm">
              <span>
                Target: <b className="num font-mono">{fmtNum(puzzle.target, puzzle.unit)}</b>
              </span>
              {live !== null && (
                <span className="font-bold text-good">
                  ✓ Your formula: <b className="num font-mono">{fmtNum(live, puzzle.unit)}</b>
                </span>
              )}
            </div>
          </>
        ) : (
          <div className="mt-3 grid gap-2 sm:grid-cols-2">
            {Array.from({ length: n }, (_, i) => (
              <div key={i} className="flex min-h-14 items-center justify-between gap-3 rounded-md border border-line bg-panel-2/60 px-3 py-2">
                <span className="text-sm font-bold">{puzzle.captions?.[i]}</span>
                {slot(i)}
              </div>
            ))}
          </div>
        )}
      </div>

      <p role="status" className={msg ? `rounded-md border-l-4 px-3 py-2 text-sm ${msg.good ? "border-good bg-accent-soft" : "border-bad bg-bad-soft"}` : "sr-only"}>
        {msg?.text ?? ""}
      </p>
      {solved && <p className="rounded-md border-l-4 border-good bg-accent-soft px-3 py-2 text-sm">✓ {puzzle.why}</p>}

      {!solved && (
        <div className="pg-tray pg-tray-flow" data-tray>
          <p className="mb-2 text-xs text-muted">{sel ? "Now tap the slot it goes in." : "Drag a piece into a slot, or tap it and then tap the slot."}</p>
          <div className="flex flex-wrap gap-2">
            {pool.map((c) => (
              <span key={bounce?.id === c.id ? `${c.id}-${bounce.n}` : c.id} className={bounce?.id === c.id ? "shake inline-flex" : "inline-flex"}>
                <Chip chip={c} grab={grab} onKey={tapPool} selected={sel === c.id} ghost={drag?.moved && drag.id === c.id} label={`${c.label} ${chipAmount(c)}. Press Enter to pick it up, then choose a slot.`} />
              </span>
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
  onHint,
}: {
  stage: EquationStage;
  scroller: React.RefObject<HTMLElement | null>;
  onMistake: () => void;
  onDone: () => void;
  onHint: (hint: string | null) => void;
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
      <div className="flex items-center gap-1.5" role="img" aria-label={`Puzzle ${i + 1} of ${stage.puzzles.length}`}>
        {stage.puzzles.map((p, k) => (
          <span key={p.id} className={`h-1.5 flex-1 rounded-full ${k < i || (k === i && solved) ? "bg-accent" : k === i ? "bg-frame/50" : "bg-panel-2"}`} />
        ))}
      </div>
      <PuzzleBoard
        key={stage.puzzles[i].id}
        puzzle={stage.puzzles[i]}
        scroller={scroller}
        onMistake={onMistake}
        onHint={onHint}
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
