import { useApp } from "@/lib/app-state";
import { curriculumText } from "@/lib/i18n-curriculum";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { MATH_GRADES } from "@/lib/curriculum";
import { useDoneSet } from "@/components/LessonView";

export const Route = createFileRoute("/math/")({
  head: () => ({
    meta: [
      { title: "수학 커리큘럼 중1~고3 — 폴라링고" },
      { name: "description", content: "중1부터 고3까지 모든 수학 단원의 핵심 개념과 문제를 단계별로 풀어보세요." },
      { property: "og:title", content: "수학 커리큘럼 — 폴라링고" },
      { property: "og:description", content: "중1~고3 전 단원 개념과 문제." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: MathHub,
});

function MathHub() {
  const { data } = useApp();
  const c = (key: string, vars: Record<string, string | number> = {}) => curriculumText(data.ui, key, vars);
  const [grade, setGrade] = useState<string>("m1");
  const { done } = useDoneSet("polalingo-math");
  const g = MATH_GRADES.find((x) => x.id === grade)!;
  return (
    <main className="mx-auto max-w-4xl px-4 pb-16">
      <h1 className="mt-6 font-display text-3xl font-extrabold text-primary">➗ {c("curMath")}</h1>
      <p className="mt-1 text-sm font-bold text-muted-foreground">{c("mathSub")}</p>
      <div className="mt-5 grid grid-cols-3 gap-2 sm:grid-cols-6">
        {MATH_GRADES.map((x) => (
          <button key={x.id} onClick={() => setGrade(x.id)} className={`btn-pop border-2 px-3 py-3 text-lg font-display font-extrabold ${grade === x.id ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card"}`}>
            {c("grade_" + x.id)}
          </button>
        ))}
      </div>
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        {g.units.map((u, k) => {
          const ok = done.includes(`${grade}-${k}`);
          return (
            <Link key={u} to="/math/$grade/$idx" params={{ grade, idx: String(k) }} className={`card-pop flex items-center gap-3 p-4 ${ok ? "border-success bg-success/10" : ""}`}>
              <span className="grid h-11 w-11 place-items-center rounded-2xl bg-secondary font-extrabold">{k + 1}</span>
              <p className="font-display font-extrabold">{u}</p>
              <span className="ml-auto">{ok ? "✅" : "▶"}</span>
            </Link>
          );
        })}
      </div>
    </main>
  );
}
