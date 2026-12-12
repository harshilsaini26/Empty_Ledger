"use client";
import { useEffect, useMemo, useState } from "react";
import type { CompanyRecord, RatioMeta } from "@/lib/engine/types";
import type { PeerView } from "@/lib/peers";
import { useProgress } from "@/lib/game/progress";
import { Overview } from "./Overview";
import { StatementsTab } from "./Statements";
import { RatiosTab } from "./Ratios";
import { DuPontTab } from "./DuPont";
import { QualityTab } from "./Quality";
import { ForecastTab } from "./Forecast";
import { DcfTab, ModelTab, VarianceTab } from "./Walkthroughs";
import { Segmented } from "../fx";
import { PlayButton } from "../play/PlayButton";

export interface ReportProps {
  rec: CompanyRecord;
  catalog: RatioMeta[];
  peer: PeerView | null;
}

const TABS = [
  { id: "overview", label: "Overview" },
  { id: "statements", label: "Statements" },
  { id: "ratios", label: "Ratios" },
  { id: "dupont", label: "DuPont" },
  { id: "quality", label: "Quality & risk" },
  { id: "forecast", label: "Forecast" },
  { id: "dcf", label: "DCF" },
  { id: "model", label: "3-statement model" },
  { id: "variance", label: "Variance" },
] as const;
type TabId = (typeof TABS)[number]["id"];

export function CompanyReport(props: ReportProps) {
  const { rec } = props;
  const [tab, setTab] = useState<TabId>("overview");
  const { view } = useProgress();
  const meta = useMemo(() => Object.fromEntries(props.catalog.map((c) => [c.id, c])), [props.catalog]);

  useEffect(() => {
    const t = new URLSearchParams(window.location.search).get("tab");
    if (t && TABS.some((x) => x.id === t)) setTab(t as TabId);
    if (!rec.uploaded) view(rec.ticker);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [rec.ticker]);

  const select = (t: TabId) => {
    setTab(t);
    if (!rec.uploaded) {
      const u = new URL(window.location.href);
      u.searchParams.set("tab", t);
      window.history.replaceState(null, "", u);
    }
  };

  const y0 = rec.fiscal_years[0];
  const y1 = rec.fiscal_years[rec.fiscal_years.length - 1];

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            {!rec.uploaded && <span className="chip border border-ink/15 bg-panel font-mono text-ink">{rec.ticker}</span>}
            <span className="chip">{rec.sector}</span>
            {rec.practice && <span className="chip bg-gold-soft text-gold">Fictional training company</span>}
            {rec.uploaded && <span className="chip bg-accent-soft text-accent">Your upload</span>}
            {rec.template !== "standard" && <span className="chip">{rec.template === "bank" ? "Bank layout" : "Insurer layout"}</span>}
          </div>
          <h1 className="mt-2 text-4xl font-extrabold tracking-tight">{rec.name}</h1>
          <p className="mt-1 text-sm text-muted">
            FY{y0} to FY{y1} · {rec.source}
          </p>
          {rec.blurb && <p className="mt-2 max-w-2xl text-sm">{rec.blurb}</p>}
        </div>
      </div>

      <div className="mb-6 flex flex-wrap items-center gap-3">
        <Segmented items={TABS} value={tab} onChange={select} label="Report sections" />
        <PlayButton key={tab} rec={rec} tab={tab} catalog={props.catalog} />
      </div>

      {tab === "overview" && <Overview {...props} meta={meta} />}
      {tab === "statements" && <StatementsTab {...props} />}
      {tab === "ratios" && <RatiosTab {...props} meta={meta} />}
      {tab === "dupont" && <DuPontTab {...props} />}
      {tab === "quality" && <QualityTab {...props} />}
      {tab === "forecast" && <ForecastTab {...props} />}
      {tab === "dcf" && <DcfTab key={`${rec.name}-${y1}`} {...props} />}
      {tab === "model" && <ModelTab {...props} />}
      {tab === "variance" && <VarianceTab {...props} />}
    </div>
  );
}
