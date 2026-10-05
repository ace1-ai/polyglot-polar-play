import { useEffect, useState } from "react";
import type { LessonContent } from "@/lib/curriculum";

/** Progress marks for non-language curricula (math, music, gomoku) kept on this device. */
export function useDoneSet(storageKey: string) {
  const [done, setDone] = useState<string[]>([]);
  useEffect(() => {
    try {
      setDone(JSON.parse(localStorage.getItem(storageKey) ?? "[]"));
    } catch {
      /* ignore */
    }
  }, [storageKey]);
  const mark = (id: string) =>
    setDone((d) => {
      if (d.includes(id)) return d;
      const next = [...d, id];
      try {
        localStorage.setItem(storageKey, JSON.stringify(next));
      } catch {
        /* ignore */
      }
      return next;
    });
  return { done, mark };
}

export function LessonView({
  content,
  onFinish,
  conceptLabel = "핵심 개념",
}: {
  content: LessonContent;
  onFinish: (score: number, total: number) => void;
  conceptLabel?: string;
}) {
  const [stage, setStage] = useState<"learn" | "quiz" | "done">("learn");
  const [i, setI] = useState(0);
  const [pick, setPick] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const quiz = content.quiz;
  const q = quiz[i];

  if (stage === "learn") {
    return (
      <div>
        <h2 className="font-display text-2xl font-extrabold text-primary">{content.title}</h2>
        <p className="mt-1 text-sm font-bold text-muted-foreground">📖 {conceptLabel} {content.concepts.length}</p>
        <ol className="mt-4 space-y-3">
          {content.concepts.map((c, k) => (
            <li key={k} className="card-pop animate-pop-in p-4">
              <p className="font-display text-lg font-extrabold">{k + 1}. {c.title}</p>
              <p className="mt-1 whitespace-pre-line font-bold">{c.body}</p>
              {c.example && <p className="mt-2 rounded-xl bg-secondary px-3 py-2 text-sm font-bold">💡 {c.example}</p>}
            </li>
          ))}
        </ol>
        <button onClick={() => setStage("quiz")} className="btn-pop mt-5 w-full bg-primary px-5 py-4 text-lg text-primary-foreground">
          📝 퀴즈 시작 ({quiz.length}문제)
        </button>
      </div>
    );
  }

  if (stage === "done") {
    const pct = Math.round((score / quiz.length) * 100);
    return (
      <div className="card-pop p-8 text-center">
        <p className="text-5xl">{pct >= 90 ? "🏆" : pct >= 60 ? "🎉" : "💪"}</p>
        <p className="mt-2 font-display text-3xl font-extrabold">{score} / {quiz.length}</p>
        <p className="font-bold text-muted-foreground">정답률 {pct}%</p>
        <button
          onClick={() => { setStage("learn"); setI(0); setScore(0); setPick(null); }}
          className="btn-pop mt-5 border-2 border-border bg-card px-5 py-3"
        >
          🔁 다시 학습
        </button>
      </div>
    );
  }

  const answered = pick !== null;
  const next = () => {
    if (i + 1 >= quiz.length) {
      setStage("done");
      onFinish(score, quiz.length);
    } else {
      setI(i + 1);
      setPick(null);
    }
  };

  return (
    <div>
      <div className="h-3 overflow-hidden rounded-full bg-secondary">
        <div className="h-full rounded-full bg-primary transition-all" style={{ width: `${(i / quiz.length) * 100}%` }} />
      </div>
      <p className="mt-3 text-sm font-extrabold text-muted-foreground">Q{i + 1}/{quiz.length} · ⭐ {score}</p>
      <p className="mt-2 whitespace-pre-line font-display text-xl font-extrabold">{q!.q}</p>
      <div className="mt-4 grid gap-2">
        {q!.options.map((o, k) => {
          const isRight = k === q!.answer;
          const cls = !answered
            ? "border-border bg-card"
            : isRight
              ? "border-success bg-success/20"
              : k === pick
                ? "border-destructive bg-destructive/15"
                : "border-border bg-card opacity-60";
          return (
            <button
              key={k}
              disabled={answered}
              onClick={() => { setPick(k); if (isRight) setScore((s) => s + 1); }}
              className={`btn-pop border-2 px-4 py-3 text-left text-base ${cls}`}
            >
              {o}
            </button>
          );
        })}
      </div>
      {answered && (
        <div className="mt-4 card-pop p-4">
          <p className="font-extrabold">{pick === q!.answer ? "✅ 정답!" : "❌ 오답"}</p>
          <p className="mt-1 text-sm font-bold text-muted-foreground">{q!.explain}</p>
          <button onClick={next} className="btn-pop mt-3 w-full bg-primary px-5 py-3 text-primary-foreground">계속 ▶</button>
        </div>
      )}
    </div>
  );
}

export function Loading({ error }: { error?: string | null | undefined }) {
  if (error)
    return <p className="card-pop p-6 text-center font-bold">⚠️ {error === "busy" ? "요청이 많아요. 잠시 후 다시 시도해 주세요." : error === "credits" ? "AI 사용 크레딧이 부족해 새 레슨을 만들 수 없어요. 크레딧을 충전한 뒤 다시 시도해 주세요." : "불러오지 못했어요. 새로고침해 주세요."}</p>;
  return <p className="card-pop animate-pulse p-8 text-center font-extrabold">🐻‍❄️ 레슨을 준비하고 있어요... (처음엔 몇 초 걸려요)</p>;
}
