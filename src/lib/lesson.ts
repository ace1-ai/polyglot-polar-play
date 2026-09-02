import { UNITS, type Language, type Phrase } from "./languages";

export type Question = {
  kind: "meaning" | "translate" | "listen" | "type";
  phrase: Phrase;
  options: Phrase[];
};

function rng(seed: number) {
  let s = seed || 1;
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}

function seedOf(str: string) {
  let h = 7;
  for (let i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) % 2147483647;
  return h;
}

function shuffle<T>(arr: T[], rand: () => number) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [a[i], a[j]] = [a[j]!, a[i]!];
  }
  return a;
}

export function buildLesson(lang: Language, unitId: string): Question[] {
  const unit = UNITS.find((u) => u.id === unitId);
  if (!unit) return [];
  const rand = rng(seedOf(lang.code + unitId));
  const target = unit.phraseIdx.map((i) => lang.phrases[i]!);
  const pool = lang.phrases;
  const kinds: Question["kind"][] = ["translate", "meaning", "listen", "type"];

  const qs: Question[] = [];
  target.forEach((p, idx) => {
    // 표현은 그대로, 표현당 문제 1개로 문항 수 절반 감소
    const picks: Question["kind"][] = [kinds[idx % 4]!];
    picks.forEach((kind) => {
      const distractors = shuffle(
        pool.filter((x) => x.key !== p.key),
        rand,
      ).slice(0, 3);
      qs.push({ kind, phrase: p, options: shuffle([p, ...distractors], rand) });
    });
  });
  return shuffle(qs, rand);
}

export const normalize = (s: string) =>
  s.toLowerCase().replace(/[.,!?¡¿'"’‘“”·。！？،]/g, "").replace(/\s+/g, " ").trim();
