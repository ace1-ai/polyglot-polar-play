import rows from "./grammar-topic-practice.json";
import { LEVELS } from "./cefr";

export type GrammarPractice = {
  explanationKo: string;
  exampleEn: string;
  meaningKo: string;
};

/** Sixty hand-written, topic-matched examples in CEFR level and lesson order. */
export function grammarPractice(level: string, lesson: number): GrammarPractice {
  const levelIndex = LEVELS.indexOf(level as (typeof LEVELS)[number]);
  const index = Math.max(0, levelIndex) * 10 + (lesson - 1);
  const row = rows[index] as [string, string, string] | undefined;
  if (!row || lesson < 1 || lesson > 10 || levelIndex < 0) throw new Error("Not found");
  const [explanationKo, exampleEn, meaningKo] = row;
  if (!explanationKo || !exampleEn || !meaningKo) throw new Error("Incomplete grammar practice");
  return { explanationKo, exampleEn, meaningKo };
}
