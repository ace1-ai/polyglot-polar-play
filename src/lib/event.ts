export const dayStr = (d: Date = new Date()) => {
  const off = d.getTimezoneOffset() * 60000;
  return new Date(d.getTime() - off).toISOString().slice(0, 10);
};

export const addDays = (iso: string, n: number) => {
  const d = new Date(iso + "T00:00:00");
  d.setDate(d.getDate() + n);
  return dayStr(d);
};

/** 👀 조회수 이벤트: 40일, 전 세계 순 방문자(중복 제외) 기준 */
export const VIEWS_START = "2026-10-01";
export const VIEWS_DAYS = 40;
export const VIEWS_END = addDays(VIEWS_START, VIEWS_DAYS - 1);
export const isViewsActive = (today = dayStr()) => today >= VIEWS_START && today <= VIEWS_END;
export const viewsDaysLeft = (today = dayStr()) => {
  const ms = new Date(VIEWS_END + "T00:00:00").getTime() - new Date(today + "T00:00:00").getTime();
  return Math.max(0, Math.round(ms / 86400000) + 1);
};
export const VIEW_REWARDS: { code: string; views: number }[] = [
  { code: "es419", views: 100 },
  { code: "ptbr", views: 200 },
  { code: "ht", views: 300 },
  { code: "ga", views: 400 },
];

/** 🌍 아프리카 이벤트: 출석 3회 → 줄루어, 레슨 3회 → 아프리칸스어 */
export const AFRICA_CHECKIN_GOAL = 3;
export const AFRICA_LESSON_GOAL = 3;
export const AFRICA_CHECKIN_LANG = "zu";
export const AFRICA_LESSON_LANG = "af";
export const AFRICA_COLLECT_REWARDS: { code: string; count: number }[] = [
  { code: "am", count: 2 },
  { code: "so", count: 3 },
  { code: "ti", count: 5 },
];

/** 아프리카 레슨 보상: 3 → 아프리칸스어, 6 → 아파르어, 8 → 르완다어, 10 → 베르베르어 */
export const AFRICA_LESSON_REWARDS: { code: string; lessons: number }[] = [
  { code: "af", lessons: 3 },
  { code: "aa", lessons: 6 },
  { code: "rw", lessons: 8 },
  { code: "ber", lessons: 10 },
];
