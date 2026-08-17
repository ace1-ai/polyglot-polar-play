import { createFileRoute, Link } from "@tanstack/react-router";
import { useApp, speak } from "@/lib/app-state";
import { getLanguage, langName, UNITS } from "@/lib/languages";
import { getGrammar } from "@/lib/study";

export const Route = createFileRoute("/learn/grammar")({
  head: () => ({
    meta: [
      { title: "문법 배우기 — 폴라링고 어순과 핵심 규칙" },
      { name: "description", content: "선택한 언어의 어순과 핵심 문법 규칙을 예문과 함께 짧고 쉽게 배우세요. 40개 언어 지원." },
      { property: "og:title", content: "문법 배우기 — 폴라링고" },
      { property: "og:description", content: "어순과 핵심 문법 규칙을 예문과 함께 짧고 쉽게." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: GrammarPage,
});

function GrammarPage() {
  const { t, data, meaning } = useApp();
  const lang = getLanguage(data.active);
  const ko = data.ui === "ko";

  if (!lang) {
    return (
      <main className="mx-auto max-w-5xl px-4 pb-16">
        <div className="mt-10 card-pop p-8 text-center font-bold">{t("selectFirst")}</div>
      </main>
    );
  }

  const g = getGrammar(lang.code);
  const tips = ko ? g.ko : g.en;
  const samples = UNITS[0]!.phraseIdx.slice(0, 4).map((i) => lang.phrases[i]!).filter(Boolean);

  return (
    <main className="mx-auto max-w-5xl px-4 pb-16">
      <div className="mt-6 flex flex-wrap items-center gap-3">
        <h1 className="font-display text-2xl font-extrabold">
          📚 {lang.flag} {langName(lang, data.ui)} · {t("grammar")}
        </h1>
        <Link to="/learn" className="ml-auto btn-pop border-2 border-border bg-card px-4 py-2 text-sm">
          ← {t("backLearn")}
        </Link>
      </div>

      <div className="mt-4 card-pop p-5">
        <p className="text-xs font-extrabold text-muted-foreground">{t("wordOrder")}</p>
        <h2 className="font-display text-xl font-extrabold">{g.order}</h2>
      </div>

      <h2 className="mt-6 font-display text-xl font-extrabold">{t("tips")}</h2>
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        {tips.map((tip, i) => (
          <div key={tip} className="card-pop animate-pop-in flex items-start gap-3 p-4">
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-secondary font-extrabold text-primary">{i + 1}</span>
            <p className="text-sm font-bold">{tip}</p>
          </div>
        ))}
      </div>

      <h2 className="mt-8 font-display text-xl font-extrabold">{t("example")}</h2>
      <ul className="mt-3 space-y-2">
        {samples.map((p) => (
          <li key={p.key} className="card-pop flex items-center gap-3 p-4">
            <button onClick={() => speak(p.text, lang.speech)} aria-label={t("speak")} className="text-lg">🔊</button>
            <span dir={lang.rtl ? "rtl" : "ltr"} className="font-display font-extrabold">{p.text}</span>
            {p.roman && <span className="text-xs font-bold text-muted-foreground">{p.roman}</span>}
            <span className="ml-auto text-xs font-bold text-muted-foreground">{meaning(p.key)}</span>
          </li>
        ))}
      </ul>
    </main>
  );
}
