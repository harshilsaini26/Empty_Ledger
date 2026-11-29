// One numbered list of worked steps, shared by the company walkthroughs and a star's Work it.
import type { PublicStep } from "@/lib/map/public";

export function StepList({ steps, start = 1 }: { steps: PublicStep[]; start?: number }) {
  return (
    <ol className="grid gap-2">
      {steps.map((s, i) => (
        <li key={`${i}-${s.label}`} className="rounded-2xl border border-line bg-panel-2/60 p-3">
          <div className="flex items-baseline justify-between gap-3">
            <div className="text-sm font-bold">
              <span className="mr-2 font-mono text-xs text-muted">{start + i}.</span>
              {s.label}
            </div>
            <div className="num shrink-0 font-mono text-sm font-extrabold text-gold">{s.result}</div>
          </div>
          <div className="mt-1 font-mono text-xs">{s.formula}</div>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {s.inputs.map(([k, v]) => (
              <span key={k} className="chip font-mono text-[11px]">
                {k} = {v}
              </span>
            ))}
          </div>
          {s.note && <p className="mt-2 text-xs text-muted">{s.note}</p>}
        </li>
      ))}
    </ol>
  );
}
