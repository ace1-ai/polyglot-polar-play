import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useApp } from "@/lib/app-state";

export const Route = createFileRoute("/auth")({
  head: () => ({
    meta: [
      { title: "로그인 · 회원가입 — Polalingo" },
      { name: "description", content: "로그인하면 XP, 연속학습, 티켓, 언어가 저장돼요. 게스트 모드는 저장되지 않아요." },
      { property: "og:title", content: "로그인 · 회원가입 — Polalingo" },
      { property: "og:description", content: "로그인 모드는 저장 O, 게스트 모드는 저장 X." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: AuthPage,
});

function AuthPage() {
  const { user, signOut } = useApp();
  const nav = useNavigate();
  const [mode, setMode] = useState<"in" | "up">("in");
  const [email, setEmail] = useState("");
  const [pw, setPw] = useState("");
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setMsg("");
    if (mode === "up") {
      const { error } = await supabase.auth.signUp({ email, password: pw, options: { emailRedirectTo: window.location.origin } });
      setMsg(error ? error.message : "📧 확인 메일을 보냈어요. 메일의 링크를 누르면 가입이 완료돼요.");
    } else {
      const { error } = await supabase.auth.signInWithPassword({ email, password: pw });
      if (error) setMsg(error.message);
      else nav({ to: "/" });
    }
    setBusy(false);
  };

  if (user)
    return (
      <main className="mx-auto max-w-md px-4 py-10">
        <div className="card-pop p-6 text-center">
          <p className="text-5xl">💾</p>
          <h1 className="mt-2 font-display text-2xl font-extrabold">로그인 모드</h1>
          <p className="mt-2 font-bold text-muted-foreground">{user.email}</p>
          <p className="mt-2">학습 기록이 계정에 자동 저장돼요.</p>
          <button onClick={() => void signOut()} className="mt-5 w-full rounded-2xl border-2 border-border py-3 font-extrabold">로그아웃 (게스트 모드로)</button>
        </div>
      </main>
    );

  return (
    <main className="mx-auto max-w-md px-4 py-10">
      <div className="card-pop p-6">
        <h1 className="font-display text-2xl font-extrabold">{mode === "in" ? "로그인" : "회원가입"}</h1>
        <p className="mt-1 text-sm font-bold text-muted-foreground">로그인 모드: 저장 O · 게스트 모드: 저장 X</p>
        <form onSubmit={submit} className="mt-4 space-y-3">
          <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="이메일" className="w-full rounded-2xl border-2 border-border bg-background px-4 py-3" />
          <input type="password" required minLength={6} value={pw} onChange={(e) => setPw(e.target.value)} placeholder="비밀번호 (6자 이상)" className="w-full rounded-2xl border-2 border-border bg-background px-4 py-3" />
          <button disabled={busy} className="w-full rounded-2xl bg-primary py-4 text-lg font-extrabold text-primary-foreground disabled:opacity-50">
            {mode === "in" ? "로그인" : "회원가입"}
          </button>
        </form>
        {msg && <p className="mt-3 font-bold">{msg}</p>}
        <button onClick={() => setMode(mode === "in" ? "up" : "in")} className="mt-4 w-full font-bold text-primary underline">
          {mode === "in" ? "계정이 없나요? 회원가입" : "이미 계정이 있나요? 로그인"}
        </button>
        <button onClick={() => nav({ to: "/" })} className="mt-3 w-full rounded-2xl border-2 border-border py-3 font-extrabold">👀 게스트 모드로 계속 (저장 안 됨)</button>
      </div>
    </main>
  );
}
