import { LEVELS, type Level } from "./cefr";

export const AVATAR_TEAMS = [
  { id: "coventry", name: "코번트리 시티", image: "/avatars/coventry.svg" },
  { id: "hull", name: "헐 시티", image: "/avatars/hull.svg" },
  { id: "ipswich", name: "입스위치 타운", image: "/avatars/ipswich.svg" },
] as const;
export type TeamId = (typeof AVATAR_TEAMS)[number]["id"];
export const PASS2_LANGUAGES = ["ky", "tk"] as const;
export type PassProgress = { language: string; level: Level; subject: string; count: number };

// Never combine different languages, levels, subjects or repeated chapter IDs.
export function passProgress(done: string[]): PassProgress[] {
  const groups = new Map<string, { progress: PassProgress; chapters: Set<number> }>();
  for (const entry of new Set(done)) {
    const match = /^([^:]+):(?:(g|v)-)?(a1|a2|b1|b2|c1|c2)-(\d+)$/.exec(entry);
    if (!match) continue;
    const language = match[1];
    const level = LEVELS.find((l) => l === match[3]);
    const chapter = Number(match[4]);
    if (!language || !level || chapter < 1 || chapter > 10) continue;
    const subject = match[2] === "g" ? "문법" : match[2] === "v" ? "단어장" : "회화";
    const key = `${language}:${subject}:${level}`;
    const group = groups.get(key) ?? { progress: { language, level, subject, count: 0 }, chapters: new Set<number>() };
    group.chapters.add(chapter);
    group.progress.count = group.chapters.size;
    groups.set(key, group);
  }
  return [...groups.values()].map((g) => g.progress).sort((a, b) => b.count - a.count);
}

export function canChoosePass(done: string[], choice: string | null | undefined) {
  return !choice && passProgress(done).some((p) => p.count === 10);
}

export function chooseReward(done: string[], previous: string | null | undefined, selected: string, options: readonly string[]): string | null {
  return options.includes(selected) && canChoosePass(done, previous) ? selected : null;
}