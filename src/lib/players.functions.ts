import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { fetchBoard, heartbeatAndFetch } from "./players.server";

const schema = z.object({
  id: z.string().uuid(),
  name: z.string().min(1).max(24),
  flag: z.string().max(8),
  xp: z.number().int().min(0),
  streak: z.number().int().min(0),
  learning: z.string().max(8).nullable(),
});

export const heartbeat = createServerFn({ method: "POST" })
  .inputValidator((data: unknown) => schema.parse(data))
  .handler(async ({ data }) => heartbeatAndFetch(data));

export const getBoard = createServerFn({ method: "GET" }).handler(async () => fetchBoard());
