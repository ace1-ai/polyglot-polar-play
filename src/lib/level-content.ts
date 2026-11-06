// Hand-written, level-appropriate CEFR content (no AI needed). Files: level-content/<lang>-<level>.json
import type { Sentence } from "./cefr";
import type { Word } from "./curriculum";

type Item = { text: string; ko: string; en: string };
type Card = { word: string; ko: string; en: string; example: string };
type Pack = { chapters: Record<string, Item[]>; decks: Record<string, Card[]> };

const files = import.meta.glob<Pack>("./level-content/*.json", { import: "default" });

async function pack(lang: string, level: string): Promise<Pack | null> {
  const load = files[`./level-content/${lang}-${level}.json`];
  return load ? await load() : null;
}

const pick = (o: { ko: string; en: string }, ui: string) => (ui === "ko" ? o.ko : o.en);

export async function levelChapter(lang: string, chapterId: string, ui: string): Promise<Sentence[] | null> {
  const p = await pack(lang, chapterId.split("-")[0]!);
  const items = p?.chapters[chapterId];
  return items?.length ? items.map((s) => ({ text: s.text, meaning: pick(s, ui) })) : null;
}

export async function levelDeck(lang: string, level: string, deck: number, ui: string): Promise<Word[] | null> {
  const p = await pack(lang, level);
  const cards = p?.decks[String(deck)];
  return cards?.length ? cards.map((c) => ({ word: c.word, meaning: pick(c, ui), example: c.example })) : null;
}
