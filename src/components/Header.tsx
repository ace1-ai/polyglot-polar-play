import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import bear from "@/assets/bear.png";
import { useApp } from "@/lib/app-state";
import { UI_LANGS, type UiLang } from "@/lib/i18n";
import { socialText } from "@/lib/i18n-social";
import { LANGUAGES, getLanguage, langName } from "@/lib/languages";
import { heartbeat } from "@/lib/players.functions";
import { registerVisit } from "@/lib/visitors.functions";
import { Button } from "@/components/ui/button";
import { PlayerAvatar } from "@/components/PlayerAvatar";
import { UserPlus } from "lucide-react";

export function Header() {
  const { data, ready, t, setUi, setActive, setViews, user, signOut } = useApp();
  const [openUi, setOpenUi] = useState(false);
  const [openLang, setOpenLang] = useState(false);
  const active = getLanguage(data.active);
  const beat = useServerFn(heartbeat);
  const visit = useServerFn(registerVisit);
  useEffect(() => {
    if (!ready || !data.playerId) return;
    void visit({ data: { id: data.playerId } }).then((r) => setViews(r.views)).catch(() => {});
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ready, data.playerId]);

  // Announce this visitor so the live ranking reflects real participants.
  useEffect(() => {
    if (!ready || !data.playerId) return;
    let alive = true;
    const ping = () => {
      void beat({
        data: {
          id: data.playerId,
          name: data.name || "Learner",
          flag: "🐻‍❄️",
          xp: data.xp,
          streak: data.streak,
          learning: data.active || null,
        },
      }).catch(() => {});
    };
    ping();
    const id = setInterval(() => alive && ping(), 60000);
    return () => {
      alive = false;
      clearInterval(id);
    };
  }, [ready, data.playerId, data.name, data.xp, data.streak, data.active, beat]);

  return (
    <header className="sticky top-0 z-40 border-b-2 border-border bg-card/90 backdrop-blur">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center gap-1 px-3 py-2">
        <Link to="/" className="flex items-center gap-2">
          <img src={bear} alt="폴라링고 북극곰 마스코트 로" width={1024} height={1024} className="h-10 w-10" />
          <span className="font-display text-xl font-extrabold text-primary">{t("app")}</span>
        </Link>

        <nav className="order-last flex w-full flex-wrap items-center gap-1.5 pt-2 text-sm font-extrabold">
          <Button asChild variant="outline" className="h-11 font-extrabold"><Link to="/friends"><UserPlus />{socialText(data.ui, "friends")}</Link></Button>
          <Button asChild variant="outline" className="h-11 font-extrabold"><Link to="/avatars"><PlayerAvatar avatar={data.avatar} className="h-7 w-7" />{socialText(data.ui, "avatarPass")}</Link></Button>
          <Link to="/" className="rounded-xl border-2 border-border bg-card px-3 py-2 hover:bg-secondary" activeProps={{ className: "bg-secondary text-primary" }}>
            🏠 {t("chHome")}
          </Link>
          <Link to="/languages" className="rounded-xl border-2 border-border bg-card px-3 py-2 hover:bg-secondary" activeProps={{ className: "bg-secondary text-primary" }}>
            🌍 {t("chSelect")}
          </Link>
          <Link to="/curriculum" className="rounded-xl border-2 border-border bg-card px-3 py-2 hover:bg-secondary" activeProps={{ className: "bg-secondary text-primary" }}>
            📘 {t("curriculum")}
          </Link>
          <Link to="/learn" className="rounded-xl border-2 border-border bg-card px-3 py-2 hover:bg-secondary" activeProps={{ className: "bg-secondary text-primary" }}>
            🎮 {t("chLearn")}
          </Link>
          <Link to="/save" className="rounded-xl border-2 border-border bg-card px-3 py-2 hover:bg-secondary" activeProps={{ className: "bg-secondary text-primary" }}>
            💾 {t("shareSave")}
          </Link>
          <Link to="/grammar" className="rounded-xl border-2 border-border bg-card px-3 py-2 hover:bg-secondary" activeProps={{ className: "bg-secondary text-primary" }}>
            📚 {t("grammar")}
          </Link>
          <Link to="/alphabet" className="rounded-xl border-2 border-border bg-card px-3 py-2 hover:bg-secondary" activeProps={{ className: "bg-secondary text-primary" }}>
            🔤 {t("alphabet")}
          </Link>
          <Link to="/ranking" className="rounded-xl border-2 border-border bg-card px-3 py-2 hover:bg-secondary" activeProps={{ className: "bg-secondary text-primary" }}>
            🏆 {t("chRank")}
          </Link>
          <Link to="/chat" className="rounded-xl border-2 border-border bg-card px-3 py-2 hover:bg-secondary" activeProps={{ className: "bg-secondary text-primary" }}>
            💬 {t("chat")}
          </Link>
          <Link to="/views" className="rounded-xl border-2 border-border bg-card px-3 py-2 hover:bg-secondary" activeProps={{ className: "bg-secondary text-primary" }}>
            👀 {t("views")}
          </Link>
          <Link to="/boxes" className="rounded-xl border-2 border-border bg-card px-3 py-2 hover:bg-secondary" activeProps={{ className: "bg-secondary text-primary" }}>
            🎁 {data.ui === "ko" ? "상자 이벤트" : "Boxes"}
          </Link>
          <Link to="/shop" className="rounded-xl border-2 border-border bg-card px-3 py-2 hover:bg-secondary" activeProps={{ className: "bg-secondary text-primary" }}>
            🛒 {t("shop")}
          </Link>
          <Link to="/contact" className="rounded-xl border-2 border-border bg-card px-3 py-2 hover:bg-secondary" activeProps={{ className: "bg-secondary text-primary" }}>
            ✉️ {t("contact")}
          </Link>
          <Link to="/creator" className="rounded-xl border-2 border-border bg-card px-3 py-2 hover:bg-secondary" activeProps={{ className: "bg-secondary text-primary" }}>
            🛠️ {t("creator")}
          </Link>
          <Link to="/notice" className="rounded-xl border-2 border-border bg-card px-3 py-2 hover:bg-secondary" activeProps={{ className: "bg-secondary text-primary" }}>
            📢
          </Link>
        </nav>

        <div className="ml-auto flex flex-wrap items-center gap-2">
          <Link to="/auth" className="btn-pop border-2 border-border bg-card px-3 py-2">{user ? "👤 " + (user.email || data.name) : data.ui === "ko" ? "👤 게스트 · 로그인" : "👤 Guest · Sign in"}</Link>
          {user && <button onClick={() => void signOut()} className="btn-pop border-2 border-border bg-card px-3 py-2">{data.ui === "ko" ? "로그아웃" : "Sign out"}</button>}
          <span className="hidden rounded-full bg-gold/25 px-2.5 py-1 text-xs font-extrabold text-gold-foreground sm:inline">
            🔥 {data.streak} {t("days")}
          </span>
          <span className="hidden rounded-full bg-accent/25 px-2.5 py-1 text-xs font-extrabold text-accent-foreground sm:inline">
            ⭐ {data.xp} {t("xp")}
          </span>

          {/* switch learning language */}
          <div className="relative">
            <button
              onClick={() => { setOpenLang((v) => !v); setOpenUi(false); }}
              className="btn-pop border-2 border-border bg-secondary px-3.5 py-2.5 text-base"
              aria-label={t("switchLang")}
            >
              {active ? `${active.flag} ${active.native}` : t("switchLang")} ▾
            </button>
            {openLang && (
              <div className="absolute right-0 mt-2 max-h-80 w-60 overflow-auto rounded-xl border-2 border-border bg-popover p-1 shadow-xl">
                {data.myLangs.map((c) => {
                  const l = getLanguage(c);
                  if (!l) return null;
                  return (
                    <button
                      key={c}
                      onClick={() => { setActive(c); setOpenLang(false); }}
                      className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm font-bold hover:bg-secondary"
                    >
                      <span>{l.flag}</span>
                      <span>{langName(l, data.ui)}</span>
                    </button>
                  );
                })}
                <Link
                  to="/languages"
                  onClick={() => setOpenLang(false)}
                  className="mt-1 block rounded-lg bg-primary px-3 py-2 text-center text-sm font-extrabold text-primary-foreground"
                >
                  + {t("addLang")} ({LANGUAGES.length} {t("totalLangs")})
                </Link>
              </div>
            )}
          </div>

          {/* UI translation */}
          <div className="relative">
            <button
              onClick={() => { setOpenUi((v) => !v); setOpenLang(false); }}
              className="btn-pop border-2 border-border bg-card px-3.5 py-2.5 text-base"
              aria-label={t("uiLang")}
            >
              🌐 {UI_LANGS.find((u) => u.code === data.ui)?.label} ▾
            </button>
            {openUi && (
              <div className="absolute right-0 mt-2 w-44 rounded-xl border-2 border-border bg-popover p-1 shadow-xl">
                {UI_LANGS.map((u) => (
                  <button
                    key={u.code}
                    onClick={() => { setUi(u.code as UiLang); setOpenUi(false); }}
                    className={`flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm font-bold hover:bg-secondary ${data.ui === u.code ? "bg-secondary text-primary" : ""}`}
                  >
                    <span>{u.flag}</span> {u.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
