import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { useDoneSet } from "@/components/LessonView";
import { useApp } from "@/lib/app-state";
import { curriculumText } from "@/lib/i18n-curriculum";

export const Route = createFileRoute("/gomoku")({
  head: () => ({
    meta: [
      { title: "오목 레슨 & 대국 — 폴라링고" },
      { name: "description", content: "오목 규칙과 공격·수비 전술을 레슨으로 배우고 북극곰 AI와 대국하세요." },
      { property: "og:title", content: "오목 레슨 & 대국 — 폴라링고" },
      { property: "og:description", content: "오목 레슨과 AI 대국." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Gomoku,
});

const N = 15;
type Cell = 0 | 1 | 2; // 1 = black(you), 2 = white(AI)
const DIRS = [[1, 0], [0, 1], [1, 1], [1, -1]] as const;

const LESSONS = [
  { title: "규칙 익히기", body: "흑과 백이 번갈아 한 수씩 둡니다. 가로·세로·대각선으로 먼저 다섯 개를 연속으로 놓으면 이깁니다. 흑이 먼저 둡니다.", tip: "판 가운데부터 두면 사방으로 뻗어나갈 수 있어 유리해요." },
  { title: "열린 셋 (활삼)", body: "양쪽 끝이 막히지 않은 세 개 연속을 '열린 셋'이라고 합니다. 그냥 두면 다음 수에 열린 넷이 되어 막을 수 없게 됩니다.", tip: "상대의 열린 셋은 반드시 한쪽 끝을 막으세요." },
  { title: "넷과 열린 넷", body: "네 개 연속이 한쪽만 열려 있으면 상대가 막을 수 있지만, 양쪽 모두 열린 넷은 막을 방법이 없어 승리가 확정됩니다.", tip: "넷을 만들면 상대는 무조건 막아야 하므로 주도권을 잡을 수 있어요." },
  { title: "4-3 공격", body: "한 수로 넷과 열린 셋을 동시에 만드는 수를 4-3이라고 합니다. 상대가 넷을 막으면 셋이 열린 넷으로 바뀌어 승리합니다.", tip: "가장 강력한 필승 패턴이에요. 교차점을 노리세요." },
  { title: "수비의 기본", body: "공격보다 상대의 위협을 먼저 확인하세요. 상대의 넷 → 열린 셋 순서로 막고, 막으면서 내 돌이 이어지는 자리를 고르면 좋습니다.", tip: "막는 수가 동시에 내 공격이 되면 최고의 수예요." },
  { title: "렌주 규칙 (금수)", body: "공식 렌주에서는 흑에게 3-3, 4-4, 장목(6개 이상) 금수가 있습니다. 이 게임은 자유 오목 규칙이라 금수가 없습니다.", tip: "대회에 나가려면 렌주 금수를 꼭 익혀 두세요." },
];

function lineCount(b: Cell[], x: number, y: number, dx: number, dy: number, p: Cell) {
  let c = 0;
  let nx = x + dx, ny = y + dy;
  while (nx >= 0 && ny >= 0 && nx < N && ny < N && b[ny * N + nx] === p) { c++; nx += dx; ny += dy; }
  const open = nx >= 0 && ny >= 0 && nx < N && ny < N && b[ny * N + nx] === 0;
  return { c, open };
}

function wins(b: Cell[], i: number, p: Cell) {
  const x = i % N, y = Math.floor(i / N);
  return DIRS.some(([dx, dy]) => 1 + lineCount(b, x, y, dx, dy, p).c + lineCount(b, x, y, -dx, -dy, p).c >= 5);
}

function scoreAt(b: Cell[], i: number, p: Cell) {
  const x = i % N, y = Math.floor(i / N);
  let s = 0;
  for (const [dx, dy] of DIRS) {
    const a = lineCount(b, x, y, dx, dy, p), c = lineCount(b, x, y, -dx, -dy, p);
    const len = 1 + a.c + c.c, opens = (a.open ? 1 : 0) + (c.open ? 1 : 0);
    if (len >= 5) s += 100000;
    else if (len === 4) s += opens === 2 ? 10000 : opens === 1 ? 1000 : 0;
    else if (len === 3) s += opens === 2 ? 800 : opens === 1 ? 100 : 0;
    else if (len === 2) s += opens === 2 ? 60 : opens === 1 ? 10 : 0;
    else s += opens;
  }
  return s;
}

export type Level = "easy" | "normal" | "hard" | "expert";
const LEVEL_NAMES: Record<Level, Record<string, string>> = {
  easy: { ko: "하", en: "Easy", zh: "简单", ja: "初級", es: "Fácil", de: "Leicht", fr: "Facile", ru: "Лёгкий", ar: "سهل", id: "Mudah" },
  normal: { ko: "중", en: "Normal", zh: "普通", ja: "中級", es: "Normal", de: "Mittel", fr: "Normal", ru: "Средний", ar: "متوسط", id: "Sedang" },
  hard: { ko: "상", en: "Hard", zh: "困难", ja: "上級", es: "Difícil", de: "Schwer", fr: "Difficile", ru: "Сложный", ar: "صعب", id: "Sulit" },
  expert: { ko: "최상", en: "Expert", zh: "大师", ja: "最上級", es: "Experto", de: "Meister", fr: "Expert", ru: "Эксперт", ar: "خبير", id: "Ahli" },
};

const near = (b: Cell[], i: number) => {
  const x = i % N, y = Math.floor(i / N);
  for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++) {
    const nx = x + dx, ny = y + dy;
    if (nx >= 0 && ny >= 0 && nx < N && ny < N && b[ny * N + nx]) return true;
  }
  return false;
};

function ranked(b: Cell[], me: Cell, atk: number, def: number) {
  const opp: Cell = me === 2 ? 1 : 2;
  const list: { i: number; s: number }[] = [];
  const empty = b.every((c) => c === 0);
  for (let i = 0; i < N * N; i++) {
    if (b[i] || (!empty && !near(b, i))) continue;
    const s = scoreAt(b, i, me) * atk + scoreAt(b, i, opp) * def + (7 - Math.max(Math.abs((i % N) - 7), Math.abs(Math.floor(i / N) - 7))) * 0.1;
    list.push({ i, s });
  }
  return list.sort((a, z) => z.s - a.s);
}

function aiMove(b: Cell[], level: Level) {
  if (level === "easy") {
    const r = ranked(b, 2, 1, 0.3);
    if (r[0] && r[0].s >= 100000) return r[0].i;
    const top = r.slice(0, 8);
    return top[Math.floor(Math.random() * top.length)]?.i ?? -1;
  }
  if (level === "normal") {
    const r = ranked(b, 2, 1, 0.7).slice(0, 3);
    return (Math.random() < 0.7 ? r[0] : r[Math.floor(Math.random() * r.length)])?.i ?? -1;
  }
  const r = ranked(b, 2, 1.1, 1);
  if (level === "hard" || !r[0] || r[0].s >= 10000) return r[0]?.i ?? -1;
  // 최상: 후보 10수를 두고 상대의 최선 응수까지 읽어 평가 (2수 앞 읽기)
  let best = r[0].i, bestV = -Infinity;
  for (const c of r.slice(0, 10)) {
    const nb = [...b]; nb[c.i] = 2;
    const reply = ranked(nb, 1, 1.1, 1)[0];
    let v = c.s;
    if (reply) {
      const nb2 = [...nb]; nb2[reply.i] = 1;
      const mine = ranked(nb2, 2, 1.1, 1)[0];
      v = c.s - reply.s * 0.9 + (mine?.s ?? 0) * 0.5;
    }
    if (v > bestV) { bestV = v; best = c.i; }
  }
  return best;
}

function Gomoku() {
  const [tab, setTab] = useState<"lesson" | "game">("lesson");
  const { done, mark } = useDoneSet("polalingo-gomoku");
  const [li, setLi] = useState(0);
  const [board, setBoard] = useState<Cell[]>(() => Array(N * N).fill(0));
  const [winner, setWinner] = useState<Cell>(0);
  const [last, setLast] = useState(-1);
  const [record, setRecord] = useState({ w: 0, l: 0 });
  const [level, setLevel] = useState<Level>("normal");
  const { data } = useApp();
  const c = (k: string, v: Record<string, string | number> = {}) => curriculumText(data.ui, k, v);

  const play = (i: number) => {
    if (board[i] || winner) return;
    const b = [...board];
    b[i] = 1;
    if (wins(b, i, 1)) { setBoard(b); setLast(i); setWinner(1); setRecord((r) => ({ ...r, w: r.w + 1 })); return; }
    const m = aiMove(b, level);
    if (m < 0) { setBoard(b); return; }
    b[m] = 2;
    setBoard(b);
    setLast(m);
    if (wins(b, m, 2)) { setWinner(2); setRecord((r) => ({ ...r, l: r.l + 1 })); }
  };
  const reset = () => { setBoard(Array(N * N).fill(0)); setWinner(0); setLast(-1); };
  const L = LESSONS[li]!;

  return (
    <main className="mx-auto max-w-3xl px-4 pb-16">
      <h1 className="mt-6 font-display text-3xl font-extrabold text-primary">⚫ {c("curGomoku")}</h1>
      <div className="mt-4 grid grid-cols-2 gap-2">
        {(["lesson", "game"] as const).map((k) => (
          <button key={k} onClick={() => setTab(k)} className={`btn-pop border-2 py-3 text-lg ${tab === k ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card"}`}>
            {k === "lesson" ? `📖 ${c("gmLesson")} ${done.length}/${LESSONS.length}` : `🎮 ${c("gmGame")}`}
          </button>
        ))}
      </div>

      {tab === "lesson" ? (
        <div className="mt-4">
          <div className="flex flex-wrap gap-2">
            {LESSONS.map((x, k) => (
              <button key={k} onClick={() => setLi(k)} className={`btn-pop border-2 px-3 py-2 text-sm ${li === k ? "border-primary bg-secondary" : "border-border bg-card"}`}>
                {done.includes(String(k)) ? "✅" : k + 1} {x.title}
              </button>
            ))}
          </div>
          <div className="mt-4 card-pop p-5">
            <p className="font-display text-2xl font-extrabold">{li + 1}. {L.title}</p>
            <p className="mt-2 font-bold">{L.body}</p>
            <p className="mt-3 rounded-xl bg-secondary px-3 py-2 text-sm font-bold">💡 {L.tip}</p>
            <button
              onClick={() => { mark(String(li)); if (li + 1 < LESSONS.length) setLi(li + 1); else setTab("game"); }}
              className="btn-pop mt-4 w-full bg-primary py-3 text-primary-foreground"
            >
              {li + 1 < LESSONS.length ? `${c("gmNext")} ▶` : `🎮 ${c("gmGo")}`}
            </button>
          </div>
        </div>
      ) : (
        <div className="mt-4">
          <div className="mb-3 grid grid-cols-4 gap-2">
            {(Object.keys(LEVEL_NAMES) as Level[]).map((lv) => (
              <button key={lv} onClick={() => { setLevel(lv); reset(); }} className={`btn-pop border-2 py-3 text-lg ${level === lv ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card"}`}>
                {LEVEL_NAMES[lv][data.ui] ?? LEVEL_NAMES[lv]["en"]}
              </button>
            ))}
          </div>
          <div className="flex items-center justify-between text-sm font-extrabold">
            <span>⚫ {c("gmVs")}</span>
            <span>🏆 {c("gmRecord", { w: record.w, l: record.l })}</span>
          </div>
          {winner !== 0 && (
            <p className="mt-2 rounded-xl bg-success/20 p-3 text-center font-extrabold">{winner === 1 ? `🎉 ${c("gmWin")}` : `🐻‍❄️ ${c("gmLose")}`}</p>
          )}
          <div className="mt-2 grid aspect-square w-full rounded-xl border-2 border-border bg-gold/30 p-1" style={{ gridTemplateColumns: `repeat(${N}, 1fr)` }}>
            {board.map((c, i) => (
              <button key={i} onClick={() => play(i)} aria-label={`칸 ${i}`} className="relative flex items-center justify-center border border-foreground/20">
                {c !== 0 && (
                  <span className={`block h-[85%] w-[85%] rounded-full shadow ${c === 1 ? "bg-foreground" : "border border-foreground/40 bg-card"} ${i === last ? "ring-2 ring-destructive" : ""}`} />
                )}
              </button>
            ))}
          </div>
          <button onClick={reset} className="btn-pop mt-3 w-full border-2 border-border bg-card py-3">🔁 {c("gmNew")}</button>
        </div>
      )}
    </main>
  );
}
