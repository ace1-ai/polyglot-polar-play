import type React from "react";
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { supabase } from "@/integrations/supabase/client";
import { AVATAR_TEAMS, chooseReward, PASS2_LANGUAGES, type TeamId } from "./season-passes";
import { ATTEND_DAYS_PER_TICKET, BOXES, isBoxOpen, languageReward, parseBoost, rollBox, ticketsEarned } from "./boxes";
import { STRINGS, MEANINGS, RTL_UI, UI_LANGS, type UiLang } from "./i18n";
import { isLimited, isVipLang, PASS_LANGS, REFERRAL_LANG, SHARE_LANG, SHOP_LANGS, SHOP_LESSONS_PER_TOKEN, VIP_LANGS, VIP_PASS_CODES } from "./languages";
import {
  dayStr,
  isViewsActive,
  VIEW_REWARDS,
  AFRICA_CHECKIN_GOAL,
  AFRICA_CHECKIN_LANG,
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
  unlocked: string[]; // 해금된 한정판 언어
  creator: boolean; // 제작자 모드 (모든 한정판 해금)
  shop: string[]; // 상점에서 교환한 언어
  shared: boolean; // 공유 보상(투르크멘어) 수령
  africaDays: string[];
  referred: boolean; // 공유 링크로 입장(벨라루스어) 수령
  attendRun: number;
  attendLast: string;
  attendTickets: number;
  ticketsUsed: number;
  shields: number; // 연속학습 방어권
  avatar: TeamId | "bear";
  avatarSeason1: TeamId | null;
  languagePass2: "ky" | "tk" | null;
  boostMult?: number;
  boostUntil?: number; // ms timestamp
  vipPass: boolean; // VIP 패스 구매(VIP 언어 해제)
  vipTrialDone: string[]; // 맛보기 1문제를 푼 VIP 언어
};

const VIP_KEY = "polalingo.vip";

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
  unlocked: [],
  creator: false,
  shop: [],
  shared: false,
  referred: false,
  africaDays: [],
  attendRun: 0,
  attendLast: "",
  attendTickets: 0,
  ticketsUsed: 0,
  shields: 0,
  avatar: "bear",
  avatarSeason1: null,
  languagePass2: null,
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
  setCreator: (on: boolean) => void;
  shopTokens: number;
  claimShare: () => void;
  exportSave: () => string;
  importSave: (code: string) => boolean;
  buyShopLang: (code: string) => boolean;
  views: number;
  claimAfrica: () => boolean;
  setViews: (n: number) => void;
  tickets: number;
  openBox: (id: string) => { code: string; dup: boolean } | null;
  user: { id: string; email: string } | null;
  signOut: () => Promise<void>;
  claimAvatar: (team: TeamId) => boolean;
  setAvatar: (team: TeamId | "bear") => void;
  claimLanguagePass2: (code: "ky" | "tk") => boolean;
  vipPass: boolean;
  vipTrialDone: string[];
  redeemVipPass: (code: string) => boolean;
  markVipTrial: (code: string) => void;
};

// Keep one context instance across hot reloads so Provider and consumers always match.
const g = globalThis as unknown as { __polalingoCtx?: React.Context<Ctx | null> };
const AppCtx = g.__polalingoCtx ?? (g.__polalingoCtx = createContext<Ctx | null>(null));

export function AppProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<SaveData>(DEFAULTS);
  const dataRef = useRef(data);
  dataRef.current = data;
  const [ready, setReady] = useState(false);
  const [views, setViews] = useState(0);
  const [user, setUser] = useState<{ id: string; email: string } | null>(null);
  const userRef = useRef<{ id: string; email: string } | null>(null);
  const cloudTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const prepare = useCallback((base: Partial<SaveData> | null, fresh: boolean): SaveData => {
    const loaded: SaveData = { ...DEFAULTS, ...(base ?? {}) } as SaveData;
    if (fresh) {
      const supported = UI_LANGS.map((u) => u.code as string);
      const pick = (navigator.languages ?? [navigator.language])
        .map((l) => (l || "").toLowerCase().split("-")[0]!)
        .find((c) => supported.includes(c));
      loaded.ui = (pick ?? "en") as UiLang;
      // 글로벌 기본값: 첫 접속은 영어, 한국어 사용자만 한국어로 시작
      if (!loaded.ui) loaded.ui = "en";
      else if (pick === "ko") loaded.ui = "ko";
      else loaded.ui = "en";
    }
    const td = today();
    if (loaded.lastDay) {
      const d = dayDiff(loaded.lastDay, td);
      if (d > 1) {
        if (loaded.shields > 0 && loaded.streak > 0) {
          // 🛡️ 연속학습 방어권 사용: 연속 기록 유지
          loaded.shields -= 1;
          loaded.lastDay = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
        } else loaded.streak = 0;
      }
    }
    // 🎟️ 3일 연속 출석마다 티켓 1장
    if (loaded.attendLast !== td) {
      const run = loaded.attendLast && dayDiff(loaded.attendLast, td) === 1 ? loaded.attendRun + 1 : 1;
      loaded.attendRun = run;
      loaded.attendLast = td;
      if (run % ATTEND_DAYS_PER_TICKET === 0) loaded.attendTickets += 1;
    }
    if (!loaded.name) loaded.name = "Learner" + Math.floor(1000 + Math.random() * 9000);
    if (!loaded.playerId) loaded.playerId = makeUuid();
    try {
      const ref = new URLSearchParams(window.location.search).get("ref");
      if (ref && !loaded.referred) {
        loaded.referred = true;
        if (!loaded.unlocked.includes(REFERRAL_LANG)) loaded.unlocked = [...loaded.unlocked, REFERRAL_LANG];
      }
    } catch {
      /* ignore */
    }
    return loaded;
  }, []);

  const writeOut = useCallback((next: SaveData) => {
    // 게스트 모드는 저장하지 않음. 로그인 모드만 기기+계정에 저장.
    if (!userRef.current) return;
    try {
      localStorage.setItem(KEY, JSON.stringify(next));
    } catch {
      /* ignore */
    }
    if (cloudTimer.current) clearTimeout(cloudTimer.current);
    cloudTimer.current = setTimeout(() => {
      void supabase.auth.updateUser({ data: { polalingo: next } });
    }, 1200);
  }, []);

  const loadFor = useCallback(
    async (u: { id: string; email: string } | null, meta: Record<string, unknown> | undefined) => {
      userRef.current = u;
      setUser(u);
      if (!u) {
        setData(prepare(null, true));
      } else {
        let base = (meta?.["polalingo"] as Partial<SaveData> | undefined) ?? null;
        if (!base) {
          try {
            const raw = localStorage.getItem(KEY);
            base = raw ? JSON.parse(raw) : null;
          } catch {
            base = null;
          }
        }
        const next = prepare(base, !base);
        setData(next);
        writeOut(next);
      }
      setReady(true);
    },
    [prepare, writeOut],
  );

  useEffect(() => {
    let alive = true;
    supabase.auth.getUser().then(({ data: d }) => {
      if (!alive) return;
      const u = d.user;
      void loadFor(u ? { id: u.id, email: u.email ?? "" } : null, u?.user_metadata);
    });
    const { data: sub } = supabase.auth.onAuthStateChange((event, session) => {
      if (event !== "SIGNED_IN" && event !== "SIGNED_OUT") return;
      const u = session?.user;
      if ((u?.id ?? null) === (userRef.current?.id ?? null)) return;
      void loadFor(u ? { id: u.id, email: u.email ?? "" } : null, u?.user_metadata);
    });
    return () => {
      alive = false;
      sub.subscription.unsubscribe();
    };
  }, [loadFor]);

  const persist = useCallback((raw: SaveData) => {
    const unlocked = [...raw.unlocked];
    for (const p of PASS_LANGS) if (raw.xp >= p.xp && !unlocked.includes(p.code)) unlocked.push(p.code);
    const next: SaveData = { ...raw, unlocked };
    dataRef.current = next;
    setData(next);
    writeOut(next);
  }, [writeOut]);

  const claimAvatar = useCallback((team: TeamId) => {
    const current = dataRef.current;
    if (!chooseReward(current.done, current.avatarSeason1, team, AVATAR_TEAMS.map((t) => t.id))) return false;
    persist({ ...current, avatarSeason1: team, avatar: team });
    return true;
  }, [persist]);

  const setAvatar = useCallback((team: TeamId | "bear") => {
    const current = dataRef.current;
    if (team !== "bear" && current.avatarSeason1 !== team) return;
    persist({ ...current, avatar: team });
  }, [persist]);

  const claimLanguagePass2 = useCallback((code: "ky" | "tk") => {
    const current = dataRef.current;
    if (!chooseReward(current.done, current.languagePass2, code, PASS2_LANGUAGES)) return false;
    persist({ ...current, languagePass2: code, unlocked: [...new Set([...current.unlocked, code])], myLangs: [...new Set([...current.myLangs, code])] });
    return true;
  }, [persist]);

  const tickets = data.creator ? 9999 : ticketsEarned(data.done.length, data.attendTickets) - data.ticketsUsed;

  const openBox = useCallback(
    (id: string) => {
      const box = BOXES.find((b) => b.id === id);
      if (!box || !isBoxOpen(box, dayStr())) return null;
      // 제작자 모드: 티켓 없이 무제한 개봉
      if (!data.creator && ticketsEarned(data.done.length, data.attendTickets) - data.ticketsUsed <= 0) return null;
      const code = rollBox(box, Math.random());
      const ticketsUsed = data.creator ? data.ticketsUsed : data.ticketsUsed + 1;
      const boost = parseBoost(code);
      if (boost) {
        const now = Date.now();
        const sameActive = (data.boostUntil ?? 0) > now && data.boostMult === boost.mult;
        const base = sameActive ? data.boostUntil! : now;
        const keep = (data.boostUntil ?? 0) > now && (data.boostMult ?? 1) > boost.mult;
        persist({ ...data, ticketsUsed, ...(keep ? {} : { boostMult: boost.mult, boostUntil: base + boost.days * 86400000 }) });
        return { code, dup: false };
      }
      if (code === "shield") {
        persist({ ...data, ticketsUsed, shields: data.shields + 1 });
        return { code, dup: false };
      }
      const reward = languageReward(code, data.unlocked);
      persist({
        ...data,
        ticketsUsed,
        shields: data.shields + reward.shields,
        unlocked: reward.unlocked,
        myLangs: [...new Set([...data.myLangs, ...reward.added])],
      });
      return { code, dup: reward.dup };
    },
    [data, persist],
  );

  const signOut = useCallback(async () => {
    await supabase.auth.signOut();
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
      persist({
        ...data,
        done,
        xp: data.xp + xp * ((data.boostUntil ?? 0) > Date.now() ? (data.boostMult ?? 1) : 1),
        streak,
        lastDay: td,
      });
    },
    [data, persist],
  );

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

  const redeemVipPass = useCallback(
    (input: string) => {
      const code = input.trim().toUpperCase();
      if (!VIP_PASS_CODES.includes(code)) return false;
      persist({
        ...data,
        vipPass: true,
        unlocked: [...new Set([...data.unlocked, ...VIP_LANGS])],
        myLangs: [...new Set([...data.myLangs, ...VIP_LANGS])],
      });
      return true;
    },
    [data, persist],
  );

  const markVipTrial = useCallback(
    (code: string) => {
      if (!data.vipTrialDone.includes(code)) {
        persist({ ...data, vipTrialDone: [...data.vipTrialDone, code] });
      }
    },
    [data, persist],
  );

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
      isUnlocked: (code) => data.creator || (isLimited(code) && !isVipLang(code) && data.unlocked.includes(code)) || (isVipLang(code) && (data.vipPass || data.unlocked.includes(code))),
      setCreator,
      shopTokens,
      buyShopLang,
      claimShare,
      exportSave,
      importSave,
      views,
      setViews,
      claimAfrica,
      tickets,
      openBox,
      user,
      signOut,
      claimAvatar,
      setAvatar,
      claimLanguagePass2,
      vipPass: data.vipPass,
      vipTrialDone: data.vipTrialDone,
      redeemVipPass,
      markVipTrial,
    }),
    [data, ready, views, claimAfrica, tickets, openBox, user, signOut, setUi, setActive, setName, toggleLang, completeUnit, setCreator, shopTokens, buyShopLang, claimShare, exportSave, importSave, claimAvatar, setAvatar, claimLanguagePass2, redeemVipPass, markVipTrial],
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
