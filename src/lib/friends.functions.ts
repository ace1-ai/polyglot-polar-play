import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";

const input = z.object({
  action: z.enum(["register", "list", "request", "accept", "remove"]),
  target: z.string().uuid().optional(),
  name: z.string().min(1).max(24).default("Learner"),
  avatar: z.enum(["bear", "coventry", "hull", "ipswich"]).default("bear"),
}).superRefine((value, ctx) => {
  if (["request", "accept", "remove"].includes(value.action) && !value.target) ctx.addIssue({ code: "custom", message: "친구 코드를 확인해 주세요." });
});
export type FriendList = { code: string | null; items: { id: string; incoming: boolean; status: "pending" | "accepted"; name: string; avatar: string }[] };

export const manageFriends = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((value: unknown) => input.parse(value))
  .handler(async ({ data, context }): Promise<FriendList> => {
    const { data: result, error } = await context.supabase.rpc("manage_friends", {
      action: data.action, display_name: data.name, avatar_code: data.avatar,
      ...(data.target ? { target: data.target } : {}),
    });
    if (error) throw new Error(data.action === "request" ? "친구 코드를 확인해 주세요. 친구도 친구 페이지를 한 번 열어야 합니다." : "친구 목록을 처리하지 못했어요. 다시 시도해 주세요.");
    return result as unknown as FriendList;
  });