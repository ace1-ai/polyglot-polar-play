export const UI_LANGS = [
  { code: "ko", label: "한국어", flag: "🇰🇷" },
  { code: "en", label: "English", flag: "🇺🇸" },
  { code: "zh", label: "中文", flag: "🇨🇳" },
  { code: "ja", label: "日本語", flag: "🇯🇵" },
  { code: "ar", label: "العربية", flag: "🇸🇦" },
  { code: "es", label: "Español", flag: "🇪🇸" },
  { code: "de", label: "Deutsch", flag: "🇩🇪" },
  { code: "fr", label: "Français", flag: "🇫🇷" },
] as const;

export type UiLang = (typeof UI_LANGS)[number]["code"];

type Dict = Record<string, string>;

export const STRINGS: Record<UiLang, Dict> = {
  ko: {
    app: "폴라링고", tagline: "북극곰 로와 함께하는 여행 외국어 커리큘럼",
    home: "홈", ranking: "실시간 랭킹", languages: "언어", start: "학습 시작", continue: "이어서 학습",
    myLangs: "내 언어", addLang: "언어 추가", switchLang: "언어 교체", uiLang: "번역", noHearts: "하트 없음 · 무제한 도전",
    streak: "연속 학습", days: "일", xp: "XP", lessons: "레슨", progress: "진행도", complete: "완료",
    unit_greetings: "인사와 첫 만남", unit_basics: "여행 기본 예절", unit_out: "길찾기와 쇼핑", unit_survival: "위급 상황과 식사",
    check: "확인", next: "계속", correct: "정답이에요!", wrong: "다시 해봐요!", answerIs: "정답",
    qTranslate: "이 뜻을 나타내는 표현은?", qMeaning: "이 표현의 뜻은?", qListen: "들리는 표현을 고르세요", qType: "직접 입력해 보세요",
    finish: "레슨 완료!", earned: "획득", backHome: "홈으로", replay: "다시 학습",
    rank: "순위", learner: "학습자", you: "나", liveNote: "랭킹은 5초마다 실시간 갱신됩니다",
    search: "언어 검색", added: "추가됨", add: "추가", remove: "제거", selectFirst: "먼저 배울 언어를 추가하세요",
    speak: "발음 듣기", totalLangs: "개 언어", travel: "여행 회화",
  },
  en: {
    app: "Polalingo", tagline: "Travel language curriculum with Ro the polar bear",
    home: "Home", ranking: "Live ranking", languages: "Languages", start: "Start learning", continue: "Continue",
    myLangs: "My languages", addLang: "Add language", switchLang: "Switch language", uiLang: "Translate", noHearts: "No hearts · unlimited tries",
    streak: "Streak", days: "days", xp: "XP", lessons: "Lessons", progress: "Progress", complete: "Complete",
    unit_greetings: "Greetings & first hello", unit_basics: "Travel basics", unit_out: "Directions & shopping", unit_survival: "Emergency & food",
    check: "Check", next: "Continue", correct: "Correct!", wrong: "Try again!", answerIs: "Answer",
    qTranslate: "Which phrase means this?", qMeaning: "What does this phrase mean?", qListen: "Pick what you hear", qType: "Type it yourself",
    finish: "Lesson complete!", earned: "Earned", backHome: "Back home", replay: "Practice again",
    rank: "Rank", learner: "Learner", you: "You", liveNote: "Ranking refreshes live every 5 seconds",
    search: "Search a language", added: "Added", add: "Add", remove: "Remove", selectFirst: "Add a language to start",
    speak: "Play audio", totalLangs: "languages", travel: "Travel phrases",
  },
  zh: {
    app: "北极灵", tagline: "和北极熊小罗一起学旅行外语",
    home: "首页", ranking: "实时排行", languages: "语言", start: "开始学习", continue: "继续学习",
    myLangs: "我的语言", addLang: "添加语言", switchLang: "切换语言", uiLang: "翻译", noHearts: "无爱心 · 无限尝试",
    streak: "连续学习", days: "天", xp: "经验", lessons: "课程", progress: "进度", complete: "完成",
    unit_greetings: "问候与初次见面", unit_basics: "旅行基本礼貌", unit_out: "问路与购物", unit_survival: "紧急与用餐",
    check: "检查", next: "继续", correct: "答对了！", wrong: "再试一次！", answerIs: "答案",
    qTranslate: "哪个表达是这个意思？", qMeaning: "这个表达是什么意思？", qListen: "选择你听到的", qType: "请输入",
    finish: "课程完成！", earned: "获得", backHome: "回首页", replay: "再练一次",
    rank: "排名", learner: "学习者", you: "我", liveNote: "排行榜每5秒实时刷新",
    search: "搜索语言", added: "已添加", add: "添加", remove: "移除", selectFirst: "请先添加语言",
    speak: "播放发音", totalLangs: "种语言", travel: "旅行会话",
  },
  ja: {
    app: "ポラリンゴ", tagline: "シロクマのロと学ぶ旅行外国語カリキュラム",
    home: "ホーム", ranking: "リアルタイム順位", languages: "言語", start: "学習を始める", continue: "続きから",
    myLangs: "マイ言語", addLang: "言語を追加", switchLang: "言語を切替", uiLang: "翻訳", noHearts: "ハートなし・無制限",
    streak: "連続学習", days: "日", xp: "XP", lessons: "レッスン", progress: "進捗", complete: "完了",
    unit_greetings: "あいさつと出会い", unit_basics: "旅行の基本マナー", unit_out: "道案内と買い物", unit_survival: "緊急と食事",
    check: "確認", next: "つづける", correct: "正解！", wrong: "もう一度！", answerIs: "正解",
    qTranslate: "この意味の表現は？", qMeaning: "この表現の意味は？", qListen: "聞こえた表現を選ぶ", qType: "入力してみよう",
    finish: "レッスン完了！", earned: "獲得", backHome: "ホームへ", replay: "もう一度",
    rank: "順位", learner: "学習者", you: "あなた", liveNote: "順位は5秒ごとに更新されます",
    search: "言語を検索", added: "追加済み", add: "追加", remove: "削除", selectFirst: "まず言語を追加してください",
    speak: "発音を聞く", totalLangs: "言語", travel: "旅行会話",
  },
  ar: {
    app: "بولالينغو", tagline: "منهج لغات السفر مع الدب القطبي رو",
    home: "الرئيسية", ranking: "الترتيب المباشر", languages: "اللغات", start: "ابدأ التعلم", continue: "متابعة",
    myLangs: "لغاتي", addLang: "إضافة لغة", switchLang: "تبديل اللغة", uiLang: "ترجمة", noHearts: "بلا قلوب · محاولات لا نهائية",
    streak: "أيام متتالية", days: "يوم", xp: "نقاط", lessons: "دروس", progress: "التقدم", complete: "مكتمل",
    unit_greetings: "التحيات واللقاء الأول", unit_basics: "أساسيات السفر", unit_out: "الاتجاهات والتسوق", unit_survival: "الطوارئ والطعام",
    check: "تحقق", next: "متابعة", correct: "إجابة صحيحة!", wrong: "حاول مرة أخرى!", answerIs: "الإجابة",
    qTranslate: "أي عبارة تعني هذا؟", qMeaning: "ماذا تعني هذه العبارة؟", qListen: "اختر ما تسمعه", qType: "اكتبها بنفسك",
    finish: "اكتمل الدرس!", earned: "حصلت على", backHome: "الرئيسية", replay: "تدرب مجددًا",
    rank: "الترتيب", learner: "متعلم", you: "أنت", liveNote: "يتم تحديث الترتيب كل 5 ثوانٍ",
    search: "ابحث عن لغة", added: "مضافة", add: "إضافة", remove: "إزالة", selectFirst: "أضف لغة للبدء",
    speak: "استمع", totalLangs: "لغة", travel: "عبارات السفر",
  },
  es: {
    app: "Polalingo", tagline: "Curso de idiomas de viaje con Ro, el oso polar",
    home: "Inicio", ranking: "Ranking en vivo", languages: "Idiomas", start: "Empezar", continue: "Continuar",
    myLangs: "Mis idiomas", addLang: "Añadir idioma", switchLang: "Cambiar idioma", uiLang: "Traducir", noHearts: "Sin corazones · intentos ilimitados",
    streak: "Racha", days: "días", xp: "XP", lessons: "Lecciones", progress: "Progreso", complete: "Completo",
    unit_greetings: "Saludos y primer encuentro", unit_basics: "Básicos del viaje", unit_out: "Direcciones y compras", unit_survival: "Emergencia y comida",
    check: "Comprobar", next: "Continuar", correct: "¡Correcto!", wrong: "¡Inténtalo otra vez!", answerIs: "Respuesta",
    qTranslate: "¿Qué frase significa esto?", qMeaning: "¿Qué significa esta frase?", qListen: "Elige lo que oyes", qType: "Escríbelo",
    finish: "¡Lección completada!", earned: "Ganaste", backHome: "Inicio", replay: "Practicar otra vez",
    rank: "Puesto", learner: "Estudiante", you: "Tú", liveNote: "El ranking se actualiza cada 5 segundos",
    search: "Buscar idioma", added: "Añadido", add: "Añadir", remove: "Quitar", selectFirst: "Añade un idioma para empezar",
    speak: "Escuchar", totalLangs: "idiomas", travel: "Frases de viaje",
  },
  de: {
    app: "Polalingo", tagline: "Reisesprachen lernen mit Eisbär Ro",
    home: "Start", ranking: "Live-Rangliste", languages: "Sprachen", start: "Lernen starten", continue: "Weiter",
    myLangs: "Meine Sprachen", addLang: "Sprache hinzufügen", switchLang: "Sprache wechseln", uiLang: "Übersetzen", noHearts: "Keine Herzen · unbegrenzt",
    streak: "Serie", days: "Tage", xp: "XP", lessons: "Lektionen", progress: "Fortschritt", complete: "Fertig",
    unit_greetings: "Begrüßung & erstes Hallo", unit_basics: "Reise-Grundlagen", unit_out: "Wegweiser & Einkaufen", unit_survival: "Notfall & Essen",
    check: "Prüfen", next: "Weiter", correct: "Richtig!", wrong: "Versuch es nochmal!", answerIs: "Antwort",
    qTranslate: "Welcher Ausdruck bedeutet das?", qMeaning: "Was bedeutet dieser Ausdruck?", qListen: "Wähle, was du hörst", qType: "Tippe es selbst",
    finish: "Lektion abgeschlossen!", earned: "Erhalten", backHome: "Zur Startseite", replay: "Nochmal üben",
    rank: "Platz", learner: "Lernende", you: "Du", liveNote: "Rangliste aktualisiert sich alle 5 Sekunden",
    search: "Sprache suchen", added: "Hinzugefügt", add: "Hinzufügen", remove: "Entfernen", selectFirst: "Füge zuerst eine Sprache hinzu",
    speak: "Anhören", totalLangs: "Sprachen", travel: "Reisephrasen",
  },
  fr: {
    app: "Polalingo", tagline: "Cours de langues de voyage avec Ro l'ours polaire",
    home: "Accueil", ranking: "Classement en direct", languages: "Langues", start: "Commencer", continue: "Continuer",
    myLangs: "Mes langues", addLang: "Ajouter une langue", switchLang: "Changer de langue", uiLang: "Traduire", noHearts: "Sans cœurs · essais illimités",
    streak: "Série", days: "jours", xp: "XP", lessons: "Leçons", progress: "Progression", complete: "Terminé",
    unit_greetings: "Salutations et rencontres", unit_basics: "Bases du voyage", unit_out: "Itinéraire et achats", unit_survival: "Urgence et repas",
    check: "Vérifier", next: "Continuer", correct: "Correct !", wrong: "Réessaie !", answerIs: "Réponse",
    qTranslate: "Quelle expression signifie ceci ?", qMeaning: "Que signifie cette expression ?", qListen: "Choisis ce que tu entends", qType: "Écris-le",
    finish: "Leçon terminée !", earned: "Gagné", backHome: "Accueil", replay: "S'entraîner encore",
    rank: "Rang", learner: "Apprenant", you: "Toi", liveNote: "Classement mis à jour toutes les 5 secondes",
    search: "Rechercher une langue", added: "Ajoutée", add: "Ajouter", remove: "Retirer", selectFirst: "Ajoute une langue pour commencer",
    speak: "Écouter", totalLangs: "langues", travel: "Phrases de voyage",
  },
};

// Meaning of each travel phrase, per UI language
export const MEANINGS: Record<UiLang, Record<string, string>> = {
  ko: { hello: "안녕하세요", thanks: "감사합니다", yes: "네", no: "아니요", please: "부탁합니다", sorry: "실례합니다", howmuch: "얼마예요?", toilet: "화장실이 어디예요?", help: "도와주세요!", bye: "안녕히 가세요", water: "물", delicious: "맛있어요" },
  en: { hello: "Hello", thanks: "Thank you", yes: "Yes", no: "No", please: "Please", sorry: "Excuse me", howmuch: "How much is it?", toilet: "Where is the toilet?", help: "Help!", bye: "Goodbye", water: "Water", delicious: "Delicious" },
  zh: { hello: "你好", thanks: "谢谢", yes: "是", no: "不", please: "请", sorry: "对不起", howmuch: "多少钱？", toilet: "洗手间在哪里？", help: "救命！", bye: "再见", water: "水", delicious: "好吃" },
  ja: { hello: "こんにちは", thanks: "ありがとう", yes: "はい", no: "いいえ", please: "お願いします", sorry: "すみません", howmuch: "いくらですか？", toilet: "トイレはどこですか？", help: "助けて！", bye: "さようなら", water: "水", delicious: "おいしい" },
  ar: { hello: "مرحبا", thanks: "شكرا", yes: "نعم", no: "لا", please: "من فضلك", sorry: "عفوا", howmuch: "بكم هذا؟", toilet: "أين الحمام؟", help: "النجدة!", bye: "مع السلامة", water: "ماء", delicious: "لذيذ" },
  es: { hello: "Hola", thanks: "Gracias", yes: "Sí", no: "No", please: "Por favor", sorry: "Perdón", howmuch: "¿Cuánto cuesta?", toilet: "¿Dónde está el baño?", help: "¡Ayuda!", bye: "Adiós", water: "Agua", delicious: "Delicioso" },
  de: { hello: "Hallo", thanks: "Danke", yes: "Ja", no: "Nein", please: "Bitte", sorry: "Entschuldigung", howmuch: "Wie viel kostet das?", toilet: "Wo ist die Toilette?", help: "Hilfe!", bye: "Auf Wiedersehen", water: "Wasser", delicious: "Lecker" },
  fr: { hello: "Bonjour", thanks: "Merci", yes: "Oui", no: "Non", please: "S'il vous plaît", sorry: "Excusez-moi", howmuch: "C'est combien ?", toilet: "Où sont les toilettes ?", help: "Au secours !", bye: "Au revoir", water: "Eau", delicious: "Délicieux" },
};

export const RTL_UI: UiLang[] = ["ar"];

// ---- Extra strings for the new chapters and expanded curriculum ----
const EXTRA_STRINGS: Record<UiLang, Dict> = {
  ko: {
    chapters: "챕터", chHome: "홈", chSelect: "언어 선택", chLearn: "언어 학습", chRank: "실시간 랭킹",
    homeDesc: "폴라링고 소개와 나의 학습 현황", selectDesc: "40개 언어 중 배울 언어를 고르고 교체하세요",
    learnDesc: "여행 회화 단원(각 표현 10개)과 알파벳·문법을 게임처럼", rankDesc: "지금 접속한 실제 참가자들의 순위",
    go: "이동", heroCta: "지금 시작하기", online: "접속 중", nowLearning: "학습 중",
    liveEmpty: "아직 접속한 참가자가 없어요. 학습을 시작하면 순위에 올라갑니다!",
    curriculum: "커리큘럼", units: "단원", phrases: "표현",
    unit_transport: "공항과 교통", unit_stay: "숙소 체크인", unit_dining: "식당에서", unit_emergency: "병원과 경찰", unit_directions: "방향 말하기",
  },
  en: {
    chapters: "Chapters", chHome: "Home", chSelect: "Choose language", chLearn: "Learn", chRank: "Live ranking",
    homeDesc: "About Polalingo and your progress", selectDesc: "Pick or swap from 40 languages",
    learnDesc: "Units of 10 phrases, plus alphabet & grammar", rankDesc: "Ranking of real learners online now",
    go: "Open", heroCta: "Start now", online: "Online", nowLearning: "Learning",
    liveEmpty: "No learners online yet. Start a lesson to join the board!",
    curriculum: "Curriculum", units: "units", phrases: "phrases",
    unit_transport: "Airport & transport", unit_stay: "Hotel check-in", unit_dining: "At the restaurant", unit_emergency: "Doctor & police", unit_directions: "Giving directions",
  },
  zh: {
    chapters: "章节", chHome: "首页", chSelect: "选择语言", chLearn: "语言学习", chRank: "实时排行",
    homeDesc: "了解北极灵与你的学习进度", selectDesc: "在40种语言中选择或更换",
    learnDesc: "每单元10个表达，另有字母与语法", rankDesc: "当前在线真实学习者排名",
    go: "进入", heroCta: "立即开始", online: "在线", nowLearning: "学习中",
    liveEmpty: "目前还没有在线学习者。开始学习即可上榜！",
    curriculum: "课程", units: "单元", phrases: "表达",
    unit_transport: "机场与交通", unit_stay: "酒店入住", unit_dining: "在餐厅", unit_emergency: "医生与警察", unit_directions: "指路",
  },
  ja: {
    chapters: "チャプター", chHome: "ホーム", chSelect: "言語を選ぶ", chLearn: "言語学習", chRank: "リアルタイム順位",
    homeDesc: "ポラリンゴの紹介と学習状況", selectDesc: "40言語から選択・交換",
    learnDesc: "1ユニット10表現＋アルファベットと文法", rankDesc: "今オンラインの実際の学習者ランキング",
    go: "開く", heroCta: "今すぐ始める", online: "オンライン", nowLearning: "学習中",
    liveEmpty: "まだオンラインの学習者はいません。学習を始めるとランクインします！",
    curriculum: "カリキュラム", units: "ユニット", phrases: "表現",
    unit_transport: "空港と交通", unit_stay: "ホテルのチェックイン", unit_dining: "レストランで", unit_emergency: "病院と警察", unit_directions: "道案内",
  },
  ar: {
    chapters: "الفصول", chHome: "الرئيسية", chSelect: "اختر اللغة", chLearn: "التعلم", chRank: "الترتيب المباشر",
    homeDesc: "عن بولالينغو وتقدمك", selectDesc: "اختر أو بدّل من بين 40 لغة",
    learnDesc: "وحدات من 10 عبارات مع الأبجدية والقواعد", rankDesc: "ترتيب المتعلمين المتصلين الآن",
    go: "افتح", heroCta: "ابدأ الآن", online: "متصل", nowLearning: "يتعلم",
    liveEmpty: "لا يوجد متعلمون متصلون بعد. ابدأ درسًا لتظهر في القائمة!",
    curriculum: "المنهج", units: "وحدات", phrases: "عبارات",
    unit_transport: "المطار والمواصلات", unit_stay: "تسجيل الفندق", unit_dining: "في المطعم", unit_emergency: "الطبيب والشرطة", unit_directions: "الاتجاهات",
  },
  es: {
    chapters: "Capítulos", chHome: "Inicio", chSelect: "Elegir idioma", chLearn: "Aprender", chRank: "Ranking en vivo",
    homeDesc: "Sobre Polalingo y tu progreso", selectDesc: "Elige o cambia entre 40 idiomas",
    learnDesc: "Unidades de 10 frases, alfabeto y gramática", rankDesc: "Ranking de estudiantes conectados ahora",
    go: "Abrir", heroCta: "Empezar ya", online: "En línea", nowLearning: "Aprendiendo",
    liveEmpty: "Aún no hay estudiantes conectados. ¡Empieza una lección para aparecer!",
    curriculum: "Currículo", units: "unidades", phrases: "frases",
    unit_transport: "Aeropuerto y transporte", unit_stay: "Check-in del hotel", unit_dining: "En el restaurante", unit_emergency: "Médico y policía", unit_directions: "Dar direcciones",
  },
  de: {
    chapters: "Kapitel", chHome: "Start", chSelect: "Sprache wählen", chLearn: "Lernen", chRank: "Live-Rangliste",
    homeDesc: "Über Polalingo und deinen Fortschritt", selectDesc: "Aus 40 Sprachen wählen oder wechseln",
    learnDesc: "Einheiten mit 10 Ausdrücken, Alphabet & Grammatik", rankDesc: "Rangliste der gerade aktiven Lernenden",
    go: "Öffnen", heroCta: "Jetzt starten", online: "Online", nowLearning: "Lernt",
    liveEmpty: "Noch niemand online. Starte eine Lektion und komm auf die Liste!",
    curriculum: "Lehrplan", units: "Einheiten", phrases: "Ausdrücke",
    unit_transport: "Flughafen & Verkehr", unit_stay: "Hotel-Check-in", unit_dining: "Im Restaurant", unit_emergency: "Arzt & Polizei", unit_directions: "Wegbeschreibung",
  },
  fr: {
    chapters: "Chapitres", chHome: "Accueil", chSelect: "Choisir la langue", chLearn: "Apprendre", chRank: "Classement en direct",
    homeDesc: "À propos de Polalingo et ta progression", selectDesc: "Choisis ou change parmi 40 langues",
    learnDesc: "Unités de 10 expressions, alphabet et grammaire", rankDesc: "Classement des apprenants connectés",
    go: "Ouvrir", heroCta: "Commencer", online: "En ligne", nowLearning: "Apprend",
    liveEmpty: "Aucun apprenant connecté pour l'instant. Commence une leçon !",
    curriculum: "Programme", units: "unités", phrases: "expressions",
    unit_transport: "Aéroport & transports", unit_stay: "Arrivée à l'hôtel", unit_dining: "Au restaurant", unit_emergency: "Médecin & police", unit_directions: "Indiquer le chemin",
  },
};

const EXTRA_MEANINGS: Record<UiLang, Dict> = {
  ko: { airport: "공항", station: "역", ticket: "표", taxi: "택시", hotel: "호텔", wifi: "와이파이", menu: "메뉴", bill: "계산서", doctor: "의사", police: "경찰", left: "왼쪽", right: "오른쪽" },
  en: { airport: "Airport", station: "Station", ticket: "Ticket", taxi: "Taxi", hotel: "Hotel", wifi: "Wi-Fi", menu: "Menu", bill: "The bill", doctor: "Doctor", police: "Police", left: "Left", right: "Right" },
  zh: { airport: "机场", station: "车站", ticket: "车票", taxi: "出租车", hotel: "酒店", wifi: "无线网", menu: "菜单", bill: "账单", doctor: "医生", police: "警察", left: "左边", right: "右边" },
  ja: { airport: "空港", station: "駅", ticket: "切符", taxi: "タクシー", hotel: "ホテル", wifi: "ワイファイ", menu: "メニュー", bill: "お会計", doctor: "医者", police: "警察", left: "左", right: "右" },
  ar: { airport: "مطار", station: "محطة", ticket: "تذكرة", taxi: "تاكسي", hotel: "فندق", wifi: "واي فاي", menu: "قائمة الطعام", bill: "الفاتورة", doctor: "طبيب", police: "شرطة", left: "يسار", right: "يمين" },
  es: { airport: "Aeropuerto", station: "Estación", ticket: "Billete", taxi: "Taxi", hotel: "Hotel", wifi: "Wifi", menu: "Menú", bill: "La cuenta", doctor: "Médico", police: "Policía", left: "Izquierda", right: "Derecha" },
  de: { airport: "Flughafen", station: "Bahnhof", ticket: "Ticket", taxi: "Taxi", hotel: "Hotel", wifi: "WLAN", menu: "Speisekarte", bill: "Die Rechnung", doctor: "Arzt", police: "Polizei", left: "Links", right: "Rechts" },
  fr: { airport: "Aéroport", station: "Gare", ticket: "Billet", taxi: "Taxi", hotel: "Hôtel", wifi: "Wi-Fi", menu: "Menu", bill: "L'addition", doctor: "Médecin", police: "Police", left: "Gauche", right: "Droite" },
};

for (const lang of UI_LANGS) {
  Object.assign(STRINGS[lang.code], EXTRA_STRINGS[lang.code]);
  Object.assign(MEANINGS[lang.code], EXTRA_MEANINGS[lang.code]);
}

const EXTRA2_STRINGS: Record<UiLang, Dict> = {
  ko: { unit_city: "거리와 가게", unit_numbers: "숫자 1~10", alphabet: "알파벳 배우기", grammar: "문법 배우기", alphabetDesc: "글자와 소리를 하나씩 익혀요", grammarDesc: "어순과 핵심 규칙을 배워요", letters: "글자", script: "문자 체계", wordOrder: "어순", tips: "핵심 규칙", example: "예문", backLearn: "학습으로 돌아가기", readingNote: "발음 참고" },
  en: { unit_city: "Street & shops", unit_numbers: "Numbers 1-10", alphabet: "Learn the alphabet", grammar: "Learn grammar", alphabetDesc: "Letters and their sounds, one by one", grammarDesc: "Word order and key rules", letters: "Letters", script: "Writing system", wordOrder: "Word order", tips: "Key rules", example: "Example", backLearn: "Back to learning", readingNote: "Pronunciation note" },
  zh: { unit_city: "街道与商店", unit_numbers: "数字 1-10", alphabet: "学字母", grammar: "学语法", alphabetDesc: "逐个学习字母与发音", grammarDesc: "语序与核心规则", letters: "字母", script: "文字体系", wordOrder: "语序", tips: "核心规则", example: "例句", backLearn: "返回学习", readingNote: "发音提示" },
  ja: { unit_city: "街とお店", unit_numbers: "数字 1〜10", alphabet: "アルファベット学習", grammar: "文法学習", alphabetDesc: "文字と音をひとつずつ", grammarDesc: "語順と重要ルール", letters: "文字", script: "文字体系", wordOrder: "語順", tips: "重要ルール", example: "例文", backLearn: "学習に戻る", readingNote: "発音メモ" },
  ar: { unit_city: "الشارع والمتاجر", unit_numbers: "الأرقام ١-١٠", alphabet: "تعلم الأبجدية", grammar: "تعلم القواعد", alphabetDesc: "الحروف وأصواتها واحدًا تلو الآخر", grammarDesc: "ترتيب الكلمات والقواعد الأساسية", letters: "الحروف", script: "نظام الكتابة", wordOrder: "ترتيب الكلمات", tips: "قواعد أساسية", example: "مثال", backLearn: "العودة للتعلم", readingNote: "ملاحظة النطق" },
  es: { unit_city: "Calle y tiendas", unit_numbers: "Números 1-10", alphabet: "Aprender el alfabeto", grammar: "Aprender gramática", alphabetDesc: "Letras y sonidos, uno a uno", grammarDesc: "Orden de palabras y reglas clave", letters: "Letras", script: "Sistema de escritura", wordOrder: "Orden de palabras", tips: "Reglas clave", example: "Ejemplo", backLearn: "Volver a aprender", readingNote: "Nota de pronunciación" },
  de: { unit_city: "Straße & Läden", unit_numbers: "Zahlen 1-10", alphabet: "Alphabet lernen", grammar: "Grammatik lernen", alphabetDesc: "Buchstaben und Laute, einer nach dem anderen", grammarDesc: "Wortstellung und Grundregeln", letters: "Buchstaben", script: "Schriftsystem", wordOrder: "Wortstellung", tips: "Grundregeln", example: "Beispiel", backLearn: "Zurück zum Lernen", readingNote: "Aussprachehinweis" },
  fr: { unit_city: "Rue & boutiques", unit_numbers: "Nombres 1-10", alphabet: "Apprendre l'alphabet", grammar: "Apprendre la grammaire", alphabetDesc: "Les lettres et leurs sons, une à une", grammarDesc: "Ordre des mots et règles clés", letters: "Lettres", script: "Système d'écriture", wordOrder: "Ordre des mots", tips: "Règles clés", example: "Exemple", backLearn: "Retour à l'apprentissage", readingNote: "Note de prononciation" },
};

const EXTRA2_MEANINGS: Record<UiLang, Dict> = {
  ko: { coffee: "커피", bread: "빵", cheap: "싸요", expensive: "비싸요", open: "열림(영업 중)", closed: "닫힘", n1: "1 (하나)", n2: "2 (둘)", n3: "3 (셋)", n4: "4 (넷)", n5: "5 (다섯)", n6: "6 (여섯)", n7: "7 (일곱)", n8: "8 (여덟)", n9: "9 (아홉)", n10: "10 (열)" },
  en: { coffee: "Coffee", bread: "Bread", cheap: "Cheap", expensive: "Expensive", open: "Open", closed: "Closed", n1: "1 (One)", n2: "2 (Two)", n3: "3 (Three)", n4: "4 (Four)", n5: "5 (Five)", n6: "6 (Six)", n7: "7 (Seven)", n8: "8 (Eight)", n9: "9 (Nine)", n10: "10 (Ten)" },
  zh: { coffee: "咖啡", bread: "面包", cheap: "便宜", expensive: "贵", open: "营业中", closed: "关门", n1: "1 (一)", n2: "2 (二)", n3: "3 (三)", n4: "4 (四)", n5: "5 (五)", n6: "6 (六)", n7: "7 (七)", n8: "8 (八)", n9: "9 (九)", n10: "10 (十)" },
  ja: { coffee: "コーヒー", bread: "パン", cheap: "安い", expensive: "高い", open: "営業中", closed: "閉店", n1: "1 (一)", n2: "2 (二)", n3: "3 (三)", n4: "4 (四)", n5: "5 (五)", n6: "6 (六)", n7: "7 (七)", n8: "8 (八)", n9: "9 (九)", n10: "10 (十)" },
  ar: { coffee: "قهوة", bread: "خبز", cheap: "رخيص", expensive: "غالي", open: "مفتوح", closed: "مغلق", n1: "1 (واحد)", n2: "2 (اثنان)", n3: "3 (ثلاثة)", n4: "4 (أربعة)", n5: "5 (خمسة)", n6: "6 (ستة)", n7: "7 (سبعة)", n8: "8 (ثمانية)", n9: "9 (تسعة)", n10: "10 (عشرة)" },
  es: { coffee: "Café", bread: "Pan", cheap: "Barato", expensive: "Caro", open: "Abierto", closed: "Cerrado", n1: "1 (Uno)", n2: "2 (Dos)", n3: "3 (Tres)", n4: "4 (Cuatro)", n5: "5 (Cinco)", n6: "6 (Seis)", n7: "7 (Siete)", n8: "8 (Ocho)", n9: "9 (Nueve)", n10: "10 (Diez)" },
  de: { coffee: "Kaffee", bread: "Brot", cheap: "Billig", expensive: "Teuer", open: "Geöffnet", closed: "Geschlossen", n1: "1 (Eins)", n2: "2 (Zwei)", n3: "3 (Drei)", n4: "4 (Vier)", n5: "5 (Fünf)", n6: "6 (Sechs)", n7: "7 (Sieben)", n8: "8 (Acht)", n9: "9 (Neun)", n10: "10 (Zehn)" },
  fr: { coffee: "Café", bread: "Pain", cheap: "Bon marché", expensive: "Cher", open: "Ouvert", closed: "Fermé", n1: "1 (Un)", n2: "2 (Deux)", n3: "3 (Trois)", n4: "4 (Quatre)", n5: "5 (Cinq)", n6: "6 (Six)", n7: "7 (Sept)", n8: "8 (Huit)", n9: "9 (Neuf)", n10: "10 (Dix)" },
};

for (const lang of UI_LANGS) {
  Object.assign(STRINGS[lang.code], EXTRA2_STRINGS[lang.code]);
  Object.assign(MEANINGS[lang.code], EXTRA2_MEANINGS[lang.code]);
}
