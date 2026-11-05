// Built-in (no-AI) lesson content used whenever AI generation is unavailable,
// so every lesson still opens and can be completed.
import { getLanguage, type Language } from "./languages";
import { MEANINGS, type UiLang } from "./i18n";
import { getGrammar } from "./study";
import { grammarTopic, gt } from "./grammar-i18n";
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
  const options = seededShuffle([correct, ...wrong.slice(0, 3)], seed);
  return { q, options, answer: options.indexOf(correct), explain };
}

export function phraseMeaning(key: string, ui: string): string {
  const m = MEANINGS[ui as UiLang]?.[key] ?? MEANINGS.en[key];
  if (m) return m;
  return getLanguage("en")?.phrases.find((p) => p.key === key)?.text ?? key;
}

function rotate<T>(arr: T[], offset: number, count: number): T[] {
  if (!arr.length) return [];
  const out: T[] = [];
  for (let i = 0; i < Math.min(count, arr.length); i++) out.push(arr[(offset + i) % arr.length]!);
  return out;
}

const levelIndex = (level: string) => Math.max(0, LEVELS.indexOf(level as (typeof LEVELS)[number]));

/** Conversation chapter: built-in travel phrases of the language. */
export function offlineChapter(code: string, chapterId: string, ui: string, count = 10): Sentence[] {
  const l = getLanguage(code);
  const ch = getChapter(chapterId);
  if (!l) return [];
  const offset = ch ? (levelIndex(ch.level) * 10 + ch.n) * 3 : 0;
  return rotate(l.phrases, offset, count).map((p) => ({
    text: p.text,
    meaning: phraseMeaning(p.key, ui),
    ...(p.roman ? { roman: p.roman } : {}),
  }));
}

/** Vocabulary deck: built-in words/phrases of the language. */
export function offlineVocab(code: string, level: string, deck: number, ui: string): Word[] {
  const l = getLanguage(code);
  if (!l) return [];
  const offset = (levelIndex(level) * 6 + deck) * 4;
  return rotate(l.phrases, offset, 20).map((p) => ({
    word: p.text,
    meaning: phraseMeaning(p.key, ui),
    example: p.text,
    ...(p.roman ? { roman: p.roman } : {}),
  }));
}


/** Grammar lesson built from the language's grammar profile + built-in phrases, in any of the 10 subtitle languages. */
export function offlineGrammar(code: string, level: string, n: number, ui: string): LessonContent {
  const l = getLanguage(code) as Language;
  const name = l.names[ui] ?? l.names["en"] ?? l.native;
  const gr = getGrammar(code);
  const t = grammarTopic(ui, level, n);
  const lv = level.toUpperCase();
  const g = (k: Parameters<typeof gt>[1], v: Record<string, string | number> = {}) => gt(ui, k, { name, lv, n, t, ...v });
  const ex = (i: number) => {
    const p = l.phrases[(n * 3 + i) % l.phrases.length]!;
    return `${p.text}${p.roman ? ` (${p.roman})` : ""} = ${phraseMeaning(p.key, ui)}`;
  };
  const yes = g("yes"), no = g("no");
  const orderLabel: Record<string, string> = { SOV: g("sov"), SVO: g("svo"), VSO: g("vso") };
  const concepts = [
    { title: g("topic"), body: g("intro"), example: ex(0) },
    { title: g("tOrder"), body: g("order", { o: orderLabel[gr.order]! }), example: ex(1) },
    { title: g("tGender"), body: g(gr.gender ? "gY" : "gN"), example: ex(2) },
    { title: g("tCase"), body: g(gr.cases ? "cY" : "cN"), example: ex(3) },
    { title: g("tArt"), body: g(gr.articles ? "aY" : "aN"), example: ex(4) },
    { title: g("tForm"), body: g(gr.formality ? "fY" : "fN"), example: ex(5) },
    ...[6, 7, 8, 9].map((i) => {
      const p = l.phrases[(n * 3 + i) % l.phrases.length]!;
      return { title: p.text, body: g("meaning", { m: phraseMeaning(p.key, ui) }), example: p.roman ?? p.text };
    }),
  ];
  const s = `${code}:${level}:${n}`;
  const quiz: QuizQ[] = [
    mcq(g("qOrder"), orderLabel[gr.order]!, Object.keys(orderLabel).filter((k) => k !== gr.order).map((k) => orderLabel[k]!).concat(g("noOrder")), concepts[1]!.body, s + "q1"),
    mcq(g("qGender"), gr.gender ? yes : no, [gr.gender ? no : yes, g("w1"), g("w2")], concepts[2]!.body, s + "q2"),
    mcq(g("qCase"), gr.cases ? yes : no, [gr.cases ? no : yes, g("w3"), g("w4")], concepts[3]!.body, s + "q3"),
    mcq(g("qArt"), gr.articles ? yes : no, [gr.articles ? no : yes, g("w5"), g("w6")], concepts[4]!.body, s + "q4"),
    mcq(g("qForm"), gr.formality ? yes : no, [gr.formality ? no : yes, g("w7"), g("w8")], concepts[5]!.body, s + "q5"),
  ];
  const pool = l.phrases;
  for (let i = 0; i < 5; i++) {
    const p = pool[(n * 5 + level.charCodeAt(0) + i * 2) % pool.length]!;
    const wrong = seededShuffle(pool.filter((x) => x.key !== p.key && x.text !== p.text), s + "w" + i).slice(0, 3);
    if (i % 2 === 0) {
      quiz.push(mcq(g("say", { m: phraseMeaning(p.key, ui) }), p.text, wrong.map((w) => w.text), `${p.text}${p.roman ? ` (${p.roman})` : ""}`, s + "p" + i));
    } else {
      quiz.push(mcq(g("mean", { p: p.text }), phraseMeaning(p.key, ui), wrong.map((w) => phraseMeaning(w.key, ui)), `${p.text} = ${phraseMeaning(p.key, ui)}`, s + "p" + i));
    }
  }
  return { title: g("head"), concepts, quiz };
}
