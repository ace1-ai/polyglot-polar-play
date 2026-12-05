import type { Sentence } from "./cefr";
import { QUESTIONS_PER_LESSON } from "./cefr";
import { seededShuffle } from "./offline";

export type ConversationKind = "reply" | "translate" | "meaning" | "listen";
export type ConversationQuestion = {
  kind: ConversationKind;
  sentence: Sentence;
  options: Sentence[];
  setup?: Sentence;
};

const KINDS: ConversationKind[] = ["reply", "listen", "translate", "meaning"];

/** Keep the chapter's dialogue order while varying the challenge and answer positions. */
export function buildConversationRound(all: Sentence[], seed: string): ConversationQuestion[] {
  const sentences = all.slice(0, QUESTIONS_PER_LESSON);
  return sentences.map((sentence, i) => {
    const kind = KINDS[i % KINDS.length]!;
    const distractors = seededShuffle(
      all.filter((candidate) => candidate.text.trim().toLocaleLowerCase() !== sentence.text.trim().toLocaleLowerCase()),
      `${seed}:options:${i}`,
    ).slice(0, 3);
    const setup = kind === "reply" && sentences.length > 1
      ? sentences[(i + sentences.length - 1) % sentences.length]
      : undefined;
    return {
      kind,
      sentence,
      options: seededShuffle([sentence, ...distractors], `${seed}:shuffle:${i}`),
      ...(setup && setup.text !== sentence.text ? { setup } : {}),
    };
  });
}
