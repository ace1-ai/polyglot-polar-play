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
  es419: L("Latin (Español)", "A/a B/b C/c D/d E/e F/f G/g H/h I/i J/j K/k L/l M/m N/n Ñ/ñ O/o P/p Q/q R/r S/s T/t U/u V/v W/w X/x Y/y Z/z á é í ó ú ü ¿ ¡"),
  ptbr: L("Latin (Português)", "A/a B/b C/c Ç/ç D/d E/e F/f G/g H/h I/i J/j L/l M/m N/n O/o P/p Q/q R/r S/s T/t U/u V/v X/x Z/z á â ã à é ê í ó ô õ ú"),
  am: L("Ge'ez (ፊደል)", "ሀ ለ ሐ መ ሠ ረ ሰ ሸ ቀ በ ተ ቸ ኀ ነ ኘ አ ከ ኸ ወ ዐ ዘ ዠ የ ደ ጀ ገ ጠ ጨ ጰ ጸ ፀ ፈ ፐ"),
  ti: L("Ge'ez (ፊደል)", "ሀ ለ ሐ መ ረ ሰ ሸ ቀ ቐ በ ተ ቸ ነ ኘ አ ከ ኸ ወ ዐ ዘ ዠ የ ደ ጀ ገ ጠ ጨ ጰ ጸ ፈ ፐ"),
  so: L("Latin (Soomaali)", "B/b T/t J/j X/x KH/kh D/d R/r S/s SH/sh DH/dh C/c G/g F/f Q/q K/k L/l M/m N/n W/w H/h Y/y A/a E/e I/i O/o U/u"),
  fi: L("Latin (suomi)", "A/a B/b D/d E/e F/f G/g H/h I/i J/j K/k L/l M/m N/n O/o P/p R/r S/s T/t U/u V/v Y/y Ä/ä Ö/ö"),
  da: L("Latin (dansk)", "A/a B/b C/c D/d E/e F/f G/g H/h I/i J/j K/k L/l M/m N/n O/o P/p R/r S/s T/t U/u V/v Y/y Æ/æ Ø/ø Å/å"),
  aa: L("Latin (Qafaraf)", "A/a B/b C/c D/d E/e F/f G/g H/h I/i J/j K/k L/l M/m N/n O/o Q/q R/r S/s T/t U/u W/w X/x Y/y"),
  rw: L("Latin (Ikinyarwanda)", "A/a B/b C/c D/d E/e F/f G/g H/h I/i J/j K/k M/m N/n O/o P/p R/r S/s T/t U/u V/v W/w Y/y Z/z"),
  ber: L("Tifinagh (ⵜⵉⴼⵉⵏⴰⵖ)", "ⴰ ⴱ ⴳ ⴷ ⴹ ⴻ ⴼ ⴽ ⵀ ⵃ ⵄ ⵅ ⵇ ⵉ ⵊ ⵍ ⵎ ⵏ ⵓ ⵔ ⵕ ⵖ ⵙ ⵚ ⵛ ⵜ ⵟ ⵡ ⵢ ⵣ ⵥ"),
  zu: L("Latin (isiZulu)", "A/a B/b C/c D/d E/e F/f G/g H/h I/i J/j K/k L/l M/m N/n O/o P/p Q/q S/s T/t U/u V/v W/w X/x Y/y Z/z hl dl"),
  af: L("Latin (Afrikaans)", "A/a B/b C/c D/d E/e F/f G/g H/h I/i J/j K/k L/l M/m N/n O/o P/p R/r S/s T/t U/u V/v W/w Y/y Z/z ê ë é è ô û î ï ʼn"),
  tk: L("Latin (Türkmen)", "A/a B/b Ç/ç D/d E/e Ä/ä F/f G/g H/h I/i J/j Ž/ž K/k L/l M/m N/n Ň/ň O/o Ö/ö P/p R/r S/s Ş/ş T/t U/u Ü/ü W/w Y/y Ý/ý Z/z"),
  be: L("Cyrillic (Беларуская)", "А/a Б/b В/v Г/h Д/d Е/je Ё/jo Ж/ž З/z І/i Й/j К/k Л/l М/m Н/n О/o П/p Р/r С/s Т/t У/u Ў/ŭ Ф/f Х/ch Ц/c Ч/č Ш/š Ы/y Ь/’ Э/e Ю/ju Я/ja"),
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
  km: L("Khmer អក្សរខ្មែរ", "ក/ka ខ/kha គ/ko ឃ/kho ង/ngo ច/cha ឆ/chha ជ/cho ញ/nyo ដ/da ឋ/tha ឌ/do ណ/na ត/ta ថ/tha ទ/to ធ/tho ន/no ប/ba ផ/pha ព/po ភ/pho ម/mo យ/yo រ/ro ល/lo វ/vo ស/sa ហ/ha ឡ/la អ/a"),
  tg: L("Cyrillic Тоҷикӣ", "А/a Б/b В/v Г/g Ғ/gh Д/d Е/e Ё/yo Ж/zh З/z И/i Ӣ/ī Й/y К/k Қ/q Л/l М/m Н/n О/o П/p Р/r С/s Т/t У/u Ӯ/ū Ф/f Х/kh Ҳ/h Ч/ch Ҷ/j Ш/sh Э/e Ю/yu Я/ya"),
  si: L("Sinhala සිංහල", "අ/a ආ/aa ඇ/ae ඉ/i ඊ/ii උ/u ඌ/uu එ/e ඒ/ee ඔ/o ඕ/oo ක/ka ග/ga ච/cha ජ/ja ට/ta ඩ/da ණ/na ත/tha ද/dha න/na ප/pa බ/ba ම/ma ය/ya ර/ra ල/la ව/va ස/sa හ/ha ළ/la"),
  mk: L("Cyrillic Македонски", "А/a Б/b В/v Г/g Д/d Ѓ/gj Е/e Ж/zh З/z Ѕ/dz И/i Ј/j К/k Л/l Љ/lj М/m Н/n Њ/nj О/o П/p Р/r С/s Т/t Ќ/kj У/u Ф/f Х/h Ц/ts Ч/ch Џ/dj Ш/sh"),
  my: L("Burmese မြန်မာအက္ခရာ", "က/ka ခ/kha ဂ/ga ဃ/gha င/nga စ/sa ဆ/hsa ဇ/za ဈ/zha ည/nya ဋ/ta ဌ/hta ဍ/da ဎ/dha ဏ/na တ/ta ထ/hta ဒ/da ဓ/dha န/na ပ/pa ဖ/pha ဗ/ba ဘ/bha မ/ma ယ/ya ရ/ya လ/la ဝ/wa သ/tha ဟ/ha ဠ/la အ/a"),
  ky: L("Cyrillic Кыргызча", "А/a Б/b В/v Г/g Д/d Е/e Ё/yo Ж/j З/z И/i Й/y К/k Л/l М/m Н/n Ң/ng О/o Ө/ö П/p Р/r С/s Т/t У/u Ү/ü Ф/f Х/kh Ц/ts Ч/ch Ш/sh Ы/ı Э/e Ю/yu Я/ya"),
  ta: L("Tamil தமிழ்", "அ/a ஆ/aa இ/i ஈ/ii உ/u ஊ/uu எ/e ஏ/ee ஐ/ai ஒ/o ஓ/oo ஔ/au க/ka ங/nga ச/cha ஞ/nya ட/ta ண/na த/tha ந/na ப/pa ம/ma ய/ya ர/ra ல/la வ/va ழ/zha ள/la ற/ra ன/na"),
  tr: L("Latin (Türk alfabesi)", "A/a B/be C/ce Ç/çe D/de E/e F/fe G/ge Ğ/yumuşak g H/he I/ı İ/i J/je K/ke L/le M/me N/ne O/o Ö/ö P/pe R/re S/se Ş/şe T/te U/u Ü/ü V/ve Y/ye Z/ze"),
  az: L("Latin (Azərbaycan)", "A/a B/be C/ce Ç/çe D/de E/e Ə/ə F/fe G/ge Ğ/ğe H/he X/xe I/ı İ/i J/je K/ke Q/qe L/le M/me N/ne O/o Ö/ö P/pe R/re S/se Ş/şe T/te U/u Ü/ü V/ve Y/ye Z/ze"),
  pl: L("Latin (Alfabet polski)", "A/a Ą/ą B/b C/c Ć/ć D/d E/e Ę/ę F/f G/g H/h I/i J/j K/k L/l Ł/ł M/m N/n Ń/ń O/o Ó/u P/p R/r S/s Ś/ś T/t U/u W/v Y/y Z/z Ź/ź Ż/ż"),
  cs: L("Latin (Česká abeceda)", "A/a Á/á B/b C/ts Č/ch D/d Ď/ď E/e Ě/ě F/f G/g H/h Ch/ch I/i J/y K/k L/l M/m N/n Ň/ň O/o P/p R/r Ř/rzh S/s Š/sh T/t Ť/ť U/u V/v Y/y Z/z Ž/zh"),
  sk: L("Latin (Slovenská abeceda)", "A/a Á/á Ä/ä B/b C/ts Č/ch D/d Ď/ď E/e É/é F/f G/g H/h Ch/ch I/i J/y K/k L/l Ľ/ľ M/m N/n Ň/ň O/o Ô/uo P/p R/r Ŕ/ŕ S/s Š/sh T/t Ť/ť U/u V/v Y/y Z/z Ž/zh"),
  hu: L("Latin (Magyar ábécé)", "A/a Á/á B/bé C/cé Cs/csé D/dé E/e É/é F/ef G/gé Gy/gyé H/há I/i Í/í J/jé K/ká L/el Ly/ej M/em N/en Ny/eny O/o Ó/ó Ö/ö Ő/ő P/pé R/er S/es Sz/esz T/té Ty/tyé U/u Ú/ú Ü/ü Ű/ű V/vé Z/zé Zs/zsé"),
  hr: L("Latin (Hrvatska abeceda)", "A/a B/b C/ts Č/ch Ć/ć D/d Dž/dzh Đ/đ E/e F/f G/g H/h I/i J/y K/k L/l Lj/lj M/m N/n Nj/nj O/o P/p R/r S/s Š/sh T/t U/u V/v Z/z Ž/zh"),
  sl: L("Latin (Slovenska abeceda)", "A/a B/b C/ts Č/ch D/d E/e F/f G/g H/h I/i J/y K/k L/l M/m N/n O/o P/p R/r S/s Š/sh T/t U/u V/v Z/z Ž/zh"),
  sq: L("Latin (Alfabeti shqip)", "A/a B/b C/ts Ç/ch D/d Dh/dh E/e Ë/ë F/f G/g Gj/gj H/h I/i J/y K/k L/l Ll/ll M/m N/n Nj/nj O/o P/p Q/q R/r Rr/rr S/s Sh/sh T/t Th/th U/u V/v X/dz Xh/xh Y/y Z/z Zh/zh"),
  vi: L("Latin (Chữ Quốc ngữ)", "A/a Ă/ă Â/â B/bê C/cê D/dê Đ/đê E/e Ê/ê G/gê H/hát I/i K/ca L/lờ M/mờ N/nờ O/o Ô/ô Ơ/ơ P/pê Q/quy R/rờ S/sờ T/tờ U/u Ư/ư V/vê X/xờ Y/y"),
  sv: L("Latin (Svenska alfabetet)", "A/a B/be C/se D/de E/e F/ef G/ge H/hå I/i J/ji K/kå L/el M/em N/en O/o P/pe Q/ku R/är S/es T/te U/u V/ve W/dubbel-v X/eks Y/y Z/säta Å/å Ä/ä Ö/ö"),
  no: L("Latin (Norsk alfabet)", "A/a B/be C/se D/de E/e F/eff G/ge H/hå I/i J/je K/kå L/ell M/em N/enn O/o P/pe Q/ku R/ærr S/ess T/te U/u V/ve W/dobbelt-v X/eks Y/y Z/sett Æ/æ Ø/ø Å/å"),
  de: L("Latin (Deutsches Alphabet)", "A/a B/be C/tse D/de E/e F/ef G/ge H/ha I/i J/jot K/ka L/el M/em N/en O/o P/pe Q/ku R/er S/es T/te U/u V/fau W/we X/iks Y/ypsilon Z/tset Ä/ä Ö/ö Ü/ü ß/eszett"),
  es: L("Latin (Alfabeto español)", "A/a B/be C/ce D/de E/e F/efe G/ge H/hache I/i J/jota K/ka L/ele M/eme N/ene Ñ/eñe O/o P/pe Q/cu R/erre S/ese T/te U/u V/uve W/uve doble X/equis Y/ye Z/zeta"),
  afb: L("Arabic (الخليجية)", "ا/a ب/b ت/t ث/th ج/j ح/h خ/kh د/d ذ/dh ر/r ز/z س/s ش/sh ص/s ض/d ط/t ظ/z ع/' غ/gh ف/f ق/g ك/k ل/l م/m ن/n ه/h و/w ي/y"),
  apc: L("Arabic (الشامية)", "ا/a ب/b ت/t ث/th ج/j ح/h خ/kh د/d ذ/dh ر/r ز/z س/s ش/sh ص/s ض/d ط/t ظ/z ع/' غ/gh ف/f ق/q ك/k ل/l م/m ن/n ه/h و/w ي/y"),
  arz: L("Arabic (المصرية)", "ا/a ب/b ت/t ث/th ج/g ح/h خ/kh د/d ذ/dh ر/r ز/z س/s ش/sh ص/s ض/d ط/t ظ/z ع/' غ/gh ف/f ق/q ك/k ل/l م/m ن/n ه/h و/w ي/y"),
  ug: L("Uyghur (ئۇيغۇرچە)", "ئا/a ئە/e ب/b پ/p ت/t ج/j چ/ch خ/x د/d ر/r ز/z ژ/zh س/s ش/sh غ/gh ف/f ق/q ك/k گ/g ڭ/ng ل/l م/m ن/n ھ/h ئو/o ئۇ/u ئۆ/ö ئۈ/ü ۋ/w ئې/ē ئى/i ي/y"),
  prs: L("Persian (دری)", "ا/a ب/b پ/p ت/t ث/s ج/j چ/ch ح/h خ/kh د/d ذ/z ر/r ز/z ژ/zh س/s ش/sh ص/s ط/t ع/' غ/gh ف/f ق/q ک/k گ/g ل/l م/m ن/n و/w ه/h ی/y"),
  ps: L("Pashto (پښتو)", "ا/a ب/b پ/p ټ/tt ت/t ث/s ج/j ځ/dz چ/ch څ/ts ح/h خ/kh د/d ډ/dd ذ/z ر/r ړ/rr ز/z ژ/zh ږ/g س/s ش/sh ښ/x ص/s ط/t ع/' غ/gh ف/f ق/q ک/k ګ/g ل/l م/m ن/n و/w ه/h ی/y"),
  ku: L("Arabic (کوردی)", "ا/a ب/b پ/p ت/t ج/j چ/ch ح/h خ/x د/d ر/r ڕ/rr ز/z ژ/zh س/s ش/sh ع/' غ/gh ف/f ق/q ک/k گ/g ل/l ڵ/ll م/m ن/n و/w ھ/h ە/e ی/i"),
  yi: L("Hebrew (ייִדיש)", "א/a ב/b בֿ/v ג/g ד/d ה/h ו/u װ/v ז/z זש/zh ח/kh ט/t י/i ײ/ey כ/k ך/kh ל/l מ/m ם/n נ/n ס/s ע/e פ/p ף/f צ/ts ץ/q ק/k ר/r ש/sh שׂ/s ת/t"),
  sr: L("Cyrillic (Српски)", "А/a Б/b В/v Г/g Д/d Ђ/đ Е/e Ж/zh З/z И/i Ј/j К/k Л/l Љ/lj М/m Н/n Њ/nj О/o П/p Р/r С/s Т/t Ћ/ć У/u Ф/f Х/h Ц/ts Ч/ch Џ/dž Ш/sh"),
  bn: L("Bengali (বাংলা)", "অ/o আ/a ই/i ঈ/ii উ/u ঊ/uu এ/e ঐ/oi ও/o ঔ/ou ক/k খ/kh গ/g ঘ/gh ঙ/ng চ/ch ছ/chh জ/j ঝ/jh ট/t ঠ/th ড/d ঢ/dh ণ/n ত/t থ/th দ/d ধ/dh ন/n প/p ফ/ph ব/b ভ/bh ম/m য/j র/r ল/l শ/sh ষ/s স/s হ/h"),
  bo: L("Tibetan (བོད་ཡིག)", "ཀ/ka ཁ/kha ག/ga ང/nga ཅ/ca ཆ/cha ཇ/ja ཉ/nya ཏ/ta ཐ/tha ད/da ན/na པ/pa ཕ/pha བ/ba མ/ma ཙ/tsa ཚ/tsha ཛ/dza ཝ/wa ཞ/zha ཟ/za འ/a ཡ/ya ར/ra ལ/la ཤ/sha ས/sa ཧ/ha ཨ/a"),
  dz: L("Dzongkha (རྫོང་ཁ)", "ཀ/ka ཁ/kha ག/ga ང/nga ཅ/ca ཆ/cha ཇ/ja ཉ/nya ཏ/ta ཐ/tha ད/da ན/na པ/pa ཕ/pha བ/ba མ/ma ཙ/tsa ཚ/tsha ཛ/dza ཝ/wa ཞ/zha ཟ/za ཡ/ya ར/ra ལ/la ཤ/sha ས/sa ཧ/ha ཨ/a"),
  jv: L("Javanese (ꦲꦏ꧀ꦱꦫꦗꦮ)", "ꦲ/ha ꦤ/na ꦕ/ca ꦫ/ra ꦏ/ka ꦢ/da ꦠ/ta ꦱ/sa ꦮ/wa ꦭ/la ꦥ/pa ꦝ/dha ꦗ/ja ꦪ/ya ꦚ/nya ꦩ/ma ꦒ/ga ꦧ/ba ꦛ/tha ꦔ/nga"),
  yue: L("Chinese (粵語)", "我/ngo 你/nei 佢/keoi 係/hai 唔/m 嘅/ge 咗/zo 喺/hai 咁/gam 哋/dei 嘢/ye 嗰/go 呢/ni 好/hou 食/sik 飲/yam 錢/cin 街/gaai 車/ce 屋/uk"),
  nan: L("Chinese (台語)", "我/gua 你/li 伊/i 是/si 毋/m 的/e 佇/ti 遮/tsia 彼/hia 好/ho 食/tsiah 飲/lim 錢/tsinn 水/tsui 人/lang 大/tua 細/se 行/kiann 車/tshia 厝/tshu"),
  fo: L("Latin (Føroyskt)", "A/a Á/á B/b D/d Ð/ð E/e F/f G/g H/h I/i Í/í J/j K/k L/l M/m N/n O/o Ó/ó P/p R/r S/s T/t U/u Ú/ú V/v Y/y Ý/ý Æ/æ Ø/ø"),
  is: L("Latin (Íslenska)", "A/a Á/á B/b D/d Ð/ð E/e É/é F/f G/g H/h I/i Í/í J/j K/k L/l M/m N/n O/o Ó/ó P/p R/r S/s T/t U/u Ú/ú V/v X/x Y/y Ý/ý Þ/þ Æ/æ Ö/ö"),
  ga: L("Latin (Gaeilge)", "A/a Á/á B/b C/c D/d E/e É/é F/f G/g H/h I/i Í/í L/l M/m N/n O/o Ó/ó P/p R/r S/s T/t U/u Ú/ú"),
  fr: L("Latin (Français)", "A/a À/à Â/â B/b C/c Ç/ç D/d E/e É/é È/è Ê/ê Ë/ë F/f G/g H/h I/i Î/î Ï/ï J/j K/k L/l M/m N/n O/o Ô/ô P/p Q/q R/r S/s T/t U/u Ù/ù Û/û Ü/ü V/v W/w X/x Y/y Z/z"),
  pt: L("Latin (Português)", "A/a Á/á Â/â Ã/ã B/b C/c Ç/ç D/d E/e É/é Ê/ê F/f G/g H/h I/i Í/í J/j K/k L/l M/m N/n O/o Ó/ó Ô/ô Õ/õ P/p Q/q R/r S/s T/t U/u Ú/ú V/v W/w X/x Y/y Z/z"),
  it: L("Latin (Italiano)", "A/a À/à B/b C/c D/d E/e È/è É/é F/f G/g H/h I/i Ì/ì J/j K/k L/l M/m N/n O/o Ò/ò P/p Q/q R/r S/s T/t U/u Ù/ù V/v W/w X/x Y/y Z/z"),
  nl: L("Latin (Nederlands)", "A/a B/b C/c D/d E/e É/é F/f G/g H/h I/i J/j K/k L/l M/m N/n O/o P/p Q/q R/r S/s T/t U/u V/v W/w X/x Y/y IJ/ij Z/z"),
  et: L("Latin (Eesti)", "A/a B/b C/c D/d E/e F/f G/g H/h I/i J/j K/k L/l M/m N/n O/o P/p Q/q R/r S/s Š/sh Z/z Ž/zh T/t U/u V/v W/w Õ/õ Ä/ä Ö/ö Ü/ü X/x Y/y"),
  lv: L("Latin (Latviešu)", "A/a Ā/ā B/b C/c Č/č D/d E/e Ē/ē F/f G/g Ģ/ģ H/h I/i Ī/ī J/j K/k Ķ/ķ L/l Ļ/ļ M/m N/n Ņ/ņ O/o P/p R/r S/s Š/š T/t U/u Ū/ū V/v Z/z Ž/ž"),
  lt: L("Latin (Lietuvių)", "A/a Ą/ą B/b C/c Č/č D/d E/e Ę/ę Ė/ė F/f G/g H/h I/i Į/į Y/y J/j K/k L/l M/m N/n O/o P/p R/r S/s Š/š T/t U/u Ų/ų Ū/ū V/v Z/z Ž/ž"),
  eu: L("Latin (Euskara)", "A/a B/b C/c D/d E/e F/f G/g H/h I/i J/j K/k L/l Ll/ll M/m N/n Ñ/ñ O/o P/p R/r Rr/rr S/s T/t Ts/ts Tx/tx Tz/tz U/u X/x Z/z"),
  ca: L("Latin (Català)", "A/a À/à B/b C/c Ç/ç D/d E/e É/é È/è F/f G/g H/h I/i Í/í Ï/ï J/j K/k L/l L·L/l·l M/m N/n O/o Ó/ó Ò/ò P/p Q/q R/r S/s T/t U/u Ú/ú Ü/ü V/v W/w X/x Y/y Z/z"),
  mt: L("Latin (Malti)", "A/a B/b C/c Ċ/ċ D/d E/e F/f Ġ/ġ G/g Għ/għ H/h Ħ/ħ I/i Ie/ie J/j K/k L/l M/m N/n O/o P/p Q/q R/r S/s T/t U/u V/v W/w X/x Ż/ż Z/z"),
  gn: L("Latin (Avañe'ẽ)", "A/a Ã/ã Ch/ch E/e G/g G̃/g̃ H/h I/i Ĩ/ĩ J/j K/k L/l M/m Mb/mb N/n Nd/nd Ng/ng Nt/nt Ñ/ñ O/o Õ/õ P/p R/r S/s T/t U/u Ũ/ũ V/v Y/y Ỹ/ỹ '/puso"),
  ha: L("Latin (Hausa)", "A/a B/b Ɓ/ɓ C/c D/d Ɗ/ɗ E/e F/f G/g H/h I/i J/j K/k Ƙ/ƙ L/l M/m N/n O/o R/r S/s Sh/sh T/t Ts/ts U/u W/w Y/y Ƴ/ƴ Z/z '/`"),
  ig: L("Latin (Igbo)", "A/a B/b Ch/ch D/d E/e F/f G/g Gb/gb Gh/gh Gw/gw H/h I/i Ị/ị J/j K/k Kp/kp Kw/kw L/l M/m N/n Ṅ/ṅ Nw/nw Ny/ny O/o Ọ/ọ P/p R/r S/s Sh/sh T/t U/u Ụ/ụ V/v W/w Y/y Z/z"),
  sw: L("Latin (Kiswahili)", "A/a B/b C/c D/d E/e F/f G/g H/h I/i J/j K/k L/l M/m N/n O/o P/p R/r S/s T/t U/u V/v W/w Y/y Z/z"),
  id: L("Latin (Bahasa Indonesia)", "A/a B/b C/c D/d E/e É/é F/f G/g H/h I/i J/j K/k L/l M/m N/n O/o P/p Q/q R/r S/s T/t U/u V/v W/w X/x Y/y Z/z"),
  tl: L("Latin (Filipino)", "A/a B/b K/k D/d E/e G/g H/h I/i L/l M/m N/n Ng/ng O/o P/p R/r S/s T/t U/u W/w Y/y"),
  tet: L("Latin (Tétum)", "A/a B/b D/d E/e F/f G/g H/h I/i J/j K/k L/l Ll/ll M/m N/n Ñ/ñ O/o P/p R/r Rr/rr S/s T/t U/u V/v W/w X/x Z/z"),
  tpi: L("Latin (Tok Pisin)", "A/a B/b D/d E/e F/f G/g H/h I/i J/j K/k L/l M/m N/n O/o P/p R/r S/s T/t U/u V/v W/w Y/y"),
  la: L("Latin (Latina)", "A/a B/b C/c D/d E/e F/f G/g H/h I/i J/j K/k L/l M/m N/n O/o P/p Q/q R/r S/s T/t U/u V/v X/x Y/y Z/z"),
  uz: L("Latin (O'zbek)", "A/a B/b Ch/ch D/d E/e F/f G/g G'/g' H/h I/i J/j K/k L/l M/m N/n O/o O'/o' P/p Q/q R/r S/s Sh/sh T/t U/u V/v X/x Y/y Z/z"),
  ht: L("Latin (Kreyòl)", "A/a An/an B/b Ch/ch D/d E/e È/è En/en F/f G/g H/h I/i J/j K/k L/l M/m N/n O/o Ò/ò On/on Ou/ou P/p R/r S/s T/t V/v W/w Y/y Z/z"),
  jam: L("Latin (Patwa)", "A/a B/b Ch/ch D/d E/e F/f G/g H/h I/i J/j K/k L/l M/m N/n O/o P/p R/r S/s T/t U/u V/v W/w Y/y Z/z"),
  hwc: L("Latin (Hawai'i Pidgin)", "A/a B/b D/d E/e F/f G/g H/h I/i K/k L/l M/m N/n O/o P/p R/r S/s T/t U/u V/v W/w Y/y Z/z"),
  gcl: L("Latin (Kriolu)", "A/a B/b D/d E/e F/f G/g H/h I/i J/j K/k L/l M/m N/n O/o P/p R/r S/s T/t U/u V/v W/w Y/y Z/z"),
  gyn: L("Latin (Kriyòl)", "A/a B/b D/d E/e F/f G/g H/h I/i K/k L/l M/m N/n O/o P/p R/r S/s T/t U/u V/v W/w Y/y Z/z"),
  pap: L("Latin (Papiamentu)", "A/a B/b C/c D/d E/e È/è F/f G/g H/h I/i J/j K/k L/l M/m N/n Ñ/ñ O/o P/p R/r S/s T/t U/u V/v W/w Y/y Z/z"),
  en: L("Latin (English)", "A/a B/b C/c D/d E/e F/f G/g H/h I/i J/j K/k L/l M/m N/n O/o P/p Q/q R/r S/s T/t U/u V/v W/w X/x Y/y Z/z"),
};


export const getAlphabet = (code: string, native: string): Alphabet =>
  ALPHABETS[code] ?? { script: `Latin (${native})`, letters: LATIN };
