import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { STRINGS, MEANINGS, RTL_UI, type UiLang } from "./i18n";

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
};

const AppCtx = createContext<Ctx | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<SaveData>(DEFAULTS);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      const loaded: SaveData = raw ? { ...DEFAULTS, ...JSON.parse(raw) } : { ...DEFAULTS };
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
      setData(loaded);
    } catch {
      setData({ ...DEFAULTS });
    }
    setReady(true);
  }, []);

  const persist = useCallback((next: SaveData) => {
    setData(next);
    try {
      localStorage.setItem(KEY, JSON.stringify(next));
    } catch {
      /* ignore */
    }
  }, []);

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

  const _unusedToggle = useCallback(
    (code: string) => {
      const has = data.myLangs.includes(code);
      const myLangs = has ? data.myLangs.filter((c) => c !== code) : [...data.myLangs, code];
      const active = has && data.active === code ? (myLangs[0] ?? "") : has ? data.active : code;
      persist({ ...data, myLangs, active });
    },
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
      persist({ ...data, done, xp: data.xp + xp, streak, lastDay: td });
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
    }),
    [data, ready, setUi, setActive, setName, toggleLang, completeUnit],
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
    if (lang) u.lang = lang;
    u.rate = 0.85;
    window.speechSynthesis.speak(u);
  } catch {
    /* ignore */
  }
}
