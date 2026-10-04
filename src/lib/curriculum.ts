// Shared (client-safe) curriculum definitions: grammar, vocabulary, math, music.
export const CEFR = ["a1", "a2", "b1", "b2", "c1", "c2"] as const;
export type Cefr = (typeof CEFR)[number];

export const GRAMMAR_LESSONS_PER_LEVEL = 10;
export const QUIZ_SIZE = 10;

/** Number of 20-word flashcard decks per level (more words at the core levels). */
export const VOCAB_DECKS: Record<Cefr, number> = { a1: 5, a2: 5, b1: 6, b2: 6, c1: 4, c2: 4 };
export const WORDS_PER_DECK = 20;

export type Concept = { title: string; body: string; example?: string };
export type QuizQ = { q: string; options: string[]; answer: number; explain: string };
export type LessonContent = { title: string; concepts: Concept[]; quiz: QuizQ[] };
export type Word = { word: string; roman?: string; meaning: string; example: string };

export const MATH_GRADES = [
  { id: "m1", ko: "중1", units: ["소인수분해", "정수와 유리수", "문자와 식", "일차방정식", "좌표평면과 그래프", "정비례와 반비례", "기본 도형", "작도와 합동", "평면도형의 성질", "입체도형", "자료의 정리와 해석"] },
  { id: "m2", ko: "중2", units: ["유리수와 순환소수", "식의 계산", "일차부등식", "연립일차방정식", "일차함수와 그래프", "일차함수와 일차방정식", "삼각형의 성질", "사각형의 성질", "도형의 닮음", "피타고라스 정리", "경우의 수와 확률"] },
  { id: "m3", ko: "중3", units: ["제곱근과 실수", "근호를 포함한 식의 계산", "다항식의 곱셈과 인수분해", "이차방정식", "이차함수와 그래프", "삼각비", "원과 직선", "원주각", "대푯값과 산포도", "상관관계"] },
  { id: "h1", ko: "고1", units: ["다항식의 연산", "나머지정리와 인수분해", "복소수", "이차방정식과 이차함수", "여러 가지 방정식과 부등식", "평면좌표와 직선의 방정식", "원의 방정식", "도형의 이동", "집합과 명제", "함수와 역함수", "유리함수와 무리함수", "경우의 수·순열·조합"] },
  { id: "h2", ko: "고2", units: ["지수와 로그", "지수함수와 로그함수", "삼각함수", "사인법칙과 코사인법칙", "등차수열과 등비수열", "수열의 합과 수학적 귀납법", "함수의 극한과 연속", "미분계수와 도함수", "도함수의 활용", "부정적분과 정적분", "정적분의 활용"] },
  { id: "h3", ko: "고3", units: ["수열의 극한", "급수", "여러 가지 함수의 미분", "여러 가지 미분법", "미분의 활용 심화", "여러 가지 적분법", "정적분의 활용 심화", "순열과 조합 심화", "확률과 조건부확률", "확률분포", "통계적 추정", "벡터와 공간도형"] },
] as const;

export const MUSIC_UNITS = [
  { id: "hh1", ko: "힙합의 역사: 브롱크스에서 세계로" },
  { id: "hh2", ko: "한국 힙합의 역사와 대표 아티스트" },
  { id: "hh3", ko: "해외 힙합 명곡 분석 (올드스쿨~트랩)" },
  { id: "hh4", ko: "한국 힙합 명곡 분석" },
  { id: "hh5", ko: "비트의 구조: BPM, 킥·스네어·하이햇" },
  { id: "hh6", ko: "붐뱁 비트 만들기" },
  { id: "hh7", ko: "트랩 비트 만들기 (808, 하이햇 롤)" },
  { id: "hh8", ko: "샘플링과 찹(Chop)" },
  { id: "hh9", ko: "코드 진행과 멜로디 루프" },
  { id: "hh10", ko: "가사 쓰기: 라임과 펀치라인" },
  { id: "hh11", ko: "플로우와 박자 쪼개기" },
  { id: "hh12", ko: "곡 구성: 인트로·벌스·훅·브릿지" },
  { id: "hh13", ko: "믹싱과 마스터링 기초" },
  { id: "hh14", ko: "나만의 힙합 곡 완성하기" },
] as const;

export const mathUnit = (grade: string, idx: number) => {
  const g = MATH_GRADES.find((x) => x.id === grade);
  return g ? g.units[idx] : undefined;
};
