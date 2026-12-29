/**
 * Career timeline built from the same records as Music, Videos and News.
 * Only dated, sourced events are included.
 */

import { FEATURES, RELEASES } from "./releases";
import { SHOWS } from "./shows";
import { VIDEOS } from "./videos";

export type TimelineKind = "release" | "video" | "feature" | "interview" | "show";

export interface TimelineEvent {
  id: string;
  date: string;
  year: number;
  kind: TimelineKind;
  title: string;
  description: string;
  href?: string;
  sourceLabel: string;
  sourceUrl: string;
}

const events: TimelineEvent[] = [];

for (const r of RELEASES) {
  events.push({
    id: `release-${r.slug}`,
    date: r.releaseDate,
    year: Number(r.releaseDate.slice(0, 4)),
    kind: "release",
    title: `Releases “${r.title}”`,
    description: `${r.kind} · ${r.label} · ${r.duration}. ${r.summary}`,
    href: `/music/${r.slug}`,
    sourceLabel: "Apple Music",
    sourceUrl: r.sourceUrl,
  });
}

for (const v of VIDEOS) {
  const isInterview = v.category === "interview";
  events.push({
    id: `video-${v.slug}`,
    date: v.uploadDate,
    year: Number(v.uploadDate.slice(0, 4)),
    kind: isInterview ? "interview" : "video",
    title: isInterview ? `Interview: ${v.displayTitle}` : `Video: ${v.displayTitle}`,
    description: `${v.description}${v.credits.length ? ` Credits: ${v.credits.join("; ")}.` : ""}`,
    href: `/videos/${v.slug}`,
    sourceLabel: "YouTube",
    sourceUrl: v.sourceUrl,
  });
}

for (const f of FEATURES) {
  events.push({
    id: `feature-${f.slug}`,
    date: f.releaseDate,
    year: Number(f.releaseDate.slice(0, 4)),
    kind: "feature",
    title: `Featured on “${f.trackTitle}”`,
    description: f.summary,
    href: `/collaborations#${f.slug}`,
    sourceLabel: "Apple Music",
    sourceUrl: f.sourceUrl,
  });
}

for (const s of SHOWS) {
  events.push({
    id: `show-${s.slug}`,
    date: s.date,
    year: Number(s.date.slice(0, 4)),
    kind: "show",
    title: s.title,
    description: `${s.summary} Announced ${s.announcedLabel}.`,
    sourceLabel: s.sourceLabel,
    sourceUrl: s.sourceUrl,
  });
}

export const TIMELINE: TimelineEvent[] = events.sort((a, b) => a.date.localeCompare(b.date));

export const TIMELINE_YEARS: number[] = Array.from(new Set(TIMELINE.map((e) => e.year))).sort(
  (a, b) => b - a,
);

export function timelineForYear(year: number): TimelineEvent[] {
  return TIMELINE.filter((e) => e.year === year);
}

/** Verified counts used in summaries. Derived, never hand-typed. */
export const STATS = {
  ownReleases: RELEASES.length,
  ownSingles: RELEASES.filter((r) => r.kind === "Single").length,
  freestyles: RELEASES.filter((r) => r.kind === "Freestyle").length,
  featureAppearances: FEATURES.length,
  videos: VIDEOS.length,
  shows: SHOWS.length,
  officialChannelVideos: VIDEOS.filter((v) => v.channel === "JadoeFromTheTrap").length,
  interviews: VIDEOS.filter((v) => v.category === "interview").length,
  firstYear: Number(RELEASES[0].releaseDate.slice(0, 4)),
  latestYear: Number(RELEASES[RELEASES.length - 1].releaseDate.slice(0, 4)),
};
