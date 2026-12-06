import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { PlayerAvatar } from "@/components/PlayerAvatar";
import { useApp } from "@/lib/app-state";
import { AVATAR_TEAMS, canChoosePass, passProgress, PASS2_LANGUAGES, type TeamId } from "@/lib/season-passes";
import { getLanguage, langName } from "@/lib/languages";
import { socialLanguage, socialText, type SocialKey } from "@/lib/i18n-social";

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
  const s = (key: SocialKey, values?: Record<string, string | number>) => socialText(data.ui, key, values);
  const [pending, setPending] = useState<{ kind: "avatar" | "language"; id: string; name: string } | null>(null);
  const [message, setMessage] = useState("");
  const progress = passProgress(data.done);
  const best = progress[0];
  const bestLang = best ? getLanguage(best.language) : undefined;
  const eligible = progress.some((p) => p.count === 10);
  const subject = best?.subject === "문법" ? "grammar" : best?.subject === "단어장" ? "vocabulary" : "conversation";
  const confirm = () => {
    if (!pending) return;
    const ok = pending.kind === "avatar"
      ? claimAvatar(pending.id as TeamId)
      : claimLanguagePass2(pending.id as "ky" | "tk");
    setMessage(s(ok ? "rewardReceived" : "rewardUnavailable", { name: pending.name }));
    setPending(null);
  };
  return <main className="mx-auto max-w-4xl px-4 pb-16">
    <div className="mt-6 flex items-center gap-4">
      <PlayerAvatar avatar={data.avatar} className="h-20 w-20" />
      <div><h1 className="font-display text-3xl font-extrabold text-primary">{s("avatarLanguagePass")}</h1><p className="font-bold text-muted-foreground">{data.name}</p></div>
    </div>
    {!user && <p className="mt-4 text-sm text-muted-foreground">{s("guestRewards")} <Link to="/auth" className="font-bold text-primary underline">{s("signIn")}</Link></p>}
    <section className="mt-6 border-y-2 border-border py-5">
      <div className="flex flex-wrap justify-between gap-2"><h2 className="font-display text-xl font-extrabold">{s("levelComplete")} {eligible ? "✅" : ""}</h2><span className="font-bold">{s("chaptersOfTen", { count: best?.count ?? 0 })}</span></div>
      <p className="mt-2 text-sm font-bold">{s("passRule")}</p>
      <p className="mt-2 text-sm text-muted-foreground">{best ? `${bestLang ? langName(bestLang, socialLanguage(data.ui)) : best.language} · ${s(subject)} · ${best.level.toUpperCase()}` : s("noChapters")}</p>
      <progress aria-label={s("levelProgress")} value={best?.count ?? 0} max={10} className="mt-3 h-3 w-full accent-primary" />
      <Button asChild variant="outline" className="mt-3"><Link to="/curriculum">{s("goCurriculum")}</Link></Button>
    </section>
    <section className="py-7">
      <h2 className="font-display text-2xl font-extrabold">{s("avatarSeason1")}</h2>
      <p className="mt-1 text-sm text-muted-foreground">{s("avatarChoiceRule")}</p>
      <div className="mt-4 grid gap-4 sm:grid-cols-3">{AVATAR_TEAMS.map((team) => {
        const name = s(team.id);
        return <article key={team.id} className="rounded-lg border-2 border-border bg-card p-5 text-center">
          <PlayerAvatar avatar={team.id} className="mx-auto h-32 w-32" />
          <h3 className="mt-3 text-lg font-extrabold">{name}</h3>
          <Button className="mt-4 w-full" disabled={!canChoosePass(data.done, data.avatarSeason1)} onClick={() => setPending({ kind: "avatar", id: team.id, name })}>{data.avatarSeason1 === team.id ? s("claimed") : data.avatarSeason1 ? s("choiceClosed") : eligible ? s("chooseTeam") : s("chooseAfterCompletion")}</Button>
          {data.avatarSeason1 === team.id && <Button variant="outline" className="mt-2 w-full" disabled={data.avatar === team.id} onClick={() => setAvatar(team.id)}>{data.avatar === team.id ? s("using") : s("applyAvatar")}</Button>}
        </article>;
      })}</div>
      <Button variant="ghost" className="mt-3" onClick={() => setAvatar("bear")} disabled={data.avatar === "bear"}>{s("useBear")}</Button>
    </section>
    <section className="border-t-2 border-border py-7">
      <h2 className="font-display text-2xl font-extrabold">{s("languagePass2")}</h2>
      <p className="mt-1 text-sm text-muted-foreground">{s("languagePassRule")}</p>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">{PASS2_LANGUAGES.map((code) => {
        const l = getLanguage(code);
        const name = s(code === "ky" ? "kyrgyz" : "turkmen");
        return <article key={code} className="rounded-lg border-2 border-border bg-card p-5">
          <span className="text-4xl">{l?.flag}</span>
          <h3 className="mt-3 text-xl font-extrabold">{name}</h3>
          <p className="text-sm text-muted-foreground">{l?.native}</p>
          <Button className="mt-4 w-full" disabled={!canChoosePass(data.done, data.languagePass2)} onClick={() => setPending({ kind: "language", id: code, name })}>{data.languagePass2 === code ? s("claimed") : data.languagePass2 ? s("choiceClosed") : eligible ? s("chooseLanguage") : s("chooseAfterCompletion")}</Button>
          {data.languagePass2 === code && <Button asChild variant="outline" className="mt-2 w-full"><Link to="/languages">{s("myLanguages")}</Link></Button>}
        </article>;
      })}</div>
    </section>
    {message && <p role="status" className="font-bold text-primary">{message}</p>}
    {pending && <div className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/60 p-4">
      <section role="dialog" aria-modal="true" aria-labelledby="reward-confirm" className="w-full max-w-sm rounded-lg bg-card p-6 shadow-xl">
        <h2 id="reward-confirm" className="text-xl font-extrabold">{s("confirmChoice", { name: pending.name })}</h2>
        <p className="mt-3">{s("oneChoiceWarning")}</p>
        <div className="mt-5 flex justify-end gap-2"><Button variant="outline" onClick={() => setPending(null)}>{s("cancel")}</Button><Button onClick={confirm}>{s("confirmSelection")}</Button></div>
      </section>
    </div>}
  </main>;
}
