import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useCallback, useEffect, useRef, useState } from "react";
import { useApp } from "@/lib/app-state";
import { getChat, reactToChat, sendChat } from "@/lib/chat.functions";
import type { ChatRow } from "@/lib/chat.server";

export const Route = createFileRoute("/chat")({
  head: () => ({
    meta: [
      { title: "학습자 채팅방 — Polalingo" },
      { name: "description", content: "폴라링고 학습자 누구나 참여하는 실시간 채팅방. 좋아요와 신고 기능으로 안전하게 대화하세요." },
      { property: "og:title", content: "학습자 채팅방 — Polalingo" },
      { property: "og:description", content: "전 세계 학습자와 실시간으로 대화하는 폴라링고 채팅방." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: ChatPage,
});

function remain(until: string) {
  const ms = new Date(until).getTime() - Date.now();
  if (ms <= 0) return "";
  const d = Math.floor(ms / 86400000);
  const h = Math.floor((ms % 86400000) / 3600000);
  return `${d}d ${h}h`;
}

function ChatPage() {
  const { data, ready, t, setName } = useApp();
  const [rows, setRows] = useState<ChatRow[]>([]);
  const [banned, setBanned] = useState<string | null>(null);
  const [text, setText] = useState("");
  const [note, setNote] = useState("");
  const [acted, setActed] = useState<string[]>([]);
  const bottom = useRef<HTMLDivElement>(null);

  const load = useServerFn(getChat);
  const send = useServerFn(sendChat);
  const react = useServerFn(reactToChat);

  const apply = useCallback((s: { rows: ChatRow[]; bannedUntil: string | null }) => {
    setRows(s.rows);
    setBanned(s.bannedUntil);
  }, []);

  useEffect(() => {
    if (!ready || !data.playerId) return;
    let alive = true;
    const pull = () => {
      void load({ data: { viewerId: data.playerId } })
        .then((s) => alive && apply(s))
        .catch(() => {});
    };
    pull();
    const id = setInterval(pull, 4000);
    return () => {
      alive = false;
      clearInterval(id);
    };
  }, [ready, data.playerId, load, apply]);

  useEffect(() => {
    bottom.current?.scrollIntoView({ block: "end" });
  }, [rows.length]);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const body = text.trim();
    if (!body || !data.playerId) return;
    setText("");
    try {
      apply(await send({ data: { authorId: data.playerId, name: data.name || "Learner", flag: "🐻‍❄️", body } }));
    } catch {
      /* ignore */
    }
  };

  const doReact = async (id: string, kind: "like" | "report") => {
    if (!data.playerId || acted.includes(id + kind)) return;
    setActed((a) => [...a, id + kind]);
    if (kind === "report") setNote(t("chatReported"));
    try {
      apply(await react({ data: { messageId: id, actorId: data.playerId, kind } }));
    } catch {
      /* ignore */
    }
  };

  return (
    <main className="mx-auto max-w-3xl px-4 py-6">
      <h1 className="font-display text-2xl font-extrabold text-primary">💬 {t("chat")}</h1>
      <p className="mt-1 text-sm font-bold text-muted-foreground">{t("chatDesc")}</p>
      <p className="mt-1 text-xs font-bold text-muted-foreground">⚠️ {t("chatRules")}</p>

      <div className="mt-4 flex items-center gap-2">
        <label className="text-xs font-extrabold text-muted-foreground">{t("chatNick")}</label>
        <input
          value={data.name}
          onChange={(e) => setName(e.target.value)}
          maxLength={24}
          className="rounded-lg border-2 border-border bg-card px-2 py-1 text-sm font-bold"
        />
      </div>

      <div className="mt-4 flex max-h-[60vh] min-h-[40vh] flex-col gap-3 overflow-auto rounded-2xl border-2 border-border bg-card p-3">
        {rows.length === 0 && <p className="m-auto text-sm font-bold text-muted-foreground">{t("chatEmpty")}</p>}
        {rows.map((m) => {
          const mine = m.author_id === data.playerId;
          return (
            <div key={m.id} className={`flex flex-col ${mine ? "items-end" : "items-start"}`}>
              <span className="px-1 text-[11px] font-extrabold text-muted-foreground">
                {m.flag} {m.name}
              </span>
              <div className={`max-w-[85%] rounded-2xl border-2 border-border px-3 py-2 text-sm font-bold ${mine ? "bg-primary/15" : "bg-secondary"}`}>
                {m.body}
              </div>
              <div className="mt-1 flex items-center gap-2">
                <button
                  onClick={() => doReact(m.id, "like")}
                  className="rounded-full border-2 border-border bg-card px-2 py-0.5 text-[11px] font-extrabold hover:bg-secondary"
                  aria-label={t("chatLike")}
                >
                  👍 {m.likes}
                </button>
                {!mine && (
                  <button
                    onClick={() => doReact(m.id, "report")}
                    className="rounded-full border-2 border-border bg-card px-2 py-0.5 text-[11px] font-extrabold text-destructive hover:bg-destructive/10"
                    aria-label={t("chatReport")}
                  >
                    🚨 {t("chatReport")}
                  </button>
                )}
              </div>
            </div>
          );
        })}
        <div ref={bottom} />
      </div>

      {note && <p className="mt-2 text-xs font-extrabold text-destructive">{note}</p>}

      {banned ? (
        <p className="mt-3 rounded-xl border-2 border-destructive/40 bg-destructive/10 px-3 py-2 text-sm font-extrabold text-destructive">
          🚫 {t("chatBanned")} {remain(banned)}
        </p>
      ) : (
        <form onSubmit={submit} className="mt-3 flex gap-2">
          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
            maxLength={300}
            placeholder={t("chatPlaceholder")}
            className="flex-1 rounded-xl border-2 border-border bg-card px-3 py-2 text-sm font-bold"
          />
          <button type="submit" className="btn-pop border-2 border-border bg-primary px-4 py-2 text-sm font-extrabold text-primary-foreground">
            {t("chatSend")}
          </button>
        </form>
      )}
    </main>
  );
}
