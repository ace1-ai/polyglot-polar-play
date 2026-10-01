import { supabaseAdmin } from "@/integrations/supabase/client.server";

export const VIEW_BASE = 118;

export async function registerAndCount(id: string | null) {
  if (id) await supabaseAdmin.from("visitors").upsert({ id }, { onConflict: "id", ignoreDuplicates: true });
  const { count } = await supabaseAdmin.from("visitors").select("id", { count: "exact", head: true });
  return { views: VIEW_BASE + (count ?? 0) };
}
