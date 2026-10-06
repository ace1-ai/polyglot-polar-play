// Built-in (no-AI) lesson content used whenever AI generation is unavailable,
// so every lesson still opens and can be completed.
import { getLanguage, type Language } from "./languages";
import { MEANINGS, type UiLang } from "./i18n";
import { getGrammar } from "./study";
import { getChapter, LEVELS, type Sentence } from "./cefr";
import type { LessonContent, QuizQ, Word } from "./curriculum";

function rng(seed: number) {
  let s = seed || 1;
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}
function seedOf(str: string) {
  let h = 7;
  for (let i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) % 2147483647;
  return h;
}
export function seededShuffle<T>(arr: T[], seed: string): T[] {
  const r = rng(seedOf(seed));
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(r() * (i + 1));
    [a[i], a[j]] = [a[j]!, a[i]!];
  }
  return a;
}

/** Build a quiz question; `correct` is shuffled among the wrong options. */
export function mcq(q: string, correct: string, wrong: string[], explain: string, seed: string): QuizQ {
  const options = seededShuffle([correct, ...wrong.slice(0, 3)], seed);
  return { q, options, answer: options.indexOf(correct), explain };
}

export function phraseMeaning(key: string, ui: string): string {
  const m = MEANINGS[ui as UiLang]?.[key] ?? MEANINGS.en[key];
  if (m) return m;
  return getLanguage("en")?.phrases.find((p) => p.key === key)?.text ?? key;
}

function rotate<T>(arr: T[], offset: number, count: number): T[] {
  if (!arr.length) return [];
  const out: T[] = [];
  for (let i = 0; i < Math.min(count, arr.length); i++) out.push(arr[(offset + i) % arr.length]!);
  return out;
}

const levelIndex = (level: string) => Math.max(0, LEVELS.indexOf(level as (typeof LEVELS)[number]));

/** Conversation chapter: built-in travel phrases of the language. */
export function offlineChapter(code: string, chapterId: string, ui: string, count = 10): Sentence[] {
  const l = getLanguage(code);
  const ch = getChapter(chapterId);
  if (!l) return [];
  const offset = ch ? (levelIndex(ch.level) * 10 + ch.n) * 3 : 0;
  return rotate(l.phrases, offset, count).map((p) => ({
    text: p.text,
    meaning: phraseMeaning(p.key, ui),
    ...(p.roman ? { roman: p.roman } : {}),
  }));
}

/** Vocabulary deck: built-in words/phrases of the language. */
export function offlineVocab(code: string, level: string, deck: number, ui: string): Word[] {
  const l = getLanguage(code);
  if (!l) return [];
  const offset = (levelIndex(level) * 6 + deck) * 4;
  return rotate(l.phrases, offset, 20).map((p) => ({
    word: p.text,
    meaning: phraseMeaning(p.key, ui),
    example: p.text,
    ...(p.roman ? { roman: p.roman } : {}),
  }));
}

const TOPICS: Record<string, [string, string][]> = {
  a1: [["인사와 기본 문장", "Greetings & basic sentences"], ["인칭대명사", "Personal pronouns"], ["명사와 수", "Nouns & number"], ["동사 현재형", "Present tense verbs"], ["의문문 만들기", "Making questions"], ["부정문", "Negation"], ["숫자와 시간", "Numbers & time"], ["형용사", "Adjectives"], ["소유 표현", "Possession"], ["위치·장소 표현", "Location words"]],
  a2: [["과거형", "Past tense"], ["미래 표현", "Future forms"], ["비교급", "Comparatives"], ["최상급", "Superlatives"], ["가능·의무 표현", "Ability & obligation"], ["빈도 부사", "Adverbs of frequency"], ["명령문", "Imperatives"], ["접속사", "Conjunctions"], ["목적어 대명사", "Object pronouns"], ["전치사·후치사", "Prepositions & postpositions"]],
  b1: [["완료 표현", "Perfect aspect"], ["진행 표현", "Progressive aspect"], ["조건문", "Conditionals"], ["관계절", "Relative clauses"], ["간접 화법", "Reported speech"], ["수동태", "Passive voice"], ["동명사·부정사", "Verbal nouns & infinitives"], ["부사절", "Adverbial clauses"], ["정중한 요청", "Polite requests"], ["시제 일치", "Sequence of tenses"]],
  b2: [["가정법", "Subjunctive & hypotheticals"], ["고급 조건문", "Mixed conditionals"], ["강조 구문", "Emphasis structures"], ["분사 구문", "Participle clauses"], ["담화 표지", "Discourse markers"], ["추측 표현", "Speculation"], ["양보절", "Concession"], ["명사화", "Nominalization"], ["사역 표현", "Causatives"], ["격식체 문어", "Formal written style"]],
  c1: [["도치", "Inversion"], ["고급 수동", "Advanced passives"], ["미묘한 양태", "Nuanced modality"], ["관용 표현", "Idiomatic expressions"], ["문체 전환", "Register shifting"], ["복합문 구성", "Complex sentences"], ["논증 표현", "Argumentation"], ["인용과 전달", "Quoting & reporting"], ["함축 의미", "Implicature"], ["고급 접속 표현", "Advanced linking"]],
  c2: [["원어민 관용구", "Native idioms"], ["문학적 문체", "Literary style"], ["방언과 사회적 변이", "Dialects & variation"], ["수사법", "Rhetorical devices"], ["아이러니와 뉘앙스", "Irony & nuance"], ["학술 문체", "Academic style"], ["격언과 속담", "Proverbs & sayings"], ["미세 어순 조정", "Fine word-order control"], ["화용론", "Pragmatics"], ["종합 복습", "Grand review"]],
};

/** Grammar lesson built from the language's grammar profile + built-in phrases. */
export function offlineGrammar(code: string, level: string, n: number, ui: string): LessonContent {
  const l = getLanguage(code) as Language;
  const ko = ui === "ko";
  const name = ko ? (l.names["ko"] ?? l.native) : (l.names["en"] ?? l.native);
  const gr = getGrammar(code);
  const topic = (TOPICS[level] ?? TOPICS["a1"]!)[(n - 1) % 10]!;
  const title = ko ? topic[0] : topic[1];
  const ex = (i: number) => {
    const p = l.phrases[(n * 3 + i) % l.phrases.length]!;
    return `${p.text}${p.roman ? ` (${p.roman})` : ""} = ${phraseMeaning(p.key, ui)}`;
  };
  const yes = ko ? "있음" : "Yes";
  const no = ko ? "없음" : "No";
  const orderLabel: Record<string, string> = ko
    ? { SOV: "주어-목적어-동사 (SOV)", SVO: "주어-동사-목적어 (SVO)", VSO: "동사-주어-목적어 (VSO)" }
    : { SOV: "Subject-Object-Verb (SOV)", SVO: "Subject-Verb-Object (SVO)", VSO: "Verb-Subject-Object (VSO)" };

  const concepts = [
    { title: ko ? `이번 주제: ${title}` : `Topic: ${title}`, body: ko ? `${level.toUpperCase()} 레벨 문법 레슨 ${n}에서는 ${name}의 "${title}"을(를) 여행 문장과 함께 익혀요.` : `In ${level.toUpperCase()} grammar lesson ${n} you practise "${title}" in ${name} through travel sentences.`, example: ex(0) },
    { title: ko ? "기본 어순" : "Basic word order", body: ko ? `${name}의 기본 어순은 ${orderLabel[gr.order]}입니다.` : `${name} basically uses ${orderLabel[gr.order]} order.`, example: ex(1) },
    { title: ko ? "문법적 성(性)" : "Grammatical gender", body: gr.gender ? (ko ? `${name}에는 명사의 성이 있어 형용사·관사가 성에 맞게 바뀌어요.` : `${name} has grammatical gender; adjectives/articles agree with the noun.`) : (ko ? `${name}에는 명사의 문법적 성 구분이 없어요.` : `${name} has no grammatical gender on nouns.`), example: ex(2) },
    { title: ko ? "격 변화" : "Cases", body: gr.cases ? (ko ? `${name}은(는) 문장 속 역할에 따라 명사 형태(격)가 바뀌어요.` : `In ${name}, nouns change form (case) depending on their role.`) : (ko ? `${name}은(는) 격 변화 대신 어순·조사·전치사로 역할을 나타내요.` : `${name} shows roles with word order or particles instead of case endings.`), example: ex(3) },
    { title: ko ? "관사" : "Articles", body: gr.articles ? (ko ? `${name}에는 관사(예: 정관사·부정관사)가 있어요.` : `${name} uses articles (definite/indefinite).`) : (ko ? `${name}에는 관사가 없어 문맥으로 특정·불특정을 구분해요.` : `${name} has no articles; context shows definiteness.`), example: ex(4) },
    { title: ko ? "높임·격식" : "Formality", body: gr.formality ? (ko ? `${name}은(는) 상대에 따라 높임말·격식체를 구분해서 써요.` : `${name} distinguishes polite/formal speech depending on the listener.`) : (ko ? `${name}은(는) 높임 표현이 비교적 단순해요. 정중함은 "please" 같은 표현으로 나타내요.` : `${name} has relatively simple politeness; use words like "please".`), example: ex(5) },
    ...[6, 7, 8, 9].map((i) => {
      const p = l.phrases[(n * 3 + i) % l.phrases.length]!;
      return { title: p.text, body: ko ? `뜻: ${phraseMeaning(p.key, ui)} — "${title}" 연습에 활용해 보세요.` : `Meaning: ${phraseMeaning(p.key, ui)} — use it to practise "${title}".`, example: p.roman ?? p.text };
    }),
  ];

  const s = `${code}:${level}:${n}`;
  const quiz: QuizQ[] = [
    mcq(ko ? `${name}의 기본 어순은?` : `What is the basic word order of ${name}?`, orderLabel[gr.order]!, Object.keys(orderLabel).filter((k) => k !== gr.order).map((k) => orderLabel[k]!).concat(ko ? "정해진 어순 없음" : "No fixed order"), concepts[1]!.body, s + "q1"),
    mcq(ko ? `${name}에 명사의 문법적 성이 있나요?` : `Does ${name} have grammatical gender?`, gr.gender ? yes : no, [gr.gender ? no : yes, ko ? "동사에만 있음" : "Only on verbs", ko ? "숫자에만 있음" : "Only on numbers"], concepts[2]!.body, s + "q2"),
    mcq(ko ? `${name}에 격 변화가 있나요?` : `Does ${name} have noun cases?`, gr.cases ? yes : no, [gr.cases ? no : yes, ko ? "형용사에만 있음" : "Only on adjectives", ko ? "의문문에만 있음" : "Only in questions"], concepts[3]!.body, s + "q3"),
    mcq(ko ? `${name}에 관사가 있나요?` : `Does ${name} use articles?`, gr.articles ? yes : no, [gr.articles ? no : yes, ko ? "복수형에만 있음" : "Only with plurals", ko ? "고유명사에만 있음" : "Only with names"], concepts[4]!.body, s + "q4"),
    mcq(ko ? `${name}에 높임·격식 구분이 뚜렷한가요?` : `Does ${name} clearly mark formal/polite speech?`, gr.formality ? yes : no, [gr.formality ? no : yes, ko ? "글에서만 있음" : "Only in writing", ko ? "노래에서만 있음" : "Only in songs"], concepts[5]!.body, s + "q5"),
  ];
  const pool = l.phrases;
  for (let i = 0; i < 5; i++) {
    const p = pool[(n * 5 + level.charCodeAt(0) + i * 2) % pool.length]!;
    const wrong = seededShuffle(pool.filter((x) => x.key !== p.key && x.text !== p.text), s + "w" + i).slice(0, 3);
    if (i % 2 === 0) {
      quiz.push(mcq(ko ? `"${phraseMeaning(p.key, ui)}"을(를) ${name}로 하면?` : `How do you say "${phraseMeaning(p.key, ui)}" in ${name}?`, p.text, wrong.map((w) => w.text), `${p.text}${p.roman ? ` (${p.roman})` : ""}`, s + "p" + i));
    } else {
      quiz.push(mcq(ko ? `"${p.text}"의 뜻은?` : `What does "${p.text}" mean?`, phraseMeaning(p.key, ui), wrong.map((w) => phraseMeaning(w.key, ui)), `${p.text} = ${phraseMeaning(p.key, ui)}`, s + "p" + i));
    }
  }
  return { title: ko ? `${name} ${level.toUpperCase()} 문법 ${n}: ${title}` : `${name} ${level.toUpperCase()} Grammar ${n}: ${title}`, concepts, quiz };
}
