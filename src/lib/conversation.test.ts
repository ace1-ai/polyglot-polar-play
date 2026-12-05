import { describe, expect, it } from "vitest";
import { buildConversationRound } from "./conversation";

const sentences = Array.from({ length: 10 }, (_, i) => ({ text: `Line ${i + 1}`, meaning: `Meaning ${i + 1}` }));

describe("conversation story rounds", () => {
  it("uses every one of the ten chapter sentences once in dialogue order", () => {
    const round = buildConversationRound(sentences, "chapter-test");
    expect(round).toHaveLength(10);
    expect(round.map((q) => q.sentence.text)).toEqual(sentences.map((s) => s.text));
  });

  it("includes reply, listening, translation and meaning challenges", () => {
    const round = buildConversationRound(sentences, "chapter-test");
    expect(new Set(round.map((q) => q.kind))).toEqual(new Set(["reply", "listen", "translate", "meaning"]));
  });

  it("gives each reply the preceding dialogue line as its setup", () => {
    const round = buildConversationRound(sentences, "chapter-test");
    const replies = round.filter((q) => q.kind === "reply");
    expect(replies).toHaveLength(3);
    expect(replies[0]!.setup?.text).toBe("Line 10");
    expect(replies[1]!.setup?.text).toBe("Line 4");
  });

  it("puts the correct answer among four distinct options", () => {
    for (const q of buildConversationRound(sentences, "chapter-test")) {
      expect(q.options).toHaveLength(4);
      expect(new Set(q.options.map((o) => o.text)).size).toBe(4);
      expect(q.options.some((o) => o.text === q.sentence.text)).toBe(true);
    }
  });
});
