import Link from "next/link";
import type { Metadata } from "next";
import { PageIntro } from "@/components/site/PageIntro";
import { JsonLd } from "@/components/site/JsonLd";
import { Reveal } from "@/components/site/Reveal";
import { ArrowRightIcon } from "@/components/ui/Icons";
import { TIMELINE, TIMELINE_YEARS, timelineForYear, STATS, type TimelineKind } from "@data/career";
import { buildPageMetadata } from "@/lib/seo";
import { breadcrumbJsonLd, musicGroupJsonLd } from "@/lib/jsonld";
import { formatDate } from "@/lib/format";

export const metadata: Metadata = buildPageMetadata({
  path: "/career",
  title: "Career — Timeline of releases, videos and features",
  description:
    "The career of JadoeFromTheTrap: a dated timeline of releases, official videos, featured appearances, interviews and live shows from 2022 to 2027.",
});

const KIND_LABEL: Record<TimelineKind, string> = {
  release: "Release",
  video: "Video",
  feature: "Feature",
  interview: "Interview",
  show: "Live show",
};

const timelineEndYear = Math.max(STATS.latestYear, TIMELINE_YEARS[0] ?? STATS.latestYear);

export default function CareerPage() {
  return (
    <>
      <JsonLd
        data={[
          musicGroupJsonLd(),
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Career", path: "/career" },
          ]),
        ]}
      />
      <PageIntro
        index="04"
        kicker="Career"
        title={<>The <em>record</em> so far.</>}
        lead={`A dated timeline of releases, videos, features, interviews and shows. ${TIMELINE.length} entries from ${STATS.firstYear} to ${timelineEndYear}.`}
        meta={[`${STATS.ownReleases} own releases`, `${STATS.videos} videos`, `${STATS.featureAppearances} featured appearances`, `${STATS.firstYear}–${timelineEndYear}`]}
        line="Career timeline"
      />

      <section className="chapter chapter--chalk chapter--tight" aria-label="Timeline">
        <div className="wrap">
          <nav className="year-jump" aria-label="Jump to year">
            {TIMELINE_YEARS.map((y) => (
              <a key={y} href={`#year-${y}`}>{y} · {timelineForYear(y).length} {timelineForYear(y).length === 1 ? "entry" : "entries"}</a>
            ))}
          </nav>

          {TIMELINE_YEARS.map((year) => (
            <div key={year} id={`year-${year}`} className="year-block">
              <div className="year-title">
                <h2>{year}</h2>
                <span>{timelineForYear(year).length} {timelineForYear(year).length === 1 ? "entry" : "entries"}</span>
              </div>
              <ol className="timeline">
                {timelineForYear(year).map((e, i) => (
                  <Reveal key={e.id} as="li" className={`timeline__item timeline__item--${e.kind}`} delay={Math.min(i, 5) * 0.05}>
                    <span className="timeline__date">{formatDate(e.date)}</span>
                    <span className="timeline__tag">{KIND_LABEL[e.kind]}</span>
                    <h3 className="timeline__title">{e.title}</h3>
                    <p className="timeline__desc">{e.description}</p>
                    {e.href && (
                      <div className="timeline__links">
                        <Link href={e.href} className="timeline__link">
                          Open on this site <ArrowRightIcon width={13} height={13} />
                        </Link>
                      </div>
                    )}
                  </Reveal>
                ))}
              </ol>
            </div>
          ))}

        </div>
      </section>
    </>
  );
}
