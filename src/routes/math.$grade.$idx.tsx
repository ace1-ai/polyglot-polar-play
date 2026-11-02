import { useApp } from "@/lib/app-state";
import { curriculumText } from "@/lib/i18n-curriculum";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { MATH_GRADES, mathUnit } from "@/lib/curriculum";
import { getMathLesson } from "@/lib/curriculum.functions";
import { LessonView, Loading, useDoneSet } from "@/components/LessonView";

export const Route = createFileRoute("/math/$grade/$idx")({
  head: ({ params }) => ({
    meta: [
      { title: `${mathUnit(params.grade, Number(params.idx)) ?? "수학"} — 폴라링고 수학` },
      { name: "description", content: "핵심 개념 10개를 익히고 문제 10개로 실력을 확인하세요." },
      { property: "og:title", content: "수학 레슨 — 폴라링고" },
      { property: "og:description", content: "개념 10개 + 문제 10개." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: MathLesson,
});

function MathLesson() {
  const { data } = useApp();
  const c = (key: string, vars: Record<string, string | number> = {}) => curriculumText(data.ui, key, vars);
  const { grade, idx } = Route.useParams();
  const g = MATH_GRADES.find((x) => x.id === grade);
  const { mark } = useDoneSet("polalingo-math");
  const fetchLesson = useServerFn(getMathLesson);
  const q = useQuery({
    queryKey: ["math", grade, idx, data.ui],
    queryFn: () => fetchLesson({ data: { grade, idx: Number(idx), ui: data.ui } }),
    staleTime: Infinity,
  });
  return (
    <main className="mx-auto max-w-3xl px-4 pb-16">
      <div className="mt-6 flex flex-wrap items-center gap-2">
        <Link to="/math" className="btn-pop border-2 border-border bg-card px-4 py-2 text-sm">← {c("curMath")}</Link>
        <span className="font-extrabold">{c("grade_" + grade)} · {mathUnit(grade, Number(idx))}</span>
      </div>
      <div className="mt-4">
        {!q.data?.value ? <Loading error={q.data?.error} /> : <LessonView key={data.ui} content={q.data.value} onFinish={() => mark(`${grade}-${idx}`)} />}
      </div>
    </main>
  );
}
