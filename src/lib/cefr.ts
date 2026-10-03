export const LEVELS = ["a1", "a2", "b1", "b2", "c1", "c2"] as const;
export type Level = (typeof LEVELS)[number];
export const SENTENCES_PER_CHAPTER = 10;
export const QUESTIONS_PER_LESSON = 10;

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
  c1: [
    ["🎤", "프레젠테이션", "Giving presentations"],
    ["🏛️", "정치와 사회", "Politics & society"],
    ["🔬", "과학과 기술", "Science & technology"],
    ["🎨", "예술 비평", "Art criticism"],
    ["💹", "경제와 금융", "Economy & finance"],
    ["🩺", "의료 상담 심화", "In-depth medical talk"],
    ["📜", "법과 계약", "Law & contracts"],
    ["🧠", "심리와 감정", "Psychology & emotions"],
    ["🌐", "세계화와 이민", "Globalization & migration"],
    ["✍️", "격식 있는 글쓰기", "Formal writing"],
  ],
  c2: [
    ["🎭", "관용구와 속담", "Idioms & proverbs"],
    ["📚", "문학 토론", "Discussing literature"],
    ["🧩", "철학적 논쟁", "Philosophical debate"],
    ["😂", "유머와 풍자", "Humor & satire"],
    ["🎙️", "즉흥 연설", "Impromptu speeches"],
    ["🕊️", "외교와 협상", "Diplomacy & negotiation"],
    ["🧬", "전문 연구", "Specialist research"],
    ["🗞️", "사설과 논평", "Editorials & commentary"],
    ["🌌", "추상적 주제", "Abstract topics"],
    ["👑", "마스터 복습", "Master review"],
  ],
};

export const CHAPTERS: Chapter[] = LEVELS.flatMap((level) =>
  TOPICS[level].map(([icon, ko, en], i) => ({ id: `${level}-${i + 1}`, level, n: i + 1, icon, ko, en })),
);

export const getChapter = (id: string) => CHAPTERS.find((c) => c.id === id);
export const chapterTitle = (c: Chapter, ui: string) => (ui === "ko" ? c.ko : c.en);

export type Sentence = { text: string; roman?: string; meaning: string };
