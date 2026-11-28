import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { addNotice, assertCreator, listNoticeRows, removeNotice } from "./notices.server";

export type { Notice } from "./notices.server";

export const listNotices = createServerFn({ method: "GET" }).handler(async () => listNoticeRows());

/** 홈 화면 업데이트 알림용: 최신 공지 1건 */
export const latestNotice = createServerFn({ method: "GET" }).handler(async () => {
  const rows = await listNoticeRows();
  const top = rows.find((n) => n.pinned) ?? rows[0];
  if (!top) return null;
  return { id: top.id, title: top.title, body: top.body, pinned: top.pinned, created_at: top.created_at };
});

export const checkCreator = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) => z.object({ code: z.string().min(1).max(200) }).parse(d))
  .handler(async ({ data }) => {
    assertCreator(data.code);
    return { ok: true as const };
  });

export const createNotice = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) =>
    z
      .object({
        code: z.string().min(1).max(200),
        title: z.string().min(1).max(120),
        body: z.string().min(1).max(4000),
        pinned: z.boolean(),
      })
      .parse(d),
  )
  .handler(async ({ data }) => {
    assertCreator(data.code);
    return addNotice({ title: data.title, body: data.body, pinned: data.pinned });
  });

export const deleteNotice = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) => z.object({ code: z.string().min(1).max(200), id: z.string().uuid() }).parse(d))
  .handler(async ({ data }) => {
    assertCreator(data.code);
    return removeNotice(data.id);
  });
