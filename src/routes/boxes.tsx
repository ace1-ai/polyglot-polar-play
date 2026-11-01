import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { useApp } from "@/lib/app-state";
import { getLanguage, langName } from "@/lib/languages";
import { ATTEND_DAYS_PER_TICKET, BOXES, isBoxOpen, LESSONS_PER_TICKET, type BoxDef } from "@/lib/boxes";
import { dayStr } from "@/lib/event";

export const Route = createFileRoute("/boxes")({
  head: () => ({
    meta: [
      { title: "상자 이벤트 — 티켓으로 한정판 언어 뽑기 | Polalingo" },
      { name: "description", content: "레슨 3개 또는 3일 연속 출석으로 티켓을 얻고 아프리카 상자·발칸·핀란드 상자를 열어 한정판 언어를 받으세요." },
      { property: "og:title", content: "상자 이벤트 — Polalingo" },
      { property: "og:description", content: "티켓으로 상자를 열고 한정판 언어를 획득! 중복은 연속학습 방어권으로." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: BoxesPage,
});

function daysLeft(end: string) {
  return Math.max(0, Math.round((new Date(end + "T00:00:00").getTime() - new Date(dayStr() + "T00:00:00").getTime()) / 86400000) + 1);
}

function BoxesPage() {
  const { data, tickets, openBox, user, setActive } = useApp();
  const [opening, setOpening] = useState<string | null>(null);
  const [result, setResult] = useState<{ code: string; dup: boolean } | null>(null);
  const [odds, setOdds] = useState<BoxDef | null>(null);
  const td = dayStr();

  const open = (id: string) => {
    if (tickets <= 0 || opening) return;
    setOpening(id);
    setResult(null);
    setTimeout(() => {
      setResult(openBox(id));
      setOpening(null);
    }, 1800);
  };

  const nextLesson = LESSONS_PER_TICKET - (data.done.length % LESSONS_PER_TICKET);
  const nextAttend = ATTEND_DAYS_PER_TICKET - (data.attendRun % ATTEND_DAYS_PER_TICKET);

  return (
    <main className="mx-auto max-w-4xl px-4 pb-16">
      <h1 className="mt-6 font-display text-3xl font-extrabold text-primary">🎁 상자 이벤트</h1>
      {!user && (
        <p className="mt-3 rounded-2xl bg-destructive/15 p-3 font-bold">
          👀 게스트 모드는 저장되지 않아요. <Link to="/auth" className="underline">로그인</Link>하면 티켓과 언어가 저장돼요.
        </p>
      )}
      <section className="mt-4 grid gap-3 sm:grid-cols-3">
        <div className="card-pop p-4 text-center">
          <div className="text-4xl">🎟️</div>
          <div className="text-3xl font-extrabold">{tickets}</div>
          <div className="font-bold text-muted-foreground">보유 티켓</div>
        </div>
        <div className="card-pop p-4 text-center">
          <div className="text-4xl">🛡️</div>
          <div className="text-3xl font-extrabold">{data.shields}</div>
          <div className="font-bold text-muted-foreground">연속학습 방어권</div>
        </div>
        <div className="card-pop p-4 text-sm font-bold">
          <p>📘 레슨 {LESSONS_PER_TICKET}개 완료 → 티켓 1장 (다음까지 {nextLesson}개)</p>
          <p className="mt-2">📅 {ATTEND_DAYS_PER_TICKET}일 연속 출석 → 티켓 1장 (현재 {data.attendRun}일, 다음까지 {nextAttend}일)</p>
          <p className="mt-2">🔁 중복 당첨 → 방어권 1개</p>
        </div>
      </section>

      <section className="mt-6 grid gap-4 sm:grid-cols-2">
        {BOXES.map((b) => {
          const live = isBoxOpen(b, td);
          return (
            <div key={b.id} className="card-pop p-5">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-xl font-extrabold">{b.icon} {b.ko}</h2>
                <span className="rounded-full bg-gold/25 px-3 py-1 text-xs font-extrabold">
                  {b.end ? (live ? `D-${daysLeft(b.end)}` : td < (b.start ?? "") ? "오픈 예정" : "종료") : "영구"}
                </span>
              </div>
              {b.end && <p className="mt-1 text-sm text-muted-foreground">{b.start} ~ {b.end} (10일 한정)</p>}
              <div className={`my-5 text-center text-8xl ${opening === b.id ? "animate-box-shake" : ""}`}>🎁</div>
              <div className="flex gap-2">
                <button
                  disabled={!live || tickets <= 0 || !!opening}
                  onClick={() => open(b.id)}
                  className="flex-1 rounded-2xl bg-primary px-4 py-4 text-lg font-extrabold text-primary-foreground disabled:opacity-40"
                >
                  🎟️ 티켓 1장으로 열기
                </button>
                <button onClick={() => setOdds(b)} className="rounded-2xl border-2 border-border bg-card px-4 py-4 font-extrabold">
                  📊 확률표
                </button>
              </div>
            </div>
          );
        })}
      </section>

      {odds && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/50 p-4" onClick={() => setOdds(null)}>
          <div className="card-pop w-full max-w-md bg-card p-5" onClick={(e) => e.stopPropagation()}>
            <h3 className="font-display text-xl font-extrabold">📊 {odds.ko} 확률표</h3>
            <table className="mt-3 w-full text-left font-bold">
              <thead><tr className="border-b border-border"><th className="py-2">언어</th><th className="py-2 text-right">확률</th></tr></thead>
              <tbody>
                {odds.items.map((it) => {
                  const l = getLanguage(it.code);
                  return (
                    <tr key={it.code} className="border-b border-border/50">
                      <td className="py-2">{l?.flag} {l ? langName(l, data.ui) : it.code} {data.unlocked.includes(it.code) && "✅"}</td>
                      <td className="py-2 text-right">{it.pct}%</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
            <p className="mt-3 text-sm text-muted-foreground">이미 가진 언어가 나오면 연속학습 방어권 1개를 받아요.</p>
            <button onClick={() => setOdds(null)} className="mt-4 w-full rounded-2xl bg-primary py-3 font-extrabold text-primary-foreground">닫기</button>
          </div>
        </div>
      )}

      {(opening || result) && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/60 p-4">
          <div className="relative flex w-full max-w-sm flex-col items-center overflow-hidden rounded-3xl bg-card p-8 text-center">
            {opening ? (
              <>
                <div className="text-9xl animate-box-shake">🎁</div>
                <p className="mt-4 text-lg font-extrabold">상자를 여는 중…</p>
              </>
            ) : result ? (
              <>
                <div className="pointer-events-none absolute -inset-24 animate-rays bg-[conic-gradient(var(--gold),transparent_15%,var(--gold)_30%,transparent_45%,var(--gold)_60%,transparent_75%,var(--gold)_90%,transparent)] opacity-40" />
                <div className="relative animate-box-burst text-9xl">{getLanguage(result.code)?.flag ?? "✨"}</div>
                <p className="relative mt-4 text-2xl font-extrabold">
                  {(() => { const l = getLanguage(result.code); return l ? langName(l, data.ui) : result.code; })()}
                </p>
                <p className="relative mt-2 font-bold">{result.dup ? "중복! 🛡️ 연속학습 방어권 +1" : "🎉 새 언어 해금!"}</p>
                <div className="relative mt-5 flex w-full gap-2">
                  {!result.dup && (
                    <button onClick={() => { setActive(result.code); setResult(null); }} className="flex-1 rounded-2xl bg-success px-3 py-3 font-extrabold">
                      바로 배우기
                    </button>
                  )}
                  <button onClick={() => setResult(null)} className="flex-1 rounded-2xl bg-primary px-3 py-3 font-extrabold text-primary-foreground">확인</button>
                </div>
              </>
            ) : null}
          </div>
        </div>
      )}
    </main>
  );
}
