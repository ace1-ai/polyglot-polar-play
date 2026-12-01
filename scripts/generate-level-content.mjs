#!/usr/bin/env node
// Bulk-generates level-appropriate (CEFR A1-C2) conversation, vocabulary and grammar lessons for every language,
// validates them, checkpoints to content-build/, and (optionally) uploads them to the lesson_cache table the app reads.
//
//   node scripts/generate-level-content.mjs --estimate                       # how many calls / rough cost
//   node scripts/generate-level-content.mjs --langs ko,ja --upload           # two languages, all levels/areas
//   node scripts/generate-level-content.mjs --levels a1,a2 --areas vocab     # subset
//   node scripts/generate-level-content.mjs --upload-only                    # push existing checkpoints
// Env: LLM_PROVIDER=anthropic|lovable (default anthropic), ANTHROPIC_API_KEY or LOVABLE_API_KEY, LLM_MODEL,
//      SUPABASE_URL + SUPABASE_SERVICE_ROLE_KEY (for --upload). Re-running only fills what is missing.
import { LEVELS, SPEC, loadLanguages, loadPack, savePack, packRows, upsertRows } from "./lib/common.mjs";
import { validateChapter, validateDeck, validateGrammar } from "./lib/validate.mjs";

const args = process.argv.slice(2);
const flag = (n) => args.includes(`--${n}`);
const opt = (n, d) => { const i = args.indexOf(`--${n}`); return i >= 0 ? args[i + 1] : d; };
const csv = (v, all) => (v ? v.split(",").map((s) => s.trim()).filter(Boolean) : all);

const ALL = loadLanguages();
const langs = csv(opt("langs"), ALL.map((l) => l.code)).map((c) => ALL.find((l) => l.code === c) ?? (console.error(`unknown language ${c}`), process.exit(1)));
const levels = csv(opt("levels"), LEVELS);
const areas = csv(opt("areas"), ["conversation", "vocab", "grammar"]);
const concurrency = Number(opt("concurrency", 6));
const provider = process.env.LLM_PROVIDER ?? "anthropic";
const model = process.env.LLM_MODEL ?? (provider === "anthropic" ? "claude-sonnet-5-5" : "openai/gpt-6-astra");
const force = flag("force"), upload = flag("upload"), verify = !flag("no-verify");

// ---------- work list ----------
const has = (pack, area, n) => !force && pack[area]?.[n]?.ko && pack[area]?.[n]?.en;
function plan() {
  const jobs = [];
  for (const lang of langs) for (const level of levels) {
    const pack = loadPack(lang.code, level);
    for (const area of areas) {
      if (lang.code === "en" && area !== "grammar") continue; // English conversation/vocab are hand-written in level-content/
      const per = area === "grammar" ? SPEC.shape.grammarLessonsPerLevel : area === "vocab" ? SPEC.shape.decksPerLevel : SPEC.shape.chaptersPerLevel;
      for (let n = 1; n <= per; n++) {
        const id = area === "conversation" ? `${level}-${n}` : String(n);
        if (!has(pack, area, area === "conversation" ? n : n)) jobs.push({ lang, level, area, n, id });
      }
    }
  }
  return jobs;
}

// ---------- prompts ----------
const S = (level) => SPEC.levels[level];
const common = (lang) => `Language: ${lang.en} (native name: ${lang.native}, code: ${lang.code}). Use the standard, most widely understood variety, in its normal native script with correct orthography/diacritics. Write what real native speakers actually say or write; never invent words, and if unsure of a rare word choose a more common one. "roman": Latin romanization when the script is not Latin, otherwise "". "ko": Korean translation/explanation, "en": English translation/explanation.`;

function prompt({ lang, level, area, n }) {
  const s = S(level), L = level.toUpperCase();
  if (area === "conversation") return `You are a professional course author. Write chapter ${n} of 10 of the CEFR ${L} conversation course.
Topic: "${s.conversationTopics[n - 1]}".
Level: ${s.label}. ${s.conversationRules}
Sentence length: ${s.sentence.minWords}-${s.sentence.maxWords} words, average at most ${s.sentence.avgMax} (languages without spaces: equivalent natural length). Order the 10 sentences easy→hard within the chapter; mix questions, statements and replies; ${level === "a1" ? "" : "no bare beginner phrases such as a lone 'Hello' or 'Thank you'; "}every sentence must be distinct.
${common(lang)}`;
  if (area === "vocab") return `You are a professional course author. Create vocabulary flashcard deck ${n} of 10 for CEFR ${L}.
Theme: "${s.vocabThemes[n - 1]}". Level: ${s.label}. ${s.vocabRules}
Exactly ${SPEC.shape.wordsPerDeck} distinct words/short fixed expressions, all fitting the theme and level, dictionary form. "example": a natural sentence in the language using the word, length per the level rules.
${common(lang)}`;
  return `You are a professional course author writing a CEFR grammar course. This is grammar lesson ${n} of 10 for ${L}.
The topic is fixed: "${s.grammarTopics[n - 1]}" as it actually works in ${lang.en}; if the language lacks this feature, teach its closest real equivalent and say so plainly.
Level: ${s.label}. ${s.grammarRules}
Produce BOTH a Korean version ("ko") and an English version ("en") of the same lesson. Each has: "title"; exactly ${SPEC.shape.conceptsPerGrammarLesson} concepts (short title, 1-3 sentence explanation, one example sentence in ${lang.en} in native script with romanization in parentheses if not Latin script); exactly ${SPEC.shape.quizPerGrammarLesson} multiple-choice questions with exactly 4 distinct options, "answer" = index 0-3, a short explanation. Quiz options that are ${lang.en} text must be identical in both versions and "answer" must be the same index in both. Vary the correct position. Every answer key must be truly correct for this language — double-check each.
${common(lang)}`;
}

// ---------- schemas ----------
const str = { type: "string" };
const obj = (props) => ({ type: "object", additionalProperties: false, required: Object.keys(props), properties: props });
const arr = (items) => ({ type: "array", items });
const lessonSchema = obj({ title: str, concepts: arr(obj({ title: str, body: str, example: str })), quiz: arr(obj({ q: str, options: arr(str), answer: { type: "integer" }, explain: str })) });
const schemas = {
  conversation: obj({ items: arr(obj({ text: str, roman: str, ko: str, en: str })) }),
  vocab: obj({ items: arr(obj({ word: str, roman: str, ko: str, en: str, example: str })) }),
  grammar: obj({ ko: lessonSchema, en: lessonSchema }),
};
const verifySchema = obj({ answers: arr({ type: "integer" }) });

// ---------- LLM ----------
async function llm(text, schema, maxTokens) {
  for (let attempt = 0; ; attempt++) {
    try {
      if (provider === "anthropic") {
        const res = await fetch((process.env.LLM_BASE_URL ?? "https://api.anthropic.com") + "/v1/messages", {
          method: "POST",
          headers: { "x-api-key": process.env.ANTHROPIC_API_KEY ?? "", "anthropic-version": "2023-06-01", "content-type": "application/json" },
          body: JSON.stringify({ model, max_tokens: maxTokens, messages: [{ role: "user", content: text }], tools: [{ name: "save", description: "Save the result", input_schema: schema }], tool_choice: { type: "tool", name: "save" } }),
        });
        if (!res.ok) throw Object.assign(new Error(`HTTP ${res.status}: ${(await res.text()).slice(0, 200)}`), { status: res.status });
        const j = await res.json();
        const t = j.content?.find((c) => c.type === "tool_use");
        if (!t) throw new Error("no tool_use in response");
        return t.input;
      }
      const res = await fetch("https://ai.gateway.lovable.dev/v1/responses", {
        method: "POST",
        headers: { Authorization: `Bearer ${process.env.LOVABLE_API_KEY ?? ""}`, "Content-Type": "application/json" },
        body: JSON.stringify({ model, input: text, tools: [{ type: "function", name: "save", parameters: schema, strict: true }], tool_choice: { type: "function", name: "save" } }),
      });
      if (!res.ok) throw Object.assign(new Error(`HTTP ${res.status}: ${(await res.text()).slice(0, 200)}`), { status: res.status });
      const j = await res.json();
      const c = (j.output ?? []).find((o) => o.type === "function_call");
      return JSON.parse(c?.arguments ?? "{}");
    } catch (e) {
      const retryable = !e.status || e.status === 429 || e.status >= 500;
      if (e.status === 401 || e.status === 402 || e.status === 403) { console.error(`\nFATAL: ${e.message}`); process.exit(2); }
      if (!retryable || attempt >= 4) throw e;
      await new Promise((r) => setTimeout(r, 2000 * 2 ** attempt));
    }
  }
}

/** Independent solve of the quiz to catch wrong answer keys. Returns indices of questions whose key disagrees. */
async function wrongKeys(lang, lesson) {
  const qs = lesson.en.quiz.map((q, i) => `${i + 1}. ${q.q}\n${q.options.map((o, j) => `   ${j}) ${o}`).join("\n")}`).join("\n");
  const r = await llm(`You are a native-level expert in ${lang.en}. Solve each multiple-choice question about ${lang.en} grammar. Return the index (0-3) of the single correct option for each question, in order.\n\n${qs}`, verifySchema, 400);
  return lesson.en.quiz.map((q, i) => (r.answers?.[i] === q.answer ? -1 : i)).filter((i) => i >= 0);
}

// ---------- one unit ----------
async function make(job) {
  const { lang, level, area, n } = job;
  let feedback = "";
  for (let attempt = 0; attempt < 3; attempt++) {
    const raw = await llm(prompt(job) + feedback, schemas[area], area === "grammar" ? 14000 : 6000);
    let errs, value;
    if (area === "conversation") {
      errs = validateChapter(raw.items, level, lang);
      const items = raw.items ?? [];
      value = { ko: items.map((i) => ({ text: i.text, meaning: i.ko, ...(i.roman ? { roman: i.roman } : {}) })), en: items.map((i) => ({ text: i.text, meaning: i.en, ...(i.roman ? { roman: i.roman } : {}) })) };
    } else if (area === "vocab") {
      errs = validateDeck(raw.items, level, lang);
      const items = raw.items ?? [];
      const w = (m) => items.map((i) => ({ word: i.word, meaning: i[m], example: i.example, ...(i.roman ? { roman: i.roman } : {}) }));
      value = { ko: w("ko"), en: w("en") };
    } else {
      errs = validateGrammar(raw);
      value = raw;
      if (!errs.length && verify) {
        const bad = await wrongKeys(lang, raw);
        if (bad.length > 2) errs = [`quiz key check failed on questions ${bad.map((i) => i + 1).join(",")}`];
        else if (bad.length) for (const ui of ["ko", "en"]) value[ui].quiz = value[ui].quiz.filter((_, i) => !bad.includes(i));
      }
    }
    if (!errs.length) return value;
    feedback = `\n\nYour previous attempt was rejected: ${errs.join("; ")}. Fix every problem.`;
  }
  throw new Error(`validation failed 3x for ${lang.code} ${level} ${area} ${n}`);
}

// ---------- main ----------
async function main() {
  if (flag("upload-only")) {
    let total = 0;
    for (const lang of langs) for (const level of levels) {
      const rows = packRows(lang.code, level, loadPack(lang.code, level));
      if (rows.length) { await upsertRows(rows); total += rows.length; }
    }
    return console.log(`uploaded ${total} rows`);
  }
  const jobs = plan();
  const out = { conversation: 1500, vocab: 2800, grammar: 9000 }; // rough output tokens per call
  const tokens = jobs.reduce((a, j) => a + out[j.area] * (j.area === "grammar" && verify ? 1.05 : 1), 0);
  console.log(`${langs.length} languages × ${levels.length} levels → ${jobs.length} missing lessons/decks; ~${(tokens / 1e6).toFixed(1)}M output tokens (price it with your model's output rate).`);
  if (flag("estimate") || !jobs.length) return;
  const key = provider === "anthropic" ? process.env.ANTHROPIC_API_KEY : process.env.LOVABLE_API_KEY;
  if (!key) { console.error(`Set ${provider === "anthropic" ? "ANTHROPIC_API_KEY" : "LOVABLE_API_KEY"} first.`); process.exit(1); }

  let done = 0, failed = [];
  const queue = [...jobs];
  const worker = async () => {
    for (let job; (job = queue.shift()); ) {
      try {
        const value = await make(job);
        const pack = loadPack(job.lang.code, job.level); // synchronous read-modify-write: safe in a single thread
        pack[job.area][job.n] = value;
        savePack(job.lang.code, job.level, pack);
        if (upload) {
          const slice = { conversation: {}, vocab: {}, grammar: {} };
          slice[job.area][job.n] = value;
          await upsertRows(packRows(job.lang.code, job.level, slice));
        }
      } catch (e) {
        failed.push(`${job.lang.code} ${job.level} ${job.area} ${job.n}: ${e.message}`);
      }
      process.stdout.write(`\r${++done}/${jobs.length} done, ${failed.length} failed   `);
    }
  };
  await Promise.all(Array.from({ length: concurrency }, worker));
  console.log(`\nFinished. ${jobs.length - failed.length} ok, ${failed.length} failed (re-run the same command to retry failures).`);
  if (failed.length) console.log(failed.slice(0, 30).join("\n"));
}
main().catch((e) => { console.error(e); process.exit(1); });
