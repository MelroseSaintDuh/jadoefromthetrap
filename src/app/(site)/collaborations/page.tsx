import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { PageIntro } from "@/components/site/PageIntro";
import { JsonLd } from "@/components/site/JsonLd";
import { ArrowRightIcon, ArrowUpRightIcon } from "@/components/ui/Icons";
import { FEATURES } from "@data/releases";
import { COLLABORATORS, CREW_CREDITS, PRODUCTION_CREDITS } from "@data/collaborations";
import { getVideo } from "@data/videos";
import { buildPageMetadata } from "@/lib/seo";
import { breadcrumbJsonLd, featureAlbumJsonLd } from "@/lib/jsonld";
import { formatDate } from "@/lib/format";

export const metadata: Metadata = buildPageMetadata({
  path: "/collaborations",
  title: "Collaborations — Featured appearances and crew credits",
  description:
    "JadoeFromTheTrap collaborations with Cache Capri, Lil Kurr, BuggUp, CelNoLackin, HBK Dinero, SMYKEENO and Vic Taur, plus the directors, videographers and the producer and engineer credits published on Shazam.",
});

export default function CollaborationsPage() {
  return (
    <>
      <JsonLd
        data={[
          ...FEATURES.map(featureAlbumJsonLd),
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Collaborations", path: "/collaborations" },
          ]),
        ]}
      />
      <PageIntro
        index="05"
        kicker="Collaborations"
        title={<>Who she <em>works with.</em></>}
        lead="Featured artists and guest verses, with the release and video behind each one. A collaboration here means a credit on a released song or official video. It does not imply management, label ownership or any other affiliation."
        meta={[`${COLLABORATORS.length} collaborators`, `${FEATURES.length} featured appearances`, "Credits from Apple Music, Shazam & YouTube"]}
        line="Collaborations"
      />

      <section className="chapter chapter--chalk chapter--tight" aria-labelledby="guest-title">
        <div className="wrap">
          <div className="section-head">
            <div>
              <p className="index mono"><span>01</span> Featured appearances</p>
              <h2 id="guest-title" className="display section-title">Guest verses</h2>
            </div>
          </div>

          <div className="feature-grid">
            {FEATURES.map((f) => {
              const video = f.videoSlug ? getVideo(f.videoSlug) : undefined;
              return (
                <article key={f.slug} id={f.slug} className="feature-card">
                  <div className="feature-card__art">
                    <Image src={f.artworkUrl} alt={`Cover art for ${f.albumTitle} by ${f.hostArtist}`} width={700} height={700} sizes="(max-width: 960px) 92vw, 300px" />
                  </div>
                  <div>
                    <p className="mono feature-card__kicker">Featured appearance · {formatDate(f.releaseDate)}</p>
                    <h3>{f.trackTitle}</h3>
                    <p>{f.summary}</p>
                    <dl className="facts-list" style={{ marginTop: 0 }}>
                      <div><dt>Host artist</dt><dd>{f.hostArtist}</dd></div>
                      <div><dt>Album</dt><dd>{f.albumTitle}</dd></div>
                      <div><dt>Featured artists</dt><dd>{f.featuredArtists.join(", ")}</dd></div>
                      <div><dt>Duration</dt><dd>{f.duration}</dd></div>
                      <div><dt>Source</dt><dd><a href={f.sourceUrl} target="_blank" rel="noopener noreferrer">Apple Music release page ↗</a></dd></div>
                    </dl>
                    <div className="release-card__links" style={{ marginTop: 14 }}>
                      <a href={f.links[0].url} target="_blank" rel="noopener noreferrer" className="text-link">
                        Listen on Apple Music <ArrowUpRightIcon width={12} height={12} />
                      </a>
                      {video && (
                        <Link href={`/videos/${video.slug}`} className="text-link">
                          Official video <ArrowRightIcon width={12} height={12} />
                        </Link>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="section-head" style={{ marginTop: "clamp(48px,6vw,88px)" }}>
            <div>
              <p className="index mono"><span>02</span> On her releases</p>
              <h2 className="display section-title">Collaborators</h2>
            </div>
          </div>

          <div className="collab-list">
            {COLLABORATORS.map((c) => (
              <article key={c.slug} id={c.slug} className="collab-card">
                <p className="mono collab-card__role">{c.role}</p>
                <h3>{c.name}</h3>
                <p>{c.summary}</p>
                <ul className="collab-items">
                  {c.items.map((it) => (
                    <li key={it.title + it.date}>
                      <strong>{it.title}</strong>
                      <span className="mono">{formatDate(it.date)} · {it.role}</span>
                      <div className="collab-item__links">
                        {it.releaseSlug && <Link href={`/music/${it.releaseSlug}`} className="text-link">Release page</Link>}
                        {it.featureSlug && <Link href={`/collaborations#${it.featureSlug}`} className="text-link">Feature details</Link>}
                        {it.videoSlug && <Link href={`/videos/${it.videoSlug}`} className="text-link">Video page</Link>}
                        <a href={it.sourceUrl} target="_blank" rel="noopener noreferrer" className="text-link">
                          Source <ArrowUpRightIcon width={12} height={12} />
                        </a>
                      </div>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="chapter chapter--chalk2" aria-labelledby="crew-title">
        <div className="wrap">
          <div className="section-head">
            <div>
              <p className="index mono"><span>03</span> Behind the camera</p>
              <h2 id="crew-title" className="display section-title">Video &amp; media credits</h2>
            </div>
          </div>
          <div className="crew-list">
            {CREW_CREDITS.map((c) => (
              <div key={c.name} className="crew-row">
                <strong>{c.name}</strong>
                <span className="mono">{c.role}</span>
                <p>{c.work}</p>
                <Link href={`/videos/${c.videoSlug}`} className="text-link">Video <ArrowRightIcon width={12} height={12} /></Link>
              </div>
            ))}
          </div>
          {PRODUCTION_CREDITS.length > 0 && (
            <>
              <div className="section-head" style={{ marginTop: "clamp(44px,5vw,72px)" }}>
                <div>
                  <p className="index mono"><span>+</span> On the records</p>
                  <h2 className="display section-title" style={{ fontSize: "clamp(2rem,4vw,3.8rem)" }}>Producer &amp; engineer credits</h2>
                </div>
              </div>
              <div className="crew-list">
                {PRODUCTION_CREDITS.map((c) => (
                  <div key={`${c.releaseSlug}-${c.role}-${c.name}`} className="crew-row">
                    <strong>{c.name}</strong>
                    <span className="mono">{c.role}</span>
                    <p>
                      “{c.releaseTitle}”{c.detail ? ` — ${c.detail}` : ""}. Credit shown on the {c.sourceLabel} song page.
                    </p>
                    <div className="collab-item__links">
                      <Link href={`/music/${c.releaseSlug}`} className="text-link">
                        Release <ArrowRightIcon width={12} height={12} />
                      </Link>
                      <a href={c.sourceUrl} target="_blank" rel="noopener noreferrer" className="text-link">
                        Source <ArrowUpRightIcon width={12} height={12} />
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
          <div className="note-box">
            <span className="mono">Credit policy</span>
            <p>
              Names appear here only when a public release page, a streaming song page or the official video itself carries the credit.
              These three producer and engineer credits are the ones published on Shazam, which carries Apple Music credits. No other
              producer or engineer credit was found, and songwriter credits are not reproduced here.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
