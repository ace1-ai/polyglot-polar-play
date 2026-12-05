// Built-in (no-AI) lesson content used whenever AI generation is unavailable,
// so every lesson still opens and can be completed.
import { getLanguage } from "./languages";
import { MEANINGS, type UiLang } from "./i18n";
import { getGrammar } from "./study";
import { grammarTopic, gt } from "./grammar-i18n";
import { grammarCopy } from "./offline-grammar-copy";
import { grammarStep } from "./offline-grammar-steps";
import { grammarPractice } from "./grammar-practice";
import { getChapter, LEVELS, type Sentence } from "./cefr";
import type { LessonContent, QuizQ, Word } from "./curriculum";

function rng(seed: number) {
  let s = seed || 1;
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}
function seedOf(str: string) {
  let h = 7;
  for (let i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) % 2147483647;
  return h;
}
export function seededShuffle<T>(arr: T[], seed: string): T[] {
  const r = rng(seedOf(seed));
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(r() * (i + 1));
    [a[i], a[j]] = [a[j]!, a[i]!];
  }
  return a;
}

/** Build a quiz question; `correct` is shuffled among the wrong options. */
export function mcq(q: string, correct: string, wrong: string[], explain: string, seed: string): QuizQ {
  const options = seededShuffle([correct, ...wrong.filter((x) => x !== correct)].slice(0, 4), seed);
  return { q, options, answer: options.indexOf(correct), explain };
}

export function phraseMeaning(key: string, ui: string): string {
  const m = MEANINGS[ui as UiLang]?.[key] ?? MEANINGS.en[key];
  if (m) return m;
  return getLanguage("en")?.phrases.find((p) => p.key === key)?.text ?? key;
}

const levelIndex = (level: string) => Math.max(0, LEVELS.indexOf(level as (typeof LEVELS)[number]));

/** Conversation chapter: a distinct, deterministic selection of built-in travel phrases. */
export function offlineChapter(code: string, chapterId: string, ui: string, count = 10): Sentence[] {
  const l = getLanguage(code);
  if (!l) return [];
  return seededShuffle(l.phrases, `chapter:${code}:${chapterId}`).slice(0, count).map((p) => ({
    text: p.text,
    meaning: phraseMeaning(p.key, ui),
    ...(p.roman ? { roman: p.roman } : {}),
  }));
}

/** Vocabulary deck: twenty distinct built-in cards in a deck-specific order. */
export function offlineVocab(code: string, level: string, deck: number, ui: string): Word[] {
  const l = getLanguage(code);
  if (!l) return [];
  return seededShuffle(l.phrases, `vocab:${code}:${level}:${deck}`).slice(0, 20).map((p) => ({
    word: p.text,
    meaning: phraseMeaning(p.key, ui),
    example: p.text,
    ...(p.roman ? { roman: p.roman } : {}),
  }));
}

/** A complete, topic-specific built-in grammar lesson in any supported subtitle language. */
export function offlineGrammar(code: string, level: string, n: number, ui: string): LessonContent {
  const l = getLanguage(code);
  if (!l) throw new Error("Not found");
  const name = l.names[ui] ?? l.names["en"] ?? l.native;
  const gr = getGrammar(code);
  const t = grammarTopic(ui, level, n);
  const practice = grammarPractice(level, n);
  const lv = level.toUpperCase();
  const li = levelIndex(level);
  const copy = grammarCopy(ui);
  const g = (k: Parameters<typeof gt>[1], v: Record<string, string | number> = {}) => gt(ui, k, { name, lv, n, t, ...v });
  const fill = (template: string, vars: Record<string, string | number> = {}) =>
    template.replace(/\{(\w+)\}/g, (_, key: string) => String({ name, lv, n, t, ...vars }[key] ?? ""));
  const phraseAt = (i: number) => l.phrases[(li * 7 + (n - 1) * 3 + i * 2) % l.phrases.length]!;
  const ex = (i: number) => {
    const p = phraseAt(i);
    return `${p.text}${p.roman ? ` (${p.roman})` : ""} = ${phraseMeaning(p.key, ui)}`;
  };
  const orderLabel: Record<string, string> = { SOV: g("sov"), SVO: g("svo"), VSO: g("vso") };
  const order = orderLabel[gr.order]!;
  const profileFeatures = [gr.gender ? 0 : null, gr.cases ? 1 : null, gr.articles ? 2 : null, gr.formality ? 3 : null]
    .filter((v): v is number => v !== null);
  const featureIndex = profileFeatures.length ? profileFeatures[(n - 1) % profileFeatures.length]! : null;
  const feature = featureIndex === null ? order : copy.features[featureIndex]!;
  const aim = copy.levelAims[li]!;
  const vars = { name, lv, n, t, o: order, f: feature };

  const titles = [
    `${copy.goal}: ${t}`, fill(copy.levelGoal), copy.form, copy.use, copy.connection,
    copy.accuracy, copy.register, copy.guided, copy.independent, copy.review,
  ];
  const bodies = [
    ui === "ko" ? practice.explanationKo : g("intro"), aim,
    ...Array.from({ length: 8 }, (_, i) => grammarStep(ui, i, vars)),
  ];
  const topicExample = `${practice.exampleEn}${ui === "ko" ? ` = ${practice.meaningKo}` : ""}`;
  const concepts = titles.map((title, i) => ({
    title,
    body: bodies[i]!,
    example: code === "en" ? topicExample : ex(i),
  }));

  const otherTopics = Array.from({ length: 9 }, (_, i) => grammarTopic(ui, level, ((n - 1 + i) % 10) + 1)).filter((x) => x !== t);
  const otherAims = copy.levelAims.filter((_, i) => i !== li);
  const otherFeatures = featureIndex === null
    ? [...Object.values(orderLabel).filter((x) => x !== order), g("noOrder")]
    : copy.features.filter((_, i) => i !== featureIndex);
  const s = `${code}:${level}:${n}`;
  const quiz: QuizQ[] = [
    mcq(copy.qTopic, t, otherTopics, bodies[0]!, `${s}:topic`),
    mcq(fill(copy.qAim), aim, otherAims, aim, `${s}:aim`),
    mcq(g("qOrder"), order, [...Object.values(orderLabel).filter((x) => x !== order), g("noOrder")], grammarStep(ui, 2, vars), `${s}:order`),
    mcq(fill(copy.qFeature), feature, otherFeatures, grammarStep(ui, 3, vars), `${s}:feature`),
  ];
  for (let i = 0; i < 6; i++) {
    const p = phraseAt(i + 4);
    const wrong = seededShuffle(l.phrases.filter((x) => x.key !== p.key && x.text !== p.text), `${s}:wrong:${i}`).slice(0, 3);
    if (i % 2 === 0) {
      quiz.push(mcq(g("say", { m: phraseMeaning(p.key, ui) }), p.text, wrong.map((w) => w.text), ex(i + 4), `${s}:phrase:${i}`));
    } else {
      quiz.push(mcq(g("mean", { p: p.text }), phraseMeaning(p.key, ui), wrong.map((w) => phraseMeaning(w.key, ui)), ex(i + 4), `${s}:phrase:${i}`));
    }
  }
  return { title: g("head"), concepts, quiz };
}
