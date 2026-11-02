import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import img from "@/assets/notice-boxes.jpg";

// 업데이트할 때마다 VERSION과 내용을 바꾸면 다시 공지가 떠요.
const VERSION = "2026-11-02-lessons-boxes";
const HIDE_KEY = "polalingo.noticeHide";

export function UpdateNotice() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    try {
      const v = JSON.parse(localStorage.getItem(HIDE_KEY) ?? "null") as { v: string; day: string } | null;
      const td = new Date().toISOString().slice(0, 10);
      setShow(!(v && v.v === VERSION && v.day === td));
    } catch {
      setShow(true);
    }
  }, []);
  if (!show) return null;
  const hideToday = () => {
    try {
      localStorage.setItem(HIDE_KEY, JSON.stringify({ v: VERSION, day: new Date().toISOString().slice(0, 10) }));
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
          <h2 className="font-display text-2xl font-extrabold text-primary">🎁 새 업데이트: 상자 이벤트!</h2>
          <ul className="mt-2 space-y-1 text-sm font-bold">
            <li>🌍 아프리카 상자 (11/1~11/10 한정) · 🧊 발칸·핀란드 상자 (영구)</li>
            <li>🎟️ 레슨 3개 또는 3일 연속 출석 → 티켓 1장</li>
            <li>🛡️ 중복 당첨 시 연속학습 방어권 지급</li>
            <li>💾 로그인 모드 저장 O · 게스트 모드 저장 X</li>
            <li>📚 수학·음악 기본 레슨과 10개 언어 메뉴 추가</li>
          </ul>
          <Link to="/boxes" onClick={() => setShow(false)} className="mt-4 block rounded-2xl bg-primary py-3 text-center text-lg font-extrabold text-primary-foreground">
            상자 열러 가기
          </Link>
        </div>
      </div>
    </div>
  );
}
