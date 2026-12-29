import type { Metadata } from "next";
import { PageIntro } from "@/components/site/PageIntro";
import { GalleryGrid } from "@/components/site/GalleryGrid";
import { GALLERY, galleryByKind } from "@data/gallery";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  path: "/gallery",
  title: "Gallery — Official cover art, video stills and interviews",
  description:
    "Official JadoeFromTheTrap cover art, official video thumbnails and interview stills in one gallery.",
});

export default function GalleryPage() {
  const artworkCount = galleryByKind("artwork").length;
  const stillCount = galleryByKind("still").length;
  const pressCount = galleryByKind("press").length;
  return (
    <>
      <PageIntro
        index="06"
        kicker="Gallery"
        title={<>The <em>visuals.</em></>}
        lead="Official cover art, official video stills and interview stills in one gallery."
        meta={[`${artworkCount} covers of artwork`, `${stillCount} video stills`, `${pressCount} interview stills`]}
        line="Official gallery"
      />
      <section className="chapter chapter--chalk chapter--tight" aria-label="Gallery">
        <div className="wrap">
          <GalleryGrid items={GALLERY} />
        </div>
      </section>
    </>
  );
}
