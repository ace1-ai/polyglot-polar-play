// 🎁 상자(가챠) 이벤트: 티켓 1장 = 상자 1회 개봉. 중복 당첨 시 연속학습 방어권 지급.
export type BoxItem = { code: string; pct: number };
export type BoxDef = {
  id: "africa" | "baltic" | "celtic" | "americas" | "heritage";
  icon: string;
  ko: string;
  en: string;
  items: BoxItem[];
  /** 한정 기간(포함). 없으면 영구. */
  start?: string;
  end?: string;
};

export const BOXES: BoxDef[] = [
  {
    id: "heritage",
    icon: "🌐",
    ko: "네 언어 한정판 상자",
    en: "Four-language Limited Box",
    start: "2026-12-01",
    end: "2026-12-10",
    items: [{ code: "heritage-bundle", pct: 100 }],
  },
  {
    id: "africa",
    icon: "🌍",
    ko: "아프리카 상자 (한정판)",
    en: "Africa Box (Limited)",
    start: "2026-11-01",
    end: "2026-11-10",
    items: [
      { code: "aa", pct: 25 },
      { code: "ber", pct: 25 },
      { code: "so", pct: 15 },
      { code: "ti", pct: 15 },
      { code: "rw", pct: 10 },
      { code: "zu", pct: 4 },
      { code: "am", pct: 3 },
      { code: "af", pct: 3 },
    ],
  },
  {
    id: "baltic",
    icon: "🧊",
    ko: "발칸·핀란드 상자 (영구)",
    en: "Baltic & Finland Box (Permanent)",
    items: [
      { code: "et", pct: 30 },
      { code: "lv", pct: 30 },
      { code: "lt", pct: 30 },
      { code: "fi", pct: 10 },
    ],
  },
  {
    id: "celtic",
    icon: "☘️",
    ko: "켈트·이베리아 상자 (영구)",
    en: "Celtic & Iberia Box (Permanent)",
    items: [
      { code: "xp2:1", pct: 35 },
      { code: "xp3:1", pct: 35 },
      { code: "gd", pct: 30 },
    ],
  },
  {
    id: "americas",
    icon: "🦙",
    ko: "아메리카 원주민 상자 (영구)",
    en: "Indigenous Americas Box (Permanent)",
    items: [
      { code: "xp2:2", pct: 35 },
      { code: "xp3:2", pct: 35 },
      { code: "shield", pct: 30 },
    ],
  },
];

export const BUNDLE_LANGUAGES = ["gl", "qu", "nv", "cy"] as const;

export const rewardLanguages = (code: string): string[] =>
  code === "heritage-bundle" ? [...BUNDLE_LANGUAGES] : [code];

/** One shield per duplicate draw, not per language in a bundle. */
export function languageReward(code: string, owned: string[]) {
  const languages = rewardLanguages(code);
  const added = languages.filter((lang) => !owned.includes(lang));
  return {
    unlocked: [...new Set([...owned, ...languages])],
    added,
    dup: added.length === 0,
    shields: added.length === 0 ? 1 : 0,
  };
}

/** "xp3:2" → { mult: 3, days: 2 } */
export const parseBoost = (code: string) => {
  const m = /^xp(\d):(\d)$/.exec(code);
  return m ? { mult: Number(m[1]), days: Number(m[2]) } : null;
};

export const LESSONS_PER_TICKET = 3;
export const ATTEND_DAYS_PER_TICKET = 3;

export const isBoxOpen = (b: BoxDef, today: string) =>
  (!b.start || today >= b.start) && (!b.end || today <= b.end);

/** r in [0,1) → item code by cumulative percentage. */
export function rollBox(b: BoxDef, r: number): string {
  let acc = 0;
  const x = r * 100;
  for (const it of b.items) {
    acc += it.pct;
    if (x < acc) return it.code;
  }
  const last = b.items.at(-1);
  if (!last) throw new Error("Empty box");
  return last.code;
}

export const ticketsEarned = (lessonsDone: number, attendTickets: number) =>
  Math.floor(lessonsDone / LESSONS_PER_TICKET) + attendTickets;
