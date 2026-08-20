import { supabaseAdmin } from "@/integrations/supabase/client.server";

export type ChatRow = {
  id: string;
  author_id: string;
  name: string;
  flag: string;
  body: string;
  likes: number;
  created_at: string;
};

export type ChatState = { rows: ChatRow[]; bannedUntil: string | null };

const BAN_MS = 7 * 24 * 60 * 60 * 1000;

async function banUntil(userId: string): Promise<string | null> {
  const { data } = await supabaseAdmin
    .from("chat_bans")
    .select("until")
    .eq("user_id", userId)
    .maybeSingle();
  if (!data) return null;
  return new Date(data.until).getTime() > Date.now() ? data.until : null;
}

export async function listChat(viewerId: string | null): Promise<ChatState> {
  const { data } = await supabaseAdmin
    .from("chat_messages")
    .select("id,author_id,name,flag,body,likes,created_at")
    .eq("hidden", false)
    .order("created_at", { ascending: false })
    .limit(60);
  const rows = ((data ?? []) as ChatRow[]).reverse();
  return { rows, bannedUntil: viewerId ? await banUntil(viewerId) : null };
}

export async function postChat(input: {
  authorId: string;
  name: string;
  flag: string;
  body: string;
}): Promise<ChatState> {
  const until = await banUntil(input.authorId);
  if (until) return { ...(await listChat(input.authorId)), bannedUntil: until };
  const body = input.body.trim().slice(0, 300);
  if (body) {
    await supabaseAdmin.from("chat_messages").insert({
      author_id: input.authorId,
      name: input.name.slice(0, 24) || "Learner",
      flag: input.flag.slice(0, 8),
      body,
    });
  }
  return listChat(input.authorId);
}

export async function reactChat(input: {
  messageId: string;
  actorId: string;
  kind: "like" | "report";
}): Promise<ChatState> {
  const { error } = await supabaseAdmin
    .from("chat_reactions")
    .insert({ message_id: input.messageId, actor_id: input.actorId, kind: input.kind });

  // Duplicate reaction (same person, same message) is ignored.
  if (!error) {
    const { data: msg } = await supabaseAdmin
      .from("chat_messages")
      .select("id,author_id,likes,reports")
      .eq("id", input.messageId)
      .maybeSingle();

    if (msg) {
      if (input.kind === "like") {
        await supabaseAdmin
          .from("chat_messages")
          .update({ likes: msg.likes + 1 })
          .eq("id", msg.id);
      } else {
        const reports = msg.reports + 1;
        await supabaseAdmin
          .from("chat_messages")
          .update({ reports, hidden: true })
          .eq("id", msg.id);
        await supabaseAdmin.from("chat_bans").upsert(
          {
            user_id: msg.author_id,
            until: new Date(Date.now() + BAN_MS).toISOString(),
            reason: "report",
          },
          { onConflict: "user_id" },
        );
      }
    }
  }
  return listChat(input.actorId);
}
