import { NextResponse } from "next/server";
import { contactConfig } from "@/lib/email";

export const runtime = "nodejs";

/** Reports configuration status only. No secrets are returned. */
export function GET() {
  const cfg = contactConfig();
  return NextResponse.json({
    status: "ok",
    time: new Date().toISOString(),
    contact: {
      configured: cfg.configured,
      mailtoConfigured: Boolean(cfg.mailto),
    },
  });
}
