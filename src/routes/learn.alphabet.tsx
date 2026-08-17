import { createFileRoute, Link } from "@tanstack/react-router";
import { useApp, speak } from "@/lib/app-state";
import { getLanguage, langName } from "@/lib/languages";
import { getScript } from "@/lib/study";

export const Route = createFileRoute("/learn/alphabet")({
  head: () => ({
    meta: [
      { title: "알파벳 배우기 — 폴라링고 문자와 발음" },
      { name: "description", content: "선택한 언어의 문자 체계와 글자별 소리를 하나씩 눌러 들으며 익혀보세요. 로마자·아랍문자·키릴·한글·가나 등 지원." },
      { property: "og:title", content: "알파벳 배우기 — 폴라링고" },
      { property: "og:description", content: "글자와 소리를 하나씩 눌러 들으며 익히는 알파벳 학습." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AlphabetPage,
});

function AlphabetPage() {
  const { t, data } = useApp();
  const lang = getLanguage(data.active);
  const ko = data.ui === "ko";

  if (!lang) {
    return (
      <main className="mx-auto max-w-5xl px-4 pb-16">
        <div className="mt-10 card-pop p-8 text-center font-bold">{t("selectFirst")}</div>
      </main>
    );
  }

  const sc = getScript(lang.code);

  return (
    <main className="mx-auto max-w-5xl px-4 pb-16">
      <div className="mt-6 flex flex-wrap items-center gap-3">
        <h1 className="font-display text-2xl font-extrabold">
          🔤 {lang.flag} {langName(lang, data.ui)} · {t("alphabet")}
        </h1>
        <Link to="/learn" className="ml-auto btn-pop border-2 border-border bg-card px-4 py-2 text-sm">
          ← {t("backLearn")}
        </Link>
      </div>

      <div className="mt-4 card-pop p-5">
        <p className="text-xs font-extrabold text-muted-foreground">{t("script")}</p>
        <h2 className="font-display text-xl font-extrabold">{ko ? sc.nameKo : sc.nameEn}</h2>
        <p className="mt-1 text-sm font-bold text-muted-foreground">{ko ? sc.noteKo : sc.noteEn}</p>
      </div>

      <div className="mt-5 grid grid-cols-3 gap-3 sm:grid-cols-6">
        {sc.letters.map((l) => (
          <button
            key={l.ch + l.sound}
            onClick={() => speak(l.ch, lang.speech)}
            className="card-pop animate-pop-in p-3 text-center transition-transform hover:-translate-y-1"
            aria-label={`${l.ch} ${l.sound}`}
          >
            <span dir={lang.rtl ? "rtl" : "ltr"} className="block font-display text-2xl font-extrabold">{l.ch}</span>
            <span className="mt-1 block text-xs font-bold text-muted-foreground">{l.sound}</span>
          </button>
        ))}
      </div>
    </main>
  );
}
