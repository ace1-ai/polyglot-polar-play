import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { useApp } from "@/lib/app-state";
import { LANGUAGES, langName, UNITS, isLimited, isVipLang } from "@/lib/languages";
import { VipUnlock, VipTrial } from "@/components/VipUnlock";

export const Route = createFileRoute("/languages")({
  head: () => ({
    meta: [
      { title: "언어 추가 & 교체 — Polalingo" },
      { name: "description", content: "아랍어부터 태툼어까지 모든 언어를 자유롭게 추가하고 교체하세요." },
      { property: "og:title", content: "언어 추가 & 교체 — Polalingo" },
      { property: "og:description", content: "여행 언어를 자유롭게 추가하고 교체하세요." },
    ],
  }),
  component: LanguagesPage,
});

function LanguagesPage() {
  const { t, data, toggleLang, setActive, isDone, isUnlocked, markVipTrial } = useApp();
  const navigate = useNavigate();
  const [q, setQ] = useState("");
  const [vipTrial, setVipTrial] = useState<string | null>(null);
  const [vipLock, setVipLock] = useState<string | null>(null);
  const query = q.trim().toLowerCase();
  const list = LANGUAGES.filter(
    (l) =>
      !query ||
      l.native.toLowerCase().includes(query) ||
      l.code.includes(query) ||
      Object.values(l.names).some((n) => n.toLowerCase().includes(query)),
  );

  return (
    <main className="mx-auto max-w-5xl px-4 pb-16">
      <h1 className="mt-6 font-display text-3xl font-extrabold text-primary">
        {t("languages")} <span className="text-base text-muted-foreground">{LANGUAGES.length} {t("totalLangs")}</span>
      </h1>
      <input
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder={t("search")}
        className="mt-4 w-full rounded-2xl border-2 border-border bg-card px-4 py-3 font-bold outline-none focus:border-primary"
      />

      <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((l) => {
          const added = data.myLangs.includes(l.code);
          const cnt = UNITS.filter((u) => isDone(l.code, u.id)).length;
          const limited = isLimited(l.code);
          const vip = isVipLang(l.code);
          const vipLocked = vip && !isUnlocked(l.code);
          const locked = !vip && !isUnlocked(l.code);
          if (vipLocked) {
            return (
              <div key={l.code} className="card-pop border-2 border-gold p-4">
                <div className="flex items-center gap-3">
                  <span className="text-3xl">{l.flag}</span>
                  <div className="min-w-0">
                    <p className="truncate font-display text-lg font-extrabold">{langName(l, data.ui)}</p>
                    <p className="truncate text-xs font-extrabold text-gold-foreground">💎 {t("vipTag")} · 🔒 {t("locked")}</p>
                  </div>
                </div>
                <button
                  onClick={() => { setVipTrial(l.code); }}
                  className="btn-pop mt-3 block w-full bg-gold px-3 py-2 text-center text-sm font-extrabold text-foreground"
                >
                  🎁 {data.vipTrialDone.includes(l.code) ? t("vipPlayAgain") : t("vipPlay")}
                </button>
              </div>
            );
          }
          if (locked) {
            return (
              <div key={l.code} className="card-pop border-dashed p-4 opacity-80">
                <div className="flex items-center gap-3">
                  <span className="text-3xl grayscale">{l.flag}</span>
                  <div className="min-w-0">
                    <p className="truncate font-display text-lg font-extrabold">{langName(l, data.ui)}</p>
                    <p className="truncate text-xs font-bold text-muted-foreground">🍂 {t("limited")} · {t("lockedHint")}</p>
                  </div>
                </div>
                <Link to="/boxes" className="btn-pop mt-3 block bg-gold px-3 py-2 text-center text-sm font-extrabold text-foreground">
                  🎁 {data.ui === "ko" ? "상자로 해금하기" : "Unlock via Boxes"}
                </Link>
              </div>
            );
          }
          return (
            <div key={l.code} className={`card-pop p-4 ${data.active === l.code ? "border-primary" : ""}`}>
              <div className="flex items-center gap-3">
                <span className="text-3xl">{l.flag}</span>
                <div className="min-w-0">
                  <p className="truncate font-display text-lg font-extrabold">{langName(l, data.ui)}</p>
                  <p className="truncate text-xs font-bold text-muted-foreground">
                    {vip ? `💎 ${t("vipTag")} · ` : ""}{limited ? `🍂 ${t("limited")} · ` : ""}{l.native} · {cnt}/{UNITS.length}
                  </p>
                </div>
              </div>
              <div className="mt-3 flex gap-2">
                <button
                  onClick={() => { setActive(l.code); void navigate({ to: "/learn" }); }}
                  className="btn-pop flex-1 bg-primary px-3 py-2 text-sm text-primary-foreground shadow-[0_4px_0_0_oklch(0.5_0.14_240)]"
                >
                  {data.active === l.code ? t("continue") : t("switchLang")}
                </button>
                <button
                  onClick={() => toggleLang(l.code)}
                  className={`btn-pop border-2 border-border px-3 py-2 text-sm ${added ? "bg-secondary" : "bg-card"}`}
                >
                  {added ? `− ${t("remove")}` : `+ ${t("add")}`}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {vipTrial && (
        <VipTrial
          code={vipTrial}
          onDone={() => {
            markVipTrial(vipTrial);
            setVipLock(vipTrial);
            setVipTrial(null);
          }}
        />
      )}
      {vipLock && <VipUnlock code={vipLock} onClose={() => setVipLock(null)} />}
    </main>
  );
}
