import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { PageIntro } from "@/components/site/PageIntro";
import { JsonLd } from "@/components/site/JsonLd";
import { Reveal } from "@/components/site/Reveal";
import { BrandMark } from "@/components/ui/BrandMark";
import { ArrowRightIcon, ArrowUpRightIcon } from "@/components/ui/Icons";
import { STATS } from "@data/career";
import { getVideo, videoThumbnail } from "@data/videos";
import { SOCIALS } from "@data/site";
import { buildPageMetadata } from "@/lib/seo";
import { breadcrumbJsonLd, musicGroupJsonLd } from "@/lib/jsonld";

export const metadata: Metadata = buildPageMetadata({
  path: "/about",
  title: "About — Biography, music and videos",
  description:
    "Who is JadoeFromTheTrap? A short biography: the singles catalogue, official videos, label credits, collaborators and published interviews.",
});

export default function AboutPage() {
  const still = getVideo("how-you-doing");
  return (
    <>
      <JsonLd
        data={[
          musicGroupJsonLd(),
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "About", path: "/about" },
          ]),
        ]}
      />
      <PageIntro
        index="07"
        kicker="About"
        title={<>Who is <em>Jadoe?</em></>}
        lead="A short biography: the music, the videos, the label credits on her releases and her collaborators."
        meta={["Hip-hop / rap", `On record since ${STATS.firstYear}`, "Biography"]}
        line="Biography"
      />

      <section className="chapter chapter--chalk chapter--tight">
        <div className="wrap story-bio__grid">
          <Reveal className="story-bio__copy">
            <p>
              JadoeFromTheTrap is a hip-hop and rap artist whose music has been published publicly since 2022. Her releases appear on
              Apple Music, Spotify, Amazon Music, Audiomack and YouTube under the names JadoeFromTheTrap and JadoeFROMTHETRAP.
            </p>
            <p>
              The first single, “Get it &amp; go”, arrived on 17 July 2022, five days before its official music video. “Stand On It” followed as a
              video in October 2022, and “TRAP SEASON”, a collaboration with Cache Capri, closed the year as her first released feature. In 2023
              she released the solo singles “Felony” and “Trap Back Open”, the latter with an official video directed by Marcel Richardson and shot
              by BOSSWALD, and published the “Princess Diana Freestyle” video.
            </p>
            <p>
              2024 brought “Alright, ok” with Cache Capri and its official video, the “Do It” video and the freestyle single “Slide (FREESTYLE)”.
              In 2025 she released “CEO” and its official video, shot by EliShotEm717, followed by “Bring Yo Friends” with Lil Kurr, “Shot&apos;O&apos;Clock”
              and its video directed by Eli ShotEm and CM Ghapo, “3AM” with BuggUp and “BOPS” with CelNoLackin. In November 2025 she was also a
              featured artist, alongside SMYKEENO, on Vic Taur&apos;s “Show me dat”.
            </p>

            <h2>2026 and the FROMTHETRAP imprint</h2>
            <p>
              In 2026 the release run continued with “How You Doing”, “Burn me out”, “Move Bitch” with Cache Capri and its official visualizer,
              “OKAY!” and an Okay! mic performance published with TracksondaTrack, “BAND 4 BAND”, and the HBK Dinero album track “Presidental”,
              which credits JadoeFromTheTrap as a featured artist.
            </p>
            <p>
              The last three singles of the year — “Exotic” (6 November), “Doing Enough” (20 November) and “Stay In Ya Lane” (4 December) — carry
              the phonographic copyright line “FROMTHETRAP Ent // Untitledexport Records”. Earlier singles credit “4117098 Records DK”. “Doing
              Enough” received an official video directed by Eli ShotEm on 18 December 2026. That is {STATS.ownReleases} own singles on record and{" "}
              {STATS.videos} videos in the archive, including two interviews published by 4x4 Productions in 2026.
            </p>

            <h2>Videos and collaborators</h2>
            <p>
              Her official videos have been shot or directed by Eli ShotEm (EliShotEm717), CM Ghapo, Marcel Richardson and BOSSWALD. Featured
              artists on her released singles are Cache Capri (three singles), Lil Kurr, BuggUp and CelNoLackin. A collaboration is a credit on a
              song or video and nothing more: this site makes no claim about management, label ownership or business affiliation.
            </p>

            <aside className="about-note" aria-label="Note about a published interview">
              <span className="mono">Note</span>
              <p>In a 2026 4x4 Productions interview she spoke about making music while battling cancer.</p>
              <p className="about-note__links">
                <a href="https://www.youtube.com/watch?v=8voovb-HBvs" target="_blank" rel="noopener noreferrer">
                  Interview on YouTube <ArrowUpRightIcon width={13} height={13} />
                </a>
                <a href="https://www.instagram.com/4x4shotthat/reel/DcuK0lAxzD_/" target="_blank" rel="noopener noreferrer">
                  Instagram post by @4x4shotthat <ArrowUpRightIcon width={13} height={13} />
                </a>
                <Link href="/videos/interview-cancer">Interview entry on Videos</Link>
              </p>
            </aside>

            <div className="home-story__actions" style={{ marginTop: 24 }}>
              <Link href="/career" className="btn btn--ink">Career timeline <ArrowRightIcon width={16} height={16} /></Link>
              <Link href="/music" className="btn btn--ghost-ink">Full discography</Link>
              <Link href="/socials" className="btn btn--ghost-ink">Official accounts <ArrowUpRightIcon width={15} height={15} /></Link>
            </div>
          </Reveal>

          <Reveal as="aside" className="story-bio__visual" delay={0.08}>
            {still && (
              <figure>
                <Image
                  src={videoThumbnail(still)}
                  alt={`Official still from the ${still.channel} video for ${still.displayTitle}`}
                  width={1280}
                  height={720}
                  sizes="(max-width: 960px) 92vw, 40vw"
                  className="story-bio__img parallax-media"
                />
                <figcaption className="mono">Official video still: “{still.displayTitle}” · Dir. EliShotEm717 · {still.channel}</figcaption>
              </figure>
            )}
            <div className="fact-card">
              <BrandMark className="fact-card__crest" />
              <span className="mono">Fact sheet · FTT–LP–001</span>
              <h2>On the record</h2>
              <dl>
                <div><dt>Name</dt><dd>JadoeFromTheTrap</dd></div>
                <div><dt>Genre</dt><dd>Hip-Hop / Rap</dd></div>
                <div><dt>On record since</dt><dd>{STATS.firstYear}</dd></div>
                <div><dt>Own releases</dt><dd>{STATS.ownReleases} (incl. {STATS.freestyles} freestyle)</dd></div>
                <div><dt>Featured appearances</dt><dd>{STATS.featureAppearances}</dd></div>
                <div><dt>Videos on record</dt><dd>{STATS.videos}</dd></div>
                <div><dt>Label credits</dt><dd>4117098 Records DK; FROMTHETRAP Ent // Untitledexport Records (2026)</dd></div>
                <div><dt>Official accounts</dt><dd>{SOCIALS.filter((s) => s.primary).map((s) => s.platform).join(", ")}</dd></div>
              </dl>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
