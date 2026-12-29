import Link from "next/link";
import type { Metadata } from "next";
import { PageIntro } from "@/components/site/PageIntro";
import { JsonLd } from "@/components/site/JsonLd";
import { ArrowRightIcon, ArrowUpRightIcon } from "@/components/ui/Icons";
import { TIMELINE, TIMELINE_YEARS, timelineForYear, STATS, type TimelineKind } from "@data/career";
import { buildPageMetadata } from "@/lib/seo";
import { breadcrumbJsonLd, musicGroupJsonLd } from "@/lib/jsonld";
import { formatDate } from "@/lib/format";

export const metadata: Metadata = buildPageMetadata({
  path: "/career",
  title: "Career — Timeline of releases, videos and features",
  description:
    "The public record of JadoeFromTheTrap: a dated timeline of every release, official video, featured appearance, interview and live show from 2022 to 2027, each linked to its source.",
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
        lead={`A dated timeline built from the releases, videos, features, interviews and shows that are publicly documented. ${TIMELINE.length} sourced entries from ${STATS.firstYear} to ${timelineEndYear}. Nothing here is estimated: every entry links to the page it came from.`}
        meta={[`${STATS.ownReleases} own releases`, `${STATS.videos} videos`, `${STATS.featureAppearances} featured appearances`, "Fully sourced"]}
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
                <span>{timelineForYear(year).length} sourced {timelineForYear(year).length === 1 ? "entry" : "entries"}</span>
              </div>
              <ol className="timeline">
                {timelineForYear(year).map((e) => (
                  <li key={e.id} className={`timeline__item timeline__item--${e.kind}`}>
                    <span className="timeline__date">{formatDate(e.date)}</span>
                    <span className="timeline__tag">{KIND_LABEL[e.kind]}</span>
                    <h3 className="timeline__title">{e.title}</h3>
                    <p className="timeline__desc">{e.description}</p>
                    <div className="timeline__links">
                      {e.href && (
                        <Link href={e.href} className="timeline__link">
                          Open on this site <ArrowRightIcon width={13} height={13} />
                        </Link>
                      )}
                      <a href={e.sourceUrl} target="_blank" rel="noopener noreferrer" className="timeline__link">
                        {e.sourceLabel} source <ArrowUpRightIcon width={13} height={13} />
                      </a>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          ))}

          <div className="note-box">
            <span className="mono">What is not on this timeline</span>
            <p>
              Live shows are listed only when a dated public post announces them; the 2027 entry comes from one Instagram post and is
              not a confirmed booking. Chart positions, sales figures and awards are not listed because no public source for them was
              found. If a date or credit is missing from a public source, it is missing here too.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
