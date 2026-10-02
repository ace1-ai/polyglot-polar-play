import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { loadChapter } from "./lessons.server";

export const getChapterSentences = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) =>
    z.object({ lang: z.string().max(10), chapter: z.string().max(10), ui: z.string().max(4) }).parse(d),
  )
  .handler(async ({ data }) => {
    try {
      return { sentences: await loadChapter(data.lang, data.chapter, data.ui), error: null as string | null };
    } catch (e) {
      return { sentences: [], error: e instanceof Error ? e.message : "failed" };
    }
  });
