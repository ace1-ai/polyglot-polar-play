import { useApp } from "@/lib/app-state";
import { curriculumText } from "@/lib/i18n-curriculum";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/curriculum")({
  head: () => ({
    meta: [
      { title: "커리큘럼 — 폴라링고" },
      { name: "description", content: "언어 회화·문법·단어장과 오목, 중고등 수학, 힙합 음악 커리큘럼을 한곳에서 학습하세요." },
      { property: "og:title", content: "커리큘럼 — 폴라링고" },
      { property: "og:description", content: "언어, 오목, 수학, 힙합 음악 커리큘럼." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Curriculum,
});

const ITEMS = [
  { to: "/learn", icon: "🎮", title: "회화 레슨", desc: "CEFR A1~C2 여행 회화" },
  { to: "/grammar", icon: "📚", title: "문법", desc: "레벨별 문법 레슨 10개 + 퀴즈" },
  { to: "/vocab", icon: "🃏", title: "단어장", desc: "플래시카드로 A1~C2 단어 암기" },
  { to: "/alphabet", icon: "🔤", title: "알파벳", desc: "문자와 발음" },
  { to: "/gomoku", icon: "⚫", title: "오목", desc: "오목 레슨과 AI 대국" },
  { to: "/math", icon: "➗", title: "수학", desc: "중1~고3 전 단원 개념과 문제" },
  { to: "/music", icon: "🎤", title: "음악 (힙합)", desc: "한국·해외 힙합과 작곡" },
] as const;

function Curriculum() {
  const { data } = useApp();
  const c = (key: string) => curriculumText(data.ui, key);
  return (
    <main className="mx-auto max-w-4xl px-4 pb-16">
      <h1 className="mt-6 font-display text-3xl font-extrabold text-primary">📘 {c("curTitle")}</h1>
      <p className="mt-1 text-sm font-bold text-muted-foreground">{c("curSub")}</p>
      <Button asChild variant="outline" className="mt-4 h-11"><Link to="/avatars">⚽ 아바타 시즌 1 · 🌍 언어 패스 2</Link></Button>
      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        {ITEMS.map((it) => (
          <Link key={it.to} to={it.to} className="card-pop flex items-center gap-4 p-5">
            <span className="text-4xl">{it.icon}</span>
            <div>
              <p className="font-display text-xl font-extrabold">{c(["curLearn", "curGrammar", "curVocab", "curAlpha", "curGomoku", "curMath", "curMusic"][ITEMS.indexOf(it)] ?? "curTitle")}</p>
              <p className="text-sm font-bold text-muted-foreground">{c(["curLearnD", "curGrammarD", "curVocabD", "curAlphaD", "curGomokuD", "curMathD", "curMusicD"][ITEMS.indexOf(it)] ?? "curSub")}</p>
            </div>
            <span className="ml-auto text-xl">▶</span>
          </Link>
        ))}
      </div>
    </main>
  );
}
