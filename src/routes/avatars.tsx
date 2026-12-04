import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { PlayerAvatar } from "@/components/PlayerAvatar";
import { useApp } from "@/lib/app-state";
import { AVATAR_TEAMS, canChoosePass, passProgress, PASS2_LANGUAGES, type TeamId } from "@/lib/season-passes";
import { getLanguage, langName } from "@/lib/languages";

export const Route = createFileRoute("/avatars")({
  head: () => ({ meta: [
    { title: "축구 아바타 시즌 1 · 언어 패스 2 — 폴라링고" },
    { name: "description", content: "한 레벨의 10개 챕터를 완료하고 축구팀 아바타 하나와 키르기즈어·투르크멘어 중 하나를 선택하세요." },
    { property: "og:title", content: "축구 아바타와 언어 패스 — 폴라링고" },
    { property: "og:description", content: "코번트리·헐 시티·입스위치 아바타 시즌 1과 언어 패스 2." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
  ] }), component: Avatars,
});

function Avatars() {
  const { data, user, claimAvatar, setAvatar, claimLanguagePass2 } = useApp();
  const [pending, setPending] = useState<{ kind: "avatar" | "language"; id: string; name: string } | null>(null);
  const [message, setMessage] = useState("");
  const progress = passProgress(data.done);
  const best = progress[0];
  const bestLang = best ? getLanguage(best.language) : undefined;
  const eligible = progress.some((p) => p.count === 10);
  const confirm = () => {
    if (!pending) return;
    const ok = pending.kind === "avatar"
      ? claimAvatar(pending.id as TeamId)
      : claimLanguagePass2(pending.id as "ky" | "tk");
    setMessage(ok ? `${pending.name} 보상을 받았어요!` : "이미 선택했거나 아직 10개 챕터를 완료하지 않았어요.");
    setPending(null);
  };
  return <main className="mx-auto max-w-4xl px-4 pb-16">
    <div className="mt-6 flex items-center gap-4"><PlayerAvatar avatar={data.avatar} className="h-20 w-20" /><div><h1 className="font-display text-3xl font-extrabold text-primary">아바타 & 언어 패스</h1><p className="font-bold text-muted-foreground">{data.name}</p></div></div>
    {!user && <p className="mt-4 text-sm text-muted-foreground">게스트 보상은 저장되지 않아요. <Link to="/auth" className="font-bold text-primary underline">로그인</Link></p>}
    <section className="mt-6 border-y-2 border-border py-5">
      <div className="flex flex-wrap justify-between gap-2"><h2 className="font-display text-xl font-extrabold">레벨 완주 {eligible ? "✅" : ""}</h2><span className="font-bold">{best?.count ?? 0} / 10 챕터</span></div>
      <p className="mt-2 text-sm font-bold">한 언어에서 회화·문법·단어장 중 한 과목의 A1·A2·B1·B2·C1·C2 중 한 레벨을 완주하면, 각 패스에서 딱 하나씩 선택할 수 있어요.</p>
      <p className="mt-2 text-sm text-muted-foreground">{best ? `${bestLang ? langName(bestLang, data.ui) : best.language} · ${best.subject} · ${best.level.toUpperCase()}` : "아직 완료한 챕터가 없어요."}</p>
      <progress aria-label="레벨 완주 진행률" value={best?.count ?? 0} max={10} className="mt-3 h-3 w-full accent-primary" />
      <Button asChild variant="outline" className="mt-3"><Link to="/curriculum">커리큘럼으로 가기</Link></Button>
    </section>
    <section className="py-7"><h2 className="font-display text-2xl font-extrabold">⚽ 아바타 시즌 1</h2><p className="mt-1 text-sm text-muted-foreground">3개 팀 중 1개 · 선택 후 변경 불가</p>
      <div className="mt-4 grid gap-4 sm:grid-cols-3">{AVATAR_TEAMS.map((team) => <article key={team.id} className="rounded-lg border-2 border-border bg-card p-5 text-center"><PlayerAvatar avatar={team.id} className="mx-auto h-32 w-32" /><h3 className="mt-3 text-lg font-extrabold">{team.name}</h3><Button className="mt-4 w-full" disabled={!canChoosePass(data.done, data.avatarSeason1)} onClick={() => setPending({kind:"avatar",id:team.id,name:team.name})}>{data.avatarSeason1 === team.id ? "획득 완료" : data.avatarSeason1 ? "선택 종료" : eligible ? "이 팀 선택" : "완주 후 선택"}</Button>{data.avatarSeason1 === team.id && <Button variant="outline" className="mt-2 w-full" disabled={data.avatar === team.id} onClick={() => setAvatar(team.id)}>{data.avatar === team.id ? "사용 중" : "아바타 적용"}</Button>}</article>)}</div>
      <Button variant="ghost" className="mt-3" onClick={() => setAvatar("bear")} disabled={data.avatar === "bear"}>북극곰 아바타 사용</Button>
    </section>
    <section className="border-t-2 border-border py-7"><h2 className="font-display text-2xl font-extrabold">🌍 언어 패스 2</h2><p className="mt-1 text-sm text-muted-foreground">키르기즈어·투르크멘어 중 딱 1개 · 아바타 보상과 별도 선택</p><div className="mt-4 grid gap-4 sm:grid-cols-2">{PASS2_LANGUAGES.map((code) => { const l = getLanguage(code); const name = code === "ky" ? "키르기즈어" : "투르크멘어"; return <article key={code} className="rounded-lg border-2 border-border bg-card p-5"><span className="text-4xl">{l?.flag}</span><h3 className="mt-3 text-xl font-extrabold">{name}</h3><p className="text-sm text-muted-foreground">{l?.native}</p><Button className="mt-4 w-full" disabled={!canChoosePass(data.done, data.languagePass2)} onClick={() => setPending({kind:"language",id:code,name})}>{data.languagePass2 === code ? "획득 완료" : data.languagePass2 ? "선택 종료" : eligible ? "이 언어 선택" : "완주 후 선택"}</Button>{data.languagePass2 === code && <Button asChild variant="outline" className="mt-2 w-full"><Link to="/languages">내 언어 보기</Link></Button>}</article>; })}</div></section>
    {message && <p role="status" className="font-bold text-primary">{message}</p>}
    {pending && <div className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/60 p-4"><section role="dialog" aria-modal="true" aria-labelledby="reward-confirm" className="w-full max-w-sm rounded-lg bg-card p-6 shadow-xl"><h2 id="reward-confirm" className="text-xl font-extrabold">{pending.name} 선택할까요?</h2><p className="mt-3">이번 패스에서는 딱 하나만 받을 수 있으며, 선택 후에는 바꿀 수 없어요.</p><div className="mt-5 flex justify-end gap-2"><Button variant="outline" onClick={() => setPending(null)}>취소</Button><Button onClick={confirm}>선택 확정</Button></div></section></div>}
  </main>;
}