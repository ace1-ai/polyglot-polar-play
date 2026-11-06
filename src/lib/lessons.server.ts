import { supabaseAdmin } from "@/integrations/supabase/client.server";
import { getChapter, SENTENCES_PER_CHAPTER, type Sentence } from "./cefr";
import { getLanguage } from "./languages";
import { offlineChapter } from "./offline";
import { levelChapter } from "./level-content";

const UI_NAMES: Record<string, string> = {
  ko: "Korean", en: "English", zh: "Simplified Chinese", ja: "Japanese",
  ar: "Arabic", es: "Spanish", de: "German", fr: "French", ru: "Russian", id: "Indonesian",
};

export async function loadChapter(lang: string, chapterId: string, ui: string): Promise<Sentence[]> {
  const hand = await levelChapter(lang, chapterId, ui);
  if (hand) return hand;
  try {
    return await loadChapterAi(lang, chapterId, ui);
  } catch (e) {
    if (e instanceof Error && e.message === "Not found") throw e;
    console.error("AI chapter unavailable, using built-in phrases:", e instanceof Error ? e.message : e);
    return offlineChapter(lang, chapterId, ui, SENTENCES_PER_CHAPTER);
  }
}

async function loadChapterAi(lang: string, chapterId: string, ui: string): Promise<Sentence[]> {
  const l = getLanguage(lang);
  const ch = getChapter(chapterId);
  if (!l || !ch) throw new Error("Not found");
  const key = `v2:${lang}:${chapterId}:${ui}`;
  const { data: hit } = await supabaseAdmin.from("lesson_cache").select("sentences").eq("cache_key", key).maybeSingle();
  if (hit?.sentences) return hit.sentences as Sentence[];

  const apiKey = process.env["LOVABLE_API_KEY"];
  if (!apiKey) throw new Error("AI unavailable");
  const prompt = `Write exactly ${SENTENCES_PER_CHAPTER} natural travel sentences in ${l.names["en"]} (native name: ${l.native}) at CEFR ${ch.level.toUpperCase()} level for the topic "${ch.en}".
Use the language's own native script and correct diacritics. A1 = very short, B2 = longer, C1 = advanced and nuanced, C2 = near-native, idiomatic and sophisticated.
For each sentence give: "text" (in ${l.names["en"]}), "roman" (Latin romanization only if the script is not Latin, otherwise empty string), "meaning" (translation in ${UI_NAMES[ui] ?? "English"}).
All sentences must be different.`;

  const res = await fetch("https://ai.gateway.lovable.dev/v1/responses", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      model: "openai/gpt-6-astra",
      input: prompt,
      tools: [{
        type: "function",
        name: "save_sentences",
        parameters: {
          type: "object",
          properties: {
            sentences: {
              type: "array",
              items: {
                type: "object",
                properties: { text: { type: "string" }, roman: { type: "string" }, meaning: { type: "string" } },
                required: ["text", "roman", "meaning"],
                additionalProperties: false,
              },
            },
          },
          required: ["sentences"],
          additionalProperties: false,
        },
        strict: true,
      }],
      tool_choice: { type: "function", name: "save_sentences" },
    }),
  });
  if (!res.ok) {
    console.error("AI error", res.status, await res.text());
    throw new Error(res.status === 429 ? "busy" : res.status === 402 ? "credits" : "AI failed");
  }
  const json = await res.json();
  const call = (json.output ?? []).find((o: { type?: string }) => o.type === "function_call") as { arguments?: string } | undefined;
  const args = call?.arguments;
  const parsed = JSON.parse(args ?? "{}") as { sentences?: Sentence[] };
  const sentences = (parsed.sentences ?? [])
    .filter((s) => s.text && s.meaning)
    .slice(0, SENTENCES_PER_CHAPTER)
    .map((s) => ({ text: s.text, meaning: s.meaning, ...(s.roman ? { roman: s.roman } : {}) }));
  if (sentences.length < 4) throw new Error("AI failed");
  await supabaseAdmin.from("lesson_cache").upsert({ cache_key: key, sentences });
  return sentences;
}
