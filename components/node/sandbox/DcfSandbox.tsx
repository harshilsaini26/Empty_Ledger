"use client";
import { useState } from "react";
import { Slider } from "@/components/research/Slider";
import { formatValue } from "@/lib/map/format";
import { dcfGrid, dcfSummary, SANDBOX_DEFAULTS } from "@/lib/map/sandbox";

const pct = (v: number) => formatValue(v, "pct");

export function DcfSandbox() {
  const d = SANDBOX_DEFAULTS["dcf-sensitivity"];
  const [r, setR] = useState(d.r);
  const [g, setG] = useState(d.g);
  const grid = dcfGrid(d.fcf, r, g);

  return (
    <div className="grid gap-5">
      <div className="grid gap-4 sm:grid-cols-2">
        <Slider label="Discount rate" value={r} min={0.06} max={0.14} step={0.005} onChange={setR} fmt={pct} />
        <Slider label="Growth after year 3" value={g} min={0} max={0.05} step={0.005} onChange={setG} fmt={pct} />
      </div>
      <p aria-live="polite" className="rounded-[6px] border-[1.5px] border-frame bg-panel px-4 py-3 text-sm" data-sandbox-summary>
        {dcfSummary({ fcf: d.fcf, r, g })}
      </p>
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-right font-mono text-sm">
          <caption className="mb-2 text-left font-sans text-xs text-muted">Company value in $ millions. Rows are discount rates, columns are growth rates. — means the discount rate is at or below growth, so the model has no answer.</caption>
          <thead>
            <tr>
              <th scope="col" className="p-1.5 text-left font-sans text-xs text-muted">
                Rate \ Growth
              </th>
              {grid[0].map((c) => (
                <th key={c.g} scope="col" className="p-1.5 text-muted">
                  {pct(c.g)}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {grid.map((row, i) => (
              <tr key={row[0].r} className="border-t border-line">
                <th scope="row" className="p-1.5 text-left text-muted">
                  {pct(row[0].r)}
                </th>
                {row.map((c, j) => {
                  const here = i === 2 && j === 2;
                  return (
                    <td key={c.g} className={`p-1.5 ${here ? "bg-hi-soft font-extrabold text-gold" : ""}`} aria-current={here ? "true" : undefined}>
                      {c.value === null ? "—" : Math.round(c.value).toLocaleString("en-US")}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
