import { curriculumText } from "@/lib/i18n-curriculum";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { useState } from "react";
import { useApp, speak } from "@/lib/app-state";
import { getLanguage, langName } from "@/lib/languages";
import { getVocabDeck } from "@/lib/curriculum.functions";
import { Loading } from "@/components/LessonView";

export const Route = createFileRoute("/vocab/$level/$deck")({
  head: ({ params }) => ({
    meta: [
      { title: `${params.level.toUpperCase()} 단어 세트 ${params.deck} — 폴라링고` },
      { name: "description", content: "카드를 뒤집으며 단어를 외우고, 아는 단어와 모르는 단어를 나눠 복습하세요." },
      { property: "og:title", content: "플래시카드 단어장 — 폴라링고" },
      { property: "og:description", content: "카드를 뒤집으며 외우는 단어장." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Deck,
});

function Deck() {
  const { level, deck } = Route.useParams();
  const { data, completeUnit } = useApp();
  const c = (key: string, vars: Record<string, string | number> = {}) => curriculumText(data.ui, key, vars);
  const lang = getLanguage(data.active);
  const fetchDeck = useServerFn(getVocabDeck);
  const q = useQuery({
    queryKey: ["vocab", data.active, level, deck, data.ui],
    queryFn: () => fetchDeck({ data: { lang: data.active, level: level as "a1", deck: Number(deck), ui: data.ui } }),
    enabled: !!lang,
    staleTime: Infinity,
  });
  const [i, setI] = useState(0);
  const [flip, setFlip] = useState(false);
  const [known, setKnown] = useState<number[]>([]);
  const [onlyUnknown, setOnlyUnknown] = useState(false);

  const all = q.data?.value ?? [];
  const list = onlyUnknown ? all.map((w, k) => ({ w, k })).filter((x) => !known.includes(x.k)) : all.map((w, k) => ({ w, k }));
  const cur = list[i % Math.max(1, list.length)];

  const go = (d: number) => { setFlip(false); setI((x) => (x + d + list.length) % Math.max(1, list.length)); };
  const mark = (yes: boolean) => {
    if (!cur) return;
    const nextKnown = yes ? [...new Set([...known, cur.k])] : known.filter((x) => x !== cur.k);
    setKnown(nextKnown);
    if (yes && all.length > 0 && nextKnown.length === all.length && !data.done.includes(`${data.active}:v-${level}-${deck}`)) completeUnit(data.active, `v-${level}-${deck}`, 20);
    go(1);
  };

  return (
    <main className="mx-auto max-w-xl px-4 pb-16">
      <div className="mt-6 flex flex-wrap items-center gap-2">
        <Link to="/vocab" className="btn-pop border-2 border-border bg-card px-4 py-2 text-sm">← {c("curVocab")}</Link>
        <span className="font-extrabold">{lang?.flag} {lang ? langName(lang, data.ui) : ""} · {level.toUpperCase()} · {c("vcSet", { n: deck })}</span>
      </div>
      {!q.data?.value ? (
        <div className="mt-4"><Loading error={q.data?.error} /></div>
      ) : list.length === 0 ? (
        <div className="mt-6 card-pop p-8 text-center">
          <p className="text-5xl">🏆</p>
          <p className="mt-2 font-display text-2xl font-extrabold">{c("vcAllDone")}</p>
          <button onClick={() => { setOnlyUnknown(false); setKnown([]); setI(0); }} className="btn-pop mt-4 bg-primary px-5 py-3 text-primary-foreground">🔁 {c("vcRestart")}</button>
        </div>
      ) : (
        <>
          <p className="mt-4 text-center text-sm font-extrabold text-muted-foreground">
            {(i % list.length) + 1} / {list.length} · ✅ {known.length} / {all.length}
          </p>
          <button
            onClick={() => setFlip((f) => !f)}
            className="card-pop mt-2 flex min-h-[18rem] w-full flex-col items-center justify-center p-6 text-center transition-transform active:scale-95"
          >
            {!flip ? (
              <>
                <p dir={lang?.rtl ? "rtl" : "ltr"} className="font-display text-4xl font-extrabold">{cur!.w.word}</p>
                {cur!.w.roman && <p className="mt-2 font-bold text-muted-foreground">{cur!.w.roman}</p>}
                <p className="mt-6 text-xs font-bold text-muted-foreground">{c("vcTap")} 👆</p>
              </>
            ) : (
              <>
                <p className="font-display text-3xl font-extrabold text-primary">{cur!.w.meaning}</p>
                {cur!.w.example && <p dir={lang?.rtl ? "rtl" : "ltr"} className="mt-4 rounded-xl bg-secondary px-3 py-2 font-bold">💬 {cur!.w.example}</p>}
              </>
            )}
          </button>
          <div className="mt-3 grid grid-cols-3 gap-2">
            <button onClick={() => go(-1)} className="btn-pop border-2 border-border bg-card py-3">◀</button>
            <button onClick={() => speak(cur!.w.word, lang?.speech)} className="btn-pop border-2 border-border bg-card py-3">🔊</button>
            <button onClick={() => go(1)} className="btn-pop border-2 border-border bg-card py-3">▶</button>
          </div>
          <div className="mt-2 grid grid-cols-2 gap-2">
            <button onClick={() => mark(false)} className="btn-pop bg-destructive/20 py-3 font-extrabold">🤔 {c("vcUnknown")}</button>
            <button onClick={() => mark(true)} className="btn-pop bg-success/25 py-3 font-extrabold">😎 {c("vcKnown")}</button>
          </div>
          <button onClick={() => { setOnlyUnknown((v) => !v); setI(0); setFlip(false); }} className="btn-pop mt-2 w-full border-2 border-border bg-card py-3 text-sm">
            {onlyUnknown ? c("vcAll") : c("vcReviewUnknown")}
          </button>
        </>
      )}
    </main>
  );
}
