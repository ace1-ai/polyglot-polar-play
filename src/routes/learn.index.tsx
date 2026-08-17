import { createFileRoute, Link } from "@tanstack/react-router";
import bear from "@/assets/bear.png";
import { useApp, speak } from "@/lib/app-state";
import { getLanguage, langName, UNITS } from "@/lib/languages";

export const Route = createFileRoute("/learn/")({
  head: () => ({
    meta: [
      { title: "언어 학습 — 폴라링고 여행 회화 커리큘럼" },
      { name: "description", content: "단원마다 표현 10개, 총 40개 여행 필수 표현과 알파벳·문법 학습까지. 하트 없이 무제한 도전." },
      { property: "og:title", content: "언어 학습 — 폴라링고" },
      { property: "og:description", content: "단원별 표현 10개의 여행 회화 커리큘럼과 알파벳·문법 학습." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: LearnHub,
});

function LearnHub() {
  const { t, data, meaning, isDone } = useApp();
  const lang = getLanguage(data.active);
  const doneCount = lang ? UNITS.filter((u) => isDone(lang.code, u.id)).length : 0;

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
          {t("progress")} {doneCount}/{UNITS.length}
        </span>
        <Link to="/languages" className="ml-auto btn-pop border-2 border-border bg-card px-4 py-2 text-sm">
          🔁 {t("switchLang")}
        </Link>
      </div>

      <div className="mt-2 h-3 w-full overflow-hidden rounded-full bg-muted">
        <div className="h-full rounded-full bg-primary transition-all" style={{ width: `${(doneCount / UNITS.length) * 100}%` }} />
      </div>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <Link to="/learn/alphabet" className="card-pop flex items-center gap-4 p-5 transition-transform hover:-translate-y-1">
          <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-accent/25 text-2xl">🔤</span>
          <div className="min-w-0">
            <h2 className="font-display text-lg font-extrabold">{t("alphabet")}</h2>
            <p className="text-sm font-bold text-muted-foreground">{t("alphabetDesc")}</p>
          </div>
        </Link>
        <Link to="/learn/grammar" className="card-pop flex items-center gap-4 p-5 transition-transform hover:-translate-y-1">
          <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-success/25 text-2xl">📚</span>
          <div className="min-w-0">
            <h2 className="font-display text-lg font-extrabold">{t("grammar")}</h2>
            <p className="text-sm font-bold text-muted-foreground">{t("grammarDesc")}</p>
          </div>
        </Link>
      </div>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        {UNITS.map((u, idx) => {
          const done = isDone(lang.code, u.id);
          return (
            <div key={u.id} className="card-pop animate-pop-in p-5">
              <div className="flex items-center gap-3">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-secondary text-2xl">{u.icon}</span>
                <div>
                  <p className="text-xs font-extrabold text-muted-foreground">{t("lessons")} {idx + 1}</p>
                  <h2 className="font-display text-lg font-extrabold">{t(u.id)}</h2>
                </div>
                {done && <span className="ml-auto text-sm font-extrabold text-success-foreground">✅ {t("complete")}</span>}
              </div>

              <ul className="mt-3 space-y-1.5">
                {u.phraseIdx.map((pi) => {
                  const p = lang.phrases[pi];
                  if (!p) return null;
                  return (
                    <li key={p.key} className="flex items-center gap-2 rounded-xl bg-muted/60 px-3 py-2">
                      <button onClick={() => speak(p.text, lang.speech)} aria-label={t("speak")} className="text-lg">🔊</button>
                      <span dir={lang.rtl ? "rtl" : "ltr"} className="font-display font-extrabold">{p.text}</span>
                      <span className="ml-auto text-xs font-bold text-muted-foreground">{meaning(p.key)}</span>
                    </li>
                  );
                })}
              </ul>

              <Link
                to="/learn/$code/$unit"
                params={{ code: lang.code, unit: u.id }}
                className="btn-pop mt-4 block bg-primary px-4 py-3 text-center text-primary-foreground shadow-[0_4px_0_0_oklch(0.5_0.14_240)]"
              >
                {done ? t("replay") : t("start")}
              </Link>
            </div>
          );
        })}
      </div>
    </main>
  );
}
