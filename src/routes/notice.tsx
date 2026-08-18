import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useEffect, useState } from "react";
import { useApp } from "@/lib/app-state";
import { checkCreator, createNotice, deleteNotice, listNotices } from "@/lib/notices.functions";
import type { Notice } from "@/lib/notices.server";

export const Route = createFileRoute("/notice")({
  head: () => ({
    meta: [
      { title: "공지사항 — Polalingo" },
      { name: "description", content: "폴라링고 제작자가 전하는 업데이트와 공지사항을 확인하세요." },
      { property: "og:title", content: "공지사항 — Polalingo" },
      { property: "og:description", content: "폴라링고 업데이트 소식과 제작자 공지." },
    ],
  }),
  component: NoticePage,
});

const L: Record<string, Record<string, string>> = {
  ko: { title: "공지사항", empty: "아직 공지사항이 없어요.", admin: "제작자 모드", code: "제작자 비밀번호", login: "확인", logout: "나가기", ttl: "제목", body: "내용", pin: "상단 고정", post: "등록", del: "삭제", wrong: "비밀번호가 올바르지 않습니다." },
  en: { title: "Announcements", empty: "No announcements yet.", admin: "Creator mode", code: "Creator passcode", login: "Enter", logout: "Log out", ttl: "Title", body: "Message", pin: "Pin to top", post: "Post", del: "Delete", wrong: "Wrong passcode." },
  ja: { title: "お知らせ", empty: "まだお知らせはありません。", admin: "制作者モード", code: "制作者パスワード", login: "確認", logout: "ログアウト", ttl: "タイトル", body: "本文", pin: "上部固定", post: "投稿", del: "削除", wrong: "パスワードが違います。" },
  zh: { title: "公告", empty: "暂无公告。", admin: "作者模式", code: "作者密码", login: "确认", logout: "退出", ttl: "标题", body: "内容", pin: "置顶", post: "发布", del: "删除", wrong: "密码错误。" },
  es: { title: "Anuncios", empty: "Aún no hay anuncios.", admin: "Modo creador", code: "Clave del creador", login: "Entrar", logout: "Salir", ttl: "Título", body: "Mensaje", pin: "Fijar arriba", post: "Publicar", del: "Borrar", wrong: "Clave incorrecta." },
  de: { title: "Ankündigungen", empty: "Noch keine Ankündigungen.", admin: "Creator-Modus", code: "Creator-Passwort", login: "Weiter", logout: "Abmelden", ttl: "Titel", body: "Nachricht", pin: "Oben anheften", post: "Posten", del: "Löschen", wrong: "Falsches Passwort." },
  fr: { title: "Annonces", empty: "Aucune annonce pour l'instant.", admin: "Mode créateur", code: "Code créateur", login: "Valider", logout: "Quitter", ttl: "Titre", body: "Message", pin: "Épingler", post: "Publier", del: "Supprimer", wrong: "Code incorrect." },
  ar: { title: "الإعلانات", empty: "لا توجد إعلانات بعد.", admin: "وضع المنشئ", code: "رمز المنشئ", login: "تأكيد", logout: "خروج", ttl: "العنوان", body: "النص", pin: "تثبيت", post: "نشر", del: "حذف", wrong: "رمز غير صحيح." },
};

const CODE_KEY = "polalingo.creator";

function NoticePage() {
  const { data } = useApp();
  const s = L[data.ui] ?? L["en"]!;
  const [rows, setRows] = useState<Notice[]>([]);
  const [code, setCode] = useState("");
  const [input, setInput] = useState("");
  const [err, setErr] = useState("");
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [pinned, setPinned] = useState(false);
  const [busy, setBusy] = useState(false);

  const load = useServerFn(listNotices);
  const check = useServerFn(checkCreator);
  const add = useServerFn(createNotice);
  const del = useServerFn(deleteNotice);

  useEffect(() => {
    void load().then(setRows).catch(() => {});
    try {
      const saved = sessionStorage.getItem(CODE_KEY);
      if (saved) setCode(saved);
    } catch {
      /* ignore */
    }
  }, [load]);

  const login = async () => {
    setErr("");
    try {
      await check({ data: { code: input } });
      setCode(input);
      setInput("");
      try {
        sessionStorage.setItem(CODE_KEY, input);
      } catch {
        /* ignore */
      }
    } catch {
      setErr(s["wrong"]!);
    }
  };

  const post = async () => {
    if (!title.trim() || !body.trim()) return;
    setBusy(true);
    try {
      const next = await add({ data: { code, title: title.trim(), body: body.trim(), pinned } });
      setRows(next);
      setTitle("");
      setBody("");
      setPinned(false);
    } catch {
      setErr(s["wrong"]!);
    }
    setBusy(false);
  };

  return (
    <main className="mx-auto max-w-3xl px-4 pb-16">
      <h1 className="mt-6 font-display text-3xl font-extrabold text-primary">📢 {s["title"]}</h1>

      <div className="mt-5 space-y-3">
        {rows.length === 0 && <p className="card-pop p-6 text-center font-bold text-muted-foreground">{s["empty"]}</p>}
        {rows.map((n) => (
          <article key={n.id} className={`card-pop p-4 ${n.pinned ? "border-primary" : ""}`}>
            <div className="flex items-start gap-2">
              <h2 className="font-display text-lg font-extrabold">
                {n.pinned ? "📌 " : ""}
                {n.title}
              </h2>
              <span className="ml-auto shrink-0 text-xs font-bold text-muted-foreground">
                {n.created_at.slice(0, 10)}
              </span>
            </div>
            <p className="mt-2 whitespace-pre-wrap text-sm font-semibold text-foreground">{n.body}</p>
            {code && (
              <button
                onClick={async () => setRows(await del({ data: { code, id: n.id } }))}
                className="btn-pop mt-3 border-2 border-border bg-card px-3 py-1.5 text-xs"
              >
                🗑 {s["del"]}
              </button>
            )}
          </article>
        ))}
      </div>

      <section className="mt-8 card-pop p-4">
        <h2 className="font-display text-lg font-extrabold">🔒 {s["admin"]}</h2>
        {!code ? (
          <div className="mt-3 flex flex-wrap gap-2">
            <input
              type="password"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={s["code"]}
              className="min-w-40 flex-1 rounded-xl border-2 border-border bg-card px-3 py-2 font-bold outline-none focus:border-primary"
            />
            <button onClick={() => void login()} className="btn-pop bg-primary px-4 py-2 text-sm text-primary-foreground">
              {s["login"]}
            </button>
          </div>
        ) : (
          <div className="mt-3 space-y-2">
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder={s["ttl"]}
              className="w-full rounded-xl border-2 border-border bg-card px-3 py-2 font-bold outline-none focus:border-primary"
            />
            <textarea
              value={body}
              onChange={(e) => setBody(e.target.value)}
              placeholder={s["body"]}
              rows={4}
              className="w-full rounded-xl border-2 border-border bg-card px-3 py-2 font-semibold outline-none focus:border-primary"
            />
            <label className="flex items-center gap-2 text-sm font-bold">
              <input type="checkbox" checked={pinned} onChange={(e) => setPinned(e.target.checked)} /> 📌 {s["pin"]}
            </label>
            <div className="flex gap-2">
              <button
                disabled={busy}
                onClick={() => void post()}
                className="btn-pop bg-primary px-4 py-2 text-sm text-primary-foreground disabled:opacity-60"
              >
                {s["post"]}
              </button>
              <button
                onClick={() => {
                  setCode("");
                  try {
                    sessionStorage.removeItem(CODE_KEY);
                  } catch {
                    /* ignore */
                  }
                }}
                className="btn-pop border-2 border-border bg-card px-4 py-2 text-sm"
              >
                {s["logout"]}
              </button>
            </div>
          </div>
        )}
        {err && <p className="mt-2 text-sm font-bold text-destructive">{err}</p>}
      </section>
    </main>
  );
}
