import { describe, expect, it } from "vitest";
import { cleanLesson, cleanSentences, cleanWords } from "./lesson-quality";

const lesson = () => ({
  title: "Complete lesson",
  concepts: Array.from({ length: 10 }, (_, i) => ({ title: `Concept ${i + 1}`, body: `Explanation ${i + 1}`, example: `Example ${i + 1}` })),
  quiz: Array.from({ length: 10 }, (_, i) => ({
    q: `Question ${i + 1}`,
    options: ["A", "B", "C", "D"],
    answer: i % 4,
    explain: `Reason ${i + 1}`,
  })),
});

describe("lesson quality rules", () => {
  it("requires all 10 concepts and all 10 quiz questions", () => {
    expect(cleanLesson(lesson()).concepts).toHaveLength(10);
    const incomplete = lesson();
    incomplete.concepts.pop();
    expect(() => cleanLesson(incomplete)).toThrow("AI failed");
    const shortQuiz = lesson();
    shortQuiz.quiz.pop();
    expect(() => cleanLesson(shortQuiz)).toThrow("AI failed");
  });

  it("rejects quiz options that are not four distinct choices", () => {
    const value = lesson();
    value.quiz[0]!.options = ["A", "A", "C", "D"];
    expect(() => cleanLesson(value)).toThrow("AI failed");
  });

  it("requires exactly 10 distinct conversation sentences", () => {
    const sentences = Array.from({ length: 10 }, (_, i) => ({ text: `Sentence ${i + 1}`, meaning: `Meaning ${i + 1}`, roman: "" }));
    expect(cleanSentences(sentences)).toHaveLength(10);
    sentences[1]!.text = sentences[0]!.text;
    expect(() => cleanSentences(sentences)).toThrow("AI failed");
  });

  it("requires exactly 20 distinct flashcards with examples", () => {
    const words = Array.from({ length: 20 }, (_, i) => ({ word: `Word ${i + 1}`, meaning: `Meaning ${i + 1}`, example: `Example ${i + 1}`, roman: "" }));
    expect(cleanWords(words)).toHaveLength(20);
    words[0]!.example = "";
    expect(() => cleanWords(words)).toThrow("AI failed");
  });
});
