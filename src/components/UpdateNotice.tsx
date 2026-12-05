import { Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { latestNotice, type Notice } from "@/lib/notices.functions";
import { useApp } from "@/lib/app-state";
import { PlayerAvatar } from "@/components/PlayerAvatar";
import bear from "@/assets/bear.png";

// Closing a notice hides that notice for the rest of the current UTC day.
const HIDE_KEY = "polalingo.noticeHide";
const UPDATE_ID = "2026-12-05-ipswich-conversation";
const UPDATES: Record<string, { title: string; body: string }> = {
  ko: { title: "입스위치 새 유니폼과 여행 대화 미션", body: "입스위치 타운 아바타가 파란 홈 유니폼으로 새로워졌어요. 문법 예시는 각 주제에 맞게 고쳤고, 회화는 로와 10개 장면을 대화하며 푸는 여행 미션으로 바뀌었어요." },
  en: { title: "New Ipswich kit and travel conversation missions", body: "The Ipswich Town avatar has a new blue home shirt. Grammar examples now match each topic, and conversation lessons are ten-scene travel missions with Ro." },
  zh: { title: "伊普斯维奇新球衣与旅行对话任务", body: "伊普斯维奇镇头像换上了新的蓝色主场球衣。语法例句与各课主题相符，会话课也变成与小罗一起完成十个场景的旅行任务。" },
  ja: { title: "イプスウィッチの新ユニフォームと旅行会話ミッション", body: "イプスウィッチ・タウンのアバターが青いホームユニフォームに変わりました。文法例文は各テーマに合わせ、会話はロと10の場面を進む旅行ミッションになりました。" },
  es: { title: "Nueva camiseta del Ipswich y misiones de conversación", body: "El avatar del Ipswich Town estrena camiseta local azul. Los ejemplos de gramática siguen cada tema y las conversaciones son misiones de viaje de diez escenas con Ro." },
  de: { title: "Neues Ipswich-Trikot und Reisegespräch-Missionen", body: "Der Ipswich-Town-Avatar trägt jetzt ein blaues Heimtrikot. Grammatikbeispiele passen zum Thema, und Gespräche werden zu Reisemissionen in zehn Szenen mit Ro." },
  fr: { title: "Nouveau maillot d'Ipswich et missions de conversation", body: "L'avatar d'Ipswich Town porte un nouveau maillot domicile bleu. Les exemples de grammaire suivent chaque sujet et les conversations deviennent des missions de voyage en dix scènes avec Ro." },
  ru: { title: "Новая форма Ипсвича и разговорные миссии", body: "Аватар Ипсвич Таун получил новую синюю домашнюю форму. Примеры грамматики соответствуют темам, а разговорные уроки стали путешествием из десяти сцен с Ро." },
  ar: { title: "قميص إبسويتش الجديد ومهام محادثة السفر", body: "حصلت شخصية إبسويتش تاون على قميص أزرق جديد. أصبحت أمثلة القواعد مناسبة لكل موضوع، وتحولت المحادثات إلى مهام سفر من عشرة مشاهد مع رو." },
  id: { title: "Seragam baru Ipswich dan misi percakapan perjalanan", body: "Avatar Ipswich Town memakai seragam kandang biru baru. Contoh tata bahasa sesuai dengan topiknya, dan percakapan menjadi misi perjalanan sepuluh adegan bersama Ro." },
};

export function UpdateNotice() {
  const { data } = useApp();
  const [show, setShow] = useState(false);
  const { data: notice, isPending } = useQuery({
    queryKey: ["latest-notice"],
    queryFn: () => latestNotice(),
    staleTime: 60_000,
  });
  const update = UPDATES[data.ui] ?? UPDATES["en"]!;
  const builtIn: Notice = { id: UPDATE_ID, ...update, pinned: true, created_at: "2026-12-05T00:20:00Z" };
  const n = isPending && !notice
    ? null
    : notice && Date.parse(notice.created_at) > Date.parse(builtIn.created_at)
      ? notice
      : builtIn;

  useEffect(() => {
    if (!n) return;
    try {
      const value = JSON.parse(localStorage.getItem(HIDE_KEY) ?? "null") as { v: string; day: string } | null;
      const today = new Date().toISOString().slice(0, 10);
      setShow(!(value && value.v === n.id && value.day === today));
    } catch {
      setShow(true);
    }
  }, [n?.id]);

  if (!n || !show) return null;
  const hideToday = () => {
    try {
      localStorage.setItem(HIDE_KEY, JSON.stringify({ v: n.id, day: new Date().toISOString().slice(0, 10) }));
    } catch {
      // The notice can still be closed when storage is unavailable.
    }
    setShow(false);
  };
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/60 p-4" role="dialog" aria-modal="true" aria-label={n.title}>
      <div className="max-h-[92vh] w-full max-w-md overflow-y-auto rounded-3xl bg-card shadow-2xl">
        <div className="relative flex h-56 items-center justify-center gap-3 overflow-hidden bg-secondary px-8" role="img" aria-label={data.ui === "ko" ? "새 입스위치 유니폼과 대화하는 북극곰 로" : "New Ipswich shirt and Ro the polar bear"}>
          <span className="absolute left-5 top-5 text-3xl" aria-hidden="true">💬</span>
          <span className="absolute bottom-12 right-6 text-3xl" aria-hidden="true">✨</span>
          <PlayerAvatar avatar="ipswich" className="h-36 w-36 animate-pop-in" />
          <img src={bear} alt="" width={768} height={768} className="h-28 w-28 animate-float" />
          <button onClick={hideToday} className="absolute bottom-3 left-3 rounded-full bg-card/90 px-4 py-2 text-sm font-extrabold shadow">
            🚫 {data.ui === "ko" ? "오늘 하루 보지 않기" : "Hide for today"}
          </button>
          <button onClick={() => setShow(false)} aria-label={data.ui === "ko" ? "닫기" : "Close"} className="absolute right-3 top-3 h-10 w-10 rounded-full bg-card/90 text-xl font-extrabold shadow">✕</button>
        </div>
        <div className="p-5">
          <h2 className="font-display text-2xl font-extrabold text-primary">📢 {n.title}</h2>
          <p className="mt-2 whitespace-pre-wrap text-sm font-bold">{n.body}</p>
          <div className="mt-4 grid grid-cols-2 gap-2">
            <Link to="/learn" onClick={() => setShow(false)} className="btn-pop rounded-2xl bg-primary py-3 text-center text-base font-extrabold text-primary-foreground">
              {data.ui === "ko" ? "대화 미션 시작" : "Start a mission"}
            </Link>
            <Link to="/avatars" onClick={() => setShow(false)} className="btn-pop rounded-2xl border-2 border-border bg-card py-3 text-center text-base font-extrabold">
              {data.ui === "ko" ? "새 유니폼 보기" : "See the new kit"}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
