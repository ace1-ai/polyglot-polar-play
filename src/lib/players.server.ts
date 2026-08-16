import { supabaseAdmin } from "@/integrations/supabase/client.server";

export type BoardRow = {
  id: string;
  name: string;
  flag: string;
  xp: number;
  streak: number;
  learning: string | null;
  last_seen: string;
};

export async function heartbeatAndFetch(input: {
  id: string;
  name: string;
  flag: string;
  xp: number;
  streak: number;
  learning: string | null;
}) {
  const db = supabaseAdmin;
  await db.from("players").upsert(
    {
      id: input.id,
      name: input.name.slice(0, 24),
      flag: input.flag.slice(0, 8),
      xp: Math.max(0, Math.min(input.xp, 10_000_000)),
      streak: Math.max(0, Math.min(input.streak, 10_000)),
      learning: input.learning ? input.learning.slice(0, 8) : null,
      last_seen: new Date().toISOString(),
    },
    { onConflict: "id" },
  );
  return fetchBoard();
}

export async function fetchBoard() {
  const db = supabaseAdmin;
  const since = new Date(Date.now() - 5 * 60 * 1000).toISOString();
  const { data } = await db
    .from("players")
    .select("id,name,flag,xp,streak,learning,last_seen")
    .gte("last_seen", since)
    .order("xp", { ascending: false })
    .limit(50);
  const rows = (data ?? []) as BoardRow[];
  return { rows, online: rows.length };
}
