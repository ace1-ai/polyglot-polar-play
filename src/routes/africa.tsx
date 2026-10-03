import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { useApp } from "@/lib/app-state";
import { getLanguage, langName, isLimited } from "@/lib/languages";
import { AFRICA_CHECKIN_GOAL, AFRICA_LESSON_GOAL, AFRICA_CHECKIN_LANG, AFRICA_LESSON_LANG, AFRICA_COLLECT_REWARDS, AFRICA_LESSON_REWARDS, dayStr } from "@/lib/event";

export const Route = createFileRoute("/africa")({
  head: () => ({
    meta: [
      { title: "아프리카 이벤트 — Polalingo" },
      { name: "description", content: "출석 3회로 줄루어, 레슨 3회 완료로 아프리칸스어 한정판 언어를 받으세요." },
      { property: "og:title", content: "아프리카 이벤트 — Polalingo" },
      { property: "og:description", content: "출석 3회 줄루어, 레슨 3회 아프리칸스어 한정판 해금!" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AfricaPage,
});

function AfricaPage() {
  const { data, t, isUnlocked, setActive, claimAfrica } = useApp();
  const [msg, setMsg] = useState("");
  const days = data.africaDays ?? [];
  const checked = days.includes(dayStr());
  const owned = data.unlocked.filter((c) => isLimited(c) && !AFRICA_COLLECT_REWARDS.some((r) => r.code === c)).length;
  const items = [
    { code: AFRICA_CHECKIN_LANG, label: "📅 출석", cur: days.length, goal: AFRICA_CHECKIN_GOAL },
    ...AFRICA_LESSON_REWARDS.map((r) => ({ code: r.code, label: "📘 레슨", cur: data.done.length, goal: r.lessons })),
    ...AFRICA_COLLECT_REWARDS.map((r) => ({ code: r.code, label: "💎 한정판", cur: owned, goal: r.count })),
  ];
  return (
    <main className="mx-auto max-w-3xl px-4 py-8">
      <h1 className="font-display text-3xl font-extrabold">🌍 아프리카 이벤트</h1>
      <p className="mt-1 text-sm font-bold text-muted-foreground">출석 3회 → 줄루어 · 레슨 3/6/8/10회 → 아프리칸스어/아파르어/르완다어/베르베르어 · 한정판 2개 → 암하라어 · 3개 → 소말리어 · 5개 → 티그리냐어</p>
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        {items.map((it) => {
          const l = getLanguage(it.code)!;
          const got = isUnlocked(it.code);
          return (
            <div key={it.code} className={`card-pop p-5 text-center ${got ? "border-success bg-success/15" : ""}`}>
              <p className="text-xs font-extrabold text-muted-foreground">{it.label} {Math.min(it.cur, it.goal)}/{it.goal}</p>
              <p className={`mt-1 text-4xl ${got ? "" : "opacity-40 grayscale"}`}>{l.flag}</p>
              <p className="font-display text-lg font-extrabold">{langName(l, data.ui)}</p>
              <div className="mt-2 h-3 overflow-hidden rounded-full bg-secondary">
                <div className="h-full rounded-full bg-success" style={{ width: `${Math.min(100, (it.cur / it.goal) * 100)}%` }} />
              </div>
              {got && (
                <Link to="/learn" onClick={() => setActive(it.code)} className="btn-pop mt-3 inline-block bg-primary px-3 py-2 text-sm text-primary-foreground">
                  {t("start")}
                </Link>
              )}
            </div>
          );
        })}
      </div>
      <button
        onClick={() => setMsg(claimAfrica() ? "✅ 출석 완료!" : "")}
        disabled={checked || days.length >= AFRICA_CHECKIN_GOAL}
        className="btn-pop mt-5 w-full bg-gold px-5 py-3 font-extrabold text-foreground disabled:opacity-40"
      >
        {days.length >= AFRICA_CHECKIN_GOAL ? "🎉 출석 완료" : checked ? t("comeTomorrow") : "📅 오늘 출석하기"}
      </button>
      {msg && <p className="mt-2 text-center font-bold text-success">{msg}</p>}
    </main>
  );
}
