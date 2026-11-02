import { useApp } from "@/lib/app-state";
import { curriculumText } from "@/lib/i18n-curriculum";
import { createFileRoute, Link } from "@tanstack/react-router";
import { MUSIC_UNITS } from "@/lib/curriculum";
import { useDoneSet } from "@/components/LessonView";

export const Route = createFileRoute("/music/")({
  head: () => ({
    meta: [
      { title: "힙합 음악 레슨 — 폴라링고" },
      { name: "description", content: "한국·해외 힙합의 역사와 명곡, 비트메이킹·작사·플로우까지 힙합 작곡을 배우세요." },
      { property: "og:title", content: "힙합 음악 레슨 — 폴라링고" },
      { property: "og:description", content: "한국·해외 힙합과 힙합 작곡 커리큘럼." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: MusicHub,
});

function MusicHub() {
  const { data } = useApp();
  const c = (key: string, vars: Record<string, string | number> = {}) => curriculumText(data.ui, key, vars);
  const { done } = useDoneSet("polalingo-music");
  return (
    <main className="mx-auto max-w-4xl px-4 pb-16">
      <h1 className="mt-6 font-display text-3xl font-extrabold text-primary">🎤 {c("curMusic")}</h1>
      <p className="mt-1 text-sm font-bold text-muted-foreground">{c("musicSub")}</p>
      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        {MUSIC_UNITS.map((u, k) => {
          const ok = done.includes(u.id);
          return (
            <Link key={u.id} to="/music/$id" params={{ id: u.id }} className={`card-pop flex items-center gap-3 p-4 ${ok ? "border-success bg-success/10" : ""}`}>
              <span className="grid h-11 w-11 place-items-center rounded-2xl bg-secondary font-extrabold">{k + 1}</span>
              <p className="font-display font-extrabold">{u.ko}</p>
              <span className="ml-auto">{ok ? "✅" : "▶"}</span>
            </Link>
          );
        })}
      </div>
    </main>
  );
}
