// Shared helpers for the level-content scripts (plain Node ESM, no dependencies).
import { readFileSync, existsSync, mkdirSync, writeFileSync, renameSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

export const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..", "..");
export const SPEC = JSON.parse(readFileSync(join(ROOT, "src/lib/cefr-spec.json"), "utf8"));
export const LEVELS = ["a1", "a2", "b1", "b2", "c1", "c2"];
export const BUILD_DIR = join(ROOT, "content-build");
export const UIS = ["ko", "en"]; // static packs carry the two main subtitle languages; other UIs fall back to English.

/** Parse every language (code, english name, native name) out of src/lib/languages.ts. */
export function loadLanguages() {
  const src = readFileSync(join(ROOT, "src/lib/languages.ts"), "utf8");
  const out = [];
  const re = /^\s{2}([a-z0-9]+):\s*\{\s*flag:\s*"[^"]*",\s*native:\s*"([^"]*)",\s*ko:\s*"([^"]*)",\s*en:\s*"([^"]*)"/gm;
  let m;
  while ((m = re.exec(src))) out.push({ code: m[1], native: m[2], ko: m[3], en: m[4] });
  return out;
}

export const packPath = (lang, level) => join(BUILD_DIR, `${lang}-${level}.json`);
export function loadPack(lang, level) {
  const p = packPath(lang, level);
  if (!existsSync(p)) return { conversation: {}, vocab: {}, grammar: {} };
  const d = JSON.parse(readFileSync(p, "utf8"));
  return { conversation: d.conversation ?? {}, vocab: d.vocab ?? {}, grammar: d.grammar ?? {} };
}
export function savePack(lang, level, pack) {
  mkdirSync(BUILD_DIR, { recursive: true });
  const p = packPath(lang, level);
  writeFileSync(p + ".tmp", JSON.stringify(pack));
  renameSync(p + ".tmp", p);
}

/** DB cache keys — MUST match lessons.server.ts / curriculum.server.ts. */
export const keys = {
  conversation: (lang, level, n, ui) => `v3:${lang}:${level}-${n}:${ui}`,
  vocab: (lang, level, n, ui) => `v3:${lang}:${level}:${n}:${ui}`,
  grammar: (lang, level, n, ui) => `g3:${lang}:${level}:${n}:${ui}`,
};

/** All DB rows (key, value) contained in a pack. */
export function packRows(lang, level, pack) {
  const rows = [];
  for (const [area, fn] of [["conversation", keys.conversation], ["vocab", keys.vocab], ["grammar", keys.grammar]]) {
    for (const [n, byUi] of Object.entries(pack[area])) {
      for (const [ui, value] of Object.entries(byUi)) rows.push({ cache_key: fn(lang, level, n, ui), sentences: value });
    }
  }
  return rows;
}

export async function upsertRows(rows) {
  const url = process.env.SUPABASE_URL, key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) throw new Error("Set SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY to upload.");
  for (let i = 0; i < rows.length; i += 50) {
    const res = await fetch(`${url}/rest/v1/lesson_cache?on_conflict=cache_key`, {
      method: "POST",
      headers: { apikey: key, Authorization: `Bearer ${key}`, "Content-Type": "application/json", Prefer: "resolution=merge-duplicates,return=minimal" },
      body: JSON.stringify(rows.slice(i, i + 50)),
    });
    if (!res.ok) throw new Error(`upload failed ${res.status}: ${await res.text()}`);
  }
}

export const isSpaced = (texts) => texts.filter((t) => /\s/.test(t.trim())).length >= texts.length * 0.6;
export const words = (t) => t.trim().split(/\s+/).filter(Boolean).length;
export const hasLatin = (s) => /\p{Script=Latin}/u.test(s);
export const hasNonLatinLetter = (s) => /[\p{L}&&[^\p{Script=Latin}]]/v.test(s);
