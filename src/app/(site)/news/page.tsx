import Link from "next/link";
import type { Metadata } from "next";
import { PageIntro } from "@/components/site/PageIntro";
import { JsonLd } from "@/components/site/JsonLd";
import { Reveal } from "@/components/site/Reveal";
import { ArrowRightIcon } from "@/components/ui/Icons";
import { NEWS, NEWS_TYPE_LABEL, NEWS_YEARS } from "@data/news";
import { buildPageMetadata } from "@/lib/seo";
import { breadcrumbJsonLd } from "@/lib/jsonld";
import { formatDate } from "@/lib/format";

export const metadata: Metadata = buildPageMetadata({
  path: "/news",
  title: "News — Release announcements and career updates",
  description:
    "Dated JadoeFromTheTrap news: single releases, official videos, featured appearances, interviews and announced shows.",
});

export default function NewsPage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "News", path: "/news" },
          ]),
        ]}
      />
      <PageIntro
        index="08"
        kicker="News"
        title={<>Release <em>wire.</em></>}
        lead="Every dated update in one list: new singles, official videos, featured appearances, published interviews and announced shows."
        meta={[`${NEWS.length} entries`, `Years ${NEWS_YEARS[NEWS_YEARS.length - 1]}–${NEWS_YEARS[0]}`, "Releases · Videos · Shows"]}
        line="News wire"
      />

      <section className="chapter chapter--chalk chapter--tight" aria-label="News">
        <div className="wrap">
          <div className="year-jump" aria-label="Jump to year">
            {NEWS_YEARS.map((y) => (
              <a key={y} href={`#news-${y}`}>{y}</a>
            ))}
          </div>

          {NEWS_YEARS.map((year) => (
            <div key={year} id={`news-${year}`} className="year-block">
              <div className="year-title">
                <h2>{year}</h2>
                <span>{NEWS.filter((n) => n.date.startsWith(String(year))).length} updates</span>
              </div>
              <div className="news-list">
                {NEWS.filter((n) => n.date.startsWith(String(year))).map((n, i) => (
                  <Reveal key={n.id} as="article" className="news-item" delay={Math.min(i, 5) * 0.04}>
                    <div className="news-item__meta">
                      <span>{formatDate(n.date)}</span>
                      <span className={`news-item__type news-item__type--${n.type}`}>{NEWS_TYPE_LABEL[n.type]}</span>
                    </div>
                    <div className="news-item__body">
                      <h2>{n.title}</h2>
                      <p>{n.summary}</p>
                      {n.href && (
                        <div className="news-item__links">
                          <Link href={n.href} className="text-link">
                            Open on this site <ArrowRightIcon width={13} height={13} />
                          </Link>
                        </div>
                      )}
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
