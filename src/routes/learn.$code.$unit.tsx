import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import bear from "@/assets/bear.png";
import { useApp, speak } from "@/lib/app-state";
import { useQuery } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { getLanguage, langName } from "@/lib/languages";
import { getChapter, chapterTitle } from "@/lib/cefr";
import { getChapterSentences } from "@/lib/lessons.functions";
import { buildConversationRound, type ConversationQuestion } from "@/lib/conversation";
import { conversationText } from "@/lib/conversation-copy";

function beep(ok: boolean) {
  try {
    const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    const ctx = new AC();
    const notes = ok ? [660, 880] : [220, 160];
    notes.forEach((f, k) => {
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.frequency.value = f;
      o.type = ok ? "triangle" : "sawtooth";
      g.gain.setValueAtTime(0.12, ctx.currentTime + k * 0.12);
      g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + k * 0.12 + 0.15);
      o.connect(g).connect(ctx.destination);
      o.start(ctx.currentTime + k * 0.12);
      o.stop(ctx.currentTime + k * 0.12 + 0.16);
    });
  } catch {
    // Audio feedback is optional when the browser blocks sound.
  }
}

const CONFETTI = ["🎉", "⭐", "❄️", "🐻‍❄️", "✨", "🏆"];

export const Route = createFileRoute("/learn/$code/$unit")({
  head: () => ({
    meta: [
      { title: "여행 대화 미션 — 폴라링고" },
      { name: "description", content: "북극곰 로와 10개 여행 장면에서 대답하고 듣고 말하며 실제 회화를 연습하세요." },
      { property: "og:title", content: "여행 대화 미션 — 폴라링고" },
      { property: "og:description", content: "단순 암기 대신 10개 장면으로 이어지는 재미있는 여행 회화 레슨." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: LessonPage,
});

function LessonPage() {
  const { code, unit } = Route.useParams();
  const { t, data, completeUnit } = useApp();
  const navigate = useNavigate();
  const lang = getLanguage(code);
  const unitDef = getChapter(unit);
  const fetchCh = useServerFn(getChapterSentences);
  const query = useQuery({
    queryKey: ["chapter", code, unit, data.ui],
    queryFn: () => fetchCh({ data: { lang: code, chapter: unit, ui: data.ui } }),
    staleTime: Infinity,
    enabled: !!lang && !!unitDef,
  });
  const [round, setRound] = useState(0);
  const questions = useMemo(
    () => buildConversationRound(query.data?.sentences ?? [], `${code}:${unit}:${round}`),
    [query.data, round, code, unit],
  );
  const [started, setStarted] = useState(false);
  const [i, setI] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [state, setState] = useState<"idle" | "right" | "wrong">("idle");
  const [xp, setXp] = useState(0);
  const [finished, setFinished] = useState(false);
  const [combo, setCombo] = useState(0);
  const [best, setBest] = useState(0);
  const [mistakes, setMistakes] = useState(0);
  const [pop, setPop] = useState<string | null>(null);
  const [fx, setFx] = useState(0);
  const c = (key: "mission" | "intro" | "start" | "scene" | "guide" | "yourTurn" | "reply" | "goal" | "finishTitle" | "finishBody", vars: Record<string, string | number> = {}) =>
    conversationText(data.ui, key, vars);

  if (lang && unitDef && (query.isLoading || query.data?.error)) {
    return (
      <main className="mx-auto max-w-xl px-4 py-16 text-center">
        <img src={bear} alt="" width={768} height={768} className="mx-auto h-28 w-28 animate-float" />
        <p className="mt-3 font-display text-lg font-extrabold">
          {query.data?.error ? "레슨을 불러오지 못했어요. 잠시 후 다시 시도해 주세요." : "🐻‍❄️ 로가 여행 대화를 준비하고 있어요…"}
        </p>
        {query.data?.error && <button onClick={() => query.refetch()} className="btn-pop mt-4 bg-primary px-5 py-3 text-primary-foreground shadow-pop">다시 시도</button>}
      </main>
    );
  }

  if (!lang || !unitDef || questions.length === 0) {
    return (
      <main className="mx-auto max-w-xl px-4 py-16 text-center">
        <p className="font-display text-xl">404</p>
        <Link to="/" className="text-primary underline">{t("backHome")}</Link>
      </main>
    );
  }

  if (!started) {
    return (
      <main className="mx-auto max-w-xl px-4 py-8">
        <section className="card-pop overflow-hidden text-center">
          <div className="relative bg-secondary px-6 pb-5 pt-8">
            <span className="absolute left-5 top-5 text-5xl" aria-hidden="true">{unitDef.icon}</span>
            <img src={bear} alt="여행 대화를 안내하는 북극곰 로" width={768} height={768} className="mx-auto h-36 w-36 animate-float" />
            <span className="mt-2 inline-block rounded-full bg-card px-4 py-1 text-sm font-extrabold text-primary">{c("mission")}</span>
          </div>
          <div className="p-6">
            <p className="text-sm font-extrabold text-muted-foreground">{lang.flag} {langName(lang, data.ui)} · {unitDef.level.toUpperCase()} · {unitDef.n}/10</p>
            <h1 className="mt-2 font-display text-3xl font-extrabold text-primary">{chapterTitle(unitDef, data.ui)}</h1>
            <p className="mt-3 text-base font-bold">{c("intro")}</p>
            <div className="mt-5 flex flex-wrap justify-center gap-2 text-sm font-extrabold">
              <span className="rounded-full bg-accent/25 px-3 py-1.5">💬 {c("yourTurn")}</span>
              <span className="rounded-full bg-gold/25 px-3 py-1.5">🔊 {t("speak")}</span>
              <span className="rounded-full bg-success/25 px-3 py-1.5">🔥 10 / 10</span>
            </div>
            <button onClick={() => setStarted(true)} className="btn-pop mt-6 w-full bg-primary px-5 py-4 text-lg text-primary-foreground shadow-pop">
              ▶ {c("start")}
            </button>
            <Link to="/learn" className="mt-4 inline-block text-sm font-bold text-muted-foreground underline">{t("chapters")}</Link>
          </div>
        </section>
      </main>
    );
  }

  const q = questions[i]!;
  const progress = Math.round((i / questions.length) * 100);

  const check = () => {
    if (state !== "idle") return;
    const ok = picked === q.sentence.text;
    setState(ok ? "right" : "wrong");
    setFx((v) => v + 1);
    beep(ok);
    if (ok) {
      const currentCombo = combo + 1;
      const gain = 10 + Math.min(currentCombo - 1, 5) * 2;
      setCombo(currentCombo);
      setBest((value) => Math.max(value, currentCombo));
      setXp((value) => value + gain);
      setPop(`+${gain} XP${currentCombo >= 3 ? ` · 🔥x${currentCombo}` : ""}`);
      speak(q.sentence.text, lang.speech);
    } else {
      setCombo(0);
      setMistakes((value) => value + 1);
      setPop(null);
    }
  };

  const next = () => {
    if (state === "wrong") {
      setState("idle");
      setPicked(null);
      return;
    }
    if (i + 1 >= questions.length) {
      completeUnit(lang.code, unit, xp);
      setFinished(true);
      return;
    }
    setI(i + 1);
    setPicked(null);
    setState("idle");
  };

  if (finished) {
    const acc = Math.round((questions.length / (questions.length + mistakes)) * 100);
    const stars = mistakes === 0 ? 3 : acc >= 70 ? 2 : 1;
    const grade = acc >= 90 ? "A+" : acc >= 75 ? "A" : acc >= 60 ? "B" : "C";
    const [copied, setCopied] = useState(false);
    const share = () => {
      const url = `${window.location.origin}/learn/${code}/${unit}`;
      void navigator.clipboard?.writeText(url).catch(() => {});
      setCopied(true);
    };
    return (
      <main className="relative mx-auto max-w-xl overflow-hidden px-4 py-14 text-center">
        <div className="pointer-events-none fixed inset-0 z-50">
          {Array.from({ length: 28 }).map((_, k) => (
            <span key={k} className="animate-confetti absolute text-2xl" style={{ left: `${(k * 37) % 100}%`, top: 0, animationDelay: `${(k % 7) * 0.15}s` }}>
              {CONFETTI[k % CONFETTI.length]}
            </span>
          ))}
        </div>
        <p className="text-5xl tracking-widest">{"⭐".repeat(stars)}{"☆".repeat(3 - stars)}</p>
        <div className="mt-3 grid grid-cols-3 gap-2 text-sm font-extrabold">
          <div className="card-pop p-2">🎯 {acc}%</div>
          <div className="card-pop p-2">🔥 x{best}</div>
          <div className="card-pop p-2">⭐ {xp}</div>
        </div>
        <img src={bear} alt="" width={768} height={768} className="mx-auto h-40 w-40 animate-float" />
        <h1 className="mt-4 font-display text-3xl font-extrabold text-primary">{c("finishTitle")}</h1>
        <p className="mt-2 font-bold">{c("finishBody")}</p>
        <p className="mt-3 text-lg font-bold">⭐ {t("earned")} {xp} {t("xp")} · 🔥 {data.streak} {t("days")}</p>

        {/* SNS 공유용 해독 등급 성적표 카드 */}
        <div className="card-pop relative mx-auto mt-6 max-w-sm overflow-hidden border-2 border-gold bg-card p-6 text-center shadow-pop">
          <p className="text-xs font-extrabold tracking-widest text-gold-foreground">🏆 {t("app")} · {t("shareCardTitle")}</p>
          <img src={bear} alt="" width={768} height={768} className="mx-auto mt-3 h-24 w-24 animate-float" />
          <p className="mt-2 font-display text-5xl font-extrabold text-primary">{grade}</p>
          <p className="mt-1 text-4xl tracking-widest">{"⭐".repeat(stars)}{"☆".repeat(3 - stars)}</p>
          <div className="mt-3 grid grid-cols-3 gap-2 text-sm font-extrabold">
            <div className="rounded-xl bg-secondary p-2">🎯 {acc}%</div>
            <div className="rounded-xl bg-secondary p-2">🔥 x{best}</div>
            <div className="rounded-xl bg-secondary p-2">⭐ {xp}</div>
          </div>
          <p className="mt-3 text-sm font-bold text-muted-foreground">{lang.flag} {langName(lang, data.ui)} · {chapterTitle(unitDef, data.ui)}</p>
          <p className="mt-1 text-xs font-bold text-muted-foreground">🐻‍❄️ {data.name}</p>
        </div>
        <p className="mt-2 text-xs font-bold text-muted-foreground">📷 {data.ui === "ko" ? "이 카드를 캡처해서 SNS에 자랑해 보세요!" : "Capture this card and show it off on social!"}</p>
        <button onClick={share} className="btn-pop mx-auto mt-3 block w-full max-w-sm bg-accent px-5 py-3 text-base font-extrabold text-accent-foreground shadow-pop">
          📤 {t("shareCardBtn")}
        </button>
        {copied && <p className="animate-pop-in mt-2 text-sm font-extrabold text-success">{t("shareCardCopied")}</p>}

        <div className="mt-8 flex justify-center gap-3">
          <Link to="/learn" className="btn-pop bg-primary px-5 py-3 text-primary-foreground shadow-pop">{t("backHome")}</Link>
          <button
            onClick={() => { setRound((r) => r + 1); setStarted(false); setI(0); setXp(0); setCombo(0); setBest(0); setMistakes(0); setFinished(false); setState("idle"); setPicked(null); }}
            className="btn-pop border-2 border-border bg-card px-5 py-3"
          >
            {t("replay")}
          </button>
        </div>
      </main>
    );
  }

  const prompt = q.kind === "translate" ? t("qTranslate")
    : q.kind === "meaning" ? t("qMeaning")
      : q.kind === "listen" ? t("qListen")
        : c("reply");
  const correctAnswer = q.kind === "meaning" ? q.sentence.meaning : q.sentence.text;

  return (
    <main className="mx-auto max-w-xl px-4 py-6">
      <div className="flex items-center gap-3">
        <button onClick={() => navigate({ to: "/learn" })} className="text-xl font-bold text-muted-foreground" aria-label="close">✕</button>
        <div className="h-4 flex-1 overflow-hidden rounded-full bg-secondary">
          <div className="h-full rounded-full bg-success transition-all" style={{ width: `${progress}%` }} />
        </div>
        {combo >= 2 && <span key={combo} className="animate-cheer rounded-full bg-gold/30 px-2 py-0.5 text-sm font-extrabold">🔥x{combo}</span>}
        <span className="text-sm font-extrabold text-accent-foreground">⭐{xp}</span>
      </div>
      <div className="mt-2 flex items-center justify-between gap-2 text-xs font-bold text-muted-foreground">
        <span>{lang.flag} {langName(lang, data.ui)} · {unitDef.level.toUpperCase()}</span>
        <span>{unitDef.icon} {c("scene", { n: i + 1 })} / {questions.length}</span>
      </div>

      <h1 className="mt-5 font-display text-2xl font-extrabold">{prompt}</h1>

      <div className="mt-4 card-pop flex items-start gap-4 p-5">
        <div className="relative shrink-0 text-center">
          <img key={fx} src={bear} alt="" width={768} height={768} loading="lazy" className={`h-16 w-16 ${state === "right" ? "animate-cheer" : state === "wrong" ? "animate-shake" : "animate-float"}`} />
          <span className="mt-1 block text-xs font-extrabold text-muted-foreground">{q.kind === "reply" ? c("guide") : c("yourTurn")}</span>
          {state === "right" && pop && <span className="animate-pop-in absolute -top-4 left-0 z-10 whitespace-nowrap rounded-full bg-success px-2 py-0.5 text-xs font-extrabold text-success-foreground">{pop}</span>}
        </div>
        <div className="min-w-0 flex-1">
          {q.kind === "reply" && q.setup ? (
            <div dir={lang.rtl ? "rtl" : "ltr"}>
              <p className="font-display text-xl font-extrabold">{q.setup.text}</p>
              {q.setup.roman && <p className="text-sm text-muted-foreground">{q.setup.roman}</p>}
              <p className="mt-2 text-sm font-bold text-muted-foreground">{q.setup.meaning}</p>
              <button onClick={() => speak(q.setup!.text, lang.speech)} className="btn-pop mt-3 bg-accent px-3 py-2 text-sm text-accent-foreground">🔊 {t("speak")}</button>
            </div>
          ) : q.kind === "meaning" ? (
            <div dir={lang.rtl ? "rtl" : "ltr"}>
              <p className="font-display text-xl font-extrabold">{q.sentence.text}</p>
              {q.sentence.roman && <p className="text-sm text-muted-foreground">{q.sentence.roman}</p>}
            </div>
          ) : q.kind === "listen" ? (
            <button onClick={() => speak(q.sentence.text, lang.speech)} className="btn-pop bg-accent px-4 py-3 text-accent-foreground shadow-pop">🔊 {t("speak")}</button>
          ) : (
            <p className="font-display text-xl font-extrabold">{q.sentence.meaning}</p>
          )}
        </div>
      </div>

      {q.kind === "reply" && (
        <div className="mt-3 rounded-2xl border-2 border-dashed border-primary bg-primary/10 p-3">
          <p className="text-xs font-extrabold text-primary">{c("yourTurn")} · {c("goal")}</p>
          <p className="mt-1 font-bold">{q.sentence.meaning}</p>
        </div>
      )}

      <div className="mt-5 grid gap-3">
        {q.options.map((option) => {
          const value = q.kind === "meaning" ? option.meaning : option.text;
          const selected = picked === option.text;
          return (
            <button
              key={option.text}
              onClick={() => state === "idle" && setPicked(option.text)}
              dir={q.kind === "meaning" ? "auto" : lang.rtl ? "rtl" : "ltr"}
              aria-pressed={selected}
              className={`card-pop animate-pop-in px-4 py-3 text-left font-bold transition ${selected ? "border-primary bg-secondary" : "hover:border-primary/60"}`}
            >
              {q.kind === "meaning" ? option.meaning : (
                <>
                  <span className="font-display text-base">{value}</span>
                  {option.roman && <span className="block text-xs text-muted-foreground">{option.roman}</span>}
                </>
              )}
            </button>
          );
        })}
      </div>

      <div key={`fb${fx}`} className={`mt-6 rounded-2xl p-4 ${state === "wrong" ? "animate-shake " : ""}${state === "right" ? "bg-success/25" : state === "wrong" ? "bg-destructive/15" : ""}`}>
        {state !== "idle" && (
          <div className="mb-3">
            <p className="font-display text-lg font-extrabold">{state === "right" ? `✅ ${t("correct")}` : `🐻‍❄️ ${t("wrong")} · ${t("answerIs")}: ${correctAnswer}`}</p>
            {state === "wrong" && <p className="mt-1 text-sm font-bold">{q.sentence.meaning}</p>}
            <button onClick={() => speak(q.sentence.text, lang.speech)} className="mt-2 text-sm font-extrabold text-primary underline">🔊 {t("speak")}</button>
          </div>
        )}
        {state === "idle" ? (
          <button onClick={check} disabled={!picked} className="btn-pop w-full bg-primary px-5 py-4 text-primary-foreground shadow-pop disabled:opacity-40">{t("check")}</button>
        ) : (
          <button onClick={next} className="btn-pop w-full bg-success px-5 py-4 text-success-foreground shadow-pop">{state === "wrong" ? t("wrong") : t("next")}</button>
        )}
      </div>
    </main>
  );
}
