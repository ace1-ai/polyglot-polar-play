import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import bear from "@/assets/bear.png";
import { useApp } from "@/lib/app-state";
import { buildBoard } from "@/lib/leaderboard";

export const Route = createFileRoute("/ranking")({
  head: () => ({
    meta: [
      { title: "실시간 랭킹 — Polalingo" },
      { name: "description", content: "전 세계 학습자와 실시간으로 XP 랭킹을 겨뤄보세요." },
      { property: "og:title", content: "실시간 랭킹 — Polalingo" },
      { property: "og:description", content: "전 세계 학습자와 실시간 XP 랭킹 대결." },
    ],
  }),
  component: RankingPage,
});

function RankingPage() {
  const { t, data } = useApp();
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setTick((v) => v + 1), 5000);
    return () => clearInterval(id);
  }, []);

  const rows = buildBoard(tick, data.name || t("you"), data.xp);

  return (
    <main className="mx-auto max-w-2xl px-4 pb-16">
      <div className="mt-6 flex items-center gap-4">
        <img src={bear} alt="" width={768} height={768} loading="lazy" className="h-16 w-16" />
        <div>
          <h1 className="font-display text-3xl font-extrabold text-primary">{t("ranking")}</h1>
          <p className="text-sm font-bold text-muted-foreground">
            <span className="mr-1 inline-block h-2 w-2 animate-pulse rounded-full bg-success align-middle" />
            {t("liveNote")}
          </p>
        </div>
      </div>

      <div className="mt-5 card-pop divide-y-2 divide-border overflow-hidden">
        {rows.map((r, i) => (
          <div key={r.name} className={`flex items-center gap-3 px-4 py-3 ${r.me ? "bg-secondary" : ""}`}>
            <span className={`w-8 text-center font-display text-lg font-extrabold ${i < 3 ? "text-gold-foreground" : "text-muted-foreground"}`}>
              {i === 0 ? "🥇" : i === 1 ? "🥈" : i === 2 ? "🥉" : i + 1}
            </span>
            <span className="text-xl">{r.flag}</span>
            <span className="font-extrabold">{r.me ? `${r.name} (${t("you")})` : r.name}</span>
            <span className="ml-auto font-display font-extrabold text-primary">⭐ {r.xp}</span>
          </div>
        ))}
      </div>

      <div className="mt-5 card-pop p-5 text-center">
        <p className="font-display text-lg font-extrabold">🔥 {t("streak")}: {data.streak} {t("days")}</p>
        <p className="text-sm font-bold text-muted-foreground">⭐ {data.xp} {t("xp")}</p>
      </div>
    </main>
  );
}
