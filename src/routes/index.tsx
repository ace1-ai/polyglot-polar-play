import { createFileRoute, Link } from "@tanstack/react-router";
import { UpdateNotice } from "@/components/UpdateNotice";
import bear from "@/assets/bear.png";
import { useApp } from "@/lib/app-state";
import { getLanguage, langName, LANGUAGES, PHRASE_KEYS, UNITS } from "@/lib/languages";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "폴라링고 — 북극곰과 배우는 40개 언어 여행 회화" },
      { name: "description", content: "귀여운 북극곰 로와 함께 40개 언어의 여행 회화를 게임처럼. 하트 없는 무제한 학습, 실제 참가자 실시간 랭킹, 연속 학습 자동 저장." },
      { property: "og:title", content: "폴라링고 — 북극곰과 배우는 40개 언어 여행 회화" },
      { property: "og:description", content: "귀여운 북극곰 로와 함께 40개 언어의 여행 회화를 게임처럼. 하트 없는 무제한 학습, 실제 참가자 실시간 랭킹, 연속 학습 자동 저장." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Home,
});

function Home() {
  const { t, data } = useApp();
  const lang = getLanguage(data.active);

  const chapters = [
    { to: "/" as const, icon: "🏠", title: t("chHome"), desc: t("homeDesc"), tone: "bg-secondary" },
    { to: "/languages" as const, icon: "🌍", title: t("chSelect"), desc: t("selectDesc"), tone: "bg-accent/25" },
    { to: "/learn" as const, icon: "🎮", title: t("chLearn"), desc: t("learnDesc"), tone: "bg-success/25" },
    { to: "/ranking" as const, icon: "🏆", title: t("chRank"), desc: t("rankDesc"), tone: "bg-gold/25" },
    { to: "/chat" as const, icon: "💬", title: t("chat"), desc: t("chatDesc"), tone: "bg-primary/15" },
    { to: "/boxes" as const, icon: "🎁", title: data.ui === "ko" ? "상자 이벤트" : "Boxes", desc: data.ui === "ko" ? "티켓으로 언어 뽑기" : "Unlock languages with tickets", tone: "bg-gold/25" },
    { to: "/save" as const, icon: "💾", title: t("shareSaveTitle"), desc: t("shareSaveDesc"), tone: "bg-success/25" },
    { to: "/contact" as const, icon: "✉️", title: t("contactTitle"), desc: t("contactDesc"), tone: "bg-secondary" },
    { to: "/creator" as const, icon: "🛠️", title: t("creatorTitle"), desc: t("creatorDesc"), tone: "bg-accent/25" },
  ];

  return (
    <main className="mx-auto max-w-5xl px-4 pb-16">
      <UpdateNotice />
      <section className="mt-6 card-pop overflow-hidden">
        <div className="flex flex-col items-center gap-6 p-6 sm:flex-row sm:p-8">
          <img src={bear} alt="폴라링고 북극곰 마스코트 로" width={1024} height={1024} className="h-44 w-44 animate-float drop-shadow-xl" />
          <div className="flex-1 text-center sm:text-left">
            <h1 className="font-display text-3xl font-extrabold text-primary sm:text-4xl">{t("app")}</h1>
            <p className="mt-2 font-bold text-muted-foreground">{t("tagline")}</p>
            <div className="mt-4 flex flex-wrap justify-center gap-2 sm:justify-start">
              <span className="rounded-full bg-success/25 px-3 py-1.5 text-sm font-extrabold">💙 {t("noHearts")}</span>
              <span className="rounded-full bg-gold/25 px-3 py-1.5 text-sm font-extrabold">🔥 {t("streak")} {data.streak}{t("days")}</span>
              <span className="rounded-full bg-accent/25 px-3 py-1.5 text-sm font-extrabold">⭐ {data.xp} {t("xp")}</span>
              <span className="rounded-full bg-secondary px-3 py-1.5 text-sm font-extrabold">🌏 {LANGUAGES.length} {t("totalLangs")}</span>
            </div>
            <Link
              to="/learn"
              className="btn-pop mt-5 inline-block bg-primary px-6 py-3 text-primary-foreground shadow-[0_4px_0_0_oklch(0.5_0.14_240)]"
            >
              🐻‍❄️ {t("heroCta")}
            </Link>
          </div>
        </div>
      </section>

      <h2 className="mt-10 font-display text-2xl font-extrabold">{t("chapters")}</h2>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        {chapters.map((c, i) => (
          <Link key={c.to + String(i)} to={c.to} className="card-pop animate-pop-in flex items-center gap-4 p-5 transition-transform hover:-translate-y-1">
            <span className={`grid h-14 w-14 shrink-0 place-items-center rounded-2xl text-2xl ${c.tone}`}>{c.icon}</span>
            <div className="min-w-0">
              <p className="text-xs font-extrabold text-muted-foreground">CHAPTER {i + 1}</p>
              <h3 className="font-display text-lg font-extrabold">{c.title}</h3>
              <p className="text-sm font-bold text-muted-foreground">{c.desc}</p>
            </div>
          </Link>
        ))}
      </div>

      <section className="mt-10 grid gap-4 sm:grid-cols-3">
        <div className="card-pop p-5 text-center">
          <p className="font-display text-3xl font-extrabold text-primary">{LANGUAGES.length}</p>
          <p className="text-sm font-bold text-muted-foreground">{t("totalLangs")}</p>
        </div>
        <div className="card-pop p-5 text-center">
          <p className="font-display text-3xl font-extrabold text-primary">{UNITS.length}</p>
          <p className="text-sm font-bold text-muted-foreground">{t("units")}</p>
        </div>
        <div className="card-pop p-5 text-center">
          <p className="font-display text-3xl font-extrabold text-primary">{PHRASE_KEYS.length * LANGUAGES.length}</p>
          <p className="text-sm font-bold text-muted-foreground">{t("phrases")}</p>
        </div>
      </section>

      <section className="mt-10 card-pop p-6">
        <h2 className="font-display text-xl font-extrabold">{t("myLangs")}</h2>
        <div className="mt-3 flex flex-wrap gap-2">
          {data.myLangs.map((c) => {
            const l = getLanguage(c);
            if (!l) return null;
            return (
              <span
                key={c}
                className={`rounded-full border-2 px-3 py-1.5 text-sm font-extrabold ${l.code === lang?.code ? "border-primary bg-secondary text-primary" : "border-border bg-card"}`}
              >
                {l.flag} {langName(l, data.ui)}
              </span>
            );
          })}
          <Link to="/languages" className="btn-pop border-2 border-border bg-card px-3 py-1.5 text-sm">
            + {t("addLang")}
          </Link>
        </div>
      </section>
    </main>
  );
}
