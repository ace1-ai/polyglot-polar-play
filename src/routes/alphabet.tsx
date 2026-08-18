import { createFileRoute, Link } from "@tanstack/react-router";
import { useApp, speak } from "@/lib/app-state";
import { getLanguage, langName } from "@/lib/languages";
import { getAlphabet } from "@/lib/study";

export const Route = createFileRoute("/alphabet")({
  head: () => ({
    meta: [
      { title: "알파벳 배우기 — 폴라링고" },
      { name: "description", content: "선택한 언어의 문자와 발음을 하나씩 눌러 들으며 익혀보세요. 한글·가나·아랍문자·키릴 등 지원." },
      { property: "og:title", content: "알파벳 배우기 — 폴라링고" },
      { property: "og:description", content: "문자와 소리를 눌러 들으며 익히는 알파벳 학습." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AlphabetPage,
});

function AlphabetPage() {
  const { t, data } = useApp();
  const lang = getLanguage(data.active);
  if (!lang) {
    return (
      <main className="mx-auto max-w-4xl px-4 py-10 text-center">
        <p className="font-display text-xl font-extrabold">{t("selectFirst")}</p>
        <Link to="/languages" className="btn-pop mt-4 inline-block bg-primary px-5 py-3 text-primary-foreground">{t("chSelect")}</Link>
      </main>
    );
  }
  const abc = getAlphabet(lang.code, lang.native);

  return (
    <main className="mx-auto max-w-4xl px-4 pb-16">
      <div className="mt-6 flex flex-wrap items-center gap-3">
        <h1 className="font-display text-2xl font-extrabold">🔤 {t("alphabet")}</h1>
        <span className="rounded-full bg-secondary px-3 py-1 text-sm font-extrabold">{lang.flag} {langName(lang, data.ui)}</span>
        <Link to="/learn" className="ml-auto btn-pop border-2 border-border bg-card px-4 py-2 text-sm">🎮 {t("chLearn")}</Link>
      </div>
      <p className="mt-1 text-sm font-bold text-muted-foreground">{t("alphabetDesc")} · {t("scriptName")}: {abc.script}</p>

      <div className="mt-5 grid grid-cols-3 gap-3 sm:grid-cols-5 md:grid-cols-6">
        {abc.letters.map((l, i) => (
          <button
            key={`${l.ch}-${i}`}
            onClick={() => speak(l.ch, lang.speech)}
            className="card-pop animate-pop-in p-3 text-center hover:bg-secondary"
            aria-label={`${l.ch} ${t("speak")}`}
          >
            <div dir={lang.rtl ? "rtl" : "ltr"} className="font-display text-2xl font-extrabold">{l.ch}</div>
            <div className="text-xs font-bold text-muted-foreground">{l.sound}</div>
          </button>
        ))}
      </div>
    </main>
  );
}
