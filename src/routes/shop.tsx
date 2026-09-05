import { createFileRoute } from "@tanstack/react-router";
import { useApp } from "@/lib/app-state";
import { SHOP_LANGS, SHOP_LESSONS_PER_TOKEN, getLanguage, langName } from "@/lib/languages";

export const Route = createFileRoute("/shop")({
  head: () => ({
    meta: [
      { title: "언어 상점 — 폴라링고" },
      { name: "description", content: "레슨 7개를 완료할 때마다 교환권 1장으로 걸프 아랍어·벵골어·이디시어 등 한정판 언어를 교환하세요." },
      { property: "og:title", content: "언어 상점 — 폴라링고" },
      { property: "og:description", content: "레슨 7개마다 교환권 1장! 한정판 언어를 상점에서 교환하세요." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ShopPage,
});

function ShopPage() {
  const { t, data, shopTokens, buyShopLang } = useApp();
  const nextIn = SHOP_LESSONS_PER_TOKEN - (data.done.length % SHOP_LESSONS_PER_TOKEN);

  return (
    <main className="mx-auto max-w-5xl px-4 pb-16">
      <h1 className="mt-6 font-display text-3xl font-extrabold text-primary">🛒 {t("shopTitle")}</h1>
      <p className="mt-1 text-sm font-bold text-muted-foreground">{t("shopDesc")}</p>

      <div className="card-pop mt-4 flex flex-wrap items-center gap-3 p-4">
        <span className="rounded-full bg-gold/25 px-3 py-1.5 text-sm font-extrabold text-gold-foreground">
          🎟️ {t("shopTokens")} {Math.max(0, shopTokens)}
        </span>
        <span className="text-sm font-bold text-muted-foreground">
          {t("lessonsDone")} {data.done.length} · +{nextIn} {t("shopNeed")}
        </span>
      </div>

      <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {SHOP_LANGS.map((code) => {
          const l = getLanguage(code);
          if (!l) return null;
          const owned = data.shop.includes(code);
          const canBuy = !owned && shopTokens > 0;
          return (
            <div key={code} className={`card-pop p-4 ${owned ? "border-primary" : ""}`}>
              <div className="flex items-center gap-3">
                <span className={`text-3xl ${owned ? "" : "grayscale"}`}>{l.flag}</span>
                <div className="min-w-0">
                  <p className="truncate font-display text-lg font-extrabold">{langName(l, data.ui)}</p>
                  <p className="truncate text-xs font-bold text-muted-foreground">{l.native} · 🎟️ 1</p>
                </div>
              </div>
              <button
                disabled={!canBuy}
                onClick={() => buyShopLang(code)}
                className={`btn-pop mt-3 w-full px-3 py-2 text-sm font-extrabold ${
                  owned
                    ? "bg-secondary"
                    : canBuy
                      ? "bg-primary text-primary-foreground"
                      : "cursor-not-allowed border-2 border-border bg-card opacity-60"
                }`}
              >
                {owned ? `✅ ${t("shopOwned")}` : `🎟️ ${t("shopExchange")}`}
              </button>
            </div>
          );
        })}
      </div>
    </main>
  );
}
