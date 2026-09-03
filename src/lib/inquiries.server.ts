import { supabaseAdmin } from "@/integrations/supabase/client.server";

export type Inquiry = {
  id: string;
  name: string;
  contact: string;
  body: string;
  handled: boolean;
  created_at: string;
};

export async function addInquiryRow(input: { name: string; contact: string; body: string }) {
  await supabaseAdmin.from("inquiries").insert({
    name: input.name.slice(0, 40) || "Learner",
    contact: input.contact.slice(0, 120),
    body: input.body.slice(0, 2000),
  });
  return { ok: true as const };
}

export async function listInquiryRows(): Promise<Inquiry[]> {
  const { data } = await supabaseAdmin
    .from("inquiries")
    .select("id,name,contact,body,handled,created_at")
    .order("created_at", { ascending: false })
    .limit(100);
  return (data ?? []) as Inquiry[];
}

export async function markInquiryHandled(id: string) {
  await supabaseAdmin.from("inquiries").update({ handled: true }).eq("id", id);
  return listInquiryRows();
}
