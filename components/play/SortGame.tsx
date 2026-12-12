"use client";
// Sort the chips into buckets. Every drop is checked straight away: a right one
// locks in its bucket with a green tick, a wrong one is refused and slides back
// to the tray. Buckets with a 10-K total show their running sum, and the balance
// sheet adds a beam comparing the two sides.
import { useEffect, useMemo, useState } from "react";
import { chipAmount, close, fmtNum } from "@/lib/play/build";
import type { SortStage } from "@/lib/play/types";
import { Chip, Floating, LockedChip, useDragDrop } from "./DragKit";

export function SortGame({
  stage,
  scroller,
  onMistake,
  onDone,
  onHint,
}: {
  stage: SortStage;
  scroller: React.RefObject<HTMLElement | null>;
  onMistake: () => void;
  onDone: () => void;
  onHint: (hint: string | null) => void;
}) {
  const [place, setPlace] = useState<Record<string, string | null>>(() => Object.fromEntries(stage.chips.map((c) => [c.id, null])));
  const [sel, setSel] = useState<string | null>(null);
  const [msg, setMsg] = useState<{ text: string; good: boolean } | null>(null);
  const [bounce, setBounce] = useState<{ id: string; n: number } | null>(null);
  const [landed, setLanded] = useState<string | null>(null);
  const byId = useMemo(() => Object.fromEntries(stage.chips.map((c) => [c.id, c])), [stage]);
  const bucketOf = useMemo(() => Object.fromEntries(stage.buckets.map((b) => [b.id, b])), [stage]);

  const tray = stage.chips.filter((c) => !place[c.id]);
  const solved = tray.length === 0;

  // The hint follows the chip in hand, or else the next chip in the tray.
  const hintChip = (sel && byId[sel]) || tray[0];
  useEffect(() => {
    onHint(solved || !hintChip?.hint ? null : `${hintChip.label}: ${hintChip.hint}`);
  }, [hintChip?.id, solved]); // eslint-disable-line react-hooks/exhaustive-deps

  const put = (id: string, zone: string) => {
    setSel(null);
    const chip = byId[id];
    const bucket = bucketOf[zone];
    if (!chip || !bucket || place[id]) return;
    if (chip.answer !== zone) {
      setBounce({ id, n: (bounce?.n ?? 0) + 1 });
      setMsg({ text: `✕ ${chip.label} doesn't go in ${bucket.label}.${bucket.hint ? ` That section is for: ${bucket.hint.toLowerCase()}` : ""}`, good: false });
      onMistake();
      return;
    }
    const next = { ...place, [id]: zone };
    setPlace(next);
    setLanded(id);
    setMsg({ text: `✓ ${chip.why ?? "Right."}`, good: true });
    if (stage.chips.every((c) => next[c.id])) onDone();
  };

  const { drag, grab } = useDragDrop({
    scroller,
    onDrop: put,
    onTap: (id) => {
      if (!place[id]) setSel((s) => (s === id ? null : id));
    },
  });

  const tapZone = (zone: string) => {
    if (sel) put(sel, zone);
  };

  const sum = (b: string) => stage.chips.filter((c) => place[c.id] === b).reduce((a, c) => a + (c.num ?? 0), 0);
  const left = stage.buckets.filter((b) => b.side === "left");
  const right = stage.buckets.filter((b) => b.side === "right");
  const L = left.reduce((a, b) => a + sum(b.id), 0);
  const R = right.reduce((a, b) => a + sum(b.id), 0);
  const scale = Math.max(...stage.buckets.map((b) => Math.abs(b.target ?? 0)), 1);
  const tilt = stage.balance ? Math.max(-9, Math.min(9, ((R - L) / scale) * 12)) : 0;
  const twoCol = !!stage.balance && left.length > 0 && right.length > 0;
  const draggingChip = drag?.moved ? byId[drag.id] : undefined;
  const armed = drag?.moved || !!sel;

  const bucket = (b: (typeof stage.buckets)[number]) => {
    const s = sum(b.id);
    const full = stage.chips.filter((c) => c.answer === b.id).every((c) => place[c.id] === b.id);
    const inside = stage.chips.filter((c) => place[c.id] === b.id);
    return (
      <div
        key={b.id}
        data-drop={b.id}
        onClick={() => tapZone(b.id)}
        onKeyDown={(e) => {
          if (sel && (e.key === "Enter" || e.key === " ")) {
            e.preventDefault();
            tapZone(b.id);
          }
        }}
        tabIndex={sel ? 0 : -1}
        role={sel ? "button" : "group"}
        aria-label={sel ? `Place ${byId[sel]?.label} in ${b.label}` : b.label}
        className={`pg-bucket ${armed ? "is-armed" : ""} ${drag?.over === b.id ? "is-over" : ""} ${sel ? "is-pickable" : ""} ${full ? "is-hit" : ""}`}
      >
        <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
          <h4 className="text-sm font-bold">
            {b.label} {full && <span className="text-good">✓<span className="sr-only"> complete</span></span>}
          </h4>
          {b.target !== undefined && (
            <span className={`num font-mono text-xs ${full ? "font-bold text-good" : "text-muted"}`}>
              {fmtNum(s)} / {fmtNum(b.target)}
            </span>
          )}
        </div>
        {b.hint && <p className="text-xs leading-snug text-muted">{b.hint}</p>}
        <div className="mt-2 flex min-h-11 flex-wrap content-start gap-2">
          {inside.map((c) => (
            <LockedChip key={c.id} chip={c} landed={landed === c.id} where={b.label} />
          ))}
          {!inside.length && <span className="self-center text-xs text-muted">Drop here</span>}
        </div>
      </div>
    );
  };

  return (
    <div className="grid gap-4">
      {stage.balance && (
        <div className="card flex flex-col items-center gap-1 px-4 pt-3 pb-4">
          <div className="flex w-full max-w-md items-end justify-between text-xs font-bold">
            <span>{stage.balance.left}<br /><span className="num font-mono text-sm">{fmtNum(L)}</span></span>
            <span className={`num rounded-full px-2 py-0.5 font-mono ${solved ? "bg-accent-soft text-good" : "bg-panel-2 text-muted"}`}>
              {solved && close(L, R, 0.001) ? "Balanced ✓" : L === 0 && R === 0 ? "Empty" : `Off by ${fmtNum(Math.abs(L - R))}`}
            </span>
            <span className="text-right">{stage.balance.right}<br /><span className="num font-mono text-sm">{fmtNum(R)}</span></span>
          </div>
          <div className="relative mt-2 h-6 w-full max-w-md" aria-hidden>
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

      <p role="status" className={msg ? `rounded-md border-l-4 px-3 py-2 text-sm ${msg.good ? "border-good bg-accent-soft" : "border-bad bg-bad-soft"}` : "sr-only"}>
        {msg?.text ?? ""}
      </p>

      {solved ? (
        <p className="rounded-md border-l-4 border-good bg-accent-soft px-3 py-2 text-sm font-semibold">✓ {stage.done}</p>
      ) : (
        <div className="pg-tray" data-tray>
          <p className="mb-2 text-xs text-muted">
            {tray.length} to place. {sel ? `Now tap the section for ${byId[sel]?.label}.` : "Drag one onto a section, or tap it and then tap the section."}
          </p>
          <div className="flex flex-wrap gap-2">
            {tray.map((c) => (
              <span key={bounce?.id === c.id ? `${c.id}-${bounce.n}` : c.id} className={bounce?.id === c.id ? "shake inline-flex" : "inline-flex"}>
                <Chip
                  chip={c}
                  grab={grab}
                  onKey={(id) => setSel((s) => (s === id ? null : id))}
                  selected={sel === c.id}
                  ghost={drag?.moved && drag.id === c.id}
                  label={`${c.label} ${chipAmount(c)}. Press Enter to pick it up, then choose a section.`}
                />
              </span>
            ))}
          </div>
        </div>
      )}
      <Floating drag={drag} chip={draggingChip} />
    </div>
  );
}
