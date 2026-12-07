import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { contact } from "./content";

// Required-field messages are the original site's own.
export const inquirySchema = z.object({
  firstName: z.string().trim().min(1, contact.errors.firstName).max(100),
  lastName: z.string().trim().min(1, contact.errors.lastName).max(100),
  email: z
    .string()
    .trim()
    .min(1, contact.errors.email)
    .email("Please enter a valid email address.")
    .max(254),
  inquiry: z.union([z.literal(""), z.enum(contact.inquiryTypes)]),
  comments: z.string().trim().max(5000, "Please keep comments under 5,000 characters."),
  // Honeypot: real visitors never see or fill this field.
  website: z.string().max(500).optional(),
});

export type Inquiry = z.infer<typeof inquirySchema>;

export type InquiryResult = { ok: true } | { ok: false; reason: "not_configured" | "send_failed" };

/**
 * Delivers website inquiries by email through Resend (https://resend.com), routed by inquiry type
 * exactly as the original hargraveelectric.com form did.
 *
 * Configure in Lovable → Secrets:
 *   RESEND_API_KEY       – Resend API key (required)
 *   CONTACT_FROM_EMAIL   – verified sender, e.g. "Hargrave Electric <web@hargraveelectric.com>"
 *   CONTACT_TO_EMAIL     – optional: overrides routing and sends every inquiry to this inbox (testing)
 */
export const submitInquiry = createServerFn({ method: "POST" })
  .validator((input: unknown) => inquirySchema.parse(input))
  .handler(async ({ data }): Promise<InquiryResult> => {
    if (data.website) return { ok: true }; // silently drop bots

    // Routing copied from the original form's option values. Kept inside the handler so it
    // is compiled into the server bundle only.
    const routes: Record<string, string> = {
      General: "bryan@hargraveelectric.com",
      Accounting: "lee@hargraveelectric.com",
      "Service and Repair": "jimmy@hargraveelectric.com",
    };

    const apiKey = process.env["RESEND_API_KEY"];
    const override = process.env["CONTACT_TO_EMAIL"];
    const from =
      process.env["CONTACT_FROM_EMAIL"] ?? "Hargrave Electric Website <onboarding@resend.dev>";
    if (!apiKey) {
      console.warn("[contact] RESEND_API_KEY not set; inquiry not delivered.");
      return { ok: false, reason: "not_configured" };
    }

    const to = override
      ? override.split(",").map((s) => s.trim())
      : [routes[data.inquiry || contact.inquiryDefault] ?? routes["General"]!];

    const text = [
      `First Name: ${data.firstName}`,
      `Last Name: ${data.lastName}`,
      `Email: ${data.email}`,
      `${contact.inquiryLabel} ${data.inquiry || contact.inquiryNone}`,
      "",
      "Additional Comments:",
      data.comments || "(none)",
    ].join("\n");

    try {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          from,
          to,
          reply_to: data.email,
          subject: `Website inquiry${data.inquiry ? ` (${data.inquiry})` : ""} — ${data.firstName} ${data.lastName}`,
          text,
        }),
      });
      if (!res.ok) {
        console.error("[contact] Resend error", res.status, await res.text());
        return { ok: false, reason: "send_failed" };
      }
      return { ok: true };
    } catch (err) {
      console.error("[contact] delivery failed", err);
      return { ok: false, reason: "send_failed" };
    }
  });
