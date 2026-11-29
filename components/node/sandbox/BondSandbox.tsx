"use client";
import { useMemo, useState } from "react";
import { CartesianGrid, Line, LineChart, ReferenceDot, ReferenceLine, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Slider } from "@/components/research/Slider";
import { formatValue } from "@/lib/map/format";
import { bondPrice, bondSummary, priceYieldCurve, SANDBOX_DEFAULTS, YIELD_RANGE } from "@/lib/map/sandbox";

const pct = (v: number) => formatValue(v, "pct");
const usd = (v: number) => formatValue(v, "usd");

/** Round-number ticks that include the $1,000 face value, so the dashed line sits on a label. */
function priceTicks(prices: number[]): number[] {
  const lo = Math.min(...prices);
  const hi = Math.max(...prices);
  const step = [50, 100, 200, 250, 500, 1000].find((s) => (hi - lo) / s <= 5) ?? 1000;
  const start = Math.floor(lo / step) * step;
  const end = Math.ceil(hi / step) * step;
  return Array.from({ length: Math.round((end - start) / step) + 1 }, (_, i) => start + i * step);
}

export function BondSandbox() {
  const d = SANDBOX_DEFAULTS["bond-price-yield"];
  const [couponRate, setCoupon] = useState(d.couponRate);
  const [years, setYears] = useState(d.years);
  const [yld, setYld] = useState(d.yld);
  const data = useMemo(() => priceYieldCurve(d.face, couponRate, years), [d.face, couponRate, years]);
  const price = bondPrice(d.face, couponRate, years, yld);
  const ticks = useMemo(() => priceTicks(data.map((p) => p.price)), [data]);

  return (
    <div className="grid gap-5">
      <div className="grid gap-4 sm:grid-cols-2">
        <Slider label="Coupon" value={couponRate} min={0} max={0.1} step={0.005} onChange={setCoupon} fmt={pct} />
        <Slider label="Years to maturity" value={years} min={1} max={30} step={1} onChange={setYears} />
        <Slider label="Yield buyers want" value={yld} min={YIELD_RANGE.min} max={YIELD_RANGE.max} step={YIELD_RANGE.step} onChange={setYld} fmt={pct} />
        <div className="self-end rounded-2xl bg-panel-2/60 px-4 py-3 text-sm">
          Price: <b className="num font-mono">{usd(price)}</b>
        </div>
      </div>
      <p aria-live="polite" className="rounded-[6px] border-[1.5px] border-frame bg-panel px-4 py-3 text-sm" data-sandbox-summary>
        {bondSummary({ face: d.face, couponRate, years, yld })}
      </p>
      <div className="h-56" aria-hidden="true">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 8, right: 12, left: 0, bottom: 0 }}>
            <CartesianGrid stroke="var(--line)" vertical={false} />
            <XAxis dataKey="yld" type="number" domain={[YIELD_RANGE.min, YIELD_RANGE.max]} tickFormatter={(v) => `${Math.round(v * 100)}%`} tick={{ fill: "var(--muted)", fontSize: 12 }} axisLine={false} tickLine={false} />
            <YAxis ticks={ticks} domain={[ticks[0], ticks[ticks.length - 1]]} tickFormatter={(v) => `$${Number(v).toLocaleString("en-US")}`} tick={{ fill: "var(--muted)", fontSize: 12 }} axisLine={false} tickLine={false} width={56} />
            <Tooltip formatter={(v) => usd(Number(v))} labelFormatter={(y) => `Yield ${pct(Number(y))}`} contentStyle={{ background: "var(--panel)", border: "1px solid var(--line)", color: "var(--ink)" }} />
            <ReferenceLine y={d.face} stroke="var(--muted)" strokeDasharray="4 4" />
            <Line type="monotone" dataKey="price" name="Price" stroke="var(--accent)" strokeWidth={2} dot={false} isAnimationActive={false} />
            <ReferenceDot x={yld} y={price} r={6} fill="var(--hi)" stroke="var(--ink)" />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
