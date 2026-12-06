import { createFileRoute, Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { UserPlus, Copy, RefreshCw, Check, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PlayerAvatar } from "@/components/PlayerAvatar";
import { useApp } from "@/lib/app-state";
import { manageFriends } from "@/lib/friends.functions";
import { friendErrorText, socialText, type SocialKey } from "@/lib/i18n-social";

export const Route = createFileRoute("/friends")({ head: () => ({ meta: [
  { title: "친구 추가 — 폴라링고" }, { name: "description", content: "친구 코드를 나누고 친구 요청을 수락하며 함께 언어를 배워 보세요." },
  { property: "og:title", content: "폴라링고 친구" }, { property: "og:description", content: "친구 요청과 내 친구 목록." },
  { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
] }), component: Friends });

function Friends() {
  const { user, data } = useApp();
  const s = (key: SocialKey, values?: Record<string, string | number>) => socialText(data.ui, key, values);
  const call = useServerFn(manageFriends);
  const client = useQueryClient();
  const [code, setCode] = useState("");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const key = ["friends", user?.id, data.name, data.avatar];
  const q = useQuery({ queryKey: key, queryFn: () => call({ data: { action: "register", name: data.name, avatar: data.avatar } }), enabled: !!user && !!data.name, refetchInterval: 30000 });
  const act = async (action: "request" | "accept" | "remove", target: string) => {
    if (busy) return;
    setBusy(true); setMessage("");
    try {
      const result = await call({ data: { action, target, name: data.name, avatar: data.avatar } });
      client.setQueryData(key, result);
      setCode("");
      setMessage(s(action === "request" ? "requestSent" : action === "accept" ? "nowFriends" : "relationshipRemoved"));
    } catch (e) {
      setMessage(friendErrorText(data.ui, e));
    } finally {
      setBusy(false);
    }
  };
  return <main className="mx-auto max-w-2xl px-4 pb-16">
    <h1 className="mt-6 flex items-center gap-3 font-display text-3xl font-extrabold text-primary"><UserPlus />{s("friends")}</h1>
    {!user ? <section className="mt-6 border-y-2 border-border py-8">
      <p className="mb-4 font-bold">{s("signInToAddFriends")}</p>
      <Button asChild><Link to="/auth">{s("signInOrUp")}</Link></Button>
    </section> : <>
      <section className="mt-6 border-y-2 border-border py-5">
        <div className="flex items-center gap-3"><PlayerAvatar avatar={data.avatar} /><h2 className="font-extrabold">{s("friendCodeOf", { name: data.name })}</h2></div>
        <div className="mt-3 flex items-center gap-2">
          <p className="min-w-0 flex-1 break-all rounded-md bg-secondary p-3 font-mono text-sm">{q.data?.code ?? s("loading")}</p>
          <Button size="icon" variant="outline" title={s("copyFriendCode")} aria-label={s("copyFriendCode")} disabled={!q.data?.code} onClick={() => {
            if (q.data?.code) void navigator.clipboard.writeText(q.data.code).then(() => setMessage(s("codeCopied"))).catch(() => setMessage(s("copyManually")));
          }}><Copy /></Button>
        </div>
      </section>
      <form className="mt-5 flex flex-wrap gap-2" onSubmit={(e) => {
        e.preventDefault();
        if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(code.trim())) {
          setMessage(s("invalidFriendCode"));
          return;
        }
        void act("request", code.trim());
      }}>
        <label htmlFor="friend-code" className="w-full font-bold">{s("friendCode")}</label>
        <input id="friend-code" value={code} onChange={(e) => setCode(e.target.value)} placeholder={s("enterFriendCode")} className="h-11 min-w-0 flex-1 rounded-md border-2 border-input bg-background px-3" required />
        <Button type="submit" className="h-11" disabled={busy || !q.data?.code}><UserPlus />{s("friends")}</Button>
      </form>
      <div className="mt-7 flex items-center justify-between">
        <h2 className="text-xl font-extrabold">{s("myFriendsRequests")}</h2>
        <Button size="icon" variant="ghost" title={s("refreshFriends")} aria-label={s("refreshFriends")} onClick={() => void q.refetch()}><RefreshCw /></Button>
      </div>
      {q.isError && <p role="alert" className="mt-3 text-destructive">{s("friendsLoadError")}</p>}
      {q.isPending && <p className="mt-3">{s("loadingFriends")}</p>}
      {q.data?.items.length === 0 && <p className="py-6 text-muted-foreground">{s("noFriends")}</p>}
      <ul className="mt-3 divide-y divide-border">{q.data?.items.map((f) => <li key={f.id} className="flex items-center gap-3 py-4">
        <PlayerAvatar avatar={f.avatar} />
        <div className="min-w-0 flex-1">
          <p className="break-words font-extrabold">{f.name}</p>
          <p className="text-sm text-muted-foreground">{f.status === "accepted" ? s("friend") : f.incoming ? s("incomingRequest") : s("pendingRequest")}</p>
        </div>
        {f.status === "pending" && f.incoming && <Button size="icon" disabled={busy} title={s("acceptRequest")} aria-label={s("acceptNameRequest", { name: f.name })} onClick={() => void act("accept", f.id)}><Check /></Button>}
        <Button size="icon" variant="outline" disabled={busy} title={f.status === "accepted" ? s("removeFriend") : s("cancelOrDecline")} aria-label={s(f.status === "accepted" ? "removeName" : "deleteNameRequest", { name: f.name })} onClick={() => {
          if (window.confirm(s(f.status === "accepted" ? "confirmRemoveFriend" : "confirmRemoveRequest"))) void act("remove", f.id);
        }}><X /></Button>
      </li>)}</ul>
    </>}
    {message && <p role="status" className="mt-4 font-bold text-primary">{message}</p>}
  </main>;
}
