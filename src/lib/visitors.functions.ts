import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { registerAndCount } from "./visitors.server";

export const registerVisit = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) => z.object({ id: z.string().uuid() }).parse(d))
  .handler(async ({ data }) => registerAndCount(data.id));
