import type { Metadata } from "next";
import { SITE } from "@data/site";
import { getSiteUrl } from "./format";

export interface PageMetaInput {
  path: string;
  title: string;
  description: string;
  /** Absolute image URL. Defaults to the generated Open Graph image. */
  image?: string | null;
  type?: "website" | "article" | "music.musician";
  noindex?: boolean;
}

export function absoluteUrl(path: string): string {
  const base = getSiteUrl();
  return `${base}${path === "/" ? "" : path}`;
}

export function buildPageMetadata({
  path,
  title,
  description,
  image,
  type = "website",
  noindex = false,
}: PageMetaInput): Metadata {
  const url = absoluteUrl(path);
  const ogImage = image ?? `${getSiteUrl()}/opengraph-image`;
  const fullTitle = path === "/" ? title : `${title} | ${SITE.name}`;
  return {
    title: path === "/" ? { absolute: title } : title,
    description,
    keywords: [...SITE.keywords],
    alternates: { canonical: url },
    robots: noindex ? { index: false, follow: false } : { index: true, follow: true },
    openGraph: {
      type: type === "music.musician" ? "website" : type,
      siteName: SITE.name,
      locale: SITE.locale,
      title: fullTitle,
      description,
      url,
      images: [{ url: ogImage, width: 1200, height: 630, alt: `${SITE.name} — ${title}` }],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [ogImage],
    },
  };
}
