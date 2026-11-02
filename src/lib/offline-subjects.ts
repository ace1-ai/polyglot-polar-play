import mathData from "./math-lessons.json";
import { MUSIC_LESSONS } from "./music-lessons";
import { MATH_GRADES, type LessonContent } from "./curriculum";
import { curriculumText } from "./i18n-curriculum";
import { mcq } from "./offline";

type MathUnit = { en: string; example: string; bodyEn: string; bodyKo: string; questions: (string | number)[][] };
const math = mathData as Record<string, MathUnit[]>;

export function mathTitle(grade: string, idx: number, ui: string) {
  return ui === "ko" ? MATH_GRADES.find(g => g.id === grade)?.units[idx] : math[grade]?.[idx]?.en;
}
export function musicTitle(id: string, ui: string) {
  const u = MUSIC_LESSONS[Number(id.replace("hh", "")) - 1];
  return ui === "ko" ? u?.ko : u?.en;
}

export function offlineMath(grade: string, idx: number, ui: string): LessonContent {
  const u = math[grade]?.[idx];
  if (!u) throw new Error("Not found");
  return {
    title: mathTitle(grade, idx, ui) ?? u.en,
    concepts: u.questions.map(([q, answer], i) => ({
      title: `${curriculumText(ui, "lessonN", { n: i + 1 })}: ${String(q).replace("?", String(answer))}`,
      body: ui === "ko" ? u.bodyKo : u.bodyEn,
      example: i === 0 ? u.example : String(q).replace("?", String(answer)),
    })),
    quiz: u.questions.map(([q, raw], i) => {
      const answer = Number(raw);
      return mcq(String(q), String(answer), [answer + 1, answer - 1, answer + 2].map(String), String(q).replace("?", String(answer)), `${grade}:${idx}:${i}`);
    }),
  };
}

export function offlineMusic(id: string, ui: string): LessonContent {
  const u = MUSIC_LESSONS[Number(id.replace("hh", "")) - 1];
  if (!u) throw new Error("Not found");
  const facts = u.facts.map(([title, en, ko]) => ({ title, body: ui === "ko" ? ko : en }));
  return {
    title: ui === "ko" ? u.ko : u.en,
    concepts: facts,
    quiz: facts.map((f, i) => mcq(f.body, f.title, facts.filter((_, k) => k !== i).map(x => x.title), f.body, `${id}:${i}`)),
  };
}