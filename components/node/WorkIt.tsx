"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { QuizCard, type QuizItem } from "@/components/QuizCard";
import { StepList } from "@/components/walkthrough/StepList";
import { Sandbox } from "@/components/node/sandbox/Sandbox";
import type { BankCompany } from "@/lib/game/bank";
import { useProgress } from "@/lib/game/progress";
import { DRILLS, drillQuestion, pick, rng } from "@/lib/game/questions";
import type { PublicNode } from "@/lib/map/public";

/** One question per drill: real companies first, training companies if none fit. */
function buildDrills(drills: string[], bank: BankCompany[]): QuizItem[] {
  const r = rng();
  const real = bank.filter((c) => !c.practice);
  const pool = real.length ? real : bank;
  const out: QuizItem[] = [];
  for (const id of drills) {
    const d = DRILLS.find((x) => x.id === id);
    if (!d) continue;
    for (let i = 0; i < 30; i++) {
      const q = drillQuestion(r, pick(r, pool), d) ?? drillQuestion(r, pick(r, bank), d);
      if (q) {
        out.push(q);
        break;
      }
    }
  }
  return out;
}

export function WorkIt({ id, work, bank }: { id: string; work: PublicNode["work"]; bank: BankCompany[] }) {
  const { answer, markStar } = useProgress();
  const [quiz, setQuiz] = useState<QuizItem[]>([]);
  const [done, setDone] = useState<Record<number, boolean>>({});
  const [finished, setFinished] = useState(false);

  useEffect(() => setQuiz(buildDrills(work.drills, bank)), [work.drills, bank]);

  const finish = () => {
    if (finished) return;
    setFinished(true);
    markStar(id, "practised");
  };

  return (
    <div>
      <p className="text-[1.05rem] leading-relaxed">{work.intro}</p>
      <div className="mt-5">
        <StepList steps={work.steps} />
      </div>

      {work.sandbox && (
        <div className="mt-10">
          <Sandbox id={work.sandbox} />
        </div>
      )}

      <section className="mt-10">
        <h2 className="text-3xl">Try it on real companies</h2>
        {quiz.length > 0 ? (
          <>
            <p className="mt-2 text-sm text-muted">Each question uses a company&apos;s reported numbers. Answer them all to mark this star worked through.</p>
            <div className="mt-5 grid gap-6">
              {quiz.map((q, i) => (
                <QuizCard
                  key={`${i}-${q.prompt}`}
                  item={q}
                  xp={10}
                  onDone={(ok) => {
                    answer(ok, 10);
                    const next = { ...done, [i]: true };
                    setDone(next);
                    if (quiz.every((_, k) => next[k])) finish();
                  }}
                />
              ))}
            </div>
          </>
        ) : (
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-muted">No company drills for this star yet. Worked through the steps above?</p>
            <button className="btn btn-primary" onClick={finish} disabled={finished}>
              {finished ? "Marked as worked through" : "Done"}
            </button>
          </div>
        )}
        {finished && quiz.length > 0 && (
          <p className="pop mt-5 text-sm font-bold text-good" role="status">
            Worked through. Ready to prove it?{" "}
            <Link href={`/learn/${id}/prove`} className="underline">
              Prove it →
            </Link>
          </p>
        )}
      </section>

      {work.explore && (
        <p className="mt-8 rounded-[6px] border-[1.5px] border-frame bg-panel px-4 py-3 text-sm">
          <b>Explore:</b> {work.explore.prompt}{" "}
          <Link className="font-extrabold text-accent" href={`/company/${work.explore.ticker}?tab=${work.explore.tab}`}>
            Open →
          </Link>
        </p>
      )}
    </div>
  );
}
