import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useState } from "react";
import bear from "@/assets/bear.png";
import { useApp } from "@/lib/app-state";
import { checkCreator } from "@/lib/notices.functions";
import { listInquiries, resolveInquiry } from "@/lib/inquiries.functions";
import type { Inquiry } from "@/lib/inquiries.server";
import { LIMITED_CODES, getLanguage, langName } from "@/lib/languages";

export const Route = createFileRoute("/creator")({
  head: () => ({
    meta: [
      { title: "제작자 모드 — Polalingo" },
      { name: "description", content: "제작자 전용 페이지: 모든 한정판 언어 해금과 문의함 관리." },
      { property: "og:title", content: "제작자 모드 — Polalingo" },
      { property: "og:description", content: "제작자 비밀번호로 모든 기능을 열어보세요." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: CreatorPage,
});

function CreatorPage() {
  const { t, data, setCreator } = useApp();
  const check = useServerFn(checkCreator);
  const load = useServerFn(listInquiries);
  const resolve = useServerFn(resolveInquiry);
  const [code, setCode] = useState("");
  const [err, setErr] = useState(false);
  const [inbox, setInbox] = useState<Inquiry[]>([]);
  const authed = data.creator && code.length > 0;

  const login = async (e: React.FormEvent) => {
    e.preventDefault();
    setErr(false);
    try {
      await check({ data: { code } });
      setCreator(true);
      setInbox(await load({ data: { code } }));
    } catch {
      setErr(true);
      setCreator(false);
    }
  };

  return (
    <main className="mx-auto max-w-3xl px-4 pb-16">
      <section className="mt-6 flex items-center gap-4">
        <img src={bear} alt="제작자 북극곰 로" width={1024} height={1024} className="h-20 w-20" />
        <div>
          <h1 className="font-display text-3xl font-extrabold text-primary">🛠️ {t("creatorTitle")}</h1>
          <p className="font-bold text-muted-foreground">{t("creatorDesc")}</p>
        </div>
      </section>

      {!authed ? (
        <form onSubmit={login} className="card-pop mt-6 space-y-3 p-5">
          <input
            type="password"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder={t("creatorCode")}
            className="w-full rounded-2xl border-2 border-border bg-card px-4 py-3 font-bold outline-none focus:border-primary"
          />
          <button className="btn-pop w-full bg-primary px-5 py-3 text-primary-foreground shadow-[0_4px_0_0_oklch(0.5_0.14_240)]">
            🔑 {t("login")}
          </button>
          {err && <p className="text-center font-extrabold text-destructive">{t("wrongCode")}</p>}
          {data.creator && <p className="text-center text-sm font-bold text-success">✅ {t("creatorOn")}</p>}
        </form>
      ) : (
        <>
          <div className="card-pop mt-6 flex items-center justify-between bg-success/15 p-4">
            <p className="font-extrabold text-success">✅ {t("creatorOn")}</p>
            <button
              onClick={() => { setCreator(false); setCode(""); setInbox([]); }}
              className="btn-pop border-2 border-border bg-card px-3 py-2 text-sm"
            >
              {t("logout")}
            </button>
          </div>

          <h2 className="mt-8 font-display text-2xl font-extrabold">🔓 {t("limited")} ({LIMITED_CODES.length})</h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {LIMITED_CODES.map((c) => {
              const l = getLanguage(c);
              if (!l) return null;
              return (
                <span key={c} className="rounded-full border-2 border-border bg-card px-3 py-1.5 text-sm font-bold">
                  {l.flag} {langName(l, data.ui)}
                </span>
              );
            })}
          </div>

          <h2 className="mt-8 font-display text-2xl font-extrabold">📮 {t("inbox")} ({inbox.length})</h2>
          <div className="mt-3 space-y-3">
            {inbox.length === 0 && <p className="font-bold text-muted-foreground">{t("noInquiries")}</p>}
            {inbox.map((q) => (
              <div key={q.id} className={`card-pop p-4 ${q.handled ? "opacity-60" : ""}`}>
                <p className="text-xs font-bold text-muted-foreground">
                  {new Date(q.created_at).toLocaleString()} · {q.name} {q.contact ? `· ${q.contact}` : ""}
                </p>
                <p className="mt-1 whitespace-pre-wrap font-bold">{q.body}</p>
                {!q.handled && (
                  <button
                    onClick={async () => setInbox(await resolve({ data: { code, id: q.id } }))}
                    className="btn-pop mt-2 border-2 border-border bg-card px-3 py-1.5 text-sm"
                  >
                    ✅ {t("resolve")}
                  </button>
                )}
              </div>
            ))}
          </div>
        </>
      )}
    </main>
  );
}
