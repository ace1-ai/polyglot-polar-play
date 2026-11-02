import { curriculumText } from "@/lib/i18n-curriculum";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { useApp } from "@/lib/app-state";
import { getLanguage, langName } from "@/lib/languages";
import { getGrammarLesson } from "@/lib/curriculum.functions";
import { LessonView, Loading } from "@/components/LessonView";

export const Route = createFileRoute("/grammar/$level/$n")({
  head: ({ params }) => ({
    meta: [
      { title: `${params.level.toUpperCase()} 문법 레슨 ${params.n} — 폴라링고` },
      { name: "description", content: "핵심 문법 개념 10개를 배우고 퀴즈 10문제로 확인하세요." },
      { property: "og:title", content: `${params.level.toUpperCase()} 문법 레슨 — 폴라링고` },
      { property: "og:description", content: "핵심 개념 10개 + 퀴즈 10문제." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: GrammarLesson,
});

function GrammarLesson() {
  const { level, n } = Route.useParams();
  const { data, completeUnit } = useApp();
  const c = (key: string, vars: Record<string, string | number> = {}) => curriculumText(data.ui, key, vars);
  const lang = getLanguage(data.active);
  const fetchLesson = useServerFn(getGrammarLesson);
  const q = useQuery({
    queryKey: ["grammar", data.active, level, n, data.ui],
    queryFn: () => fetchLesson({ data: { lang: data.active, level: level as "a1", n: Number(n), ui: data.ui } }),
    enabled: !!lang,
    staleTime: Infinity,
  });
  return (
    <main className="mx-auto max-w-3xl px-4 pb-16">
      <div className="mt-6 flex flex-wrap items-center gap-2">
        <Link to="/grammar" className="btn-pop border-2 border-border bg-card px-4 py-2 text-sm">← {c("curGrammar")}</Link>
        <span className="font-extrabold">{lang?.flag} {lang ? langName(lang, data.ui) : ""} · {level.toUpperCase()} · {c("lessonN", { n })}</span>
      </div>
      <div className="mt-4">
        {!q.data?.value ? (
          <Loading error={q.data?.error} />
        ) : (
          <LessonView
            key={`${data.active}:${data.ui}:${level}:${n}`}
            content={q.data.value}
            onFinish={(s) => completeUnit(data.active, `g-${level}-${n}`, 10 + s * 2)}
          />
        )}
      </div>
    </main>
  );
}
