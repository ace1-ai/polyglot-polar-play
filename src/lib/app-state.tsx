import type React from "react";
import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { STRINGS, MEANINGS, RTL_UI, UI_LANGS, type UiLang } from "./i18n";
import { isLimited, PASS_LANGS, REFERRAL_LANG, SHARE_LANG, SHOP_LANGS, SHOP_LESSONS_PER_TOKEN } from "./languages";
import {
  CHECKIN_XP,
  CHINA_LANGS,
  EVENT_CHECKIN_GOAL,
  LESSON_MISSION_XP,
  dayStr,
  isChinaActive,
  isEventActive,
  AUTUMN_LESSON_REWARDS,
  rewardFor,
  BALTIC_GOAL,
  balticRewardFor,
  isBalticActive,
  isViewsActive,
  VIEW_REWARDS,
  AFRICA_CHECKIN_GOAL,
  AFRICA_LESSON_GOAL,
  AFRICA_CHECKIN_LANG,
  AFRICA_LESSON_LANG,
  AFRICA_COLLECT_REWARDS,
  AFRICA_LESSON_REWARDS,
} from "./event";

const KEY = "polalingo.v1";

export type SaveData = {
  ui: UiLang;
  myLangs: string[];
  active: string;
  xp: number;
  streak: number;
  lastDay: string;
  done: string[]; // "lang:unitId"
  name: string;
  playerId: string;
  checkIns: string[]; // 출석한 날짜(YYYY-MM-DD), 중복 제외
  missionDay: string; // 레슨 미션 보상을 받은 날짜
  unlocked: string[]; // 해금된 한정판 언어
  balticDays: string[]; // 트리오 발트 이벤트 연속 출석 날짜(끊기면 리셋)
  creator: boolean; // 제작자 모드 (모든 한정판 해금)
  shop: string[]; // 상점에서 교환한 언어
  shared: boolean; // 공유 보상(투르크멘어) 수령
  africaDays: string[];
  referred: boolean; // 공유 링크로 입장(벨라루스어) 수령
};

const DEFAULTS: SaveData = {
  ui: "ko",
  myLangs: ["en", "ja", "es"],
  active: "en",
  xp: 0,
  streak: 0,
  lastDay: "",
  done: [],
  name: "",
  playerId: "",
  checkIns: [],
  missionDay: "",
  unlocked: [],
  balticDays: [],
  creator: false,
  shop: [],
  shared: false,
  referred: false,
  africaDays: [],
};

const today = () => new Date().toISOString().slice(0, 10);

function makeUuid(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") return crypto.randomUUID();
  return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    const v = c === "x" ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
}
const dayDiff = (a: string, b: string) =>
  Math.round((new Date(b).getTime() - new Date(a).getTime()) / 86400000);

type Ctx = {
  data: SaveData;
  ready: boolean;
  t: (k: string) => string;
  meaning: (k: string) => string;
  rtl: boolean;
  setUi: (ui: UiLang) => void;
  setActive: (code: string) => void;
  setName: (name: string) => void;
  toggleLang: (code: string) => void;
  completeUnit: (lang: string, unitId: string, xp: number) => void;
  isDone: (lang: string, unitId: string) => boolean;
  isUnlocked: (code: string) => boolean;
  claimCheckIn: () => { ok: boolean; reward?: string };
  claimBaltic: () => { ok: boolean; reward?: string; reset?: boolean };
  balticCheckedToday: boolean;
  setCreator: (on: boolean) => void;
  shopTokens: number;
  claimShare: () => void;
  exportSave: () => string;
  importSave: (code: string) => boolean;
  buyShopLang: (code: string) => boolean;
  checkedToday: boolean;
  missionDoneToday: boolean;
  views: number;
  claimAfrica: () => boolean;
  setViews: (n: number) => void;
};

// Keep one context instance across hot reloads so Provider and consumers always match.
const g = globalThis as unknown as { __polalingoCtx?: React.Context<Ctx | null> };
const AppCtx = g.__polalingoCtx ?? (g.__polalingoCtx = createContext<Ctx | null>(null));

export function AppProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<SaveData>(DEFAULTS);
  const [ready, setReady] = useState(false);
  const [views, setViews] = useState(0);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      const loaded: SaveData = raw ? { ...DEFAULTS, ...JSON.parse(raw) } : { ...DEFAULTS };
      if (!raw) {
        // First visit: switch subtitles to the visitor's own language when supported.
        const supported = UI_LANGS.map((u) => u.code as string);
        const pick = (navigator.languages ?? [navigator.language])
          .map((l) => (l || "").toLowerCase().split("-")[0]!)
          .find((c) => supported.includes(c));
        loaded.ui = (pick ?? "en") as UiLang;
      }
      // streak bookkeeping
      if (loaded.lastDay) {
        const d = dayDiff(loaded.lastDay, today());
        if (d > 1) loaded.streak = 0;
      }
      if (!loaded.name) loaded.name = "Learner" + Math.floor(1000 + Math.random() * 9000);
      if (!loaded.playerId) {
        loaded.playerId = makeUuid();
        try {
          localStorage.setItem(KEY, JSON.stringify(loaded));
        } catch {
          /* ignore */
        }
      }
      try {
        const ref = new URLSearchParams(window.location.search).get("ref");
        if (ref && !loaded.referred) {
          loaded.referred = true;
          if (!loaded.unlocked.includes(REFERRAL_LANG)) loaded.unlocked = [...loaded.unlocked, REFERRAL_LANG];
          localStorage.setItem(KEY, JSON.stringify(loaded));
        }
      } catch {
        /* ignore */
      }
      setData(loaded);
    } catch {
      setData({ ...DEFAULTS });
    }
    setReady(true);
  }, []);

  const persist = useCallback((raw: SaveData) => {
    const unlocked = [...raw.unlocked];
    for (const p of PASS_LANGS) if (raw.xp >= p.xp && !unlocked.includes(p.code)) unlocked.push(p.code);
    if (isEventActive()) {
      for (const a of AUTUMN_LESSON_REWARDS)
        if (raw.done.length >= a.lessons && !unlocked.includes(a.code)) unlocked.push(a.code);
    }
    if (isChinaActive()) {
      for (const c of CHINA_LANGS)
        if (raw.done.length >= c.lessons && !unlocked.includes(c.code)) unlocked.push(c.code);
    }
    if (raw.done.length >= AFRICA_LESSON_GOAL && !unlocked.includes(AFRICA_LESSON_LANG)) unlocked.push(AFRICA_LESSON_LANG);
    for (const r of AFRICA_LESSON_REWARDS)
      if (raw.done.length >= r.lessons && !unlocked.includes(r.code)) unlocked.push(r.code);
    const bonus = AFRICA_COLLECT_REWARDS.map((r) => r.code);
    for (const r of AFRICA_COLLECT_REWARDS) {
      const owned = unlocked.filter((c) => isLimited(c) && !bonus.includes(c)).length;
      if (owned >= r.count && !unlocked.includes(r.code)) unlocked.push(r.code);
    }
    const next: SaveData = { ...raw, unlocked };
    setData(next);
    try {
      localStorage.setItem(KEY, JSON.stringify(next));
    } catch {
      /* ignore */
    }
  }, []);

  useEffect(() => {
    if (!ready || !views || !isViewsActive()) return;
    const add = VIEW_REWARDS.filter((r) => views >= r.views && !data.unlocked.includes(r.code)).map((r) => r.code);
    if (add.length) persist({ ...data, unlocked: [...data.unlocked, ...add] });
  }, [ready, views, data, persist]);

  const setUi = useCallback((ui: UiLang) => persist({ ...data, ui }), [data, persist]);
  const setActive = useCallback(
    (code: string) =>
      persist({
        ...data,
        active: code,
        myLangs: data.myLangs.includes(code) ? data.myLangs : [...data.myLangs, code],
      }),
    [data, persist],
  );

  const toggleLang = useCallback(
    (code: string) => {
      const has = data.myLangs.includes(code);
      const myLangs = has ? data.myLangs.filter((c) => c !== code) : [...data.myLangs, code];
      const active = has && data.active === code ? (myLangs[0] ?? "") : has ? data.active : code;
      persist({ ...data, myLangs, active });
    },
    [data, persist],
  );

  const setName = useCallback(
    (name: string) => persist({ ...data, name: name.slice(0, 24) }),
    [data, persist],
  );

  const completeUnit = useCallback(
    (lang: string, unitId: string, xp: number) => {
      const id = `${lang}:${unitId}`;
      const done = data.done.includes(id) ? data.done : [...data.done, id];
      const td = today();
      let streak = data.streak;
      if (data.lastDay !== td) {
        streak = data.lastDay && dayDiff(data.lastDay, td) === 1 ? data.streak + 1 : 1;
      }
      if (streak === 0) streak = 1;
      const missionBonus = data.missionDay === td ? 0 : LESSON_MISSION_XP;
      persist({
        ...data,
        done,
        xp: data.xp + xp + missionBonus,
        streak,
        lastDay: td,
        missionDay: td,
      });
    },
    [data, persist],
  );

  const claimCheckIn = useCallback(() => {
    const td = dayStr();
    if (!isEventActive(td)) return { ok: false };
    if (data.checkIns.includes(td)) return { ok: false };
    if (data.checkIns.length >= EVENT_CHECKIN_GOAL) return { ok: false };
    const reward = rewardFor(data.checkIns.length);
    const unlocked = reward && !data.unlocked.includes(reward) ? [...data.unlocked, reward] : data.unlocked;
    persist({
      ...data,
      checkIns: [...data.checkIns, td],
      xp: data.xp + CHECKIN_XP,
      unlocked,
    });
    return reward ? { ok: true, reward } : { ok: true };
  }, [data, persist]);

  const claimBaltic = useCallback(() => {
    const td = dayStr();
    if (!isBalticActive(td)) return { ok: false };
    if (data.balticDays.includes(td)) return { ok: false };
    // 연속이 끊겼으면 오늘부터 1일차로 리셋
    const last = data.balticDays[data.balticDays.length - 1];
    const broken = !!last && dayDiff(last, td) !== 1;
    const base = broken || data.balticDays.length >= BALTIC_GOAL ? [] : data.balticDays;
    const days = [...base, td];
    const reward = balticRewardFor(days.length - 1);
    const unlocked = reward && !data.unlocked.includes(reward) ? [...data.unlocked, reward] : data.unlocked;
    persist({ ...data, balticDays: days, unlocked });
    return { ok: true, ...(reward ? { reward } : {}), ...(broken ? { reset: true } : {}) };
  }, [data, persist]);

  const claimAfrica = useCallback(() => {
    const td = dayStr();
    const days = data.africaDays ?? [];
    if (days.includes(td) || days.length >= AFRICA_CHECKIN_GOAL) return false;
    const next = [...days, td];
    const unlocked = next.length >= AFRICA_CHECKIN_GOAL && !data.unlocked.includes(AFRICA_CHECKIN_LANG) ? [...data.unlocked, AFRICA_CHECKIN_LANG] : data.unlocked;
    persist({ ...data, africaDays: next, unlocked });
    return true;
  }, [data, persist]);

  const claimShare = useCallback(() => {
    persist({
      ...data,
      shared: true,
      unlocked: data.unlocked.includes(SHARE_LANG) ? data.unlocked : [...data.unlocked, SHARE_LANG],
    });
  }, [data, persist]);

  const exportSave = useCallback(() => {
    try {
      return btoa(encodeURIComponent(JSON.stringify(data)));
    } catch {
      return "";
    }
  }, [data]);

  const importSave = useCallback(
    (code: string) => {
      try {
        const parsed = JSON.parse(decodeURIComponent(atob(code.trim())));
        if (!parsed || typeof parsed !== "object") return false;
        persist({ ...DEFAULTS, ...(parsed as Partial<SaveData>) } as SaveData);
        return true;
      } catch {
        return false;
      }
    },
    [persist],
  );

  const setCreator = useCallback((on: boolean) => persist({ ...data, creator: on }), [data, persist]);

  const shopTokens = Math.floor(data.done.length / SHOP_LESSONS_PER_TOKEN) - data.shop.length;

  const buyShopLang = useCallback(
    (code: string) => {
      if (!SHOP_LANGS.includes(code as (typeof SHOP_LANGS)[number])) return false;
      if (data.shop.includes(code)) return false;
      if (Math.floor(data.done.length / SHOP_LESSONS_PER_TOKEN) - data.shop.length <= 0) return false;
      persist({
        ...data,
        shop: [...data.shop, code],
        unlocked: data.unlocked.includes(code) ? data.unlocked : [...data.unlocked, code],
      });
      return true;
    },
    [data, persist],
  );

  const value = useMemo<Ctx>(
    () => ({
      data,
      ready,
      t: (k) => STRINGS[data.ui]?.[k] ?? STRINGS.en[k] ?? k,
      meaning: (k) => MEANINGS[data.ui]?.[k] ?? MEANINGS.en[k] ?? k,
      rtl: RTL_UI.includes(data.ui),
      setUi,
      setActive,
      setName,
      toggleLang,
      completeUnit,
      isDone: (lang, unitId) => data.done.includes(`${lang}:${unitId}`),
      isUnlocked: (code) => data.creator || !isLimited(code) || data.unlocked.includes(code),
      claimCheckIn,
      claimBaltic,
      setCreator,
      shopTokens,
      buyShopLang,
      claimShare,
      exportSave,
      importSave,
      balticCheckedToday: data.balticDays.includes(dayStr()),
      checkedToday: data.checkIns.includes(dayStr()),
      missionDoneToday: data.missionDay === dayStr(),
      views,
      setViews,
      claimAfrica,
    }),
    [data, ready, views, claimAfrica, setUi, setActive, setName, toggleLang, completeUnit, claimCheckIn, claimBaltic, setCreator, shopTokens, buyShopLang, claimShare, exportSave, importSave],
  );

  return <AppCtx.Provider value={value}>{children}</AppCtx.Provider>;
}

export function useApp() {
  const ctx = useContext(AppCtx);
  if (!ctx) throw new Error("useApp must be used inside AppProvider");
  return ctx;
}

export function speak(text: string, lang?: string) {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
  try {
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    if (lang) {
      u.lang = lang;
      const pre = lang.toLowerCase().split("-")[0]!;
      const vs = window.speechSynthesis.getVoices();
      const v = vs.find((x) => x.lang.toLowerCase() === lang.toLowerCase()) ?? vs.find((x) => x.lang.toLowerCase().startsWith(pre));
      if (v) u.voice = v;
    }
    u.rate = 0.85;
    window.speechSynthesis.speak(u);
  } catch {
    /* ignore */
  }
}
