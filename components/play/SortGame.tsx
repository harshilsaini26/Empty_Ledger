"use client";
// Sort the chips into buckets. Two flavours:
//  - instant: a wrong drop bounces back with the reason (Quality, 3-statement, Variance).
//  - free: chips land anywhere; each bucket shows its running total against the
//    10-K total, and a balance beam compares the two sides (the balance sheet).
import { useMemo, useState } from "react";
import { chipAmount, close, fmtNum } from "@/lib/play/build";
import type { SortStage } from "@/lib/play/types";
import { Chip, Floating, useDragDrop } from "./DragKit";

export function SortGame({
  stage,
  scroller,
  onMistake,
  onDone,
}: {
  stage: SortStage;
  scroller: React.RefObject<HTMLElement | null>;
  onMistake: () => void;
  onDone: () => void;
}) {
  const [place, setPlace] = useState<Record<string, string | null>>(() => Object.fromEntries(stage.chips.map((c) => [c.id, null])));
  const [sel, setSel] = useState<string | null>(null);
  const [msg, setMsg] = useState<{ text: string; good: boolean } | null>(null);
  const [bounce, setBounce] = useState<{ id: string; n: number } | null>(null);
  const [landed, setLanded] = useState<string | null>(null);
  const [reveal, setReveal] = useState(false);
  const [finished, setFinished] = useState(false);
  const byId = useMemo(() => Object.fromEntries(stage.chips.map((c) => [c.id, c])), [stage]);
  const bucketName = Object.fromEntries(stage.buckets.map((b) => [b.id, b.label]));

  const sum = (b: string) => stage.chips.filter((c) => place[c.id] === b).reduce((a, c) => a + (c.num ?? 0), 0);
  const allPlaced = stage.chips.every((c) => place[c.id]);
  const wrong = stage.chips.filter((c) => place[c.id] && place[c.id] !== c.answer);
  const solved = allPlaced && wrong.length === 0;

  const put = (id: string, zone: string) => {
    setSel(null);
    const chip = byId[id];
    if (!chip) return;
    if (zone === "tray") {
      if (!stage.instant) setPlace((p) => ({ ...p, [id]: null }));
      return;
    }
    if (!(zone in bucketName) || place[id] === zone) return;
    if (stage.instant && chip.answer !== zone) {
      setBounce({ id, n: (bounce?.n ?? 0) + 1 });
      setMsg({ text: `Not ${bucketName[zone]}. ${chip.why ?? ""}`, good: false });
      onMistake();
      return;
    }
    const next = { ...place, [id]: zone };
    setPlace(next);
    setLanded(id);
    if (stage.instant) setMsg({ text: chip.why ?? "Right.", good: true });
    else setMsg(null);
    if (stage.chips.every((c) => next[c.id] === c.answer) && !finished) {
      setFinished(true);
      onDone();
    }
  };

  const { drag, grab } = useDragDrop({
    scroller,
    onDrop: put,
    onTap: (id) => {
      if (place[id] && !stage.instant) put(id, "tray");
      else if (!place[id]) setSel((s) => (s === id ? null : id));
    },
  });

  const tapZone = (zone: string) => {
    if (sel) put(sel, zone);
  };

  const checkMe = () => {
    setReveal(true);
    onMistake();
    setMsg({ text: `${wrong.length} line${wrong.length === 1 ? " is" : "s are"} in the wrong section. They are marked in red: tap one to send it back.`, good: false });
  };

  const left = stage.buckets.filter((b) => b.side === "left");
  const right = stage.buckets.filter((b) => b.side === "right");
  const L = left.reduce((a, b) => a + sum(b.id), 0);
  const R = right.reduce((a, b) => a + sum(b.id), 0);
  const scale = Math.max(...stage.buckets.map((b) => Math.abs(b.target ?? 0)), 1);
  const tilt = stage.balance ? Math.max(-9, Math.min(9, ((R - L) / scale) * 12)) : 0;
  const twoCol = !!stage.balance && left.length > 0 && right.length > 0;
  const tray = stage.chips.filter((c) => !place[c.id]);
  const draggingChip = drag?.moved ? byId[drag.id] : undefined;

  const zoneCls = (id: string) => `${drag?.moved ? "is-armed" : ""} ${drag?.over === id ? "is-over" : ""} ${sel ? "is-armed is-pickable" : ""}`;

  const bucket = (b: (typeof stage.buckets)[number]) => {
    const s = sum(b.id);
    const hit = b.target !== undefined && close(s, b.target, 0.0005) && stage.chips.filter((c) => c.answer === b.id).every((c) => place[c.id] === b.id);
    const inside = stage.chips.filter((c) => place[c.id] === b.id);
    return (
      <div
        key={b.id}
        data-drop={b.id}
        onClick={() => tapZone(b.id)}
        className={`pg-bucket ${zoneCls(b.id)} ${hit ? "is-hit" : ""}`}
        onKeyDown={(e) => {
          if (sel && (e.key === "Enter" || e.key === " ")) {
            e.preventDefault();
            tapZone(b.id);
          }
        }}
        tabIndex={sel ? 0 : -1}
        role={sel ? "button" : undefined}
        aria-label={sel ? `Place in ${b.label}` : undefined}
      >
        <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
          <h4 className="text-sm font-bold">{b.label}</h4>
          {b.target !== undefined && (
            <span className={`num font-mono text-xs ${hit ? "font-bold text-good" : "text-muted"}`}>
              {stage.instant ? fmtNum(s) : `${fmtNum(s)} / ${fmtNum(b.target)}`} {hit && "✓"}
            </span>
          )}
        </div>
        {b.hint && <p className="text-[11px] leading-snug text-muted">{b.hint}</p>}
        <div className="mt-2 flex min-h-11 flex-wrap content-start gap-1.5">
          {inside.map((c) => (
            <Chip
              key={c.id}
              chip={c}
              grab={grab}
              onKey={(id) => put(id, "tray")}
              ghost={drag?.moved && drag.id === c.id}
              tone={reveal && c.answer !== b.id ? "is-wrong" : "is-placed"}
              extra={`${landed === c.id ? "bs-landed" : ""}`}
              label={`${c.label} ${chipAmount(c)}, in ${b.label}.${stage.instant ? "" : " Press Enter to take it out."}`}
            />
          ))}
          {!inside.length && <span className="self-center text-xs text-muted/80">Drop here</span>}
        </div>
      </div>
    );
  };

  return (
    <div className="grid gap-4">
      {stage.balance && (
        <div className="card flex flex-col items-center gap-1 px-4 pt-3 pb-4" aria-live="polite">
          <div className="flex w-full max-w-md items-end justify-between text-xs font-bold">
            <span>{stage.balance.left}<br /><span className="num font-mono text-sm">{fmtNum(L)}</span></span>
            <span className={`num rounded-full px-2 py-0.5 font-mono ${solved ? "bg-accent-soft text-good" : "bg-panel-2 text-muted"}`}>
              {solved ? "Balanced ✓" : L === 0 && R === 0 ? "Empty" : `Off by ${fmtNum(Math.abs(L - R))}`}
            </span>
            <span className="text-right">{stage.balance.right}<br /><span className="num font-mono text-sm">{fmtNum(R)}</span></span>
          </div>
          <div className="relative mt-2 h-6 w-full max-w-md">
            <div className="absolute inset-x-0 top-2 h-1.5 rounded-full bg-frame" style={{ transform: `rotate(${tilt}deg)`, transition: "transform 520ms var(--ease-pop)" }} />
            <div className="absolute top-3 left-1/2 h-0 w-0 -translate-x-1/2 border-x-[10px] border-b-[14px] border-x-transparent border-b-frame" />
          </div>
        </div>
      )}

      <div className={twoCol ? "grid gap-4 md:grid-cols-2" : `grid gap-3 ${stage.buckets.length === 3 ? "md:grid-cols-3" : "sm:grid-cols-2"}`}>
        {twoCol ? (
          <>
            <div className="grid content-start gap-3">{left.map(bucket)}</div>
            <div className="grid content-start gap-3">{right.map(bucket)}</div>
          </>
        ) : (
          stage.buckets.map(bucket)
        )}
      </div>

      {msg && (
        <p aria-live="polite" className={`rounded-md border-l-4 px-3 py-2 text-sm ${msg.good ? "border-good bg-accent-soft" : "border-bad bg-bad-soft"}`}>
          {msg.text}
        </p>
      )}

      {!solved && (
        <div data-drop="tray" className={`pg-tray ${drag?.moved && drag.over === "tray" ? "is-over" : ""}`}>
          <div className="mb-1.5 flex items-center justify-between gap-2 text-xs text-muted">
            <span>
              {tray.length ? `${tray.length} to place. Drag one, or tap it and then tap a section.` : "All placed."}
            </span>
            {allPlaced && !stage.instant && !reveal && (
              <button className="btn btn-sm btn-ghost" onClick={checkMe}>Which are wrong?</button>
            )}
          </div>
          <div className="flex flex-wrap gap-1.5">
            {tray.map((c) => (
              <span key={bounce?.id === c.id ? `${c.id}-${bounce.n}` : c.id} className={bounce?.id === c.id ? "shake inline-flex" : "inline-flex"}>
                <Chip
                  chip={c}
                  grab={grab}
                  onKey={(id) => setSel((s) => (s === id ? null : id))}
                  selected={sel === c.id}
                  ghost={drag?.moved && drag.id === c.id}
                  label={`${c.label} ${chipAmount(c)}. Not placed. Press Enter to pick it up, then choose a section.`}
                />
              </span>
            ))}
          </div>
        </div>
      )}
      {solved && <p className="rounded-md border-l-4 border-good bg-accent-soft px-3 py-2 text-sm font-semibold">{stage.done}</p>}
      <Floating drag={drag} chip={draggingChip} />
    </div>
  );
}
