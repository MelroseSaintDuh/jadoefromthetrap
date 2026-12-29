export function formatDate(
  value: string | null | undefined,
  opts?: { month?: "short" | "long"; year?: boolean },
): string {
  if (!value) return "";
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return "";
  return d.toLocaleDateString("en-US", {
    month: opts?.month ?? "short",
    day: "numeric",
    year: opts?.year === false ? undefined : "numeric",
    timeZone: "UTC",
  });
}

export function formatYear(value: string | null | undefined): string {
  if (!value) return "";
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return value.slice(0, 4);
  return String(d.getUTCFullYear());
}

/** Formats a number of seconds as m:ss for the music player. */
export function formatSeconds(seconds: number | null | undefined): string {
  const total = Math.max(0, Math.floor(seconds || 0));
  const m = Math.floor(total / 60);
  const s = total % 60;
  return `${m}:${String(s).padStart(2, "0")}`;
}

export function formatDuration(ms: number | null | undefined): string {
  if (!ms || ms <= 0) return "";
  const total = Math.round(ms / 1000);
  const m = Math.floor(total / 60);
  const s = total % 60;
  return `${m}:${String(s).padStart(2, "0")}`;
}

/** Converts "2:14" to an ISO 8601 duration ("PT2M14S") for structured data. */
export function isoTrackDuration(duration: string): string | undefined {
  const m = /^(\d+):([0-5]\d)$/.exec(duration);
  if (!m) return undefined;
  return `PT${Number(m[1])}M${Number(m[2])}S`;
}

export function getSiteUrl(): string {
  const raw =
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "http://localhost:3000");
  return raw.replace(/\/+$/, "");
}

export function cn(...parts: Array<string | false | null | undefined>): string {
  return parts.filter(Boolean).join(" ");
}
