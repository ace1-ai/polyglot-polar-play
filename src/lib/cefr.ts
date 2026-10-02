export const LEVELS = ["a1", "a2", "b1", "b2"] as const;
export type Level = (typeof LEVELS)[number];
export const SENTENCES_PER_CHAPTER = 13;
export const QUESTIONS_PER_LESSON = 7;

export type Chapter = { id: string; level: Level; n: number; icon: string; ko: string; en: string };

const TOPICS: Record<Level, [string, string, string][]> = {
  a1: [
    ["👋", "인사와 자기소개", "Greetings & introductions"],
    ["🔢", "숫자와 가격", "Numbers & prices"],
    ["✈️", "공항에서", "At the airport"],
    ["🚕", "택시와 버스", "Taxi & bus"],
    ["🏨", "호텔 체크인", "Hotel check-in"],
    ["🍽️", "식당 주문", "Ordering food"],
    ["🛍️", "쇼핑 기초", "Shopping basics"],
    ["🗺️", "길 묻기", "Asking directions"],
    ["⏰", "시간과 날짜", "Time & dates"],
    ["🆘", "도움 요청", "Asking for help"],
  ],
  a2: [
    ["🎫", "표 예매하기", "Booking tickets"],
    ["🚆", "기차 여행", "Train travel"],
    ["🏛️", "관광지 방문", "Sightseeing"],
    ["☕", "카페에서", "At the café"],
    ["🌦️", "날씨 이야기", "Talking about weather"],
    ["💊", "약국에서", "At the pharmacy"],
    ["📱", "유심과 인터넷", "SIM & internet"],
    ["🧳", "짐과 분실물", "Luggage & lost items"],
    ["🤝", "현지인과 대화", "Chatting with locals"],
    ["💳", "결제와 환전", "Payment & exchange"],
  ],
  b1: [
    ["🏨", "호텔 문제 해결", "Solving hotel problems"],
    ["🍷", "음식 추천과 취향", "Food recommendations"],
    ["🚗", "렌터카 빌리기", "Renting a car"],
    ["🏥", "병원 진료", "Seeing a doctor"],
    ["🎭", "문화와 축제", "Culture & festivals"],
    ["📸", "여행 경험 말하기", "Describing trips"],
    ["🧾", "불만과 환불", "Complaints & refunds"],
    ["🗓️", "일정 바꾸기", "Changing plans"],
    ["👮", "경찰서에서", "At the police station"],
    ["🏡", "홈스테이 생활", "Homestay life"],
  ],
  b2: [
    ["🗣️", "의견 말하기", "Giving opinions"],
    ["🌍", "환경과 여행", "Sustainable travel"],
    ["💼", "출장과 회의", "Business trips"],
    ["📰", "뉴스와 시사", "News & current events"],
    ["🎓", "역사와 전통", "History & tradition"],
    ["⚖️", "협상하기", "Negotiating"],
    ["🧭", "모험 여행", "Adventure travel"],
    ["🍲", "요리 문화 토론", "Discussing cuisine"],
    ["🤔", "가정과 조언", "Hypotheticals & advice"],
    ["🏅", "종합 복습", "Final review"],
  ],
};

export const CHAPTERS: Chapter[] = LEVELS.flatMap((level) =>
  TOPICS[level].map(([icon, ko, en], i) => ({ id: `${level}-${i + 1}`, level, n: i + 1, icon, ko, en })),
);

export const getChapter = (id: string) => CHAPTERS.find((c) => c.id === id);
export const chapterTitle = (c: Chapter, ui: string) => (ui === "ko" ? c.ko : c.en);

export type Sentence = { text: string; roman?: string; meaning: string };
