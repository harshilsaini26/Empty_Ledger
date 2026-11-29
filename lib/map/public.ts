// What a star looks like to the browser: no hidden tags, no functions.
import { activity } from "./activities";
import { formatValue, inputUnit } from "./format";
import { sourceById } from "./sources";
import type { QuizItem } from "@/components/QuizCard";
import type { MapNode, ProveQ, RegionId, SandboxId } from "./types";

export interface PublicStep {
  label: string;
  formula: string;
  inputs: [string, string][];
  result: string;
  note?: string;
}

export interface PublicNode {
  id: string;
  region: RegionId;
  title: string;
  competency: string;
  summary: string;
  minutes: number;
  easierAfter: { id: string; title: string }[];
  get: MapNode["get"];
  work: { intro: string; steps: PublicStep[]; drills: string[]; explore?: MapNode["work"]["explore"]; sandbox?: SandboxId };
  prove: MapNode["prove"];
  activities: { label: string; href: string; kind: string; blurb: string }[];
  furtherReading?: { title: string; url: string };
  sources: { title: string; url: string }[];
}

export function toPublic(n: MapNode, titleOf: (id: string) => string | undefined): PublicNode {
  const steps: PublicStep[] = n.work.steps.map((s) => {
    const step: PublicStep = {
      label: s.label,
      formula: s.formula,
      inputs: Object.entries(s.inputs).map(([k, v]): [string, string] => [k, formatValue(v, inputUnit(k, s.unit))]),
      result: formatValue(s.result, s.unit),
    };
    if (s.note) step.note = s.note;
    return step;
  });
  const easierAfter = n.easierAfter.flatMap((id) => {
    const title = titleOf(id);
    return title ? [{ id, title }] : [];
  });
  const activities = n.activities.flatMap((id) => {
    const a = activity(id);
    return a ? [{ label: a.label, href: a.href, kind: a.kind, blurb: a.blurb }] : [];
  });
  const sources = n.sources.flatMap((r) => {
    const s = sourceById(r.id);
    return s ? [{ title: s.title, url: s.url }] : [];
  });
  const work: PublicNode["work"] = { intro: n.work.intro, steps, drills: [...n.work.drills] };
  if (n.work.explore) work.explore = n.work.explore;
  if (n.work.sandbox) work.sandbox = n.work.sandbox;
  const out: PublicNode = {
    id: n.id,
    region: n.region,
    title: n.title,
    competency: n.competency,
    summary: n.summary,
    minutes: n.minutes,
    easierAfter,
    get: n.get,
    work,
    prove: n.prove,
    activities,
    sources,
  };
  if (n.furtherReading) out.furtherReading = n.furtherReading;
  return out;
}

export function toQuizItem(q: ProveQ): QuizItem {
  return {
    prompt: q.stem,
    choices: q.options.map((o) => o.text),
    answer: q.answer,
    whys: q.options.map((o) => o.why),
    explain: q.options[q.answer].why,
  };
}
