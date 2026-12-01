#!/usr/bin/env node
// Coverage + quality report for content-build/. Shows, per language, how many of the 180 lessons exist
// (conversation C/60, vocabulary V/60, grammar G/60) and re-checks every stored lesson against the CEFR rules.
//   node scripts/validate-level-content.mjs [--langs ko,ja] [--strict]
import { LEVELS, SPEC, loadLanguages, loadPack, words, isSpaced } from "./lib/common.mjs";
import { validateChapter, validateDeck, validateGrammar, crossLevelWarnings } from "./lib/validate.mjs";

const args = process.argv.slice(2);
const sel = args.includes("--langs") ? args[args.indexOf("--langs") + 1].split(",") : null;
const langs = loadLanguages().filter((l) => !sel || sel.includes(l.code));
const per = SPEC.shape.chaptersPerLevel * LEVELS.length;
let complete = 0, problems = 0;
const rows = [];

for (const lang of langs) {
  let c = 0, v = 0, g = 0; const avg = {}; const msgs = [];
  for (const level of LEVELS) {
    const p = loadPack(lang.code, level);
    const lens = [];
    for (const [n, x] of Object.entries(p.conversation)) {
      const items = x.en?.map((s) => ({ text: s.text, roman: s.roman, ko: x.ko?.[0] ? "x" : "", en: s.meaning })) ?? [];
      const e = validateChapter(items.map((i, k) => ({ ...i, ko: x.ko?.[k]?.meaning })), level, lang);
      e.length ? msgs.push(`${level}-${n} conversation: ${e[0]}`) : c++;
      lens.push(...items.map((i) => i.text));
    }
    for (const [n, x] of Object.entries(p.vocab)) {
      const cards = (x.en ?? []).map((w, k) => ({ word: w.word, roman: w.roman, en: w.meaning, ko: x.ko?.[k]?.meaning, example: w.example }));
      const e = validateDeck(cards, level, lang);
      e.length ? msgs.push(`${level} deck ${n}: ${e[0]}`) : v++;
    }
    for (const [n, x] of Object.entries(p.grammar)) {
      const e = validateGrammar(x);
      e.length ? msgs.push(`${level} grammar ${n}: ${e[0]}`) : g++;
    }
    if (lens.length && isSpaced(lens)) avg[level] = lens.map(words).reduce((a, b) => a + b, 0) / lens.length;
  }
  msgs.push(...crossLevelWarnings(avg));
  if (c === per && v === per && g === per) complete++;
  problems += msgs.length;
  rows.push(`${lang.code.padEnd(6)} ${lang.en.padEnd(26)} C ${String(c).padStart(2)}/${per}  V ${String(v).padStart(2)}/${per}  G ${String(g).padStart(2)}/${per}${msgs.length ? `  ⚠ ${msgs.length}` : ""}`);
  for (const m of msgs.slice(0, 3)) rows.push(`         - ${m}`);
}
console.log(rows.join("\n"));
console.log(`\n${complete}/${langs.length} languages fully complete (60 conversation + 60 vocab + 60 grammar lessons). ${problems} warnings.`);
if (args.includes("--strict") && (complete < langs.length || problems)) process.exit(1);
