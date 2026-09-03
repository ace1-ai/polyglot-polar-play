import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { assertCreator } from "./notices.server";
import { addInquiryRow, listInquiryRows, markInquiryHandled } from "./inquiries.server";

export const sendInquiry = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) =>
    z
      .object({
        name: z.string().max(40).default("Learner"),
        contact: z.string().max(120).default(""),
        body: z.string().min(2).max(2000),
      })
      .parse(d),
  )
  .handler(async ({ data }) => addInquiryRow(data));

export const listInquiries = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) => z.object({ code: z.string().min(1).max(200) }).parse(d))
  .handler(async ({ data }) => {
    assertCreator(data.code);
    return listInquiryRows();
  });

export const resolveInquiry = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) =>
    z.object({ code: z.string().min(1).max(200), id: z.string().uuid() }).parse(d),
  )
  .handler(async ({ data }) => {
    assertCreator(data.code);
    return markInquiryHandled(data.id);
  });
