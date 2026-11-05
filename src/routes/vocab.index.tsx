import { curriculumText } from "@/lib/i18n-curriculum";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { useApp } from "@/lib/app-state";
import { getLanguage, langName } from "@/lib/languages";
import { CEFR, VOCAB_DECKS, WORDS_PER_DECK, vocabTheme, type Cefr } from "@/lib/curriculum";

export const Route = createFileRoute("/vocab/")({
  head: () => ({
    meta: [
      { title: "단어장 — 폴라링고" },
      { name: "description", content: "CEFR A1~C2 레벨별 단어장을 플래시카드로 뒤집으며 외우세요." },
      { property: "og:title", content: "단어장 — 폴라링고" },
      { property: "og:description", content: "A1~C2 레벨별 플래시카드 단어장." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: VocabHub,
});

function VocabHub() {
  const { t, data } = useApp();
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
  const total = CEFR.reduce((a, l) => a + VOCAB_DECKS[l] * WORDS_PER_DECK, 0);
  return (
    <main className="mx-auto max-w-4xl px-4 pb-16">
      <h1 className="mt-6 font-display text-2xl font-extrabold">🃏 {c("curVocab")} · {lang.flag} {langName(lang, data.ui)}</h1>
      <p className="mt-1 text-sm font-bold text-muted-foreground">{c("vcTotal", { n: total, m: WORDS_PER_DECK })}</p>
      <div className="mt-5 flex flex-wrap gap-2">
        {CEFR.map((lv) => (
          <button key={lv} onClick={() => setLevel(lv)} className={`btn-pop min-w-[3.5rem] flex-1 border-2 px-3 py-3 text-lg font-display font-extrabold ${level === lv ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card"}`}>
            {lv.toUpperCase()}
          </button>
        ))}
      </div>
      <p className="mt-2 text-xs font-bold text-muted-foreground">{level.toUpperCase()} · {c("vcWords", { n: VOCAB_DECKS[level] * WORDS_PER_DECK })}</p>
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        {Array.from({ length: VOCAB_DECKS[level] }, (_, k) => k + 1).map((d) => (
          <Link key={d} to="/vocab/$level/$deck" params={{ level, deck: String(d) }} className="card-pop flex items-center gap-3 p-4">
            <span className="text-3xl">🃏</span>
            <div>
              <p className="font-display text-lg font-extrabold">{c("vcSet", { n: d })}</p>
              <p className="text-xs font-bold text-muted-foreground">{vocabTheme(level, d, data.ui)} · {c("vcWords", { n: WORDS_PER_DECK })}</p>
            </div>
            <span className="ml-auto">▶</span>
          </Link>
        ))}
      </div>
    </main>
  );
}
