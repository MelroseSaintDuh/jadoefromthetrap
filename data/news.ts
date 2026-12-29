/**
 * News: dated release announcements, videos, features and interviews.
 * Every entry is generated from the release, video and feature records so
 * nothing is duplicated or invented. Each entry links to its source.
 */

import { FEATURES, RELEASES } from "./releases";
import { VIDEOS, VIDEO_CATEGORY_LABEL } from "./videos";

export type NewsType = "release" | "video" | "feature" | "interview";

export interface NewsItem {
  id: string;
  date: string;
  type: NewsType;
  title: string;
  summary: string;
  href?: string;
  sourceLabel: string;
  sourceUrl: string;
}

const items: NewsItem[] = [];

for (const r of RELEASES) {
  items.push({
    id: `release-${r.slug}`,
    date: r.releaseDate,
    type: "release",
    title: `New ${r.kind.toLowerCase()}: ${r.title}`,
    summary: r.summary,
    href: `/music/${r.slug}`,
    sourceLabel: "Apple Music",
    sourceUrl: r.sourceUrl,
  });
}

for (const v of VIDEOS) {
  items.push({
    id: `video-${v.slug}`,
    date: v.uploadDate,
    type: v.category === "interview" ? "interview" : "video",
    title: `${VIDEO_CATEGORY_LABEL[v.category]}: ${v.displayTitle}`,
    summary: v.description,
    href: `/videos/${v.slug}`,
    sourceLabel: "YouTube",
    sourceUrl: v.sourceUrl,
  });
}

for (const f of FEATURES) {
  items.push({
    id: `feature-${f.slug}`,
    date: f.releaseDate,
    type: "feature",
    title: `Featured appearance: ${f.trackTitle}`,
    summary: f.summary,
    href: `/collaborations#${f.slug}`,
    sourceLabel: "Apple Music",
    sourceUrl: f.sourceUrl,
  });
}

export const NEWS: NewsItem[] = items.sort((a, b) => b.date.localeCompare(a.date));

export const NEWS_TYPE_LABEL: Record<NewsType, string> = {
  release: "Release",
  video: "Video",
  feature: "Feature",
  interview: "Interview",
};

export const NEWS_YEARS: number[] = Array.from(
  new Set(NEWS.map((n) => Number(n.date.slice(0, 4)))),
).sort((a, b) => b - a);
