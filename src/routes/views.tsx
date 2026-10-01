import { createFileRoute, Link } from "@tanstack/react-router";
import { useApp } from "@/lib/app-state";
import { getLanguage, langName } from "@/lib/languages";
import { isViewsActive, viewsDaysLeft, VIEWS_START, VIEWS_END, VIEW_REWARDS } from "@/lib/event";

export const Route = createFileRoute("/views")({
  head: () => ({
    meta: [
      { title: "40일 조회수 이벤트 — Polalingo" },
      { name: "description", content: "전 세계 방문자 100·200·300·400명 달성 시 중남미 스페인어, 브라질 포르투갈어, 아이티 크리올어, 아일랜드어를 받으세요." },
      { property: "og:title", content: "40일 조회수 이벤트 — Polalingo" },
      { property: "og:description", content: "전 세계 방문자 수에 따라 한정판 언어 4종을 해금하세요." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ViewsPage,
});

function ViewsPage() {
  const { data, t, isUnlocked, setActive, views } = useApp();
  const viewsOn = isViewsActive();
  return (
    <main className="mx-auto max-w-3xl px-4 py-8">
      <h2 className="font-display text-2xl font-extrabold">👀 조회수 이벤트 · Views Event</h2>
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

    </main>
  );
}
