import { curriculumText } from "@/lib/i18n-curriculum";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { useApp } from "@/lib/app-state";
import { getLanguage, langName } from "@/lib/languages";
import { getGrammar } from "@/lib/study";
import { grammarTopic } from "@/lib/grammar-i18n";
import { Button } from "@/components/ui/button";
import { CEFR, GRAMMAR_LESSONS_PER_LEVEL, QUIZ_SIZE, type Cefr } from "@/lib/curriculum";

export const Route = createFileRoute("/grammar/")({
  head: () => ({
    meta: [
      { title: "문법 배우기 — 폴라링고" },
      { name: "description", content: "CEFR A1~C2 레벨별 문법 레슨 10개씩, 레슨마다 핵심 개념 10개와 퀴즈 10문제로 문법을 익히세요." },
      { property: "og:title", content: "문법 배우기 — 폴라링고" },
      { property: "og:description", content: "A1~C2 레벨별 문법 레슨과 퀴즈." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: GrammarPage,
});

function GrammarPage() {
  const { t, data, isDone } = useApp();
  const c = (key: string, vars: Record<string, string | number> = {}) => curriculumText(data.ui, key, vars);
  const [level, setLevel] = useState<Cefr>("a1");
  const lang = getLanguage(data.active);
  if (!lang) {
    return (
      <main className="mx-auto max-w-4xl px-4 py-10 text-center">
        <p className="font-display text-xl font-extrabold">{t("selectFirst")}</p>
        <Link to="/languages" className="btn-pop mt-4 inline-block bg-primary px-5 py-3 text-primary-foreground">{t("chSelect")}</Link>
      </main>
    );
  }
  const gr = getGrammar(lang.code);

  return (
    <main className="mx-auto max-w-4xl px-4 pb-16">
      <div className="mt-6 flex flex-wrap items-center gap-3">
        <h1 className="font-display text-2xl font-extrabold">📚 {t("grammar")}</h1>
        <span className="rounded-full bg-secondary px-3 py-1 text-sm font-extrabold">{lang.flag} {langName(lang, data.ui)}</span>
        <span className="rounded-full bg-secondary px-3 py-1 text-sm font-extrabold">{t("wordOrder")}: {gr.order}</span>
      </div>
      <p className="mt-1 text-sm font-bold text-muted-foreground">{c("grMeta", { n: GRAMMAR_LESSONS_PER_LEVEL, q: QUIZ_SIZE })}</p>

      <div className="mt-5 flex flex-wrap gap-2">
        {CEFR.map((lv) => (
          <Button key={lv} onClick={() => setLevel(lv)} className={`btn-pop h-auto min-w-[3.5rem] flex-1 border-2 px-3 py-3 text-lg font-display font-extrabold ${level === lv ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card"}`}>
            {lv.toUpperCase()}
          </Button>
        ))}
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        {Array.from({ length: GRAMMAR_LESSONS_PER_LEVEL }, (_, k) => k + 1).map((n) => {
          const done = isDone(lang.code, `g-${level}-${n}`);
          return (
            <Link
              key={n}
              to="/grammar/$level/$n"
              params={{ level, n: String(n) }}
              className={`card-pop flex items-center gap-3 p-4 ${done ? "border-success bg-success/10" : ""}`}
            >
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-secondary font-display text-xl font-extrabold">{n}</span>
              <div className="min-w-0">
                <p className="text-xs font-extrabold text-muted-foreground">{level.toUpperCase()} · {c("curGrammar")}</p>
                <p className="font-display font-extrabold">{grammarTopic(data.ui, level, n)}</p>
              </div>
              <span className="ml-auto">{done ? "✅" : "▶"}</span>
            </Link>
          );
        })}
      </div>
    </main>
  );
}
