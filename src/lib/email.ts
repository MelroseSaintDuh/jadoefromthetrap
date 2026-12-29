import { Resend } from "resend";
import { CONTACT_TOPICS, SITE, type ContactTopic } from "@data/site";

export type ContactEmailResult =
  | { status: "sent"; id: string | null }
  | { status: "not_configured"; error: string }
  | { status: "failed"; error: string };

export interface ContactMessage {
  name: string;
  email: string;
  company?: string;
  topic: ContactTopic;
  message: string;
}

/** Runtime configuration read on the server only. Never exposed to the client. */
export function contactConfig() {
  const apiKey = (process.env.RESEND_API_KEY || "").trim();
  const to = (process.env.CONTACT_TO_EMAIL || "").trim();
  const from = (process.env.CONTACT_FROM_EMAIL || "JadoeFromTheTrap Website <onboarding@resend.dev>").trim();
  return {
    apiKey,
    to,
    from,
    configured: Boolean(apiKey && to),
    /** Address safe to show in a mailto fallback. */
    mailto: to && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(to) ? to : null,
  };
}

const topicLabel = (topic: string) =>
  CONTACT_TOPICS.find((t) => t.value === topic)?.label ?? topic;

export function buildContactEmail(msg: ContactMessage) {
  const subject = `[${SITE.name} site] ${topicLabel(msg.topic)} — ${msg.name}`;
  const rows: Array<[string, string]> = [
    ["Name", msg.name],
    ["Email", msg.email],
    ["Company / organisation", msg.company || "—"],
    ["Topic", topicLabel(msg.topic)],
  ];
  const trs = rows
    .map(
      ([k, v]) =>
        `<tr><td style="padding:8px 12px 8px 0;font:600 13px Arial,Helvetica,sans-serif;color:#5B6068;vertical-align:top;white-space:nowrap">${escapeHtml(k)}</td><td style="padding:8px 0;font:15px/1.55 Arial,Helvetica,sans-serif;color:#0B0B0D">${escapeHtml(v)}</td></tr>`,
    )
    .join("");
  const html = `<!doctype html><html><body style="margin:0;padding:24px;background:#F1F0EC">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:640px;margin:0 auto;background:#ffffff;border-top:8px solid #D8232A">
    <tr><td style="padding:24px 24px 6px;font:900 24px/1.05 Arial,Helvetica,sans-serif;color:#0B0B0D;text-transform:uppercase">New inquiry from the website</td></tr>
    <tr><td style="padding:0 24px 10px;font:13px Arial,Helvetica,sans-serif;color:#5B6068">${escapeHtml(SITE.name)} — contact form</td></tr>
    <tr><td style="padding:0 24px 20px"><table role="presentation" width="100%" cellspacing="0" cellpadding="0">${trs}</table></td></tr>
    <tr><td style="padding:0 24px 26px"><div style="font:600 13px Arial,Helvetica,sans-serif;color:#5B6068;margin-bottom:6px">Message</div><div style="font:15px/1.6 Arial,Helvetica,sans-serif;color:#0B0B0D;white-space:pre-wrap">${escapeHtml(msg.message)}</div></td></tr>
    <tr><td style="padding:18px 24px 24px;font:13px/1.5 Arial,Helvetica,sans-serif;color:#5B6068;border-top:1px solid #E4E2DC">Reply directly to this email to answer ${escapeHtml(msg.name)} at ${escapeHtml(msg.email)}.</td></tr>
  </table></body></html>`;
  const text = [
    `New inquiry from the ${SITE.name} website`,
    `Name: ${msg.name}`,
    `Email: ${msg.email}`,
    `Company: ${msg.company || "—"}`,
    `Topic: ${topicLabel(msg.topic)}`,
    "",
    msg.message,
  ].join("\n");
  return { subject, html, text };
}

function escapeHtml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/** Sends a contact inquiry through Resend. Never claims success unless Resend accepts it. */
export async function sendContactEmail(msg: ContactMessage): Promise<ContactEmailResult> {
  const cfg = contactConfig();
  if (!cfg.configured) {
    return { status: "not_configured", error: "RESEND_API_KEY or CONTACT_TO_EMAIL is not configured." };
  }
  try {
    const resend = new Resend(cfg.apiKey);
    const { subject, html, text } = buildContactEmail(msg);
    const result = await resend.emails.send({
      from: cfg.from,
      to: [cfg.to],
      replyTo: msg.email,
      subject,
      html,
      text,
    });
    if (result.error) {
      return { status: "failed", error: result.error.message?.slice(0, 300) || "Resend rejected the message." };
    }
    return { status: "sent", id: result.data?.id ?? null };
  } catch (err) {
    return { status: "failed", error: err instanceof Error ? err.message.slice(0, 300) : "Email send failed." };
  }
}
