export type Grammar = {
  order: "SOV" | "SVO" | "VSO";
  gender: boolean;
  cases: boolean;
  articles: boolean;
  formality: boolean;
};

const D: Grammar = { order: "SVO", gender: false, cases: false, articles: true, formality: false };
const g = (p: Partial<Grammar>): Grammar => ({ ...D, ...p });

export const GRAMMAR: Record<string, Grammar> = {
  ar: g({ order: "VSO", gender: true, cases: true }),
  en: g({}),
  es: g({ gender: true }),
  fr: g({ gender: true }),
  de: g({ gender: true, cases: true }),
  zh: g({ articles: false }),
  ru: g({ gender: true, cases: true, articles: false }),
  ja: g({ order: "SOV", articles: false, formality: true }),
  ko: g({ order: "SOV", articles: false, formality: true }),
  hi: g({ order: "SOV", gender: true, cases: true, articles: false, formality: true }),
  pt: g({ gender: true }),
  nl: g({ gender: true }),
  it: g({ gender: true }),
  no: g({ gender: true }),
  tr: g({ order: "SOV", cases: true, articles: false, formality: true }),
  fa: g({ order: "SOV", articles: false, formality: true }),
  sw: g({ articles: false }),
  pl: g({ gender: true, cases: true, articles: false }),
  hu: g({ cases: true, formality: true }),
  hr: g({ gender: true, cases: true, articles: false }),
  uz: g({ order: "SOV", cases: true, articles: false }),
  cs: g({ gender: true, cases: true, articles: false }),
  uk: g({ gender: true, cases: true, articles: false }),
  el: g({ gender: true, cases: true }),
  mn: g({ order: "SOV", cases: true, articles: false }),
  bg: g({ gender: true }),
  sk: g({ gender: true, cases: true, articles: false }),
  vi: g({ articles: false, formality: true }),
  th: g({ articles: false, formality: true }),
  lo: g({ articles: false, formality: true }),
  ur: g({ order: "SOV", gender: true, cases: true, articles: false, formality: true }),
  sq: g({ gender: true, cases: true }),
  hy: g({ order: "SOV", cases: true }),
  ka: g({ order: "SOV", cases: true, articles: false }),
  ha: g({ gender: true }),
  sv: g({ gender: true }),
  tet: g({ articles: false }),
  az: g({ order: "SOV", cases: true, articles: false }),
  id: g({ articles: false }),
  tl: g({ order: "VSO" }),
  tpi: g({ articles: false }),
  he: g({ order: "SVO", gender: true }),
  gn: g({ articles: false }),
  tt: g({ order: "SOV", cases: true, articles: false, formality: true }),
};

export const getGrammar = (code: string): Grammar => GRAMMAR[code] ?? D;

export type Letter = { ch: string; sound: string };
export type Alphabet = { script: string; letters: Letter[] };

const LATIN: Letter[] = "A B C D E F G H I J K L M N O P Q R S T U V W X Y Z"
  .split(" ")
  .map((ch) => ({ ch, sound: ch.toLowerCase() }));

const L = (script: string, pairs: string): Alphabet => ({
  script,
  letters: pairs.split(" ").map((p) => {
    const [ch, sound] = p.split("/");
    return { ch: ch!, sound: sound ?? "" };
  }),
});

export const ALPHABETS: Record<string, Alphabet> = {
  ko: L("Hangul 한글", "ㄱ/g ㄴ/n ㄷ/d ㄹ/r,l ㅁ/m ㅂ/b ㅅ/s ㅇ/ng ㅈ/j ㅊ/ch ㅋ/k ㅌ/t ㅍ/p ㅎ/h ㅏ/a ㅑ/ya ㅓ/eo ㅕ/yeo ㅗ/o ㅛ/yo ㅜ/u ㅠ/yu ㅡ/eu ㅣ/i"),
  ja: L("Hiragana ひらがな", "あ/a い/i う/u え/e お/o か/ka き/ki く/ku け/ke こ/ko さ/sa し/shi す/su せ/se そ/so た/ta ち/chi つ/tsu て/te と/to な/na に/ni ぬ/nu ね/ne の/no"),
  zh: L("Pinyin 拼音", "b/bo p/po m/mo f/fo d/de t/te n/ne l/le g/ge k/ke h/he j/ji q/qi x/xi zh/zhi ch/chi sh/shi r/ri z/zi c/ci s/si"),
  ar: L("Arabic أبجدية", "ا/alif ب/ba ت/ta ث/tha ج/jim ح/ha خ/kha د/dal ذ/dhal ر/ra ز/zay س/sin ش/shin ص/sad ض/dad ط/ta ظ/za ع/ayn غ/ghayn ف/fa ق/qaf ك/kaf ل/lam م/mim ن/nun ه/ha و/waw ي/ya"),
  fa: L("Persian الفبا", "ا/a ب/b پ/p ت/t ث/s ج/j چ/ch ح/h خ/kh د/d ذ/z ر/r ز/z ژ/zh س/s ش/sh ص/s ط/t ع/' غ/gh ف/f ق/gh ک/k گ/g ل/l م/m ن/n و/v ه/h ی/y"),
  ur: L("Urdu اردو", "ا/a ب/b پ/p ت/t ٹ/tt ج/j چ/ch د/d ڈ/dd ر/r ڑ/rr س/s ش/sh ک/k گ/g ل/l م/m ن/n و/w ہ/h ی/y"),
  ru: L("Cyrillic Кириллица", "А/a Б/b В/v Г/g Д/d Е/ye Ж/zh З/z И/i Й/y К/k Л/l М/m Н/n О/o П/p Р/r С/s Т/t У/u Ф/f Х/kh Ц/ts Ч/ch Ш/sh Щ/shch Ы/y Э/e Ю/yu Я/ya"),
  uk: L("Cyrillic Кирилиця", "А/a Б/b В/v Г/h Ґ/g Д/d Е/e Є/ye Ж/zh З/z И/y І/i Ї/yi Й/y К/k Л/l М/m Н/n О/o П/p Р/r С/s Т/t У/u Ф/f Х/kh Ц/ts Ч/ch Ш/sh Щ/shch Ю/yu Я/ya"),
  bg: L("Cyrillic Кирилица", "А/a Б/b В/v Г/g Д/d Е/e Ж/zh З/z И/i Й/y К/k Л/l М/m Н/n О/o П/p Р/r С/s Т/t У/u Ф/f Х/h Ц/ts Ч/ch Ш/sh Щ/sht Ъ/a Ю/yu Я/ya"),
  mn: L("Cyrillic Кирилл", "А/a Б/b В/v Г/g Д/d Е/ye Ж/j З/z И/i К/k Л/l М/m Н/n О/o Ө/ö П/p Р/r С/s Т/t У/u Ү/ü Х/kh Ц/ts Ч/ch Ш/sh Я/ya"),
  el: L("Greek Ελληνικά", "Α/a Β/v Γ/g Δ/d Ε/e Ζ/z Η/i Θ/th Ι/i Κ/k Λ/l Μ/m Ν/n Ξ/x Ο/o Π/p Ρ/r Σ/s Τ/t Υ/i Φ/f Χ/kh Ψ/ps Ω/o"),
  hy: L("Armenian Հայերեն", "Ա/a Բ/b Գ/g Դ/d Ե/ye Զ/z Է/e Թ/t Ժ/zh Ի/i Լ/l Խ/kh Կ/k Հ/h Ձ/dz Ղ/gh Մ/m Ն/n Շ/sh Ո/vo Չ/ch Պ/p Ս/s Վ/v Տ/t Ր/r Ք/k Օ/o Ֆ/f"),
  ka: L("Georgian ქართული", "ა/a ბ/b გ/g დ/d ე/e ვ/v ზ/z თ/t ი/i კ/k ლ/l მ/m ნ/n ო/o პ/p ჟ/zh რ/r ს/s ტ/t უ/u ფ/p ქ/k ღ/gh ყ/q შ/sh ჩ/ch ც/ts ძ/dz წ/ts ხ/kh ჯ/j ჰ/h"),
  hi: L("Devanagari देवनागरी", "अ/a आ/aa इ/i ई/ii उ/u ऊ/uu ए/e ऐ/ai ओ/o औ/au क/ka ख/kha ग/ga घ/gha च/cha छ/chha ज/ja ट/ta ड/da ण/na त/ta द/da न/na प/pa ब/ba म/ma य/ya र/ra ल/la व/va श/sha स/sa ह/ha"),
  th: L("Thai อักษรไทย", "ก/k ข/kh ค/kh ง/ng จ/ch ฉ/ch ช/ch ซ/s ด/d ต/t ถ/th ท/th น/n บ/b ป/p ผ/ph พ/ph ฟ/f ม/m ย/y ร/r ล/l ว/w ส/s ห/h อ/o"),
  lo: L("Lao ອັກສອນລາວ", "ກ/k ຂ/kh ຄ/kh ງ/ng ຈ/ch ຊ/s ຍ/ny ດ/d ຕ/t ຖ/th ທ/th ນ/n ບ/b ປ/p ຜ/ph ພ/ph ຟ/f ມ/m ຢ/y ຣ/r ລ/l ວ/w ສ/s ຫ/h ອ/o"),
  he: L("Hebrew אלפבית", "א/a ב/b ג/g ד/d ה/h ו/v ז/z ח/kh ט/t י/y כ/k ל/l מ/m נ/n ס/s ע/' פ/p צ/ts ק/k ר/r ש/sh ת/t"),
  tt: L("Cyrillic Татар", "А/a Ә/ä Б/b В/v Г/g Д/d Е/ye Ж/zh З/z И/i Й/y К/k Л/l М/m Н/n Ң/ñ О/o Ө/ö П/p Р/r С/s Т/t У/u Ү/ü Ф/f Х/kh Һ/h Ц/ts Ч/ch Ш/sh Ы/ı Э/e Ю/yu Я/ya"),
};

export const getAlphabet = (code: string, native: string): Alphabet =>
  ALPHABETS[code] ?? { script: `Latin (${native})`, letters: LATIN };
