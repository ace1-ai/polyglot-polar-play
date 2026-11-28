import { Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { latestNotice, type Notice } from "@/lib/notices.functions";
import img from "@/assets/notice-boxes.jpg";

// 공지를 닫으면 같은 공지(id)는 그날 다시 뜨지 않아요.
const HIDE_KEY = "polalingo.noticeHide";

export function UpdateNotice() {
  const [show, setShow] = useState(false);
  const { data: notice } = useQuery({
    queryKey: ["latest-notice"],
    queryFn: () => latestNotice(),
    staleTime: 60_000,
  });
  const n = notice as Notice | null | undefined;

  useEffect(() => {
    if (!n) return;
    try {
      const v = JSON.parse(localStorage.getItem(HIDE_KEY) ?? "null") as { v: string; day: string } | null;
      const td = new Date().toISOString().slice(0, 10);
      setShow(!(v && v.v === n.id && v.day === td));
    } catch {
      setShow(true);
    }
  }, [n?.id]);

  if (!n || !show) return null;
  const hideToday = () => {
    try {
      localStorage.setItem(HIDE_KEY, JSON.stringify({ v: n.id, day: new Date().toISOString().slice(0, 10) }));
    } catch {
      /* ignore */
    }
    setShow(false);
  };
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/60 p-4" role="dialog" aria-label="업데이트 공지">
      <div className="w-full max-w-md overflow-hidden rounded-3xl bg-card shadow-2xl">
        <div className="relative">
          <img src={img} alt="상자를 여는 북극곰" width={1024} height={768} className="w-full" />
          <button onClick={hideToday} className="absolute bottom-3 left-3 rounded-full bg-card/90 px-4 py-2 text-sm font-extrabold shadow">
            🚫 오늘 하루 보지 않기
          </button>
          <button onClick={() => setShow(false)} aria-label="닫기" className="absolute right-3 top-3 h-10 w-10 rounded-full bg-card/90 text-xl font-extrabold shadow">✕</button>
        </div>
        <div className="p-5">
          <h2 className="font-display text-2xl font-extrabold text-primary">📢 {n.title}</h2>
          <p className="mt-2 whitespace-pre-wrap text-sm font-bold">{n.body}</p>
          <div className="mt-4 grid grid-cols-2 gap-2">
            <Link to="/boxes" onClick={() => setShow(false)} className="btn-pop rounded-2xl bg-primary py-3 text-center text-base font-extrabold text-primary-foreground">
              상자 열러 가기
            </Link>
            <Link to="/notice" onClick={() => setShow(false)} className="btn-pop rounded-2xl border-2 border-border bg-card py-3 text-center text-base font-extrabold">
              공지 더 보기
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
