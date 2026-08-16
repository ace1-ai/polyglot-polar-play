import { createFileRoute, Link } from "@tanstack/react-router";
import bear from "@/assets/bear.png";
import { useApp, speak } from "@/lib/app-state";
import { getLanguage, langName, LANGUAGES, UNITS } from "@/lib/languages";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Polalingo — 40개 언어 여행 회화 게임" },
      { name: "description", content: "북극곰 로와 함께 40개 언어의 여행 회화를 게임처럼 배우세요. 하트 없이 무제한, 실시간 랭킹과 연속 학습 저장." },
      { property: "og:title", content: "Polalingo — 40개 언어 여행 회화 게임" },
      { property: "og:description", content: "하트 없는 무제한 학습, 실시간 랭킹, 연속 학습 저장." },
    ],
  }),
  component: Home,
});

function Home() {
  const { t, data, meaning, isDone } = useApp();
  const lang = getLanguage(data.active);
  const doneCount = lang ? UNITS.filter((u) => isDone(lang.code, u.id)).length : 0;

  return (
    <main className="mx-auto max-w-5xl px-4 pb-16">
      <section className="mt-6 card-pop overflow-hidden">
        <div className="flex flex-col items-center gap-6 p-6 sm:flex-row sm:p-8">
          <img src={bear} alt="Polar bear mascot Ro" width={768} height={768} className="h-40 w-40 animate-float" />
          <div className="flex-1 text-center sm:text-left">
            <h1 className="font-display text-3xl font-extrabold text-primary sm:text-4xl">{t("app")}</h1>
            <p className="mt-2 font-bold text-muted-foreground">{t("tagline")}</p>
            <div className="mt-4 flex flex-wrap justify-center gap-2 sm:justify-start">
              <span className="rounded-full bg-success/25 px-3 py-1.5 text-sm font-extrabold">💙 {t("noHearts")}</span>
              <span className="rounded-full bg-gold/25 px-3 py-1.5 text-sm font-extrabold">🔥 {t("streak")} {data.streak}{t("days")}</span>
              <span className="rounded-full bg-accent/25 px-3 py-1.5 text-sm font-extrabold">⭐ {data.xp} {t("xp")}</span>
              <span className="rounded-full bg-secondary px-3 py-1.5 text-sm font-extrabold">🌏 {LANGUAGES.length} {t("totalLangs")}</span>
            </div>
          </div>
        </div>
      </section>

      {!lang ? (
        <div className="mt-8 card-pop p-8 text-center">
          <p className="font-display text-xl font-extrabold">{t("selectFirst")}</p>
          <Link to="/languages" className="btn-pop mt-4 inline-block bg-primary px-5 py-3 text-primary-foreground shadow-[0_4px_0_0_oklch(0.5_0.14_240)]">
            {t("addLang")}
          </Link>
        </div>
      ) : (
        <>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <h2 className="font-display text-2xl font-extrabold">
              {lang.flag} {langName(lang, data.ui)} · {t("travel")}
            </h2>
            <span className="rounded-full bg-secondary px-3 py-1 text-sm font-extrabold">
              {t("progress")} {doneCount}/{UNITS.length}
            </span>
            <Link to="/languages" className="ml-auto btn-pop border-2 border-border bg-card px-4 py-2 text-sm">
              🔁 {t("switchLang")}
            </Link>
          </div>

          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {UNITS.map((u, idx) => {
              const done = isDone(lang.code, u.id);
              return (
                <div key={u.id} className="card-pop animate-pop-in p-5">
                  <div className="flex items-center gap-3">
                    <span className="grid h-12 w-12 place-items-center rounded-2xl bg-secondary text-2xl">{u.icon}</span>
                    <div>
                      <p className="text-xs font-extrabold text-muted-foreground">{t("lessons")} {idx + 1}</p>
                      <h3 className="font-display text-lg font-extrabold">{t(u.id)}</h3>
                    </div>
                    {done && <span className="ml-auto text-sm font-extrabold text-success-foreground">✅ {t("complete")}</span>}
                  </div>

                  <ul className="mt-3 space-y-1.5">
                    {u.phraseIdx.map((pi) => {
                      const p = lang.phrases[pi]!;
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
        </>
      )}

      <section className="mt-10 card-pop p-6">
        <h2 className="font-display text-xl font-extrabold">{t("myLangs")}</h2>
        <div className="mt-3 flex flex-wrap gap-2">
          {data.myLangs.map((c) => {
            const l = getLanguage(c);
            if (!l) return null;
            const cnt = UNITS.filter((u) => isDone(c, u.id)).length;
            return (
              <Link
                key={c}
                to="/learn/$code/$unit"
                params={{ code: c, unit: UNITS[Math.min(cnt, UNITS.length - 1)]!.id }}
                className={`btn-pop border-2 px-3 py-2 text-sm ${c === data.active ? "border-primary bg-secondary" : "border-border bg-card"}`}
              >
                {l.flag} {langName(l, data.ui)} · {cnt}/{UNITS.length}
              </Link>
            );
          })}
          <Link to="/languages" className="btn-pop bg-accent px-3 py-2 text-sm text-accent-foreground">+ {t("addLang")}</Link>
        </div>
      </section>
    </main>
  );
}
