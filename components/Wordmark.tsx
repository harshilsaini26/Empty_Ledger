"use client";
// The footer's giant wordmark. Letters near the pointer lift and tilt, like
// keys being pressed from underneath; they settle back on the pop curve.
import { useRef } from "react";
import { APP_NAME } from "@/lib/brand";

export function Wordmark() {
  const ref = useRef<HTMLDivElement>(null);
  const letters = APP_NAME.split("");
  const move = (e: React.PointerEvent) => {
    const el = ref.current;
    if (!el) return;
    el.querySelectorAll<HTMLSpanElement>("[data-l]").forEach((s) => {
      const r = s.getBoundingClientRect();
      const d = Math.abs(e.clientX - (r.left + r.width / 2));
      const k = Math.max(0, 1 - d / 140);
      s.style.setProperty("--lift", `${(-k * 0.16).toFixed(3)}em`);
      s.style.setProperty("--tilt", `${(((e.clientX - (r.left + r.width / 2)) / 140) * -8 * k).toFixed(2)}deg`);
    });
  };
  const leave = () => {
    ref.current?.querySelectorAll<HTMLSpanElement>("[data-l]").forEach((s) => {
      s.style.setProperty("--lift", "0em");
      s.style.setProperty("--tilt", "0deg");
    });
  };
  return (
    <div ref={ref} onPointerMove={move} onPointerLeave={leave} className="wordmark select-none" aria-hidden>
      {letters.map((c, i) =>
        c === " " ? (
          <span key={i} className="inline-block w-[0.22em]" />
        ) : (
          <span key={i} data-l className="wordmark-l">
            {c}
          </span>
        ),
      )}
    </div>
  );
}
