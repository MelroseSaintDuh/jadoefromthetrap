/**
 * Gallery: official cover art, official video thumbnails and interview stills.
 *
 * Every image is hotlinked from its official public source (Apple Music /
 * iTunes artwork or YouTube thumbnails) and links back to that source with a
 * credit. No unofficial photographs are used. Video thumbnails are listed by
 * their published title; the credits shown are the ones visible on each video.
 */

import { FEATURES, RELEASES_NEWEST_FIRST } from "./releases";
import { VIDEOS_NEWEST_FIRST, videoThumbnail } from "./videos";

export type GalleryKind = "artwork" | "still" | "press";

export interface GalleryItem {
  id: string;
  kind: GalleryKind;
  title: string;
  meta: string;
  image: string;
  alt: string;
  credit: string;
  sourceUrl: string;
  href?: string;
}

export const GALLERY_KIND_LABEL: Record<GalleryKind, string> = {
  artwork: "Cover art",
  still: "Video stills",
  press: "Interviews",
};

export const GALLERY: GalleryItem[] = [
  ...RELEASES_NEWEST_FIRST.map<GalleryItem>((r) => ({
    id: `art-${r.slug}`,
    kind: "artwork",
    title: r.shortTitle,
    meta: `${r.kind} · ${r.releaseDate.slice(0, 4)}`,
    image: r.artworkUrl,
    alt: `Official cover art for “${r.shortTitle}” by JadoeFromTheTrap`,
    credit: "Cover art via Apple Music",
    sourceUrl: r.sourceUrl,
    href: `/music/${r.slug}`,
  })),
  ...FEATURES.map<GalleryItem>((f) => ({
    id: `art-${f.slug}`,
    kind: "artwork",
    title: f.albumTitle,
    meta: `Featured appearance · ${f.hostArtist}`,
    image: f.artworkUrl,
    alt: `Cover art for “${f.albumTitle}” by ${f.hostArtist}, featuring JadoeFromTheTrap on “${f.trackTitle}”`,
    credit: `Cover art via Apple Music`,
    sourceUrl: f.sourceUrl,
    href: "/collaborations",
  })),
  ...VIDEOS_NEWEST_FIRST.filter((v) => v.category !== "audio").map<GalleryItem>((v) => ({
    id: `still-${v.slug}`,
    kind: v.category === "interview" ? "press" : "still",
    title: v.displayTitle,
    meta: `${v.channel} · ${v.uploadDate.slice(0, 4)}`,
    image: videoThumbnail(v),
    alt: `Official thumbnail for “${v.displayTitle}” from the ${v.channel} video`,
    credit: `Thumbnail via ${v.channel} on YouTube`,
    sourceUrl: v.sourceUrl,
    href: `/videos/${v.slug}`,
  })),
];

export function galleryByKind(kind: GalleryKind): GalleryItem[] {
  return GALLERY.filter((g) => g.kind === kind);
}
