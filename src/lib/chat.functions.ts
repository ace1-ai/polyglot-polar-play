import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { listChat, postChat, reactChat } from "./chat.server";

const idSchema = z.object({ viewerId: z.string().uuid().nullable() });

const postSchema = z.object({
  authorId: z.string().uuid(),
  name: z.string().max(24),
  flag: z.string().max(8),
  body: z.string().min(1).max(300),
});

const reactSchema = z.object({
  messageId: z.string().uuid(),
  actorId: z.string().uuid(),
  kind: z.enum(["like", "report"]),
});

export const getChat = createServerFn({ method: "POST" })
  .inputValidator((data: unknown) => idSchema.parse(data))
  .handler(async ({ data }) => listChat(data.viewerId));

export const sendChat = createServerFn({ method: "POST" })
  .inputValidator((data: unknown) => postSchema.parse(data))
  .handler(async ({ data }) => postChat(data));

export const reactToChat = createServerFn({ method: "POST" })
  .inputValidator((data: unknown) => reactSchema.parse(data))
  .handler(async ({ data }) => reactChat(data));
