import { describe, expect, it } from "vitest";
import { CHAPTERS, LEVELS } from "./cefr";
import { vocabTheme } from "./curriculum";
import { grammarTopic } from "./grammar-i18n";
import { conversationTopicEn, grammarTopicEn, levelSpec, vocabThemeEn } from "./cefr-spec";

describe("CEFR level curriculum", () => {
  it("has 10 conversation, 10 vocabulary and 10 grammar lessons for every level A1-C2", () => {
    expect(LEVELS).toEqual(["a1", "a2", "b1", "b2", "c1", "c2"]);
    for (const l of LEVELS) {
      const s = levelSpec(l);
      expect(s.conversationTopics).toHaveLength(10);
      expect(s.vocabThemes).toHaveLength(10);
      expect(s.grammarTopics).toHaveLength(10);
      expect(new Set(s.grammarTopics).size).toBe(10);
    }
  });

  it("gives every lesson the same topic the lesson list shows", () => {
    for (const l of LEVELS)
      for (let n = 1; n <= 10; n++) {
        const ch = CHAPTERS.find((c) => c.level === l && c.n === n);
        expect(conversationTopicEn(l, n)).toBe(ch?.en);
        expect(vocabThemeEn(l, n)).toBe(vocabTheme(l, n, "en"));
        expect(grammarTopicEn(l, n)).toBe(grammarTopic("en", l, n));
      }
  });

  it("makes sentences longer as the level rises", () => {
    const max = LEVELS.map((l) => levelSpec(l).sentence.maxWords);
    for (let i = 1; i < max.length; i++) expect(max[i]!).toBeGreaterThan(max[i - 1]!);
  });
});
