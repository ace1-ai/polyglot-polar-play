import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import bear from "@/assets/bear.png";
import { useApp } from "@/lib/app-state";
import { getLanguage, langName, PASS_LANGS, EVENT_DAY_LANGS } from "@/lib/languages";
import {
  CHECKIN_XP,
  CHINA_LANGS,
  CHINA_END,
  CHINA_START,
  chinaDaysLeft,
  isChinaActive,
  EVENT_CHECKIN_GOAL,
  EVENT_END,
  EVENT_START,
  LESSON_MISSION_XP,
  MAX_LEVEL,
  daysLeft,
  isEventActive,
  AUTUMN_LESSON_REWARDS,
  passProgress,
  xpForLevel,
  BALTIC_START,
  BALTIC_END,
  BALTIC_GOAL,
  BALTIC_REWARDS,
  balticDaysLeft,
  isBalticActive,
  isViewsActive,
  viewsDaysLeft,
  VIEWS_START,
  VIEWS_END,
  VIEW_REWARDS,
} from "@/lib/event";

export const Route = createFileRoute("/event")({
  head: () => ({
    meta: [
      { title: "가을 이벤트 & 폴라링고 패스 — Polalingo" },
      { name: "description", content: "7일간의 가을 이벤트! 5일 출석 체크로 페로제도어·아이슬란드어·라틴어·바스크어·몰타어 한정판 언어를 받고, 폴라링고 패스로 세르비아어와 카탈루냐어를 해금하세요." },
      { property: "og:title", content: "가을 이벤트 & 폴라링고 패스 — Polalingo" },
      { property: "og:description", content: "5일 출석 체크로 한정판 언어 5종, 패스 10·20레벨로 세르비아어·카탈루냐어를 획득하세요." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: EventPage,
});

function EventPage() {
  const { data, t, claimCheckIn, checkedToday, missionDoneToday, isUnlocked, setActive, claimBaltic, balticCheckedToday, views } = useApp();
  const viewsOn = isViewsActive();
  const [toast, setToast] = useState<string | null>(null);
  const active = isEventActive();
  const done = data.checkIns.length;
  const pass = passProgress(data.xp);
  const chinaOn = isChinaActive();
  const lessonsDone = data.done.length;
  const balticOn = isBalticActive();
  const balticStreak = data.balticDays.length;

  const claimBalt = () => {
    const r = claimBaltic();
    if (!r.ok) return;
    const l = r.reward ? getLanguage(r.reward) : undefined;
    setToast(
      (r.reset ? `${t("balticReset")} ` : "") +
        (l ? `${l.flag} ${langName(l, data.ui)} 획득!` : `${t("balticStreak")} +1`),
    );
    setTimeout(() => setToast(null), 3000);
  };

  const claim = () => {
    const r = claimCheckIn();
    if (!r.ok) return;
    const l = r.reward ? getLanguage(r.reward) : undefined;
    setToast(l ? `${l.flag} ${langName(l, data.ui)} 획득! +${CHECKIN_XP} XP` : `+${CHECKIN_XP} XP`);
    setTimeout(() => setToast(null), 3000);
  };

  return (
    <main className="mx-auto max-w-4xl px-4 pb-16">
      <section className="mt-6 card-pop overflow-hidden bg-gold/15">
        <div className="flex flex-col items-center gap-5 p-6 sm:flex-row">
          <img src={bear} alt="가을 이벤트 북극곰 로" width={1024} height={1024} className="h-32 w-32 animate-float" />
          <div className="flex-1 text-center sm:text-left">
            <p className="text-xs font-extrabold text-muted-foreground">🍂 AUTUMN EVENT</p>
            <h1 className="font-display text-3xl font-extrabold text-primary">{t("eventTitle")}</h1>
            <p className="mt-1 font-bold text-muted-foreground">
              {EVENT_START} ~ {EVENT_END} · {active ? `D-${daysLeft()}` : t("eventEnded")}
            </p>
            <p className="mt-2 text-sm font-bold">{t("eventRule")}</p>
          </div>
        </div>
      </section>

      {toast && (
        <div className="mt-4 rounded-2xl bg-success/25 p-4 text-center font-extrabold">🎉 {toast}</div>
      )}

      <h2 className="mt-8 font-display text-2xl font-extrabold">📅 {t("checkIn")} {done}/{EVENT_CHECKIN_GOAL}</h2>
      <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-5">
        {EVENT_DAY_LANGS.map((code, i) => {
          const l = getLanguage(code)!;
          const got = i < done;
          return (
            <div key={code} className={`card-pop p-4 text-center ${got ? "border-success bg-success/15" : ""}`}>
              <p className="text-xs font-extrabold text-muted-foreground">{i + 1}{t("dayNth")}</p>
              <p className={`mt-1 text-3xl ${got ? "" : "opacity-40 grayscale"}`}>{l.flag}</p>
              <p className="mt-1 text-sm font-extrabold">{langName(l, data.ui)}</p>
              <p className="mt-1 text-xs font-bold text-muted-foreground">{got ? `✅ ${t("claimed")}` : `🔒 +${CHECKIN_XP} XP`}</p>
            </div>
          );
        })}
      </div>

      <button
        onClick={claim}
        disabled={!active || checkedToday || done >= EVENT_CHECKIN_GOAL}
        className="btn-pop mt-5 w-full bg-primary px-5 py-4 text-primary-foreground shadow-[0_4px_0_0_oklch(0.5_0.14_240)] disabled:opacity-40"
      >
        {!active ? t("eventEnded") : done >= EVENT_CHECKIN_GOAL ? t("allClaimed") : checkedToday ? t("comeTomorrow") : `🍂 ${t("checkInBtn")}`}
      </button>

      <h2 className="mt-10 font-display text-2xl font-extrabold">🎯 {t("dailyMission")}</h2>
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        <div className={`card-pop p-4 ${checkedToday ? "border-success bg-success/15" : ""}`}>
          <p className="font-display text-lg font-extrabold">📅 {t("checkIn")}</p>
          <p className="text-sm font-bold text-muted-foreground">+{CHECKIN_XP} XP · {t("oncePerDay")}</p>
          <p className="mt-2 text-sm font-extrabold">{checkedToday ? `✅ ${t("claimed")}` : `⏳ ${t("notYet")}`}</p>
        </div>
        <div className={`card-pop p-4 ${missionDoneToday ? "border-success bg-success/15" : ""}`}>
          <p className="font-display text-lg font-extrabold">🎮 {t("lessonMission")}</p>
          <p className="text-sm font-bold text-muted-foreground">+{LESSON_MISSION_XP} XP · {t("oncePerDay")}</p>
          <p className="mt-2 text-sm font-extrabold">{missionDoneToday ? `✅ ${t("claimed")}` : `⏳ ${t("notYet")}`}</p>
        </div>
      </div>

      <h2 className="mt-10 font-display text-2xl font-extrabold">🍂 {t("autumnLesson")}</h2>
      <div className="mt-3 card-pop p-5">
        <p className="font-bold text-muted-foreground">
          {EVENT_START} ~ {EVENT_END} · {active ? `D-${daysLeft()}` : t("eventEnded")}
        </p>
        <p className="mt-1 text-sm font-bold">{t("autumnLessonRule")}</p>
        <p className="mt-2 text-sm font-extrabold">🎮 {t("lessonsDone")}: {lessonsDone}</p>
        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          {AUTUMN_LESSON_REWARDS.map((a) => {
            const l = getLanguage(a.code)!;
            const got = isUnlocked(a.code);
            return (
              <div key={a.code} className={`card-pop p-4 ${got ? "border-success bg-success/15" : ""}`}>
                <p className="text-xs font-extrabold text-muted-foreground">🎮 {a.lessons} {t("lessonMission")}</p>
                <p className={`mt-1 text-3xl ${got ? "" : "opacity-40 grayscale"}`}>{l.flag}</p>
                <p className="font-display text-lg font-extrabold">{langName(l, data.ui)}</p>
                <p className="text-xs font-bold text-muted-foreground">{l.native}</p>
                {got ? (
                  <Link
                    to="/learn"
                    onClick={() => setActive(a.code)}
                    className="btn-pop mt-2 inline-block bg-primary px-3 py-2 text-sm text-primary-foreground shadow-[0_4px_0_0_oklch(0.5_0.14_240)]"
                  >
                    {t("start")}
                  </Link>
                ) : (
                  <p className="mt-2 text-sm font-bold text-muted-foreground">
                    🔒 {Math.max(0, a.lessons - lessonsDone)} {t("lessonsNeed")}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>

      <h2 className="mt-10 font-display text-2xl font-extrabold">🇨🇳 {t("chinaEvent")}</h2>
      <div className="mt-3 card-pop p-5">
        <p className="font-bold text-muted-foreground">
          {CHINA_START} ~ {CHINA_END} · {chinaOn ? `D-${chinaDaysLeft()}` : t("eventEnded")}
        </p>
        <p className="mt-1 text-sm font-bold">{t("chinaRule")}</p>
        <p className="mt-2 text-sm font-extrabold">🎮 {t("lessonsDone")}: {lessonsDone}</p>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {CHINA_LANGS.map((c) => {
            const l = getLanguage(c.code)!;
            const got = isUnlocked(c.code);
            return (
              <div key={c.code} className={`card-pop p-4 ${got ? "border-success bg-success/15" : ""}`}>
                <p className="text-xs font-extrabold text-muted-foreground">🎮 {c.lessons} {t("lessonMission")}</p>
                <p className={`mt-1 text-3xl ${got ? "" : "opacity-40 grayscale"}`}>{l.flag}</p>
                <p className="font-display text-lg font-extrabold">{langName(l, data.ui)}</p>
                {got ? (
                  <Link
                    to="/learn"
                    onClick={() => setActive(c.code)}
                    className="btn-pop mt-2 inline-block bg-primary px-3 py-2 text-sm text-primary-foreground shadow-[0_4px_0_0_oklch(0.5_0.14_240)]"
                  >
                    {t("start")}
                  </Link>
                ) : (
                  <p className="mt-2 text-sm font-bold text-muted-foreground">
                    🔒 {Math.max(0, c.lessons - lessonsDone)} {t("lessonsNeed")}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>

      <h2 className="mt-10 font-display text-2xl font-extrabold">👀 조회수 이벤트 · Views Event</h2>
      <div className="mt-3 card-pop p-5">
        <p className="font-bold text-muted-foreground">
          {VIEWS_START} ~ {VIEWS_END} · {viewsOn ? `D-${viewsDaysLeft()}` : t("eventEnded")}
        </p>
        <p className="mt-1 text-sm font-bold">🌍 전 세계 방문자(중복 제외) 100·200·300·400명 달성 시 한정판 언어 지급!</p>
        <p className="mt-3 font-display text-3xl font-extrabold text-primary">👥 {views || "…"}</p>
        <div className="mt-2 h-4 overflow-hidden rounded-full bg-secondary">
          <div className="h-full rounded-full bg-success transition-all" style={{ width: `${Math.min(100, (views / 400) * 100)}%` }} />
        </div>
        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {VIEW_REWARDS.map((r) => {
            const l = getLanguage(r.code)!;
            const got = isUnlocked(r.code);
            return (
              <div key={r.code} className={`card-pop p-3 text-center ${got ? "border-success bg-success/15" : ""}`}>
                <p className="text-xs font-extrabold text-muted-foreground">👥 {r.views}</p>
                <p className={`mt-1 text-3xl ${got ? "" : "opacity-40 grayscale"}`}>{l.flag}</p>
                <p className="font-display text-sm font-extrabold">{langName(l, data.ui)}</p>
                {got ? (
                  <Link to="/learn" onClick={() => setActive(r.code)} className="btn-pop mt-2 inline-block bg-primary px-3 py-1.5 text-xs text-primary-foreground">
                    {t("start")}
                  </Link>
                ) : (
                  <p className="mt-2 text-xs font-bold text-muted-foreground">🔒 {Math.max(0, r.views - views)}</p>
                )}
              </div>
            );
          })}
        </div>
      </div>

      <h2 className="mt-10 font-display text-2xl font-extrabold">🇪🇪🇱🇻🇱🇹 {t("baltic")}</h2>
      <div className="mt-3 card-pop p-5">
        <p className="font-bold text-muted-foreground">
          {BALTIC_START} ~ {BALTIC_END} · {balticOn ? `D-${balticDaysLeft()}` : t("eventEnded")}
        </p>
        <p className="mt-1 text-sm font-bold">{t("balticRule")}</p>
        <p className="mt-2 text-sm font-extrabold">🔥 {t("balticStreak")}: {Math.min(balticStreak, BALTIC_GOAL)}/{BALTIC_GOAL}</p>
        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          {BALTIC_REWARDS.map((code, i) => {
            const l = getLanguage(code)!;
            const got = isUnlocked(code);
            return (
              <div key={code} className={`card-pop p-4 text-center ${got ? "border-success bg-success/15" : ""}`}>
                <p className="text-xs font-extrabold text-muted-foreground">{i + 1}{t("dayNth")}</p>
                <p className={`mt-1 text-3xl ${got ? "" : "opacity-40 grayscale"}`}>{l.flag}</p>
                <p className="font-display text-lg font-extrabold">{langName(l, data.ui)}</p>
                {got ? (
                  <Link
                    to="/learn"
                    onClick={() => setActive(code)}
                    className="btn-pop mt-2 inline-block bg-primary px-3 py-2 text-sm text-primary-foreground shadow-[0_4px_0_0_oklch(0.5_0.14_240)]"
                  >
                    {t("start")}
                  </Link>
                ) : (
                  <p className="mt-2 text-xs font-bold text-muted-foreground">🔒 {i + 1}{t("dayNth")}</p>
                )}
              </div>
            );
          })}
        </div>
        <button
          onClick={claimBalt}
          disabled={!balticOn || balticCheckedToday}
          className="btn-pop mt-4 w-full bg-gold px-5 py-3 font-extrabold text-foreground disabled:opacity-40"
        >
          {!balticOn ? t("eventEnded") : balticCheckedToday ? t("comeTomorrow") : `🔥 ${t("balticBtn")}`}
        </button>
      </div>

      <h2 className="mt-10 font-display text-2xl font-extrabold">🎫 {t("passTitle")}</h2>
      <div className="mt-3 card-pop p-5">
        <div className="flex items-end justify-between">
          <p className="font-display text-2xl font-extrabold text-primary">Lv.{pass.level}</p>
          <p className="text-sm font-bold text-muted-foreground">⭐ {data.xp} XP</p>
        </div>
        <div className="mt-3 h-4 overflow-hidden rounded-full bg-secondary">
          <div className="h-full rounded-full bg-gold transition-all" style={{ width: `${pass.pct}%` }} />
        </div>
        <p className="mt-2 text-sm font-bold text-muted-foreground">
          {pass.level >= MAX_LEVEL ? t("passMax") : `Lv.${pass.next} ${t("passNeed")} ${pass.need} XP`}
        </p>

        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          {PASS_LANGS.map((p) => {
            const l = getLanguage(p.code)!;
            const got = isUnlocked(p.code);
            return (
              <div key={p.code} className={`card-pop p-4 ${got ? "border-success bg-success/15" : ""}`}>
                <p className="text-xs font-extrabold text-muted-foreground">Lv.{p.level} · {p.xp} XP</p>
                <p className={`mt-1 text-3xl ${got ? "" : "opacity-40 grayscale"}`}>{l.flag}</p>
                <p className="font-display text-lg font-extrabold">{langName(l, data.ui)}</p>
                {got ? (
                  <Link
                    to="/learn"
                    onClick={() => setActive(p.code)}
                    className="btn-pop mt-2 inline-block bg-primary px-3 py-2 text-sm text-primary-foreground shadow-[0_4px_0_0_oklch(0.5_0.14_240)]"
                  >
                    {t("start")}
                  </Link>
                ) : (
                  <p className="mt-2 text-sm font-bold text-muted-foreground">🔒 {xpForLevel(p.level) - data.xp} XP {t("passNeed")}</p>
                )}
              </div>
            );
          })}
        </div>
      </div>

      <p className="mt-6 text-center text-sm font-bold text-muted-foreground">⚠️ {t("limitedWarn")}</p>
    </main>
  );
}
