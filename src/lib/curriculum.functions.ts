import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { loadGrammar, loadMath, loadMusic, loadVocab } from "./curriculum.server";

const level = z.enum(["a1", "a2", "b1", "b2", "c1", "c2"]);
const ui = z.string().max(4);

const wrap = async <T,>(fn: () => Promise<T>) => {
  try {
    return { value: await fn(), error: null as string | null };
  } catch (e) {
    return { value: null, error: e instanceof Error ? e.message : "failed" };
  }
};

export const getGrammarLesson = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) => z.object({ lang: z.string().max(10), level, n: z.number().int().min(1).max(10), ui }).parse(d))
  .handler(({ data }) => wrap(() => loadGrammar(data.lang, data.level, data.n, data.ui)));

export const getVocabDeck = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) => z.object({ lang: z.string().max(10), level, deck: z.number().int().min(1).max(10), ui }).parse(d))
  .handler(({ data }) => wrap(() => loadVocab(data.lang, data.level, data.deck, data.ui)));

export const getMathLesson = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) => z.object({ grade: z.string().max(4), idx: z.number().int().min(0).max(20), ui: ui.default("ko") }).parse(d))
  .handler(({ data }) => wrap(() => loadMath(data.grade, data.idx, data.ui)));

export const getMusicLesson = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) => z.object({ id: z.string().max(6), ui: ui.default("ko") }).parse(d))
  .handler(({ data }) => wrap(() => loadMusic(data.id, data.ui)));
