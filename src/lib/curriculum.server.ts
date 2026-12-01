import { supabaseAdmin } from "@/integrations/supabase/client.server";
import { getLanguage } from "./languages";
import { levelDeck } from "./level-content";
import { grammarLevelRules, grammarTopicEn, vocabLevelRules, vocabThemeEn } from "./cefr-spec";
import { offlineGrammar, offlineVocab } from "./offline";
import { offlineMath, offlineMusic } from "./offline-subjects";
import { MATH_GRADES, MUSIC_UNITS, QUIZ_SIZE, WORDS_PER_DECK, type LessonContent, type Word } from "./curriculum";

const UI_NAMES: Record<string, string> = {
  ko: "Korean", en: "English", zh: "Simplified Chinese", ja: "Japanese", ar: "Arabic",
  es: "Spanish", de: "German", fr: "French", ru: "Russian", id: "Indonesian",
};

async function callAi(prompt: string, schema: Record<string, unknown>): Promise<unknown> {
  const apiKey = process.env["LOVABLE_API_KEY"];
  if (!apiKey) throw new Error("AI unavailable");
  const res = await fetch("https://ai.gateway.lovable.dev/v1/responses", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      model: "openai/gpt-6-astra",
      input: prompt,
      tools: [{ type: "function", name: "save", parameters: schema, strict: true }],
      tool_choice: { type: "function", name: "save" },
    }),
  });
  if (!res.ok) {
    console.error("AI error", res.status, await res.text());
    throw new Error(res.status === 429 ? "busy" : res.status === 402 ? "credits" : "AI failed");
  }
  const json = await res.json();
  const call = (json.output ?? []).find((o: { type?: string }) => o.type === "function_call") as { arguments?: string } | undefined;
  return JSON.parse(call?.arguments ?? "{}");
}

const LESSON_SCHEMA = {
  type: "object",
  additionalProperties: false,
  required: ["title", "concepts", "quiz"],
  properties: {
    title: { type: "string" },
    concepts: {
      type: "array",
      items: {
        type: "object", additionalProperties: false, required: ["title", "body", "example"],
        properties: { title: { type: "string" }, body: { type: "string" }, example: { type: "string" } },
      },
    },
    quiz: {
      type: "array",
      items: {
        type: "object", additionalProperties: false, required: ["q", "options", "answer", "explain"],
        properties: {
          q: { type: "string" },
          options: { type: "array", items: { type: "string" } },
          answer: { type: "integer" },
          explain: { type: "string" },
        },
      },
    },
  },
};

const WORD_SCHEMA = {
  type: "object", additionalProperties: false, required: ["words"],
  properties: {
    words: {
      type: "array",
      items: {
        type: "object", additionalProperties: false, required: ["word", "roman", "meaning", "example"],
        properties: { word: { type: "string" }, roman: { type: "string" }, meaning: { type: "string" }, example: { type: "string" } },
      },
    },
  },
};

const LESSON_RULES = `Return exactly 10 concepts (short title, clear 1-3 sentence explanation, one example) and exactly ${QUIZ_SIZE} multiple-choice quiz questions, each with exactly 4 options, "answer" = index 0-3 of the correct option, and a short explanation. Vary the correct answer position.`;

function cleanLesson(raw: unknown): LessonContent {
  const r = raw as LessonContent;
  const quiz = (r.quiz ?? [])
    .filter((q) => q.q && Array.isArray(q.options) && q.options.length >= 2 && q.answer >= 0 && q.answer < q.options.length)
    .slice(0, QUIZ_SIZE);
  const concepts = (r.concepts ?? []).filter((c) => c.title && c.body).slice(0, 10);
  if (quiz.length < 4 || concepts.length < 3) throw new Error("AI failed");
  return { title: r.title || "", concepts, quiz };
}

/** Cached AI content; when AI is unavailable, the built-in `fallback` is returned (not cached). */
async function cached<T>(key: string, make: () => Promise<T>, fallback?: () => T, altKey?: string): Promise<T> {
  try {
    const { data: hit } = await supabaseAdmin.from("lesson_cache").select("sentences").eq("cache_key", key).maybeSingle();
    if (hit?.sentences) return hit.sentences as T;
  } catch (e) {
    console.error("cache read failed", e);
  }
  let value: T;
  try {
    value = await make();
  } catch (e) {
    console.error("AI lesson unavailable, using built-in lesson:", e instanceof Error ? e.message : e);
    if (altKey) {
      // Same lesson in the English subtitle language is better than generic phrases.
      const { data: alt } = await supabaseAdmin.from("lesson_cache").select("sentences").eq("cache_key", altKey).maybeSingle();
      if (alt?.sentences) return alt.sentences as T;
    }
    if (!fallback) throw e;
    return fallback();
  }
  await supabaseAdmin.from("lesson_cache").upsert({ cache_key: key, sentences: value as never });
  return value;
}

export async function loadGrammar(lang: string, level: string, n: number, ui: string) {
  const l = getLanguage(lang);
  if (!l) throw new Error("Not found");
  const out = UI_NAMES[ui] ?? "English";
  return cached(`g3:${lang}:${level}:${n}:${ui}`, async () =>
    cleanLesson(await callAi(
      `You are writing a CEFR grammar course for learners of ${l.names["en"]} (native: ${l.native}).
This is grammar lesson ${n} of 10 for level ${level.toUpperCase()}. The topic of this lesson is fixed: "${grammarTopicEn(level, n)}" as it works in ${l.names["en"]} (if the language lacks this feature, teach its closest equivalent and say so).
${grammarLevelRules(level)}
Write all explanations, titles and quiz questions in ${out}; write example sentences in ${l.names["en"]} using its native script (add romanization in parentheses if not Latin script).
${LESSON_RULES}`,
      LESSON_SCHEMA,
    )),
    () => offlineGrammar(lang, level, n, ui),
    `g3:${lang}:${level}:${n}:en`,
  );
}

export async function loadVocab(lang: string, level: string, deck: number, ui: string): Promise<Word[]> {
  const l = getLanguage(lang);
  if (!l) throw new Error("Not found");
  const hand = await levelDeck(lang, level, deck, ui);
  if (hand) return hand;
  const out = UI_NAMES[ui] ?? "English";
  return cached(`v3:${lang}:${level}:${deck}:${ui}`, async () => {
    const r = (await callAi(
      `Create vocabulary flashcard deck ${deck} for CEFR ${level.toUpperCase()} learners of ${l.names["en"]} (native: ${l.native}).
Give exactly ${WORDS_PER_DECK} useful, distinct words typical of ${level.toUpperCase()} level; the theme of deck ${deck} is "${vocabThemeEn(level, deck)}"; every word must fit this theme and the ${level.toUpperCase()} difficulty.
${vocabLevelRules(level)}
For each: "word" in native script, "roman" (romanization only if non-Latin script, else ""), "meaning" in ${out}, "example" a short sentence in ${l.names["en"]}.`,
      WORD_SCHEMA,
    )) as { words?: Word[] };
    const words = (r.words ?? []).filter((w) => w.word && w.meaning).slice(0, WORDS_PER_DECK)
      .map((w) => ({ word: w.word, meaning: w.meaning, example: w.example ?? "", ...(w.roman ? { roman: w.roman } : {}) }));
    if (words.length < 5) throw new Error("AI failed");
    return words;
  }, () => offlineVocab(lang, level, deck, ui), `v3:${lang}:${level}:${deck}:en`);
}

export async function loadMath(grade: string, idx: number, ui = "ko") {
  const g = MATH_GRADES.find((x) => x.id === grade);
  const unit = g?.units[idx];
  if (!g || !unit) throw new Error("Not found");
  return cached(`m1:${grade}:${idx}:${ui}`, async () =>
    cleanLesson(await callAi(
      `한국 교육과정 ${g.ko} 수학 단원 "${unit}"을 가르치는 레슨을 작성하세요. 모든 텍스트는 ${UI_NAMES[ui] ?? "Korean"}로 쓰세요.
핵심 개념 10개(공식·정의·풀이 방법 포함)를 쉽게 설명하고, 개념 이해부터 응용까지 난이도가 점점 올라가는 문제 ${QUIZ_SIZE}개를 만드세요. 수식은 일반 텍스트(예: x^2, √2, ∫)로 쓰세요. 정답은 반드시 계산상 정확해야 합니다.
${LESSON_RULES}`,
      LESSON_SCHEMA,
    )),
    () => offlineMath(grade, idx, ui),
  );
}

export async function loadMusic(id: string, ui = "ko") {
  const u = MUSIC_UNITS.find((x) => x.id === id);
  if (!u) throw new Error("Not found");
  return cached(`mu1:${id}:${ui}`, async () =>
    cleanLesson(await callAi(
      `힙합 음악 아카데미의 레슨 "${u.ko}"를 작성하세요. 모든 텍스트는 ${UI_NAMES[ui] ?? "Korean"}로 쓰세요. 한국 힙합과 해외 힙합의 실제 아티스트·곡·앨범 사례와 힙합 작곡(비트메이킹, 작사, 플로우) 실전 팁을 포함하세요.
${LESSON_RULES}`,
      LESSON_SCHEMA,
    )),
    () => offlineMusic(id, ui),
  );
}
