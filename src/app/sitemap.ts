import type { MetadataRoute } from "next";
import { RELEASES } from "@data/releases";
import { VIDEOS } from "@data/videos";
import { getSiteUrl } from "@/lib/format";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = getSiteUrl();
  const now = new Date();
  const staticPaths: Array<[string, MetadataRoute.Sitemap[number]["changeFrequency"], number]> = [
    ["/", "weekly", 1],
    ["/music", "weekly", 0.9],
    ["/videos", "weekly", 0.9],
    ["/career", "monthly", 0.7],
    ["/collaborations", "monthly", 0.7],
    ["/gallery", "monthly", 0.6],
    ["/about", "monthly", 0.7],
    ["/news", "weekly", 0.7],
    ["/contact", "yearly", 0.8],
    ["/socials", "monthly", 0.6],
  ];
  return [
    ...staticPaths.map(([path, changeFrequency, priority]) => ({
      url: `${base}${path === "/" ? "" : path}`,
      lastModified: now,
      changeFrequency,
      priority,
    })),
    ...RELEASES.map((r) => ({
      url: `${base}/music/${r.slug}`,
      lastModified: new Date(`${r.releaseDate}T00:00:00Z`),
      changeFrequency: "monthly" as const,
      priority: r.featured ? 0.8 : 0.6,
    })),
    ...VIDEOS.map((v) => ({
      url: `${base}/videos/${v.slug}`,
      lastModified: new Date(`${v.uploadDate}T00:00:00Z`),
      changeFrequency: "monthly" as const,
      priority: v.featured ? 0.8 : 0.5,
    })),
  ];
}
