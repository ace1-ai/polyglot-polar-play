// Localized scaffolding for complete built-in grammar lessons.
// The target-language examples come from each language's built-in phrase bank.
type Copy = {
  goal: string; levelGoal: string; form: string; use: string; connection: string;
  accuracy: string; register: string; guided: string; independent: string; review: string;
  levelAims: string[]; features: string[]; qTopic: string; qAim: string; qFeature: string;
};

const C: Record<string, Copy> = {
  ko: {
    goal: "학습 목표", levelGoal: "{lv} 수준의 핵심", form: "형태와 규칙", use: "실제 사용 상황", connection: "문장 연결하기",
    accuracy: "정확성 확인", register: "뉘앙스와 표현", guided: "예문으로 연습", independent: "직접 바꿔 말하기", review: "마무리 복습",
    levelAims: ["짧고 기본적인 형태를 알아보고 그대로 활용합니다.", "일상생활의 기본 형태를 바꾸어 사용합니다.", "경험과 생각을 연결해 비교적 길게 표현합니다.", "비슷한 표현의 뉘앙스와 격식을 비교해 선택합니다.", "복잡한 문장에서 정확성과 문체를 함께 조절합니다.", "함축·문학적 효과·지역 변이까지 미세하게 구분합니다."],
    features: ["명사의 문법적 성과 일치", "격과 형태 변화", "관사와 특정성", "높임과 격식"],
    qTopic: "이번 레슨의 문법 주제는 무엇인가요?", qAim: "{lv}에서 '{t}'를 배우는 올바른 목표는 무엇인가요?", qFeature: "{name}에서 '{t}'를 연습할 때 함께 확인할 요소는 무엇인가요?",
  },
  en: {
    goal: "Learning goal", levelGoal: "{lv} focus", form: "Form and rule", use: "When to use it", connection: "Connecting sentences",
    accuracy: "Accuracy check", register: "Nuance and expression", guided: "Guided example", independent: "Make it your own", review: "Final review",
    levelAims: ["Recognize short, basic forms and use them in simple exchanges.", "Adapt common forms for everyday routines and simple past or future meanings.", "Connect experiences and opinions in longer, more complex sentences.", "Compare near-equivalent forms and choose the right nuance and register.", "Control accuracy and style in complex professional or academic language.", "Distinguish subtle implication, literary effects and regional variation."],
    features: ["grammatical gender and agreement", "case and word-form changes", "articles and definiteness", "politeness and formality"],
    qTopic: "What is this lesson's grammar topic?", qAim: "What is the correct {lv} goal when learning '{t}'?", qFeature: "Which feature should you also check when practising '{t}' in {name}?",
  },
  zh: {
    goal: "学习目标", levelGoal: "{lv} 级别重点", form: "形式与规则", use: "实际使用场景", connection: "连接句子",
    accuracy: "准确性检查", register: "语气与表达", guided: "例句练习", independent: "自己替换表达", review: "总结复习",
    levelAims: ["识别简短的基础形式，并用于简单交流。", "变换日常常见形式，表达简单的过去或将来。", "连接经历与观点，组成较复杂的句子。", "比较近义形式，选择合适的语气和语体。", "在复杂的专业或学术语言中兼顾准确性和文体。", "细致区分言外之意、文学效果和地区变体。"],
    features: ["语法性别与一致关系", "格与词形变化", "冠词与特指", "礼貌与正式程度"],
    qTopic: "本课的语法主题是什么？", qAim: "在 {lv} 学习“{t}”的正确目标是什么？", qFeature: "用{name}练习“{t}”时还应检查什么？",
  },
  ja: {
    goal: "学習目標", levelGoal: "{lv}のポイント", form: "形と規則", use: "使う場面", connection: "文をつなぐ",
    accuracy: "正確さの確認", register: "ニュアンスと表現", guided: "例文で練習", independent: "自分の文に変える", review: "仕上げの復習",
    levelAims: ["短い基本形を理解し、簡単なやり取りで使います。", "日常の基本形を変え、簡単な過去や未来を表します。", "経験や意見をつなぎ、複雑な文で表現します。", "似た形式を比べ、意味合いと文体に合うものを選びます。", "専門的・学術的な複文で正確さと文体を調整します。", "含意、文学的効果、地域差まで細かく区別します。"],
    features: ["文法上の性と一致", "格と語形変化", "冠詞と特定性", "敬語と形式性"],
    qTopic: "このレッスンの文法テーマは何ですか？", qAim: "{lv}で「{t}」を学ぶ正しい目標はどれですか？", qFeature: "{name}で「{t}」を練習するとき、一緒に確認する要素はどれですか？",
  },
  es: {
    goal: "Objetivo de aprendizaje", levelGoal: "Enfoque de {lv}", form: "Forma y regla", use: "Cuándo usarlo", connection: "Conectar frases",
    accuracy: "Revisión de precisión", register: "Matiz y expresión", guided: "Ejemplo guiado", independent: "Crea tu propia frase", review: "Repaso final",
    levelAims: ["Reconoce formas básicas y cortas y úsalas en intercambios sencillos.", "Adapta formas comunes para rutinas y significados sencillos de pasado o futuro.", "Conecta experiencias y opiniones en frases más largas y complejas.", "Compara formas casi equivalentes y elige el matiz y registro adecuados.", "Controla precisión y estilo en lenguaje profesional o académico complejo.", "Distingue implicaciones sutiles, efectos literarios y variación regional."],
    features: ["género gramatical y concordancia", "casos y cambios de forma", "artículos y determinación", "cortesía y formalidad"],
    qTopic: "¿Cuál es el tema gramatical de esta lección?", qAim: "¿Cuál es el objetivo correcto de {lv} al aprender «{t}»?", qFeature: "¿Qué rasgo debes revisar al practicar «{t}» en {name}?",
  },
  de: {
    goal: "Lernziel", levelGoal: "Schwerpunkt {lv}", form: "Form und Regel", use: "Anwendung im Alltag", connection: "Sätze verbinden",
    accuracy: "Genauigkeit prüfen", register: "Nuance und Ausdruck", guided: "Geleitetes Beispiel", independent: "Selbst umformulieren", review: "Abschlusswiederholung",
    levelAims: ["Erkenne kurze Grundformen und verwende sie in einfachen Gesprächen.", "Passe häufige Formen für Routinen und einfache Vergangenheit oder Zukunft an.", "Verbinde Erfahrungen und Meinungen in längeren, komplexeren Sätzen.", "Vergleiche ähnliche Formen und wähle die passende Nuance und Register.", "Steuere Genauigkeit und Stil in komplexer Fach- und Wissenschaftssprache.", "Unterscheide feine Implikaturen, literarische Wirkungen und regionale Varianten."],
    features: ["grammatisches Geschlecht und Kongruenz", "Kasus und Formveränderungen", "Artikel und Bestimmtheit", "Höflichkeit und Formalität"],
    qTopic: "Was ist das Grammatikthema dieser Lektion?", qAim: "Was ist das richtige {lv}-Ziel beim Lernen von „{t}“?", qFeature: "Welches Merkmal prüfst du beim Üben von „{t}“ in {name} ebenfalls?",
  },
  fr: {
    goal: "Objectif d'apprentissage", levelGoal: "Priorité {lv}", form: "Forme et règle", use: "Quand l'utiliser", connection: "Relier les phrases",
    accuracy: "Vérification de précision", register: "Nuance et expression", guided: "Exemple guidé", independent: "Formule à ta façon", review: "Révision finale",
    levelAims: ["Reconnais des formes courtes et simples et utilise-les dans des échanges faciles.", "Adapte des formes courantes aux routines et au passé ou futur simple.", "Relie expériences et opinions dans des phrases plus longues et complexes.", "Compare des formes proches et choisis la nuance et le registre adaptés.", "Maîtrise précision et style dans un discours professionnel ou académique complexe.", "Distingue implicites subtils, effets littéraires et variations régionales."],
    features: ["genre grammatical et accord", "cas et modifications de forme", "articles et caractère défini", "politesse et formalité"],
    qTopic: "Quel est le sujet de grammaire de cette leçon ?", qAim: "Quel est le bon objectif {lv} pour apprendre « {t} » ?", qFeature: "Quel trait faut-il aussi vérifier en pratiquant « {t} » en {name} ?",
  },
  ru: {
    goal: "Цель обучения", levelGoal: "Задача уровня {lv}", form: "Форма и правило", use: "Когда использовать", connection: "Связь предложений",
    accuracy: "Проверка точности", register: "Нюанс и выражение", guided: "Разбор примера", independent: "Составь свой вариант", review: "Итоговое повторение",
    levelAims: ["Узнавайте короткие базовые формы и используйте их в простом общении.", "Изменяйте частотные формы для бытовых тем и простого прошлого или будущего.", "Связывайте опыт и мнения в более длинных и сложных предложениях.", "Сравнивайте близкие формы и выбирайте подходящий оттенок и регистр.", "Контролируйте точность и стиль в сложной профессиональной и научной речи.", "Различайте тонкие импликатуры, литературные эффекты и региональные варианты."],
    features: ["грамматический род и согласование", "падежи и изменение формы", "артикли и определённость", "вежливость и официальность"],
    qTopic: "Какова грамматическая тема урока?", qAim: "Какова правильная цель уровня {lv} при изучении темы «{t}»?", qFeature: "Что ещё нужно проверять, тренируя «{t}» в языке «{name}»?",
  },
  ar: {
    goal: "هدف التعلّم", levelGoal: "تركيز المستوى {lv}", form: "الصيغة والقاعدة", use: "متى نستخدمها", connection: "ربط الجمل",
    accuracy: "مراجعة الدقة", register: "الدلالة والتعبير", guided: "مثال موجّه", independent: "كوّن تعبيرك الخاص", review: "المراجعة الختامية",
    levelAims: ["تعرّف على الصيغ الأساسية القصيرة واستخدمها في حوارات بسيطة.", "عدّل الصيغ الشائعة للروتين اليومي ومعاني الماضي أو المستقبل البسيطة.", "اربط الخبرات والآراء في جمل أطول وأكثر تركيبًا.", "قارن بين الصيغ المتقاربة واختر الدلالة والأسلوب المناسبين.", "اضبط الدقة والأسلوب في اللغة المهنية أو الأكاديمية المركبة.", "ميّز المعاني الضمنية والتأثيرات الأدبية والاختلافات الإقليمية الدقيقة."],
    features: ["الجنس النحوي والمطابقة", "الحالات وتغيّر الصيغة", "أدوات التعريف والتنكير", "التهذيب والرسمية"],
    qTopic: "ما موضوع القواعد في هذا الدرس؟", qAim: "ما الهدف الصحيح للمستوى {lv} عند تعلّم «{t}»؟", qFeature: "ما العنصر الذي يجب مراجعته أيضًا عند التدرّب على «{t}» في {name}؟",
  },
  id: {
    goal: "Tujuan belajar", levelGoal: "Fokus {lv}", form: "Bentuk dan aturan", use: "Kapan menggunakannya", connection: "Menghubungkan kalimat",
    accuracy: "Pemeriksaan ketepatan", register: "Nuansa dan ungkapan", guided: "Contoh terbimbing", independent: "Buat versimu sendiri", review: "Ulasan akhir",
    levelAims: ["Kenali bentuk dasar yang pendek dan gunakan dalam percakapan sederhana.", "Ubah bentuk umum untuk rutinitas serta makna lampau atau depan yang sederhana.", "Hubungkan pengalaman dan pendapat dalam kalimat yang lebih panjang dan kompleks.", "Bandingkan bentuk yang hampir sama lalu pilih nuansa dan ragam yang tepat.", "Kendalikan ketepatan dan gaya dalam bahasa profesional atau akademik yang kompleks.", "Bedakan implikatur halus, efek sastra, dan variasi daerah."],
    features: ["gender gramatikal dan kesesuaian", "kasus dan perubahan bentuk kata", "artikel dan ketentuan", "kesopanan dan formalitas"],
    qTopic: "Apa topik tata bahasa pelajaran ini?", qAim: "Apa tujuan {lv} yang tepat saat mempelajari '{t}'?", qFeature: "Fitur apa yang juga perlu diperiksa saat berlatih '{t}' dalam {name}?",
  },
};

export function grammarCopy(ui: string) {
  return C[ui] ?? C["en"]!;
}
