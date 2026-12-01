// Typed access to cefr-spec.json + prompt fragments that make every generated lesson level-appropriate.
import spec from "./cefr-spec.json";
import { LEVELS, type Level } from "./cefr";

type LevelSpec = (typeof spec.levels)["a1"];
export const levelSpec = (level: string): LevelSpec => spec.levels[(LEVELS.includes(level as Level) ? level : "a1") as Level];

const nth = <T,>(arr: T[], n: number) => arr[Math.min(Math.max(n, 1), arr.length) - 1]!;

export const conversationTopicEn = (level: string, n: number) => nth(levelSpec(level).conversationTopics, n);
export const vocabThemeEn = (level: string, n: number) => nth(levelSpec(level).vocabThemes, n);
export const grammarTopicEn = (level: string, n: number) => nth(levelSpec(level).grammarTopics, n);

/** Difficulty contract appended to every conversation prompt. */
export function conversationLevelRules(level: string): string {
  const s = levelSpec(level);
  return `Level: ${s.label}.
${s.conversationRules}
Sentence length: between ${s.sentence.minWords} and ${s.sentence.maxWords} words (average at most ${s.sentence.avgMax}); for languages written without spaces, use the equivalent natural length.
The ten sentences must progress from easier to harder within the chapter, never exceed the level, and never be simpler than the level (A2+ chapters must not contain bare A1 phrases such as a lone "Hello" or "Thank you").`;
}

export function vocabLevelRules(level: string): string {
  const s = levelSpec(level);
  return `Level: ${s.label}.
${s.vocabRules}
Do not include words that belong to an easier level's basic list (e.g. at B1 and above avoid 'hello', 'water', 'yes', 'house'); do not include words far above the level.`;
}

export function grammarLevelRules(level: string): string {
  const s = levelSpec(level);
  return `Level: ${s.label}.
${s.grammarRules}`;
}
