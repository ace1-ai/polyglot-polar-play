import { curriculumText } from "@/lib/i18n-curriculum";
import { createFileRoute, Link } from "@tanstack/react-router";
import bear from "@/assets/bear.png";
import { useState } from "react";
import { useApp } from "@/lib/app-state";
import { getLanguage, langName } from "@/lib/languages";
import { CHAPTERS, LEVELS, chapterTitle, SENTENCES_PER_CHAPTER, QUESTIONS_PER_LESSON, type Level } from "@/lib/cefr";

export const Route = createFileRoute("/learn/")({
  head: () => ({
    meta: [
      { title: "언어 학습 — 폴라링고 여행 회화 커리큘럼" },
      { name: "description", content: "CEFR A1~C2 각 10챕터, 챕터마다 10문장·10문제 커리큘럼을 게임처럼 학습하세요. 하트 없이 무제한 도전." },
      { property: "og:title", content: "언어 학습 — 폴라링고" },
      { property: "og:description", content: "CEFR A1~C2 60챕터 여행 회화 커리큘럼을 게임처럼 학습하세요." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: LearnHub,
});

function LearnHub() {
  const { t, data, isDone } = useApp();
  const c = (key: string, vars: Record<string, string | number> = {}) => curriculumText(data.ui, key, vars);
  const [level, setLevel] = useState<Level>("a1");
  const lang = getLanguage(data.active);
  const doneCount = lang ? CHAPTERS.filter((u) => isDone(lang.code, u.id)).length : 0;
  const list = CHAPTERS.filter((c) => c.level === level);

  if (!lang) {
    return (
      <main className="mx-auto max-w-5xl px-4 pb-16">
        <div className="mt-10 card-pop p-8 text-center">
          <img src={bear} alt="폴라링고 북극곰 마스코트" width={1024} height={1024} loading="lazy" className="mx-auto h-32 w-32 animate-float" />
          <p className="mt-2 font-display text-xl font-extrabold">{t("selectFirst")}</p>
          <Link to="/languages" className="btn-pop mt-4 inline-block bg-primary px-5 py-3 text-primary-foreground shadow-[0_4px_0_0_oklch(0.5_0.14_240)]">
            {t("chSelect")}
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-5xl px-4 pb-16">
      <div className="mt-6 flex flex-wrap items-center gap-3">
        <h1 className="font-display text-2xl font-extrabold">
          {lang.flag} {langName(lang, data.ui)} · {t("travel")}
        </h1>
        <span className="rounded-full bg-secondary px-3 py-1 text-sm font-extrabold">
          {t("progress")} {doneCount}/{CHAPTERS.length}
        </span>
        <Link to="/languages" className="ml-auto btn-pop border-2 border-border bg-card px-4 py-2 text-sm">
          🔁 {t("switchLang")}
        </Link>
      </div>

      <div className="mt-2 h-3 w-full overflow-hidden rounded-full bg-muted">
        <div className="h-full rounded-full bg-primary transition-all" style={{ width: `${(doneCount / CHAPTERS.length) * 100}%` }} />
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <Link to="/grammar" className="btn-pop flex items-center gap-3 border-2 border-border bg-card px-4 py-3 text-left">
          <span className="text-2xl">📚</span>
          <span>
            <span className="block font-display font-extrabold">{t("grammar")}</span>
            <span className="block text-xs font-bold text-muted-foreground">{t("grammarDesc")}</span>
          </span>
        </Link>
        <Link to="/alphabet" className="btn-pop flex items-center gap-3 border-2 border-border bg-card px-4 py-3 text-left">
          <span className="text-2xl">🔤</span>
          <span>
            <span className="block font-display font-extrabold">{t("alphabet")}</span>
            <span className="block text-xs font-bold text-muted-foreground">{t("alphabetDesc")}</span>
          </span>
        </Link>
      </div>

      <div className="mt-5 flex flex-wrap gap-2">
        {LEVELS.map((lv) => (
          <button key={lv} onClick={() => setLevel(lv)} className={`btn-pop min-w-[3.5rem] flex-1 border-2 px-3 py-3 text-lg font-display font-extrabold ${level === lv ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card"}`}>
            {lv.toUpperCase()}
          </button>
        ))}
      </div>
      <p className="mt-2 text-xs font-bold text-muted-foreground">CEFR {level.toUpperCase()} · {c("learnMeta", { s: SENTENCES_PER_CHAPTER, q: QUESTIONS_PER_LESSON })}</p>

      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        {list.map((u) => {
          const done = isDone(lang.code, u.id);
          return (
            <Link
              key={u.id}
              to="/learn/$code/$unit"
              params={{ code: lang.code, unit: u.id }}
              className={`card-pop animate-pop-in flex items-center gap-3 p-4 ${done ? "border-success bg-success/10" : ""}`}
            >
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-secondary text-2xl">{u.icon}</span>
              <div>
                <p className="text-xs font-extrabold text-muted-foreground">{u.level.toUpperCase()} · {t("lessons")} {u.n}</p>
                <h2 className="font-display text-base font-extrabold">{chapterTitle(u, data.ui)}</h2>
              </div>
              <span className="ml-auto text-sm font-extrabold">{done ? "✅" : "▶"}</span>
            </Link>
          );
        })}
      </div>
    </main>
  );
}
