type Copy = {
  mission: string;
  intro: string;
  start: string;
  scene: string;
  guide: string;
  yourTurn: string;
  reply: string;
  goal: string;
  finishTitle: string;
  finishBody: string;
};

const COPY: Record<string, Copy> = {
  ko: {
    mission: "여행 대화 미션",
    intro: "로와 함께 10개 장면을 해결하며 실제 여행 대화를 완성해 보세요.",
    start: "대화 시작하기",
    scene: "장면 {n}",
    guide: "가이드 로",
    yourTurn: "내 차례",
    reply: "로의 말을 듣고, 아래 뜻에 맞는 대답을 고르세요.",
    goal: "이렇게 말해 보세요",
    finishTitle: "여행 대화 성공!",
    finishBody: "10개 장면에서 로와 대화했어요. 이제 실제 여행에서도 말해 보세요!",
  },
  en: {
    mission: "Travel conversation mission",
    intro: "Complete ten scenes with Ro and put together a real travel conversation.",
    start: "Start the conversation",
    scene: "Scene {n}",
    guide: "Ro, your guide",
    yourTurn: "Your turn",
    reply: "Listen to Ro, then choose the reply that matches the meaning below.",
    goal: "Say this in reply",
    finishTitle: "Travel conversation complete!",
    finishBody: "You talked with Ro through ten scenes. Try it on your next real trip!",
  },
  zh: {
    mission: "旅行对话任务",
    intro: "和小罗一起完成十个场景，组成一段真实的旅行对话。",
    start: "开始对话",
    scene: "场景 {n}",
    guide: "向导小罗",
    yourTurn: "轮到你了",
    reply: "听小罗说话，然后选择与下面意思相符的回答。",
    goal: "试着这样回答",
    finishTitle: "旅行对话成功！",
    finishBody: "你已在十个场景中和小罗对话。下次旅行时试着说出来吧！",
  },
  ja: {
    mission: "旅行会話ミッション",
    intro: "ロと10の場面をクリアしながら、実際の旅行会話を完成させましょう。",
    start: "会話を始める",
    scene: "場面 {n}",
    guide: "ガイドのロ",
    yourTurn: "あなたの番",
    reply: "ロの言葉を聞き、下の意味に合う返事を選びましょう。",
    goal: "こう答えてみましょう",
    finishTitle: "旅行会話クリア！",
    finishBody: "10の場面でロと会話しました。次の旅行でも実際に話してみましょう！",
  },
  es: {
    mission: "Misión de conversación de viaje",
    intro: "Supera diez escenas con Ro y completa una conversación de viaje real.",
    start: "Empezar la conversación",
    scene: "Escena {n}",
    guide: "Ro, tu guía",
    yourTurn: "Tu turno",
    reply: "Escucha a Ro y elige la respuesta que coincida con el significado.",
    goal: "Responde con esta idea",
    finishTitle: "¡Conversación de viaje completada!",
    finishBody: "Hablaste con Ro en diez escenas. ¡Pruébalo en tu próximo viaje!",
  },
  de: {
    mission: "Reisegespräch-Mission",
    intro: "Meistere zehn Szenen mit Ro und führe ein echtes Reisegespräch.",
    start: "Gespräch beginnen",
    scene: "Szene {n}",
    guide: "Guide Ro",
    yourTurn: "Du bist dran",
    reply: "Höre Ro zu und wähle die Antwort mit der unten genannten Bedeutung.",
    goal: "Antworte mit dieser Bedeutung",
    finishTitle: "Reisegespräch geschafft!",
    finishBody: "Du hast dich mit Ro durch zehn Szenen gesprochen. Probiere es auf deiner nächsten Reise!",
  },
  fr: {
    mission: "Mission conversation de voyage",
    intro: "Réussis dix scènes avec Ro et construis une vraie conversation de voyage.",
    start: "Commencer la conversation",
    scene: "Scène {n}",
    guide: "Ro, ton guide",
    yourTurn: "À toi",
    reply: "Écoute Ro, puis choisis la réponse qui correspond au sens ci-dessous.",
    goal: "Réponds avec cette idée",
    finishTitle: "Conversation de voyage réussie !",
    finishBody: "Tu as parlé avec Ro pendant dix scènes. Essaie lors de ton prochain voyage !",
  },
  ru: {
    mission: "Разговорная миссия в путешествии",
    intro: "Пройдите десять сцен с Ро и постройте настоящий разговор для путешествия.",
    start: "Начать разговор",
    scene: "Сцена {n}",
    guide: "Гид Ро",
    yourTurn: "Ваша очередь",
    reply: "Послушайте Ро и выберите ответ, соответствующий смыслу ниже.",
    goal: "Ответьте с таким смыслом",
    finishTitle: "Разговор в путешествии удался!",
    finishBody: "Вы прошли десять сцен диалога с Ро. Попробуйте это в настоящем путешествии!",
  },
  ar: {
    mission: "مهمة محادثة السفر",
    intro: "أكمل عشرة مشاهد مع رو وكوّن محادثة سفر حقيقية.",
    start: "ابدأ المحادثة",
    scene: "المشهد {n}",
    guide: "المرشد رو",
    yourTurn: "دورك",
    reply: "استمع إلى رو ثم اختر الرد الذي يطابق المعنى أدناه.",
    goal: "أجِب بهذا المعنى",
    finishTitle: "نجحت محادثة السفر!",
    finishBody: "تحدثت مع رو في عشرة مشاهد. جرّب ذلك في رحلتك الحقيقية القادمة!",
  },
  id: {
    mission: "Misi percakapan perjalanan",
    intro: "Selesaikan sepuluh adegan bersama Ro dan susun percakapan perjalanan nyata.",
    start: "Mulai percakapan",
    scene: "Adegan {n}",
    guide: "Ro, pemandumu",
    yourTurn: "Giliranmu",
    reply: "Dengarkan Ro, lalu pilih jawaban yang sesuai dengan arti di bawah.",
    goal: "Jawab dengan maksud ini",
    finishTitle: "Percakapan perjalanan berhasil!",
    finishBody: "Kamu berbicara dengan Ro dalam sepuluh adegan. Coba pada perjalananmu berikutnya!",
  },
};

export function conversationText(ui: string, key: keyof Copy, vars: Record<string, string | number> = {}) {
  const template = (COPY[ui] ?? COPY["en"]!)[key];
  return template.replace(/\{(\w+)\}/g, (_, name: string) => String(vars[name] ?? ""));
}
