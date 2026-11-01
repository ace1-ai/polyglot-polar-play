// 🎁 상자(가챠) 이벤트: 티켓 1장 = 상자 1회 개봉. 중복 당첨 시 연속학습 방어권 지급.
export type BoxItem = { code: string; pct: number };
export type BoxDef = {
  id: "africa" | "baltic";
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
];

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
  return b.items[b.items.length - 1]!.code;
}

export const ticketsEarned = (lessonsDone: number, attendTickets: number) =>
  Math.floor(lessonsDone / LESSONS_PER_TICKET) + attendTickets;
