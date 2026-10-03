import { EVENT_DAY_LANGS, PASS_LANGS } from "./languages";

/** 가을 이벤트: 총 12일간 진행, 그 안에 5일 출석 체크 (하루 1회, 중복 제외) */
export const EVENT_START = "2026-09-01";
export const EVENT_DAYS = 12;
export const EVENT_CHECKIN_GOAL = 5;

export const CHECKIN_XP = 200;
export const LESSON_MISSION_XP = 200;

export const dayStr = (d: Date = new Date()) => {
  const off = d.getTimezoneOffset() * 60000;
  return new Date(d.getTime() - off).toISOString().slice(0, 10);
};

export const addDays = (iso: string, n: number) => {
  const d = new Date(iso + "T00:00:00");
  d.setDate(d.getDate() + n);
  return dayStr(d);
};

export const EVENT_END = addDays(EVENT_START, EVENT_DAYS - 1);

export const isEventActive = (today = dayStr()) => today >= EVENT_START && today <= EVENT_END;

export const daysLeft = (today = dayStr()) => {
  const ms = new Date(EVENT_END + "T00:00:00").getTime() - new Date(today + "T00:00:00").getTime();
  return Math.max(0, Math.round(ms / 86400000) + 1);
};

/** 출석 n일차 보상 언어 */
/** 🍂 가을 이벤트 레슨 보상: 레슨 완료 수로 한정판 언어 해금 (이벤트 기간 내에만) */
export const AUTUMN_LESSON_REWARDS: { code: string; lessons: number }[] = [
  { code: "mk", lessons: 1 },
  { code: "my", lessons: 3 },
  { code: "ky", lessons: 5 },
];

export const rewardFor = (dayIndex: number) => EVENT_DAY_LANGS[dayIndex];

/** 폴라링고 패스: 1레벨 0xp, 10레벨 1000xp, 20레벨 2000xp */
export const MAX_LEVEL = 20;

export const xpForLevel = (level: number) => {
  const L = Math.max(1, Math.min(MAX_LEVEL, level));
  return L <= 10 ? Math.round(((L - 1) * 1000) / 9) : 1000 + (L - 10) * 100;
};

export const levelFromXp = (xp: number) => {
  let lv = 1;
  for (let l = 1; l <= MAX_LEVEL; l++) if (xp >= xpForLevel(l)) lv = l;
  return lv;
};

export const passProgress = (xp: number) => {
  const level = levelFromXp(xp);
  if (level >= MAX_LEVEL) return { level, next: MAX_LEVEL, pct: 100, need: 0 };
  const cur = xpForLevel(level);
  const next = xpForLevel(level + 1);
  return {
    level,
    next: level + 1,
    pct: Math.round(((xp - cur) / (next - cur)) * 100),
    need: next - xp,
  };
};

export const passRewards = PASS_LANGS;

/** 🇨🇳 중국 이벤트: 18일간, 레슨 완료 수로 한정판 언어 해금 */
export const CHINA_START = "2026-09-01";
export const CHINA_DAYS = 18;
export const CHINA_END = addDays(CHINA_START, CHINA_DAYS - 1);
export const isChinaActive = (today = dayStr()) => today >= CHINA_START && today <= CHINA_END;
export const chinaDaysLeft = (today = dayStr()) => {
  const ms = new Date(CHINA_END + "T00:00:00").getTime() - new Date(today + "T00:00:00").getTime();
  return Math.max(0, Math.round(ms / 86400000) + 1);
};
export const CHINA_LANGS: { code: string; lessons: number }[] = [
  { code: "yue", lessons: 3 },
  { code: "ug", lessons: 5 },
  { code: "bo", lessons: 7 },
  { code: "nan", lessons: 9 },
];

/** 🇪🇪🇱🇻🇱🇹 트리오 발트 이벤트: 15일 기간 안에 연속 3일 출석하면 3개 언어 순서대로 해금
 *  연속이 끊기면 그날부터 다시 1일차로 리셋(기간 내라면 몇 번이든 재도전 가능) */
export const BALTIC_START = "2026-09-01";
export const BALTIC_DAYS = 15;
export const BALTIC_GOAL = 3;
export const BALTIC_END = addDays(BALTIC_START, BALTIC_DAYS - 1);
export const isBalticActive = (today = dayStr()) => today >= BALTIC_START && today <= BALTIC_END;
export const balticDaysLeft = (today = dayStr()) => {
  const ms = new Date(BALTIC_END + "T00:00:00").getTime() - new Date(today + "T00:00:00").getTime();
  return Math.max(0, Math.round(ms / 86400000) + 1);
};
export const BALTIC_REWARDS = ["et", "lv", "lt"] as const;
export const balticRewardFor = (dayIndex: number) => BALTIC_REWARDS[dayIndex];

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
