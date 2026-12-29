import type { Metadata } from "next";
import { PageIntro } from "@/components/site/PageIntro";
import { GalleryGrid } from "@/components/site/GalleryGrid";
import { GALLERY, galleryByKind } from "@data/gallery";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  path: "/gallery",
  title: "Gallery — Official cover art, video stills and interviews",
  description:
    "Official JadoeFromTheTrap cover art, official video thumbnails and interview stills in one gallery, each credited and linked to the official source it is hosted on.",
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
        lead={`Official cover art and official video thumbnails, hotlinked from Apple Music and YouTube and credited on every card. Nothing here is a stock photo, a generated portrait or an unverified image of the artist.`}
        meta={[`${artworkCount} covers of artwork`, `${stillCount} video stills`, `${pressCount} interview stills`]}
        line="Official gallery"
      />
      <section className="chapter chapter--chalk chapter--tight" aria-label="Gallery">
        <div className="wrap">
          <GalleryGrid items={GALLERY} />
          <div className="note-box">
            <span className="mono">About these images</span>
            <p>
              Cover art and video thumbnails belong to JadoeFromTheTrap and the credited publishers. They are shown here with credit and
              link straight to the official source. Personal Instagram photos are not embedded because their direct image addresses could
              not be verified as official; the Instagram account is linked on the Socials page instead.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
