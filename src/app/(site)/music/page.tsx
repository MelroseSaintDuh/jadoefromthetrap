import Link from "next/link";
import type { Metadata } from "next";
import { PageIntro } from "@/components/site/PageIntro";
import { MusicLibrary } from "@/components/site/MusicLibrary";
import { JsonLd } from "@/components/site/JsonLd";
import { ArrowUpRightIcon } from "@/components/ui/Icons";
import { FEATURES, RELEASES_NEWEST_FIRST } from "@data/releases";
import { STATS } from "@data/career";
import { buildPageMetadata } from "@/lib/seo";
import { musicGroupJsonLd } from "@/lib/jsonld";
import { formatDate } from "@/lib/format";

export const metadata: Metadata = buildPageMetadata({
  path: "/music",
  title: "Music — Full discography",
  description:
    "Every JadoeFromTheTrap single and freestyle from 2022 to 2026 with cover art, verified release dates, label credits, durations and links to Apple Music and Spotify.",
});

export default function MusicPage() {
  return (
    <>
      <JsonLd data={musicGroupJsonLd()} />
      <PageIntro
        index="02"
        kicker="Music"
        title={<>The <em>catalogue.</em></>}
        lead={`Every own release on record: ${STATS.ownReleases} singles${STATS.freestyles ? ` and freestyles` : ""} from ${STATS.firstYear} to ${STATS.latestYear}. Dates, durations and label credits come from Apple Music. Tap any cover for the release page.`}
        meta={[`${STATS.ownReleases} own releases`, `${STATS.featureAppearances} featured appearances`, "Apple Music · Spotify"]}
        line="Discography"
      />

      <section className="chapter chapter--chalk chapter--tight" aria-label="Discography">
        <div className="wrap">
          <MusicLibrary releases={RELEASES_NEWEST_FIRST} />
        </div>
      </section>

      <section className="chapter chapter--ink" aria-labelledby="features-title">
        <div className="wrap">
          <div className="section-head section-head--dark">
            <div>
              <p className="index mono"><span>+</span> Guest verses</p>
              <h2 id="features-title" className="display section-title">Featured appearances</h2>
            </div>
            <Link href="/collaborations" className="section-link section-link--light">All collaborations</Link>
          </div>
          <div className="release-grid">
            {FEATURES.map((f) => (
              <article key={f.slug} className="release-card" style={{ borderColor: "rgba(245,243,239,0.24)" }}>
                <Link href={`/collaborations#${f.slug}`} className="release-card__art" aria-label={`Open ${f.trackTitle}`}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={f.artworkUrl} alt={`Cover art for ${f.albumTitle} by ${f.hostArtist}`} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                  <span className="mono release-card__tag">Feature</span>
                </Link>
                <div className="release-card__body">
                  <h3 style={{ color: "var(--chalk)" }}><Link href={`/collaborations#${f.slug}`} style={{ color: "inherit" }}>{f.trackTitle}</Link></h3>
                  <p className="mono release-card__meta" style={{ color: "var(--chalk-muted)" }}>{formatDate(f.releaseDate)} · {f.hostArtist} · {f.duration}</p>
                  <div className="release-card__links">
                    <Link href={`/collaborations#${f.slug}`} className="text-link text-link--light">Collaboration page</Link>
                    <a href={f.sourceUrl} target="_blank" rel="noopener noreferrer" className="text-link text-link--light">
                      Apple Music <ArrowUpRightIcon width={12} height={12} />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
          <div className="note-box">
            <span className="mono">How this list is kept</span>
            <p>
              Each release links to its Apple Music page. Spotify is listed only where the album page was verified. Producer and engineer
              credits appear where a public source carries them: three releases, from Shazam song pages. No other production, writing or
              session credits were found.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
