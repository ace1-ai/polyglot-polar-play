import { createFileRoute, Link } from "@tanstack/react-router";
import { useApp } from "@/lib/app-state";
import { getLanguage, langName } from "@/lib/languages";
import { getGrammar } from "@/lib/study";

export const Route = createFileRoute("/grammar/")({
  head: () => ({
    meta: [
      { title: "문법 배우기 — 폴라링고" },
      { name: "description", content: "선택한 언어의 어순, 성·격·관사·존댓말 규칙을 한눈에 보고 예문으로 익히세요." },
      { property: "og:title", content: "문법 배우기 — 폴라링고" },
      { property: "og:description", content: "어순과 핵심 규칙으로 배우는 여행 문법." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: GrammarPage,
});

function GrammarPage() {
  const { t, data, meaning } = useApp();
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
  const rules = [
    { icon: "🧩", text: gr.gender ? t("gGender") : t("gNoGender") },
    { icon: "🔗", text: gr.cases ? t("gCases") : t("gNoCases") },
    { icon: "📌", text: gr.articles ? t("gArticles") : t("gNoArticles") },
    { icon: "🙇", text: gr.formality ? t("gFormal") : t("gNoFormal") },
  ];

  return (
    <main className="mx-auto max-w-4xl px-4 pb-16">
      <div className="mt-6 flex flex-wrap items-center gap-3">
        <h1 className="font-display text-2xl font-extrabold">📚 {t("grammar")}</h1>
        <span className="rounded-full bg-secondary px-3 py-1 text-sm font-extrabold">{lang.flag} {langName(lang, data.ui)}</span>
        <Link to="/learn" className="ml-auto btn-pop border-2 border-border bg-card px-4 py-2 text-sm">🎮 {t("chLearn")}</Link>
      </div>
      <p className="mt-1 text-sm font-bold text-muted-foreground">{t("grammarDesc")}</p>

      <div className="mt-5 card-pop p-5">
        <p className="text-xs font-extrabold text-muted-foreground">{t("wordOrder")}</p>
        <p className="font-display text-3xl font-extrabold text-primary">{gr.order}</p>
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        {rules.map((r) => (
          <div key={r.text} className="card-pop animate-pop-in flex items-center gap-3 p-4">
            <span className="text-2xl">{r.icon}</span>
            <span className="font-bold">{r.text}</span>
          </div>
        ))}
      </div>

      <h2 className="mt-8 font-display text-xl font-extrabold">{t("tips")}</h2>
      <ul className="mt-3 space-y-2">
        {lang.phrases.slice(0, 6).map((p) => (
          <li key={p.key} className="card-pop flex items-center gap-3 p-3">
            <span dir={lang.rtl ? "rtl" : "ltr"} className="font-display font-extrabold">{p.text}</span>
            {p.roman && <span className="text-xs font-bold text-muted-foreground">{p.roman}</span>}
            <span className="ml-auto text-sm font-bold text-muted-foreground">{meaning(p.key)}</span>
          </li>
        ))}
      </ul>
    </main>
  );
}
