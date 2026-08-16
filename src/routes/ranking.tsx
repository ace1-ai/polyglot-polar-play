import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import bear from "@/assets/bear.png";
import { useApp } from "@/lib/app-state";
import { heartbeat } from "@/lib/players.functions";
import { getLanguage, langName } from "@/lib/languages";
import type { BoardRow } from "@/lib/players.server";

export const Route = createFileRoute("/ranking")({
  head: () => ({
    meta: [
      { title: "실시간 랭킹 — 폴라링고" },
      { name: "description", content: "지금 폴라링고에 접속해 학습 중인 실제 참가자들의 XP 순위를 5초마다 실시간으로 확인하세요." },
      { property: "og:title", content: "실시간 랭킹 — 폴라링고" },
      { property: "og:description", content: "지금 접속 중인 실제 참가자 기준 실시간 XP 순위." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Ranking,
});

function Ranking() {
  const { t, data, ready } = useApp();
  const beat = useServerFn(heartbeat);
  const [rows, setRows] = useState<BoardRow[]>([]);
  const [online, setOnline] = useState(0);
  const [loading, setLoading] = useState(true);
  const busy = useRef(false);

  useEffect(() => {
    if (!ready || !data.playerId) return;
    let alive = true;

    const ping = async () => {
      if (busy.current) return;
      busy.current = true;
      try {
        const res = await beat({
          data: {
            id: data.playerId,
            name: data.name || "Learner",
            flag: "🐻‍❄️",
            xp: data.xp,
            streak: data.streak,
            learning: data.active || null,
          },
        });
        if (!alive) return;
        setRows(res.rows);
        setOnline(res.online);
      } catch {
        /* network hiccup — keep last board */
      } finally {
        busy.current = false;
        if (alive) setLoading(false);
      }
    };

    void ping();
    const id = setInterval(ping, 5000);
    return () => {
      alive = false;
      clearInterval(id);
    };
  }, [ready, data.playerId, data.name, data.xp, data.streak, data.active, beat]);

  const medal = (i: number) => (i === 0 ? "🥇" : i === 1 ? "🥈" : i === 2 ? "🥉" : `${i + 1}`);

  return (
    <main className="mx-auto max-w-3xl px-4 pb-16">
      <div className="mt-6 flex items-center gap-3">
        <img src={bear} alt="폴라링고 북극곰 마스코트" width={1024} height={1024} loading="lazy" className="h-14 w-14" />
        <div>
          <h1 className="font-display text-2xl font-extrabold">🏆 {t("chRank")}</h1>
          <p className="text-sm font-bold text-muted-foreground">{t("liveNote")}</p>
        </div>
        <span className="ml-auto flex items-center gap-1.5 rounded-full bg-success/25 px-3 py-1.5 text-sm font-extrabold">
          <span className="inline-block h-2 w-2 animate-pulse rounded-full bg-success-foreground" />
          {online} {t("online")}
        </span>
      </div>

      <div className="mt-5 card-pop divide-y-2 divide-border overflow-hidden">
        {loading && rows.length === 0 && (
          <p className="p-8 text-center font-bold text-muted-foreground">…</p>
        )}
        {!loading && rows.length === 0 && (
          <div className="p-8 text-center">
            <p className="font-bold text-muted-foreground">{t("liveEmpty")}</p>
            <Link to="/learn" className="btn-pop mt-4 inline-block bg-primary px-5 py-3 text-primary-foreground shadow-[0_4px_0_0_oklch(0.5_0.14_240)]">
              {t("heroCta")}
            </Link>
          </div>
        )}
        {rows.map((r, i) => {
          const me = r.id === data.playerId;
          const l = r.learning ? getLanguage(r.learning) : undefined;
          return (
            <div key={r.id} className={`flex items-center gap-3 px-4 py-3 ${me ? "bg-secondary" : ""}`}>
              <span className="w-8 text-center font-display text-lg font-extrabold">{medal(i)}</span>
              <span className="text-xl">{r.flag}</span>
              <span className="truncate font-extrabold">
                {me ? `${t("you")} · ` : ""}{r.name}
              </span>
              {l && (
                <span className="hidden rounded-full bg-muted px-2 py-0.5 text-xs font-bold text-muted-foreground sm:inline">
                  {l.flag} {langName(l, data.ui)}
                </span>
              )}
              <span className="ml-auto shrink-0 font-display font-extrabold text-primary">⭐ {r.xp}</span>
              <span className="hidden shrink-0 text-sm font-bold text-muted-foreground sm:inline">🔥 {r.streak}</span>
            </div>
          );
        })}
      </div>
    </main>
  );
}
