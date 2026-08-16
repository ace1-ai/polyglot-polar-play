export type Phrase = { key: string; text: string; roman?: string };

export const PHRASE_KEYS = [
  "hello", "thanks", "yes", "no", "please", "sorry",
  "howmuch", "toilet", "help", "bye", "water", "delicious",
  "airport", "station", "ticket", "taxi", "hotel", "wifi",
  "menu", "bill", "doctor", "police", "left", "right",
] as const;

export type PhraseKey = (typeof PHRASE_KEYS)[number];

export type Language = {
  code: string;
  flag: string;
  native: string;
  names: Record<string, string>; // ui lang -> display name
  speech?: string;
  rtl?: boolean;
  phrases: Phrase[];
};

const RAW: Record<string, string[]> = {
  ar: ["مرحبا|marhaban","شكرا|shukran","نعم|na'am","لا|laa","من فضلك|min fadlik","عفوا|afwan","بكم هذا؟|bikam hadha?","أين الحمام؟|ayna al-hammam?","النجدة!|an-najda!","مع السلامة|ma'a as-salama","ماء|maa'","لذيذ|ladheedh"],
  en: ["Hello","Thank you","Yes","No","Please","Excuse me","How much is it?","Where is the toilet?","Help!","Goodbye","Water","Delicious"],
  es: ["Hola","Gracias","Sí","No","Por favor","Perdón","¿Cuánto cuesta?","¿Dónde está el baño?","¡Ayuda!","Adiós","Agua","Delicioso"],
  fr: ["Bonjour","Merci","Oui","Non","S'il vous plaît","Excusez-moi","C'est combien ?","Où sont les toilettes ?","Au secours !","Au revoir","Eau","Délicieux"],
  de: ["Hallo","Danke","Ja","Nein","Bitte","Entschuldigung","Wie viel kostet das?","Wo ist die Toilette?","Hilfe!","Auf Wiedersehen","Wasser","Lecker"],
  zh: ["你好|nǐ hǎo","谢谢|xièxie","是|shì","不|bù","请|qǐng","对不起|duìbuqǐ","多少钱？|duōshao qián?","洗手间在哪里？|xǐshǒujiān zài nǎlǐ?","救命！|jiùmìng!","再见|zàijiàn","水|shuǐ","好吃|hǎochī"],
  ru: ["Привет|privet","Спасибо|spasibo","Да|da","Нет|net","Пожалуйста|pozhaluysta","Извините|izvinite","Сколько стоит?|skolko stoit?","Где туалет?|gde tualet?","Помогите!|pomogite!","До свидания|do svidaniya","Вода|voda","Вкусно|vkusno"],
  ja: ["こんにちは|konnichiwa","ありがとう|arigatou","はい|hai","いいえ|iie","お願いします|onegaishimasu","すみません|sumimasen","いくらですか？|ikura desu ka?","トイレはどこですか？|toire wa doko desu ka?","助けて！|tasukete!","さようなら|sayounara","水|mizu","おいしい|oishii"],
  ko: ["안녕하세요|annyeonghaseyo","감사합니다|gamsahamnida","네|ne","아니요|aniyo","주세요|juseyo","실례합니다|sillyehamnida","얼마예요?|eolmayeyo?","화장실이 어디예요?|hwajangsiri eodiyeyo?","도와주세요!|dowajuseyo!","안녕히 가세요|annyeonghi gaseyo","물|mul","맛있어요|masisseoyo"],
  hi: ["नमस्ते|namaste","धन्यवाद|dhanyavaad","हाँ|haan","नहीं|nahin","कृपया|kripya","माफ़ कीजिए|maaf kijiye","यह कितने का है?|yeh kitne ka hai?","शौचालय कहाँ है?|shauchalay kahan hai?","मदद!|madad!","अलविदा|alvida","पानी|paani","स्वादिष्ट|swadisht"],
  pt: ["Olá","Obrigado","Sim","Não","Por favor","Desculpe","Quanto custa?","Onde fica o banheiro?","Socorro!","Adeus","Água","Delicioso"],
  nl: ["Hallo","Dank je","Ja","Nee","Alsjeblieft","Sorry","Hoeveel kost het?","Waar is het toilet?","Help!","Tot ziens","Water","Lekker"],
  it: ["Ciao","Grazie","Sì","No","Per favore","Scusi","Quanto costa?","Dov'è il bagno?","Aiuto!","Arrivederci","Acqua","Delizioso"],
  no: ["Hei","Takk","Ja","Nei","Vær så snill","Unnskyld","Hvor mye koster det?","Hvor er toalettet?","Hjelp!","Ha det","Vann","Deilig"],
  tr: ["Merhaba","Teşekkürler","Evet","Hayır","Lütfen","Affedersiniz","Bu ne kadar?","Tuvalet nerede?","İmdat!","Hoşça kal","Su","Lezzetli"],
  fa: ["سلام|salaam","ممنون|mamnoon","بله|bale","نه|na","لطفا|lotfan","ببخشید|bebakhshid","چند است؟|chand ast?","دستشویی کجاست؟|dastshuyi kojast?","کمک!|komak!","خداحافظ|khodahafez","آب|aab","خوشمزه|khoshmaze"],
  sw: ["Jambo","Asante","Ndiyo","Hapana","Tafadhali","Samahani","Ni bei gani?","Choo kiko wapi?","Msaada!","Kwaheri","Maji","Tamu"],
  pl: ["Cześć","Dziękuję","Tak","Nie","Proszę","Przepraszam","Ile to kosztuje?","Gdzie jest toaleta?","Pomocy!","Do widzenia","Woda","Pyszne"],
  hu: ["Szia","Köszönöm","Igen","Nem","Kérem","Elnézést","Mennyibe kerül?","Hol van a mosdó?","Segítség!","Viszlát","Víz","Finom"],
  hr: ["Bok","Hvala","Da","Ne","Molim","Oprostite","Koliko košta?","Gdje je WC?","Upomoć!","Doviđenja","Voda","Ukusno"],
  uz: ["Salom","Rahmat","Ha","Yo'q","Iltimos","Kechirasiz","Bu qancha turadi?","Hojatxona qayerda?","Yordam bering!","Xayr","Suv","Mazali"],
  cs: ["Ahoj","Děkuji","Ano","Ne","Prosím","Promiňte","Kolik to stojí?","Kde je záchod?","Pomoc!","Na shledanou","Voda","Chutné"],
  uk: ["Привіт|pryvit","Дякую|diakuiu","Так|tak","Ні|ni","Будь ласка|bud laska","Вибачте|vybachte","Скільки коштує?|skilky koshtuie?","Де туалет?|de tualet?","Допоможіть!|dopomozhit!","До побачення|do pobachennia","Вода|voda","Смачно|smachno"],
  el: ["Γειά σου|geia sou","Ευχαριστώ|efharisto","Ναι|ne","Όχι|ohi","Παρακαλώ|parakalo","Συγγνώμη|signomi","Πόσο κάνει;|poso kani?","Πού είναι η τουαλέτα;|pou ine i toualeta?","Βοήθεια!|voithia!","Αντίο|adio","Νερό|nero","Νόστιμο|nostimo"],
  mn: ["Сайн байна уу|sain baina uu","Баярлалаа|bayarlalaa","Тийм|tiim","Үгүй|ugui","Гуйя|guiya","Уучлаарай|uuchlaarai","Хэд вэ?|khed ve?","Ариун цэврийн өрөө хаана байна?|ariun tsevriin oroo khaana baina?","Туслаарай!|tuslaarai!","Баяртай|bayartai","Ус|us","Амттай|amttai"],
  bg: ["Здравей|zdravey","Благодаря|blagodarya","Да|da","Не|ne","Моля|molya","Извинете|izvinete","Колко струва?|kolko struva?","Къде е тоалетната?|kade e toaletnata?","Помощ!|pomosht!","Довиждане|dovizhdane","Вода|voda","Вкусно|vkusno"],
  sk: ["Ahoj","Ďakujem","Áno","Nie","Prosím","Prepáčte","Koľko to stojí?","Kde je toaleta?","Pomoc!","Dovidenia","Voda","Chutné"],
  vi: ["Xin chào","Cảm ơn","Vâng","Không","Làm ơn","Xin lỗi","Bao nhiêu tiền?","Nhà vệ sinh ở đâu?","Cứu với!","Tạm biệt","Nước","Ngon"],
  th: ["สวัสดี|sawatdee","ขอบคุณ|khop khun","ใช่|chai","ไม่|mai","กรุณา|karuna","ขอโทษ|kho thot","ราคาเท่าไหร่|rakha thaorai?","ห้องน้ำอยู่ที่ไหน|hongnam yu thinai?","ช่วยด้วย|chuai duai!","ลาก่อน|la kon","น้ำ|nam","อร่อย|aroi"],
  lo: ["ສະບາຍດີ|sabaidee","ຂອບໃຈ|khop chai","ແມ່ນ|maen","ບໍ່|bo","ກະລຸນາ|kaluna","ຂໍໂທດ|kho thot","ລາຄາເທົ່າໃດ|lakha thaodai?","ຫ້ອງນ້ຳຢູ່ໃສ|hongnam yu sai?","ຊ່ວຍດ້ວຍ|suay duay!","ລາກ່ອນ|la kon","ນ້ຳ|nam","ແຊບ|saep"],
  ur: ["السلام علیکم|assalamu alaikum","شکریہ|shukriya","جی ہاں|ji haan","نہیں|nahin","براہ کرم|barah karam","معاف کیجیے|maaf kijiye","یہ کتنے کا ہے؟|yeh kitne ka hai?","باتھ روم کہاں ہے؟|bathroom kahan hai?","مدد!|madad!","خدا حافظ|khuda hafiz","پانی|paani","مزیدار|mazedaar"],
  sq: ["Përshëndetje","Faleminderit","Po","Jo","Ju lutem","Më falni","Sa kushton?","Ku është banja?","Ndihmë!","Mirupafshim","Ujë","I shijshëm"],
  hy: ["Բարև|barev","Շնորհակալություն|shnorhakalutyun","Այո|ayo","Ոչ|voch","Խնդրում եմ|khndrum em","Ներողություն|neroghutyun","Ի՞նչ արժե|inch arzhe?","Զուգարանը որտե՞ղ է|zugarany vortegh e?","Օգնությու՛ն|ognutyun!","Ցտեսություն|tstesutyun","Ջուր|jur","Համեղ|hamegh"],
  ka: ["გამარჯობა|gamarjoba","მადლობა|madloba","კი|ki","არა|ara","გთხოვთ|gtkhovt","უკაცრავად|ukatsravad","რა ღირს?|ra ghirs?","სად არის ტუალეტი?|sad aris tualeti?","დახმარება!|dakhmareba!","ნახვამდის|nakhvamdis","წყალი|tsqali","გემრიელი|gemrieli"],
  ha: ["Sannu","Na gode","Eh","A'a","Don Allah","Yi hakuri","Nawa ne?","Ina bandaki?","Taimako!","Sai anjima","Ruwa","Mai dadi"],
  sv: ["Hej","Tack","Ja","Nej","Snälla","Ursäkta","Hur mycket kostar det?","Var är toaletten?","Hjälp!","Hej då","Vatten","Gott"],
  tet: ["Bondia","Obrigadu","Sin","Lae","Favór ida","Deskulpa","Folin hira?","Sintina iha ne'ebé?","Tulun!","Adeus","Bee","Midar"],
  az: ["Salam","Təşəkkür edirəm","Bəli","Xeyr","Zəhmət olmasa","Bağışlayın","Bu neçəyədir?","Tualet haradadır?","Kömək edin!","Sağ olun","Su","Dadlı"],
  id: ["Halo","Terima kasih","Ya","Tidak","Tolong","Maaf","Berapa harganya?","Di mana toilet?","Tolong!","Sampai jumpa","Air","Enak"],
  tl: ["Kumusta","Salamat","Oo","Hindi","Pakiusap","Paumanhin","Magkano ito?","Nasaan ang banyo?","Saklolo!","Paalam","Tubig","Masarap"],
};

type Meta = { flag: string; native: string; ko: string; en: string; zh: string; ja: string; speech?: string; rtl?: boolean };

const META: Record<string, Meta> = {
  ar: { flag: "🇸🇦", native: "العربية", ko: "아랍어", en: "Arabic", zh: "阿拉伯语", ja: "アラビア語", speech: "ar-SA", rtl: true },
  en: { flag: "🇺🇸", native: "English", ko: "영어", en: "English", zh: "英语", ja: "英語", speech: "en-US" },
  es: { flag: "🇪🇸", native: "Español", ko: "스페인어", en: "Spanish", zh: "西班牙语", ja: "スペイン語", speech: "es-ES" },
  fr: { flag: "🇫🇷", native: "Français", ko: "프랑스어", en: "French", zh: "法语", ja: "フランス語", speech: "fr-FR" },
  de: { flag: "🇩🇪", native: "Deutsch", ko: "독일어", en: "German", zh: "德语", ja: "ドイツ語", speech: "de-DE" },
  zh: { flag: "🇨🇳", native: "中文", ko: "중국어", en: "Chinese", zh: "中文", ja: "中国語", speech: "zh-CN" },
  ru: { flag: "🇷🇺", native: "Русский", ko: "러시아어", en: "Russian", zh: "俄语", ja: "ロシア語", speech: "ru-RU" },
  ja: { flag: "🇯🇵", native: "日本語", ko: "일본어", en: "Japanese", zh: "日语", ja: "日本語", speech: "ja-JP" },
  ko: { flag: "🇰🇷", native: "한국어", ko: "한국어", en: "Korean", zh: "韩语", ja: "韓国語", speech: "ko-KR" },
  hi: { flag: "🇮🇳", native: "हिन्दी", ko: "힌디어", en: "Hindi", zh: "印地语", ja: "ヒンディー語", speech: "hi-IN" },
  pt: { flag: "🇵🇹", native: "Português", ko: "포르투갈어", en: "Portuguese", zh: "葡萄牙语", ja: "ポルトガル語", speech: "pt-PT" },
  nl: { flag: "🇳🇱", native: "Nederlands", ko: "네덜란드어", en: "Dutch", zh: "荷兰语", ja: "オランダ語", speech: "nl-NL" },
  it: { flag: "🇮🇹", native: "Italiano", ko: "이탈리아어", en: "Italian", zh: "意大利语", ja: "イタリア語", speech: "it-IT" },
  no: { flag: "🇳🇴", native: "Norsk", ko: "노르웨이어", en: "Norwegian", zh: "挪威语", ja: "ノルウェー語", speech: "nb-NO" },
  tr: { flag: "🇹🇷", native: "Türkçe", ko: "튀르키예어", en: "Turkish", zh: "土耳其语", ja: "トルコ語", speech: "tr-TR" },
  fa: { flag: "🇮🇷", native: "فارسی", ko: "이란어(페르시아어)", en: "Persian", zh: "波斯语", ja: "ペルシア語", speech: "fa-IR", rtl: true },
  sw: { flag: "🇹🇿", native: "Kiswahili", ko: "스와힐리어", en: "Swahili", zh: "斯瓦希里语", ja: "スワヒリ語", speech: "sw-KE" },
  pl: { flag: "🇵🇱", native: "Polski", ko: "폴란드어", en: "Polish", zh: "波兰语", ja: "ポーランド語", speech: "pl-PL" },
  hu: { flag: "🇭🇺", native: "Magyar", ko: "헝가리어", en: "Hungarian", zh: "匈牙利语", ja: "ハンガリー語", speech: "hu-HU" },
  hr: { flag: "🇭🇷", native: "Hrvatski", ko: "크로아티아어", en: "Croatian", zh: "克罗地亚语", ja: "クロアチア語", speech: "hr-HR" },
  uz: { flag: "🇺🇿", native: "O'zbekcha", ko: "우즈베크어", en: "Uzbek", zh: "乌兹别克语", ja: "ウズベク語" },
  cs: { flag: "🇨🇿", native: "Čeština", ko: "체코어", en: "Czech", zh: "捷克语", ja: "チェコ語", speech: "cs-CZ" },
  uk: { flag: "🇺🇦", native: "Українська", ko: "우크라이나어", en: "Ukrainian", zh: "乌克兰语", ja: "ウクライナ語", speech: "uk-UA" },
  el: { flag: "🇬🇷", native: "Ελληνικά", ko: "그리스어", en: "Greek", zh: "希腊语", ja: "ギリシャ語", speech: "el-GR" },
  mn: { flag: "🇲🇳", native: "Монгол", ko: "몽골어", en: "Mongolian", zh: "蒙古语", ja: "モンゴル語" },
  bg: { flag: "🇧🇬", native: "Български", ko: "불가리아어", en: "Bulgarian", zh: "保加利亚语", ja: "ブルガリア語", speech: "bg-BG" },
  sk: { flag: "🇸🇰", native: "Slovenčina", ko: "슬로바키아어", en: "Slovak", zh: "斯洛伐克语", ja: "スロバキア語", speech: "sk-SK" },
  vi: { flag: "🇻🇳", native: "Tiếng Việt", ko: "베트남어", en: "Vietnamese", zh: "越南语", ja: "ベトナム語", speech: "vi-VN" },
  th: { flag: "🇹🇭", native: "ไทย", ko: "태국어", en: "Thai", zh: "泰语", ja: "タイ語", speech: "th-TH" },
  lo: { flag: "🇱🇦", native: "ລາວ", ko: "라오스어", en: "Lao", zh: "老挝语", ja: "ラオス語" },
  ur: { flag: "🇵🇰", native: "اردو", ko: "우르두어", en: "Urdu", zh: "乌尔都语", ja: "ウルドゥー語", speech: "ur-PK", rtl: true },
  sq: { flag: "🇦🇱", native: "Shqip", ko: "알바니아어", en: "Albanian", zh: "阿尔巴尼亚语", ja: "アルバニア語" },
  hy: { flag: "🇦🇲", native: "Հայերեն", ko: "아르메니아어", en: "Armenian", zh: "亚美尼亚语", ja: "アルメニア語" },
  ka: { flag: "🇬🇪", native: "ქართული", ko: "조지아어", en: "Georgian", zh: "格鲁吉亚语", ja: "ジョージア語" },
  ha: { flag: "🇳🇬", native: "Hausa", ko: "하우사어", en: "Hausa", zh: "豪萨语", ja: "ハウサ語" },
  sv: { flag: "🇸🇪", native: "Svenska", ko: "스웨덴어", en: "Swedish", zh: "瑞典语", ja: "スウェーデン語", speech: "sv-SE" },
  tet: { flag: "🇹🇱", native: "Tetun", ko: "태툼어", en: "Tetum", zh: "德顿语", ja: "テトゥン語" },
  az: { flag: "🇦🇿", native: "Azərbaycan", ko: "아제르바이잔어", en: "Azerbaijani", zh: "阿塞拜疆语", ja: "アゼルバイジャン語" },
  id: { flag: "🇮🇩", native: "Bahasa Indonesia", ko: "인도네시아어", en: "Indonesian", zh: "印尼语", ja: "インドネシア語", speech: "id-ID" },
  tl: { flag: "🇵🇭", native: "Filipino", ko: "필리핀어", en: "Filipino", zh: "菲律宾语", ja: "フィリピン語" },
};

export const LANGUAGES: Language[] = Object.keys(META).map((code) => {
  const m = META[code]!;
  return {
    code,
    flag: m.flag,
    native: m.native,
    ...(m.speech ? { speech: m.speech } : {}),
    ...(m.rtl ? { rtl: m.rtl } : {}),
    names: { ko: m.ko, en: m.en, zh: m.zh, ja: m.ja, es: m.en, de: m.en, fr: m.en, ar: m.en },
    phrases: RAW[code]!.map((raw, i) => {
      const [text, roman] = raw.split("|");
      return { key: PHRASE_KEYS[i]!, text: text!, ...(roman ? { roman } : {}) };
    }),
  };
});

export const getLanguage = (code: string) => LANGUAGES.find((l) => l.code === code);

export const langName = (l: Language, ui: string) => l.names[ui] ?? l.names["en"] ?? l.native;

export type Unit = { id: string; icon: string; phraseIdx: number[] };

export const UNITS: Unit[] = [
  { id: "unit_greetings", icon: "👋", phraseIdx: [0, 1, 9] },
  { id: "unit_basics", icon: "🧊", phraseIdx: [2, 3, 4, 5] },
  { id: "unit_out", icon: "🧭", phraseIdx: [6, 7] },
  { id: "unit_survival", icon: "🆘", phraseIdx: [8, 10, 11] },
];
