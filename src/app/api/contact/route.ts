import { NextResponse } from "next/server";
import { contactSchema, toFieldErrors, isSpamTiming } from "@/lib/validation";
import { contactConfig, sendContactEmail } from "@/lib/email";
import { hitContactRateLimit } from "@/lib/rate-limit";
import type { ContactInput } from "@/lib/validation";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function clientIp(req: Request): string {
  const fwd = req.headers.get("x-forwarded-for");
  if (fwd) return fwd.split(",")[0].trim();
  return req.headers.get("x-real-ip") || "unknown";
}

export async function POST(req: Request) {
  const cfg = contactConfig();
  if (!cfg.configured) {
    return NextResponse.json(
      {
        ok: false,
        error: "not_configured",
        message: "The contact inbox is not configured yet. Use the direct contact link instead.",
      },
      { status: 503 },
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "invalid_json", message: "Send a valid JSON body." }, { status: 400 });
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: "validation", message: "Check the highlighted fields.", fieldErrors: toFieldErrors(parsed.error) },
      { status: 422 },
    );
  }

  const data = parsed.data;

  // Honeypot: bots that fill the hidden "website" field get a quiet success and nothing is sent.
  if (data.website) {
    return NextResponse.json({ ok: true, id: null });
  }

  // Timing check: submissions completed in under two seconds (or with a stale/missing stamp) are refused.
  if (isSpamTiming(data.form_started_at)) {
    return NextResponse.json(
      {
        ok: false,
        error: "validation",
        message: "Please take a moment to complete the form, then send again.",
        fieldErrors: { message: "Submit the form again after a couple of seconds." },
      },
      { status: 422 },
    );
  }

  const limit = hitContactRateLimit(clientIp(req));
  if (!limit.allowed) {
    return NextResponse.json(
      { ok: false, error: "rate_limited", message: `Too many messages. Try again in ${limit.retryAfterSeconds} seconds.` },
      { status: 429, headers: { "Retry-After": String(limit.retryAfterSeconds) } },
    );
  }

  const msg: ContactInput = data;
  const result = await sendContactEmail({
    name: msg.name,
    email: msg.email,
    company: msg.company,
    topic: msg.topic as "booking" | "business" | "press" | "collaboration",
    message: msg.message,
  });

  if (result.status === "sent") {
    return NextResponse.json({ ok: true, id: result.id });
  }
  if (result.status === "not_configured") {
    return NextResponse.json(
      { ok: false, error: "not_configured", message: "The contact inbox is not configured yet." },
      { status: 503 },
    );
  }
  return NextResponse.json(
    { ok: false, error: "send_failed", message: "The message could not be sent right now. Please try again shortly." },
    { status: 502 },
  );
}
