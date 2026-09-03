import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useState } from "react";
import bear from "@/assets/bear.png";
import { useApp } from "@/lib/app-state";
import { sendInquiry } from "@/lib/inquiries.functions";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "문의하기 — Polalingo" },
      { name: "description", content: "폴라링고 학습 중 궁금한 점이나 오류를 제작자에게 바로 보내세요." },
      { property: "og:title", content: "문의하기 — Polalingo" },
      { property: "og:description", content: "북극곰 로에게 문의를 남겨보세요." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const { t, data } = useApp();
  const send = useServerFn(sendInquiry);
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [body, setBody] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (body.trim().length < 2) return;
    setState("sending");
    try {
      await send({ data: { name: name.trim() || data.name || "Learner", contact: contact.trim(), body: body.trim() } });
      setState("done");
      setBody("");
    } catch {
      setState("error");
    }
  };

  return (
    <main className="mx-auto max-w-2xl px-4 pb-16">
      <section className="mt-6 flex items-center gap-4">
        <img src={bear} alt="문의를 받는 북극곰 로" width={1024} height={1024} className="h-20 w-20" />
        <div>
          <h1 className="font-display text-3xl font-extrabold text-primary">✉️ {t("contactTitle")}</h1>
          <p className="font-bold text-muted-foreground">{t("contactDesc")}</p>
        </div>
      </section>

      <form onSubmit={submit} className="card-pop mt-6 space-y-3 p-5">
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder={t("contactName")}
          maxLength={40}
          className="w-full rounded-2xl border-2 border-border bg-card px-4 py-3 font-bold outline-none focus:border-primary"
        />
        <input
          value={contact}
          onChange={(e) => setContact(e.target.value)}
          placeholder={t("contactWay")}
          maxLength={120}
          className="w-full rounded-2xl border-2 border-border bg-card px-4 py-3 font-bold outline-none focus:border-primary"
        />
        <textarea
          value={body}
          onChange={(e) => setBody(e.target.value)}
          placeholder={t("contactBody")}
          maxLength={2000}
          rows={6}
          className="w-full rounded-2xl border-2 border-border bg-card px-4 py-3 font-bold outline-none focus:border-primary"
        />
        <button
          type="submit"
          disabled={state === "sending" || body.trim().length < 2}
          className="btn-pop w-full bg-primary px-5 py-3 text-primary-foreground shadow-[0_4px_0_0_oklch(0.5_0.14_240)] disabled:opacity-40"
        >
          {t("send")}
        </button>
        {state === "done" && <p className="text-center font-extrabold text-success">🎉 {t("sent")}</p>}
        {state === "error" && <p className="text-center font-extrabold text-destructive">⚠️</p>}
      </form>
    </main>
  );
}
