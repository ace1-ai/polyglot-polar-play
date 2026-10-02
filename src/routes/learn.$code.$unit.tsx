import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useMemo, useState } from "react";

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
  } catch { /* ignore */ }
}

const CONFETTI = ["🎉", "⭐", "❄️", "🐻‍❄️", "✨", "🏆"];
import bear from "@/assets/bear.png";
import { useApp, speak } from "@/lib/app-state";
import { useQuery } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { getLanguage, langName } from "@/lib/languages";
import { getChapter, chapterTitle, QUESTIONS_PER_LESSON, type Sentence } from "@/lib/cefr";
import { getChapterSentences } from "@/lib/lessons.functions";

type Q = { kind: "translate" | "meaning" | "listen"; s: Sentence; options: Sentence[] };
function shuffle<T>(a: T[]) { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j]!, b[i]!]; } return b; }
function buildQs(all: Sentence[]): Q[] {
  const kinds: Q["kind"][] = ["translate", "meaning", "listen"];
  return shuffle(all).slice(0, QUESTIONS_PER_LESSON).map((s, i) => ({
    kind: kinds[i % 3]!, s, options: shuffle([s, ...shuffle(all.filter((x) => x !== s)).slice(0, 3)]),
  }));
}

export const Route = createFileRoute("/learn/$code/$unit")({
  head: () => ({
    meta: [
      { title: "레슨 학습 — Polalingo" },
      { name: "description", content: "하트 없이 무제한으로 여행 회화 레슨을 연습하세요." },
      { property: "og:title", content: "레슨 학습 — Polalingo" },
      { property: "og:description", content: "하트 없이 무제한으로 여행 회화 레슨을 연습하세요." },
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
  const questions = useMemo(() => buildQs(query.data?.sentences ?? []), [query.data, round]);

  const [i, setI] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [typed, setTyped] = useState("");
  const [state, setState] = useState<"idle" | "right" | "wrong">("idle");
  const [xp, setXp] = useState(0);
  const [finished, setFinished] = useState(false);
  const [combo, setCombo] = useState(0);
  const [best, setBest] = useState(0);
  const [mistakes, setMistakes] = useState(0);
  const [pop, setPop] = useState<string | null>(null);
  const [fx, setFx] = useState(0);

  if (lang && unitDef && (query.isLoading || query.data?.error)) {
    return (
      <main className="mx-auto max-w-xl px-4 py-16 text-center">
        <img src={bear} alt="" width={768} height={768} className="mx-auto h-28 w-28 animate-float" />
        <p className="mt-3 font-display text-lg font-extrabold">
          {query.data?.error ? "레슨을 불러오지 못했어요. 잠시 후 다시 시도해 주세요." : "🐻‍❄️ 레슨 준비 중… (처음엔 몇 초 걸려요)"}
        </p>
        {query.data?.error && <button onClick={() => query.refetch()} className="btn-pop mt-4 bg-primary px-5 py-3 text-primary-foreground">다시 시도</button>}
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

  const q = questions[i]!;
  const progress = Math.round((i / questions.length) * 100);

  const check = () => {
    if (state !== "idle") return;
    const ok = picked === q.s.text;
    setState(ok ? "right" : "wrong");
    setFx((v) => v + 1);
    beep(ok);
    if (ok) {
      const c = combo + 1;
      const gain = 10 + Math.min(c - 1, 5) * 2;
      setCombo(c);
      setBest((b) => Math.max(b, c));
      setXp((v) => v + gain);
      setPop(`+${gain} XP${c >= 3 ? ` · 🔥x${c}` : ""}`);
    } else {
      setCombo(0);
      setMistakes((m) => m + 1);
      setPop(null);
    }
    if (ok) speak(q.s.text, lang.speech);
  };

  const next = () => {
    if (state === "wrong") {
      setState("idle");
      setPicked(null);
      setTyped("");
      return;
    }
    if (i + 1 >= questions.length) {
      completeUnit(lang.code, unit, xp);
      setFinished(true);
      return;
    }
    setI(i + 1);
    setPicked(null);
    setTyped("");
    setState("idle");
  };

  if (finished) {
    const acc = Math.round((questions.length / (questions.length + mistakes)) * 100);
    const stars = mistakes === 0 ? 3 : acc >= 70 ? 2 : 1;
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
        <h1 className="mt-4 font-display text-3xl font-extrabold text-primary">{t("finish")}</h1>
        <p className="mt-2 text-lg font-bold">
          ⭐ {t("earned")} {xp} {t("xp")} · 🔥 {data.streak} {t("days")}
        </p>
        <div className="mt-8 flex justify-center gap-3">
          <Link to="/" className="btn-pop bg-primary px-5 py-3 text-primary-foreground shadow-[0_4px_0_0_oklch(0.5_0.14_240)]">
            {t("backHome")}
          </Link>
          <button
            onClick={() => { setRound((r) => r + 1); setI(0); setXp(0); setCombo(0); setBest(0); setMistakes(0); setFinished(false); setState("idle"); setPicked(null); setTyped(""); }}
            className="btn-pop border-2 border-border bg-card px-5 py-3"
          >
            {t("replay")}
          </button>
        </div>
      </main>
    );
  }

  const prompt =
    q.kind === "translate" ? t("qTranslate")
    : q.kind === "meaning" ? t("qMeaning")
    : t("qListen");

  return (
    <main className="mx-auto max-w-xl px-4 py-6">
      <div className="flex items-center gap-3">
        <button onClick={() => navigate({ to: "/" })} className="text-xl font-bold text-muted-foreground" aria-label="close">✕</button>
        <div className="h-4 flex-1 overflow-hidden rounded-full bg-secondary">
          <div className="h-full rounded-full bg-success transition-all" style={{ width: `${progress}%` }} />
        </div>
        {combo >= 2 && <span key={combo} className="animate-cheer rounded-full bg-gold/30 px-2 py-0.5 text-sm font-extrabold">🔥x{combo}</span>}
        <span className="text-sm font-extrabold text-accent-foreground">⭐{xp}</span>
      </div>
      <p className="mt-2 text-center text-xs font-bold text-muted-foreground">
        {lang.flag} {langName(lang, data.ui)} · {unitDef.level.toUpperCase()} · {chapterTitle(unitDef, data.ui)} · {t("noHearts")}
      </p>

      <h1 className="mt-6 font-display text-2xl font-extrabold">{prompt}</h1>

      <div className="mt-4 card-pop flex items-center gap-4 p-5">
        <div className="relative shrink-0">
          <img key={fx} src={bear} alt="" width={768} height={768} loading="lazy" className={`h-16 w-16 ${state === "right" ? "animate-cheer" : state === "wrong" ? "animate-shake" : "animate-float"}`} />
          {state === "right" && pop && <span className="animate-pop-in absolute -top-4 left-0 whitespace-nowrap rounded-full bg-success px-2 py-0.5 text-xs font-extrabold text-success-foreground">{pop}</span>}
        </div>
        <div className="flex-1">
          {q.kind === "meaning" ? (
            <div dir={lang.rtl ? "rtl" : "ltr"}>
              <p className="font-display text-xl font-extrabold">{q.s.text}</p>
              {q.s.roman && <p className="text-sm text-muted-foreground">{q.s.roman}</p>}
            </div>
          ) : q.kind === "listen" ? (
            <button
              onClick={() => speak(q.s.text, lang.speech)}
              className="btn-pop bg-accent px-4 py-3 text-accent-foreground shadow-[0_4px_0_0_oklch(0.65_0.12_190)]"
            >
              🔊 {t("speak")}
            </button>
          ) : (
            <p className="font-display text-xl font-extrabold">{q.s.meaning}</p>
          )}
        </div>
      </div>

      <div className="mt-5 grid gap-3">
        {q.options.map((o) => {
          const sel = picked === o.text;
          return (
            <button
              key={o.text}
              onClick={() => state === "idle" && setPicked(o.text)}
              dir={q.kind === "meaning" ? "auto" : lang.rtl ? "rtl" : "ltr"}
              className={`card-pop animate-pop-in px-4 py-3 text-left font-bold transition ${sel ? "border-primary bg-secondary" : "hover:border-primary/60"}`}
            >
              {q.kind === "meaning" ? o.meaning : (
                <>
                  <span className="font-display text-base">{o.text}</span>
                  {o.roman && <span className="block text-xs text-muted-foreground">{o.roman}</span>}
                </>
              )}
            </button>
          );
        })}
      </div>

      <div
        key={`fb${fx}`}
        className={`mt-6 rounded-2xl p-4 ${state === "wrong" ? "animate-shake " : ""}${state === "right" ? "bg-success/25" : state === "wrong" ? "bg-destructive/15" : ""}`}
      >
        {state !== "idle" && (
          <p className="mb-3 font-display text-lg font-extrabold">
            {state === "right" ? `✅ ${t("correct")}` : `🐻‍❄️ ${t("wrong")} · ${t("answerIs")}: ${q.s.text}`}
          </p>
        )}
        {state === "idle" ? (
          <button
            onClick={check}
            disabled={!picked}
            className="btn-pop w-full bg-primary px-5 py-4 text-primary-foreground shadow-[0_4px_0_0_oklch(0.5_0.14_240)] disabled:opacity-40"
          >
            {t("check")}
          </button>
        ) : (
          <button
            onClick={next}
            className="btn-pop w-full bg-success px-5 py-4 text-success-foreground shadow-[0_4px_0_0_oklch(0.6_0.14_152)]"
          >
            {t("next")}
          </button>
        )}
      </div>
    </main>
  );
}
