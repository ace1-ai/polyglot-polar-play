// Structural + CEFR-level validation of generated lessons. Returns an array of error strings ([] = ok).
import { SPEC, isSpaced, words, hasLatin, hasNonLatinLetter } from "./common.mjs";

const dupes = (arr) => arr.length !== new Set(arr.map((x) => x.trim().toLowerCase())).size;
const nonLatinLang = (lang) => !hasLatin(lang.native);

/** items: [{text, roman, ko, en}] */
export function validateChapter(items, level, lang) {
  const e = [], n = SPEC.shape.sentencesPerChapter, s = SPEC.levels[level].sentence;
  if (!Array.isArray(items) || items.length !== n) return [`need exactly ${n} sentences, got ${items?.length}`];
  if (items.some((i) => !i.text?.trim() || !i.ko?.trim() || !i.en?.trim())) e.push("empty text/ko/en");
  if (dupes(items.map((i) => i.text))) e.push("duplicate sentences");
  const texts = items.map((i) => i.text ?? "");
  if (nonLatinLang(lang)) {
    if (texts.filter(hasNonLatinLetter).length < n * 0.8) e.push("text is not in the native script");
  }
  if (isSpaced(texts)) {
    const w = texts.map(words), avg = w.reduce((a, b) => a + b, 0) / n;
    if (Math.max(...w) > s.maxWords + 6) e.push(`sentence too long for ${level} (${Math.max(...w)} words, max ${s.maxWords})`);
    if (avg > s.avgMax + 3) e.push(`avg length ${avg.toFixed(1)} too long for ${level}`);
    if (avg < s.minWords - 1) e.push(`avg length ${avg.toFixed(1)} too short for ${level}`);
  }
  return e;
}

/** cards: [{word, roman, ko, en, example}] */
export function validateDeck(cards, level, lang) {
  const e = [], n = SPEC.shape.wordsPerDeck;
  if (!Array.isArray(cards) || cards.length !== n) return [`need exactly ${n} words, got ${cards?.length}`];
  if (cards.some((c) => !c.word?.trim() || !c.ko?.trim() || !c.en?.trim() || !c.example?.trim())) e.push("empty field");
  if (dupes(cards.map((c) => c.word))) e.push("duplicate words");
  if (nonLatinLang(lang) && cards.filter((c) => hasNonLatinLetter(c.word)).length < n * 0.8) e.push("words are not in the native script");
  if (level !== "a1" && level !== "a2") {
    const basic = new Set(["hello", "yes", "no", "water", "house", "thank you", "please"]);
    if (cards.some((c) => basic.has(c.en.trim().toLowerCase()))) e.push("beginner word in an upper-level deck");
  }
  return e;
}

/** lesson: {ko: Lesson, en: Lesson}, Lesson = {title, concepts[], quiz[]} */
export function validateGrammar(lesson) {
  const e = [], C = SPEC.shape.conceptsPerGrammarLesson, Q = SPEC.shape.quizPerGrammarLesson;
  for (const ui of ["ko", "en"]) {
    const l = lesson?.[ui];
    if (!l) { e.push(`missing ${ui}`); continue; }
    if (!l.title?.trim()) e.push(`${ui}: no title`);
    if (l.concepts?.length !== C) e.push(`${ui}: need ${C} concepts, got ${l.concepts?.length}`);
    else if (l.concepts.some((c) => !c.title?.trim() || !c.body?.trim() || !c.example?.trim())) e.push(`${ui}: empty concept field`);
    if (l.quiz?.length !== Q) { e.push(`${ui}: need ${Q} quiz questions, got ${l.quiz?.length}`); continue; }
    for (const [i, q] of l.quiz.entries()) {
      if (!q.q?.trim() || !q.explain?.trim()) e.push(`${ui} q${i + 1}: empty`);
      if (q.options?.length !== 4 || dupes(q.options)) e.push(`${ui} q${i + 1}: need 4 distinct options`);
      if (!Number.isInteger(q.answer) || q.answer < 0 || q.answer > 3) e.push(`${ui} q${i + 1}: bad answer index`);
    }
    if (new Set(l.quiz.map((q) => q.answer)).size < 3) e.push(`${ui}: answer positions not varied`);
  }
  if (lesson?.ko?.quiz && lesson?.en?.quiz && lesson.ko.quiz.some((q, i) => q.answer !== lesson.en.quiz[i]?.answer)) e.push("ko/en answer keys differ");
  return e;
}

/** Cross-level sanity for one language: average sentence length must rise from A1 to C2. */
export function crossLevelWarnings(avgByLevel) {
  const w = [], order = ["a1", "a2", "b1", "b2", "c1", "c2"];
  for (let i = 1; i < order.length; i++) {
    const a = avgByLevel[order[i - 1]], b = avgByLevel[order[i]];
    if (a != null && b != null && b < a - 0.5) w.push(`${order[i]} sentences (${b.toFixed(1)}) are shorter than ${order[i - 1]} (${a.toFixed(1)})`);
  }
  return w;
}
