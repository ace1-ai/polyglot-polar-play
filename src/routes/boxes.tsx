import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { useApp } from "@/lib/app-state";
import { getLanguage, langName } from "@/lib/languages";
import { ATTEND_DAYS_PER_TICKET, BOXES, isBoxOpen, LESSONS_PER_TICKET, type BoxDef } from "@/lib/boxes";
import { dayStr } from "@/lib/event";
import { bt, boxNames } from "@/lib/i18n-boxes";
import { parseBoost } from "@/lib/boxes";
import { rewardLanguages } from "@/lib/boxes";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/boxes")({
  head: () => ({
    meta: [
      { title: "상자 이벤트 — 티켓으로 한정판 언어 뽑기 | Polalingo" },
      { name: "description", content: "레슨 3개 또는 3일 연속 출석으로 티켓을 얻고, 12월 10일까지 네 언어 한정판 상자를 열어 보세요." },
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
  const navigate = useNavigate();
  const { data, tickets, openBox, user, setActive } = useApp();
  const [opening, setOpening] = useState<string | null>(null);
  const [result, setResult] = useState<{ code: string; dup: boolean } | null>(null);
  const [odds, setOdds] = useState<BoxDef | null>(null);
  const td = dayStr();
  const ui = data.ui;
  const t = (k: Parameters<typeof bt>[1], v: Record<string, string | number> = {}) => bt(ui, k, v);
  const bname = (b: BoxDef) => boxNames[b.id]?.[ui] ?? boxNames[b.id]?.["en"] ?? b.en;
  const itemLabel = (code: string) => {
    const bo = parseBoost(code);
    if (bo) return `⚡ ${t("xpItem", { m: bo.mult, d: bo.days })}`;
    if (code === "shield") return t("shieldWin");
    if (code === "heritage-bundle") return rewardLanguages(code).map((lang) => {
      const l = getLanguage(lang);
      return l ? `${l.flag} ${langName(l, ui)}` : lang;
    }).join(" + ");
    const l = getLanguage(code);
    return l ? `${l.flag} ${langName(l, ui)}` : code;
  };
  const boostLeft = (data.boostUntil ?? 0) - Date.now();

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
      <h1 className="mt-6 font-display text-3xl font-extrabold text-primary">{t("title")}</h1>
      {boostLeft > 0 && <p className="mt-3 rounded-2xl bg-gold/25 p-3 font-extrabold">{t("boostActive", { m: data.boostMult ?? 1, h: Math.ceil(boostLeft / 3600000) })}</p>}
      {!user && (
        <p className="mt-3 rounded-2xl bg-destructive/15 p-3 font-bold">
          {t("guest")} <Link to="/auth" className="underline">{t("login")}</Link>
        </p>
      )}
      <section className="mt-4 grid gap-3 sm:grid-cols-3">
        <div className="card-pop p-4 text-center">
          <div className="text-4xl">🎟️</div>
          <div className="text-3xl font-extrabold">{tickets}</div>
          <div className="font-bold text-muted-foreground">{t("tickets")}</div>
        </div>
        <div className="card-pop p-4 text-center">
          <div className="text-4xl">🛡️</div>
          <div className="text-3xl font-extrabold">{data.shields}</div>
          <div className="font-bold text-muted-foreground">{t("shields")}</div>
        </div>
        <div className="card-pop p-4 text-sm font-bold">
          <p>{t("ruleLesson", { a: LESSONS_PER_TICKET, b: nextLesson })}</p>
          <p className="mt-2">{t("ruleAttend", { a: ATTEND_DAYS_PER_TICKET, b: nextAttend, c: data.attendRun })}</p>
          <p className="mt-2">{t("ruleDup")}</p>
        </div>
      </section>

      <section className="mt-6 grid gap-4 sm:grid-cols-2">
        {BOXES.map((b) => {
          const live = isBoxOpen(b, td);
          return (
            <div key={b.id} className="card-pop p-5">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <h2 className="min-w-0 font-display text-xl font-extrabold">{b.icon} {bname(b)}</h2>
                <span className="shrink-0 rounded-full bg-gold/25 px-3 py-1 text-xs font-extrabold">
                  {b.end ? (live ? `D-${daysLeft(b.end)}` : td < (b.start ?? "") ? t("soon") : t("ended")) : t("forever")}
                </span>
              </div>
              {b.end && <p className="mt-1 text-sm text-muted-foreground">{b.start} ~ {b.end} ({t("limited")})</p>}
              {b.id === "heritage" && <p className="mt-3 break-words text-sm font-bold">{itemLabel("heritage-bundle")} · 100%</p>}
              <div className={`my-5 text-center text-8xl ${opening === b.id ? "animate-box-shake" : ""}`}>🎁</div>
              <div className="flex gap-2">
                <Button
                  disabled={!live || tickets <= 0 || !!opening}
                  onClick={() => open(b.id)}
                  className="h-auto min-w-0 flex-1 whitespace-normal rounded-2xl bg-primary px-4 py-4 text-lg font-extrabold text-primary-foreground disabled:opacity-40"
                >
                  {t("openBtn")}
                </Button>
                <Button variant="outline" onClick={() => setOdds(b)} className="h-auto whitespace-normal rounded-2xl border-2 border-border bg-card px-4 py-4 font-extrabold">
                  {t("odds")}
                </Button>
              </div>
            </div>
          );
        })}
      </section>

      {odds && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/50 p-4" onClick={() => setOdds(null)}>
          <div className="card-pop w-full max-w-md bg-card p-5" onClick={(e) => e.stopPropagation()}>
            <h3 className="font-display text-xl font-extrabold">📊 {bname(odds)} — {t("oddsOf")}</h3>
            <table className="mt-3 w-full text-left font-bold">
              <thead><tr className="border-b border-border"><th className="py-2">{t("item")}</th><th className="py-2 text-right">{t("chance")}</th></tr></thead>
              <tbody>
                {odds.items.map((it) => {
                  return (
                    <tr key={it.code} className="border-b border-border/50">
                      <td className="py-2">{itemLabel(it.code)} {rewardLanguages(it.code).every((code) => data.unlocked.includes(code)) && "✅"}</td>
                      <td className="py-2 text-right">{it.pct}%</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
            <p className="mt-3 text-sm text-muted-foreground">{t("dupNote")}</p>
            <Button onClick={() => setOdds(null)} className="mt-4 h-auto w-full rounded-2xl bg-primary py-3 font-extrabold text-primary-foreground">{t("close")}</Button>
          </div>
        </div>
      )}

      {(opening || result) && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/60 p-4">
          <div className="relative flex w-full max-w-sm flex-col items-center overflow-hidden rounded-3xl bg-card p-8 text-center">
            {opening ? (
              <>
                <div className="text-9xl animate-box-shake">🎁</div>
                <p className="mt-4 text-lg font-extrabold">{t("opening")}</p>
              </>
            ) : result ? (
              <>
                <div className="pointer-events-none absolute -inset-24 animate-rays bg-[conic-gradient(var(--gold),transparent_15%,var(--gold)_30%,transparent_45%,var(--gold)_60%,transparent_75%,var(--gold)_90%,transparent)] opacity-40" />
                <div className="relative animate-box-burst text-9xl">{parseBoost(result.code) ? "⚡" : result.code === "shield" ? "🛡️" : getLanguage(result.code)?.flag ?? "✨"}</div>
                <p className="relative mt-4 text-xl font-extrabold">
                  {itemLabel(result.code)}
                </p>
                <p className="relative mt-2 font-bold">{(() => { const bo = parseBoost(result.code); return bo ? t("boost", { m: bo.mult, d: bo.days }) : result.code === "shield" ? t("shieldWin") : result.dup ? t("dup") : t("newLang"); })()}</p>
                <div className="relative mt-5 flex w-full gap-2">
                  {!result.dup && getLanguage(rewardLanguages(result.code)[0] ?? "") && (
                    <Button onClick={() => { const first = rewardLanguages(result.code)[0]; if (first) setActive(first); setResult(null); void navigate({ to: "/learn" }); }} className="h-auto flex-1 whitespace-normal rounded-2xl bg-success px-3 py-3 font-extrabold">
                      {t("learnNow")}
                    </Button>
                  )}
                  <Button onClick={() => setResult(null)} className="h-auto flex-1 whitespace-normal rounded-2xl bg-primary px-3 py-3 font-extrabold text-primary-foreground">{t("ok")}</Button>
                </div>
              </>
            ) : null}
          </div>
        </div>
      )}
    </main>
  );
}
