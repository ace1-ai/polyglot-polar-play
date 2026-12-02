import { Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { latestNotice, type Notice } from "@/lib/notices.functions";
import { useApp } from "@/lib/app-state";
import img from "@/assets/notice-boxes.jpg";

// 공지를 닫으면 같은 공지(id)는 그날 다시 뜨지 않아요.
const HIDE_KEY = "polalingo.noticeHide";
const UPDATE_ID = "2026-12-heritage-cefr-v2";
const UPDATES: Record<string, { title: string; body: string }> = {
  ko: { title: "네 언어 한정판 상자와 CEFR 레슨 업데이트", body: "12월 1일부터 10일까지 상자 한 번으로 갈리시아어·케추아어·나바호어·웨일스어를 모두 받을 수 있어요. 문법도 A1~C2 각 10개 레슨이 서로 다른 주제와 퀴즈로 보강됐어요." },
  en: { title: "Four-language limited box and CEFR update", body: "From December 1–10, one box unlocks Galician, Quechua, Navajo and Welsh together. All 60 grammar lessons now have level-specific topics, practice and quizzes." },
  zh: { title: "四语言限定宝箱与 CEFR 课程更新", body: "12月1日至10日，一个宝箱即可同时解锁加利西亚语、克丘亚语、纳瓦霍语和威尔士语。A1～C2 的60节语法课也已按级别补充不同主题和测验。" },
  ja: { title: "4言語限定ボックスとCEFRレッスン更新", body: "12月1日～10日は、1つのボックスでガリシア語・ケチュア語・ナバホ語・ウェールズ語をすべて解放できます。文法60レッスンもレベル別のテーマとクイズに強化しました。" },
  es: { title: "Caja limitada de cuatro idiomas y mejora CEFR", body: "Del 1 al 10 de diciembre, una caja desbloquea gallego, quechua, navajo y galés. Las 60 lecciones de gramática tienen ahora temas, práctica y pruebas según el nivel." },
  de: { title: "Vier-Sprachen-Box und CEFR-Update", body: "Vom 1. bis 10. Dezember schaltet eine Box Galizisch, Quechua, Navajo und Walisisch gemeinsam frei. Alle 60 Grammatiklektionen haben nun niveaugerechte Themen, Übungen und Quizze." },
  fr: { title: "Coffre limité de quatre langues et mise à jour CEFR", body: "Du 1er au 10 décembre, un coffre débloque le galicien, le quechua, le navajo et le gallois. Les 60 leçons de grammaire ont désormais des sujets, exercices et quiz adaptés au niveau." },
  ru: { title: "Сундук четырёх языков и обновление CEFR", body: "С 1 по 10 декабря один сундук открывает галисийский, кечуа, навахо и валлийский. Все 60 уроков грамматики получили разные темы, упражнения и тесты по уровням." },
  ar: { title: "صندوق أربع لغات وتحديث دروس CEFR", body: "من 1 إلى 10 ديسمبر، يفتح صندوق واحد الغاليسية والكيتشوا والنافاهو والويلزية معًا. كما أصبحت دروس القواعد الستين بموضوعات وتمارين واختبارات مناسبة لكل مستوى." },
  id: { title: "Kotak empat bahasa dan pembaruan CEFR", body: "Pada 1–10 Desember, satu kotak membuka bahasa Galisia, Quechua, Navajo, dan Wales sekaligus. Semua 60 pelajaran tata bahasa kini memiliki topik, latihan, dan kuis sesuai level." },
};

export function UpdateNotice() {
  const { data } = useApp();
  const [show, setShow] = useState(false);
  const { data: notice, isPending, isError } = useQuery({
    queryKey: ["latest-notice"],
    queryFn: () => latestNotice(),
    staleTime: 60_000,
  });
  const update = UPDATES[data.ui] ?? UPDATES["en"]!;
  const builtIn: Notice = { id: UPDATE_ID, ...update, pinned: true, created_at: "2026-12-02T00:00:00Z" };
  const n = isPending && !notice
    ? null
    : notice && Date.parse(notice.created_at) > Date.parse(builtIn.created_at)
      ? notice
      : builtIn;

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
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/60 p-4" role="dialog" aria-modal="true" aria-label={n.title}>
      <div className="max-h-[92vh] w-full max-w-md overflow-y-auto rounded-3xl bg-card shadow-2xl">
        <div className="relative">
          <img src={img} alt="상자를 여는 북극곰" width={1024} height={768} className="w-full" />
          <button onClick={hideToday} className="absolute bottom-3 left-3 rounded-full bg-card/90 px-4 py-2 text-sm font-extrabold shadow">
            🚫 {data.ui === "ko" ? "오늘 하루 보지 않기" : "Hide for today"}
          </button>
          <button onClick={() => setShow(false)} aria-label="닫기" className="absolute right-3 top-3 h-10 w-10 rounded-full bg-card/90 text-xl font-extrabold shadow">✕</button>
        </div>
        <div className="p-5">
          <h2 className="font-display text-2xl font-extrabold text-primary">📢 {n.title}</h2>
          <p className="mt-2 whitespace-pre-wrap text-sm font-bold">{n.body}</p>
          <div className="mt-4 grid grid-cols-2 gap-2">
            <Link to="/boxes" onClick={() => setShow(false)} className="btn-pop rounded-2xl bg-primary py-3 text-center text-base font-extrabold text-primary-foreground">
              {data.ui === "ko" ? "상자 열러 가기" : "Open boxes"}
            </Link>
            <Link to="/notice" onClick={() => setShow(false)} className="btn-pop rounded-2xl border-2 border-border bg-card py-3 text-center text-base font-extrabold">
              {data.ui === "ko" ? "공지 더 보기" : "All announcements"}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
