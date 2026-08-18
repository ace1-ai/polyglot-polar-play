import { supabaseAdmin } from "@/integrations/supabase/client.server";

export type Notice = {
  id: string;
  title: string;
  body: string;
  pinned: boolean;
  created_at: string;
};

export async function listNoticeRows(): Promise<Notice[]> {
  const { data } = await supabaseAdmin
    .from("notices")
    .select("id,title,body,pinned,created_at")
    .order("pinned", { ascending: false })
    .order("created_at", { ascending: false })
    .limit(50);
  return (data ?? []) as Notice[];
}

export function assertCreator(code: string) {
  const expected = process.env["NOTICE_ADMIN_CODE"];
  if (!expected) throw new Error("Creator passcode is not configured.");
  if (code !== expected) throw new Error("Wrong creator passcode.");
}

export async function addNotice(input: { title: string; body: string; pinned: boolean }) {
  await supabaseAdmin.from("notices").insert({
    title: input.title.slice(0, 120),
    body: input.body.slice(0, 4000),
    pinned: input.pinned,
  });
  return listNoticeRows();
}

export async function removeNotice(id: string) {
  await supabaseAdmin.from("notices").delete().eq("id", id);
  return listNoticeRows();
}
