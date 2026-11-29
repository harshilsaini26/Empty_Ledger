"use client";
import Link from "next/link";
import { useMemo, useState } from "react";
import { Confetti, CountUp, Stamp } from "@/components/fx";
import { QuizCard } from "@/components/QuizCard";
import { track } from "@/lib/analytics";
import { useProgress } from "@/lib/game/progress";
import { PROVEN_MARK } from "@/lib/map/progress-model";
import { toQuizItem } from "@/lib/map/public";
import type { ProveQ } from "@/lib/map/types";

export function ProveIt({ id, prove }: { id: string; prove: ProveQ[] }) {
  const { answer, markStar } = useProgress();
  const items = useMemo(() => prove.map(toQuizItem), [prove]);
  const [round, setRound] = useState(0);
  const [qi, setQi] = useState(0);
  const [right, setRight] = useState(0);
  const [result, setResult] = useState<{ score: number; first: boolean } | null>(null);

  const finish = (finalRight: number) => {
    const score = finalRight / items.length;
    let first = false;
    if (score >= PROVEN_MARK) first = markStar(id, "proven", score).firstProven;
    if (first) track("proven");
    setResult({ score, first });
  };

  const retry = () => {
    setRound((r) => r + 1);
    setQi(0);
    setRight(0);
    setResult(null);
  };

  if (result) {
    const pass = result.score >= PROVEN_MARK;
    return (
      <div className="card pop relative overflow-visible p-8 text-center">
        <Confetti fire={pass && result.first ? 1 : 0} count={36} />
        {pass && (
          <div className="relative mx-auto h-24 w-64">
            <Stamp large className="top-2 left-1/2 -translate-x-1/2" sub="star lit">
              Proven
            </Stamp>
          </div>
        )}
        <h2 className="mt-4 font-display text-6xl">
          <CountUp value={Math.round(result.score * 100)} duration={900} />%
        </h2>
        <p className="mt-2 text-muted">
          {pass
            ? `${right} of ${items.length} right. This star is proven.`
            : `Not yet: ${right} of ${items.length}. Read the whys and try again whenever you like.`}
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <button className="btn btn-ghost" onClick={retry}>
            Retry
          </button>
          <Link className="btn btn-ghost" href={`/learn/${id}`}>
            Back to Get it
          </Link>
          <Link className="btn btn-primary" href="/learn">
            Back to the map →
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div key={round}>
      <div className="mb-3 flex items-center justify-between text-sm">
        <span className="font-mono font-bold text-muted">
          Q{qi + 1}/{items.length}
        </span>
        <span className="chip">
          <span className="num">{right}</span> right
        </span>
      </div>
      <QuizCard
        key={`${round}-${qi}`}
        item={items[qi]}
        xp={10}
        onDone={(ok) => {
          answer(ok, 10);
          if (ok) setRight((r) => r + 1);
        }}
        nextLabel={qi + 1 < items.length ? "Next question" : "See how you did"}
        onNext={() => (qi + 1 < items.length ? setQi(qi + 1) : finish(right))}
      />
    </div>
  );
}
