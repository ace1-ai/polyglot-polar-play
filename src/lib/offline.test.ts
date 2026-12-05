import { describe, expect, it } from "vitest";
import { LEVELS } from "./cefr";
import { offlineChapter, offlineGrammar, offlineVocab } from "./offline";
import { grammarPractice } from "./grammar-practice";

const UI_LANGS = ["ko", "en", "zh", "ja", "es", "de", "fr", "ru", "ar", "id"];

describe("built-in CEFR lessons", () => {
  it("gives every grammar lesson 10 concepts and 10 four-choice questions in all subtitle languages", () => {
    for (const ui of UI_LANGS) {
      for (const level of LEVELS) {
        for (let n = 1; n <= 10; n++) {
          const lesson = offlineGrammar("fr", level, n, ui);
          expect(lesson.concepts).toHaveLength(10);
          expect(lesson.quiz).toHaveLength(10);
          for (const q of lesson.quiz) {
            expect(q.options).toHaveLength(4);
            expect(new Set(q.options).size).toBe(4);
            expect(q.options[q.answer]).toBeTruthy();
          }
        }
      }
    }
  });

  it("uses a different topic and lesson body for every lesson and level", () => {
    for (const level of LEVELS) {
      const lessons = Array.from({ length: 10 }, (_, i) => offlineGrammar("ja", level, i + 1, "ko"));
      expect(new Set(lessons.map((lesson) => lesson.title)).size).toBe(10);
      expect(new Set(lessons.map((lesson) => lesson.concepts[0]!.body)).size).toBe(10);
      expect(new Set(lessons.map((lesson) => lesson.quiz[0]!.q)).size).toBe(1);
      expect(new Set(lessons.map((lesson) => lesson.quiz[0]!.options.join("|"))).size).toBe(10);
    }
    const a1 = offlineGrammar("en", "a1", 1, "en");
    const c2 = offlineGrammar("en", "c2", 1, "en");
    expect(a1.title).not.toBe(c2.title);
    expect(a1.concepts[1]!.body).not.toBe(c2.concepts[1]!.body);
  });

  it("connects every English grammar lesson to its own topic-matched explanation and example", () => {
    for (const level of LEVELS) {
      for (let n = 1; n <= 10; n++) {
        const practice = grammarPractice(level, n);
        const lesson = offlineGrammar("en", level, n, "ko");
        expect(lesson.concepts[0]!.body).toBe(practice.explanationKo);
        for (const concept of lesson.concepts) {
          expect(concept.example).toContain(practice.exampleEn);
          expect(concept.example).toContain(practice.meaningKo);
        }
      }
    }
    expect(grammarPractice("a1", 1).exampleEn).toBe("Hello. I am Mina.");
    expect(grammarPractice("b1", 3).exampleEn).toBe("If it rains tomorrow, we will visit the museum.");
  });

  it("keeps fallback conversation and vocabulary cards distinct within each set", () => {
    const chapter = offlineChapter("en", "b1-1", "ko");
    expect(chapter).toHaveLength(10);
    expect(new Set(chapter.map((s) => s.text)).size).toBe(10);
    const deck = offlineVocab("en", "a1", 1, "ko");
    expect(deck).toHaveLength(20);
    expect(new Set(deck.map((w) => w.word)).size).toBe(20);
    expect(offlineVocab("en", "a1", 2, "ko").map((w) => w.word)).not.toEqual(deck.map((w) => w.word));
  });
});
