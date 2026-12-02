import type { Sentence } from "./cefr";
import type { LessonContent, QuizQ, Word } from "./curriculum";

const text = (value: unknown) => (typeof value === "string" ? value.trim() : "");
const key = (value: string) => value.trim().toLocaleLowerCase();
const unique = <T,>(items: T[], getKey: (item: T) => string) => {
  const seen = new Set<string>();
  return items.filter((item) => {
    const k = key(getKey(item));
    if (!k || seen.has(k)) return false;
    seen.add(k);
    return true;
  });
};

function invalid(): never {
  throw new Error("AI failed");
}

/** Require a complete lesson instead of accepting a partial AI response. */
export function cleanLesson(raw: unknown, conceptCount = 10, quizCount = 10): LessonContent {
  if (!raw || typeof raw !== "object") invalid();
  const value = raw as { title?: unknown; concepts?: unknown; quiz?: unknown };
  if (!Array.isArray(value.concepts) || !Array.isArray(value.quiz)) invalid();

  const concepts = value.concepts.flatMap((item) => {
    if (!item || typeof item !== "object") return [];
    const c = item as { title?: unknown; body?: unknown; example?: unknown };
    const title = text(c.title);
    const body = text(c.body);
    const example = text(c.example);
    return title && body && example ? [{ title, body, example }] : [];
  }).slice(0, conceptCount);

  const quiz = value.quiz.flatMap((item) => {
    if (!item || typeof item !== "object") return [];
    const q = item as { q?: unknown; options?: unknown; answer?: unknown; explain?: unknown };
    const question = text(q.q);
    const explain = text(q.explain);
    const options = Array.isArray(q.options) ? q.options.map(text) : [];
    const answer = q.answer;
    if (
      !question || !explain || options.length !== 4 || options.some((option) => !option) ||
      new Set(options.map(key)).size !== 4 || !Number.isInteger(answer) ||
      typeof answer !== "number" || answer < 0 || answer > 3
    ) return [];
    return [{ q: question, options, answer, explain } satisfies QuizQ];
  }).slice(0, quizCount);

  const title = text(value.title);
  if (!title || concepts.length !== conceptCount || quiz.length !== quizCount) invalid();
  return { title, concepts, quiz };
}

/** Return exactly the requested number of non-empty, distinct conversation sentences. */
export function cleanSentences(raw: unknown, count = 10): Sentence[] {
  const rows = Array.isArray(raw) ? raw : [];
  const sentences = unique(rows.flatMap((item) => {
    if (!item || typeof item !== "object") return [];
    const s = item as { text?: unknown; roman?: unknown; meaning?: unknown };
    const value = text(s.text);
    const meaning = text(s.meaning);
    const roman = text(s.roman);
    return value && meaning ? [{ text: value, meaning, ...(roman ? { roman } : {}) }] : [];
  }), (s) => s.text).slice(0, count);
  if (sentences.length !== count) invalid();
  return sentences;
}

/** Return exactly the requested number of non-empty, distinct flashcards. */
export function cleanWords(raw: unknown, count = 20): Word[] {
  const rows = Array.isArray(raw) ? raw : [];
  const words = unique(rows.flatMap((item) => {
    if (!item || typeof item !== "object") return [];
    const w = item as { word?: unknown; roman?: unknown; meaning?: unknown; example?: unknown };
    const word = text(w.word);
    const meaning = text(w.meaning);
    const example = text(w.example);
    const roman = text(w.roman);
    return word && meaning && example ? [{ word, meaning, example, ...(roman ? { roman } : {}) }] : [];
  }), (w) => w.word).slice(0, count);
  if (words.length !== count) invalid();
  return words;
}
