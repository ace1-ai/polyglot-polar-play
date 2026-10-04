import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { MUSIC_UNITS } from "@/lib/curriculum";
import { getMusicLesson } from "@/lib/curriculum.functions";
import { LessonView, Loading, useDoneSet } from "@/components/LessonView";

export const Route = createFileRoute("/music/$id")({
  head: ({ params }) => ({
    meta: [
      { title: `${MUSIC_UNITS.find((u) => u.id === params.id)?.ko ?? "힙합 레슨"} — 폴라링고 음악` },
      { name: "description", content: "힙합 핵심 개념 10개와 퀴즈 10문제." },
      { property: "og:title", content: "힙합 레슨 — 폴라링고" },
      { property: "og:description", content: "힙합 핵심 개념 10개와 퀴즈 10문제." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: MusicLesson,
});

function MusicLesson() {
  const { id } = Route.useParams();
  const u = MUSIC_UNITS.find((x) => x.id === id);
  const { mark } = useDoneSet("polalingo-music");
  const fetchLesson = useServerFn(getMusicLesson);
  const q = useQuery({ queryKey: ["music", id], queryFn: () => fetchLesson({ data: { id } }), staleTime: Infinity });
  return (
    <main className="mx-auto max-w-3xl px-4 pb-16">
      <div className="mt-6 flex flex-wrap items-center gap-2">
        <Link to="/music" className="btn-pop border-2 border-border bg-card px-4 py-2 text-sm">← 음악</Link>
        <span className="font-extrabold">🎤 {u?.ko}</span>
      </div>
      <div className="mt-4">
        {!q.data?.value ? <Loading error={q.data?.error} /> : <LessonView content={q.data.value} onFinish={() => mark(id)} />}
      </div>
    </main>
  );
}
