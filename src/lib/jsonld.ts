import { SITE, SOCIALS } from "@data/site";
import type { FeatureAppearance, Release } from "@data/releases";
import type { VideoItem } from "@data/videos";
import { videoThumbnail } from "@data/videos";
import { getSiteUrl } from "./format";
import { absoluteUrl } from "./seo";

type Json = Record<string, unknown>;

export function musicGroupJsonLd(): Json {
  return {
    "@context": "https://schema.org",
    "@type": "MusicGroup",
    "@id": `${getSiteUrl()}/#artist`,
    name: SITE.name,
    alternateName: ["Jadoe From The Trap", "JadoeFROMTHETRAP"],
    url: getSiteUrl(),
    description: SITE.description,
    genre: ["Hip-Hop", "Rap"],
    image: `${getSiteUrl()}/opengraph-image`,
    logo: absoluteUrl("/icon-512.png"),
    sameAs: SOCIALS.map((s) => s.url),
  };
}

export function musicAlbumJsonLd(release: Release): Json {
  const artist = {
    "@type": "MusicGroup",
    "@id": `${getSiteUrl()}/#artist`,
    name: SITE.name,
    url: getSiteUrl(),
  };
  return {
    "@context": "https://schema.org",
    "@type": "MusicAlbum",
    name: release.title,
    url: absoluteUrl(`/music/${release.slug}`),
    datePublished: release.releaseDate,
    image: release.artworkUrl,
    albumProductionType: "https://schema.org/SingleRelease",
    numTracks: 1,
    byArtist: artist,
    recordLabel: release.label.replace(/^℗\s*/, ""),
    track: [
      {
        "@type": "MusicRecording",
        name: release.title,
        duration: isoTrackDuration(release.duration),
        byArtist: release.artists.map((name) => ({
          "@type": "MusicGroup",
          name,
        })),
        isrcCode: undefined,
      },
    ],
  };
}

export function featureAlbumJsonLd(feature: FeatureAppearance): Json {
  return {
    "@context": "https://schema.org",
    "@type": "MusicAlbum",
    name: feature.albumTitle,
    url: feature.links[0]?.url,
    datePublished: feature.releaseDate,
    image: feature.artworkUrl,
    byArtist: { "@type": "MusicGroup", name: feature.hostArtist },
    track: [
      {
        "@type": "MusicRecording",
        name: feature.trackTitle,
        duration: isoTrackDuration(feature.duration),
        byArtist: [
          { "@type": "MusicGroup", name: feature.hostArtist },
          ...feature.featuredArtists.map((name) => ({ "@type": "MusicGroup", name })),
        ],
      },
    ],
  };
}

export function videoObjectJsonLd(video: VideoItem): Json {
  return {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name: video.title,
    description: video.description,
    thumbnailUrl: [videoThumbnail(video)],
    uploadDate: video.uploadDate,
    url: absoluteUrl(`/videos/${video.slug}`),
    embedUrl: `https://www.youtube-nocookie.com/embed/${video.youtubeId}`,
    contentUrl: video.sourceUrl,
    publisher: {
      "@type": "Organization",
      name: video.channel,
      url: video.channelUrl,
      logo: absoluteUrl("/icon-512.png"),
    },
    about: { "@type": "MusicGroup", name: SITE.name },
  };
}

export function breadcrumbJsonLd(items: Array<{ name: string; path: string }>): Json {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

function isoTrackDuration(duration: string): string | undefined {
  const m = /^(\d+):([0-5]\d)$/.exec(duration);
  if (!m) return undefined;
  return `PT${Number(m[1])}M${Number(m[2])}S`;
}
