"use client";
import { useMemo, useState } from "react";
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Slider } from "@/components/research/Slider";
import { formatValue } from "@/lib/map/format";
import { compoundingSummary, FREQUENCIES, growthPath, SANDBOX_DEFAULTS } from "@/lib/map/sandbox";

const usd = (v: number) => formatValue(v, "usd");
const short = (v: number) => (v >= 1000 ? `$${Math.round(v / 1000)}k` : `$${Math.round(v)}`);

export function CompoundingSandbox() {
  const d = SANDBOX_DEFAULTS.compounding;
  const [amount, setAmount] = useState(d.amount);
  const [rate, setRate] = useState(d.rate);
  const [years, setYears] = useState(d.years);
  const [perYear, setPerYear] = useState(d.perYear);
  const data = useMemo(() => growthPath(amount, rate, years, perYear), [amount, rate, years, perYear]);
  const p = { amount, rate, years, perYear };

  return (
    <div className="grid gap-5">
      <div className="grid gap-4 sm:grid-cols-2">
        <Slider label="Amount" value={amount} min={100} max={10_000} step={100} onChange={setAmount} fmt={usd} />
        <Slider label="Yearly rate" value={rate} min={0} max={0.15} step={0.005} onChange={setRate} fmt={(v) => formatValue(v, "pct")} />
        <Slider label="Years" value={years} min={1} max={50} step={1} onChange={setYears} />
        <div>
          <p className="text-sm font-bold" id="freq-label">
            Interest added
          </p>
          <div className="mt-2 flex flex-wrap gap-2" role="group" aria-labelledby="freq-label">
            {FREQUENCIES.map((f) => (
              <button key={f.perYear} type="button" className={`btn ${perYear === f.perYear ? "btn-primary" : ""}`} aria-pressed={perYear === f.perYear} onClick={() => setPerYear(f.perYear)}>
                {f.label}
              </button>
            ))}
          </div>
        </div>
      </div>
      <p aria-live="polite" className="rounded-[6px] border-[1.5px] border-frame bg-panel px-4 py-3 text-sm" data-sandbox-summary>
        {compoundingSummary(p)}
      </p>
      <div className="h-56" aria-hidden="true">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
            <CartesianGrid stroke="var(--line)" vertical={false} />
            <XAxis dataKey="year" tick={{ fill: "var(--muted)", fontSize: 12 }} axisLine={false} tickLine={false} />
            <YAxis tickFormatter={short} tick={{ fill: "var(--muted)", fontSize: 12 }} axisLine={false} tickLine={false} width={48} />
            <Tooltip formatter={(v) => usd(Number(v))} labelFormatter={(y) => `Year ${y}`} contentStyle={{ background: "var(--panel)", border: "1px solid var(--line)", color: "var(--ink)" }} />
            <Area type="monotone" dataKey="value" name="Value" stroke="var(--accent)" fill="var(--accent-soft)" strokeWidth={2} isAnimationActive={false} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
