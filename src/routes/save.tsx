import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import bear from "@/assets/bear.png";
import { useApp } from "@/lib/app-state";
import { getLanguage, langName, REFERRAL_LANG, SHARE_LANG } from "@/lib/languages";

export const Route = createFileRoute("/save")({
  head: () => ({
    meta: [
      { title: "공유 · 저장 — 폴라링고" },
      { name: "description", content: "친구에게 폴라링고를 공유하고 투르크멘어를 받으세요. 학습 기록을 코드로 저장하고 불러올 수 있어요." },
      { property: "og:title", content: "공유 · 저장 — 폴라링고" },
      { property: "og:description", content: "공유하면 투르크멘어, 초대받아 들어오면 벨라루스어! 학습 기록은 코드로 저장하세요." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: SavePage,
});

function SavePage() {
  const { t, data, claimShare, exportSave, importSave } = useApp();
  const [code, setCode] = useState("");
  const [msg, setMsg] = useState("");

  const tkLang = getLanguage(SHARE_LANG);
  const beLang = getLanguage(REFERRAL_LANG);

  const shareLink = typeof window === "undefined" ? "" : `${window.location.origin}/?ref=${data.playerId.slice(0, 8)}`;

  const doShare = async () => {
    try {
      if (typeof navigator !== "undefined" && navigator.share) {
        await navigator.share({ title: "폴라링고", text: t("shareText"), url: shareLink });
      } else {
        await navigator.clipboard.writeText(shareLink);
      }
      claimShare();
      setMsg(t("shareDone"));
    } catch {
      try {
        await navigator.clipboard.writeText(shareLink);
        claimShare();
        setMsg(t("shareDone"));
      } catch {
        setMsg(shareLink);
      }
    }
  };

  const doExport = async () => {
    const c = exportSave();
    setCode(c);
    try {
      await navigator.clipboard.writeText(c);
      setMsg(t("saveCopied"));
    } catch {
      setMsg(t("saveMade"));
    }
  };

  return (
    <main className="mx-auto max-w-2xl px-4 pb-16">
      <section className="mt-6 card-pop flex items-center gap-4 p-6">
        <img src={bear} alt="" width={1024} height={1024} className="h-20 w-20 animate-float" />
        <div>
          <h1 className="font-display text-2xl font-extrabold text-primary">{t("shareSaveTitle")}</h1>
          <p className="mt-1 text-sm font-bold text-muted-foreground">{t("shareSaveDesc")}</p>
        </div>
      </section>

      <section className="mt-6 card-pop p-6">
        <h2 className="font-display text-xl font-extrabold">🔗 {t("shareTitle")}</h2>
        <p className="mt-1 text-sm font-bold text-muted-foreground">{t("shareRule")}</p>
        <div className="mt-4 grid gap-2 sm:grid-cols-2">
          <div className={`rounded-2xl border-2 p-4 ${data.shared ? "border-success bg-success/15" : "border-border bg-card"}`}>
            <p className="font-display text-lg font-extrabold">
              {tkLang?.flag} {tkLang ? langName(tkLang, data.ui) : SHARE_LANG}
            </p>
            <p className="text-xs font-bold text-muted-foreground">
              {t("shareReward")} · {data.shared ? t("claimed") : t("notYet")}
            </p>
          </div>
          <div className={`rounded-2xl border-2 p-4 ${data.referred ? "border-success bg-success/15" : "border-border bg-card"}`}>
            <p className="font-display text-lg font-extrabold">
              {beLang?.flag} {beLang ? langName(beLang, data.ui) : REFERRAL_LANG}
            </p>
            <p className="text-xs font-bold text-muted-foreground">
              {t("referReward")} · {data.referred ? t("claimed") : t("notYet")}
            </p>
          </div>
        </div>
        <button
          onClick={doShare}
          className="btn-pop mt-4 w-full bg-primary px-5 py-3 text-primary-foreground shadow-[0_4px_0_0_oklch(0.5_0.14_240)]"
        >
          🔗 {t("shareBtn")}
        </button>
        <p className="mt-2 break-all text-xs font-bold text-muted-foreground">{shareLink}</p>
      </section>

      <section className="mt-6 card-pop p-6">
        <h2 className="font-display text-xl font-extrabold">💾 {t("saveTitle")}</h2>
        <p className="mt-1 text-sm font-bold text-muted-foreground">{t("saveDesc")}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          <button onClick={doExport} className="btn-pop bg-accent px-4 py-2 text-sm text-accent-foreground shadow-[0_4px_0_0_oklch(0.65_0.12_190)]">
            ⬇️ {t("saveExport")}
          </button>
          <button
            onClick={() => setMsg(importSave(code) ? t("saveLoaded") : t("saveBad"))}
            disabled={!code.trim()}
            className="btn-pop border-2 border-border bg-card px-4 py-2 text-sm disabled:opacity-40"
          >
            ⬆️ {t("saveImport")}
          </button>
        </div>
        <textarea
          value={code}
          onChange={(e) => setCode(e.target.value)}
          rows={4}
          placeholder={t("savePlaceholder")}
          className="mt-3 w-full break-all rounded-2xl border-2 border-border bg-card px-4 py-3 text-xs font-bold outline-none focus:border-primary"
        />
        {msg && <p className="mt-3 rounded-2xl bg-secondary px-4 py-3 text-sm font-extrabold">{msg}</p>}
      </section>
    </main>
  );
}
