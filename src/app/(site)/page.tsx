import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { Hero, type HeroSlide } from "@/components/site/Hero";
import { Reveal } from "@/components/site/Reveal";
import { VideoFacade } from "@/components/site/VideoFacade";
import { JsonLd } from "@/components/site/JsonLd";
import { ArrowRightIcon, ArrowUpRightIcon, PlayIcon } from "@/components/ui/Icons";
import { RELEASES_NEWEST_FIRST, LATEST_RELEASE, releaseCatalog } from "@data/releases";
import { VIDEOS_NEWEST_FIRST, LATEST_VIDEO, getVideo, videoThumbnail, VIDEO_CATEGORY_LABEL } from "@data/videos";
import { NEWS } from "@data/news";
import { STATS } from "@data/career";
import { SITE } from "@data/site";
import { UPCOMING_SHOW } from "@data/shows";
import { buildPageMetadata } from "@/lib/seo";
import { musicGroupJsonLd } from "@/lib/jsonld";
import { formatDate, formatYear } from "@/lib/format";
import { PlayTrackButton } from "@/components/site/PlayTrackButton";
import { CountUp } from "@/components/site/CountUp";

export const metadata: Metadata = buildPageMetadata({
  path: "/",
  title: SITE.defaultTitle,
  description: SITE.description,
});

const HERO_SLUGS = ["doing-enough", "ceo", "how-you-doing"];

export default function HomePage() {
  const heroSlides: HeroSlide[] = HERO_SLUGS.map((slug) => getVideo(slug))
    .filter((v): v is NonNullable<typeof v> => Boolean(v))
    .map((v) => ({
      image: videoThumbnail(v),
      alt: `Official still from the ${v.channel} video for ${v.displayTitle}`,
      kicker: `${formatYear(v.uploadDate)} · ${VIDEO_CATEGORY_LABEL[v.category]}`,
      line: `${v.displayTitle} — ${v.credits.length ? v.credits.join(", ") : `${v.channel} on YouTube`}`,
    }));

  const backgroundVideo = getVideo("band-4-band");
  const featuredVideo = getVideo("doing-enough") ?? VIDEOS_NEWEST_FIRST[0];
  const sideVideos = VIDEOS_NEWEST_FIRST.filter((v) => v.slug !== featuredVideo.slug && v.category === "music-video").slice(0, 3);
  const latestNews = NEWS[0];
  const latest = LATEST_RELEASE;
  const recentRows = RELEASES_NEWEST_FIRST.slice(1, 5);
  const storyStill = getVideo("how-you-doing");
  const appleLink = latest.links.find((l) => l.platform === "Apple Music");
  const spotifyLink = latest.links.find((l) => l.platform === "Spotify");

  const milestones = [
    { year: "2022", title: "Debut single “Get it & go”", note: "Release · 17 Jul 2022", href: "/music/get-it-and-go" },
    { year: "2023", title: "“TRAP BACK OPEN” official video", note: "Dir. Marcel Richardson · Shot by BOSSWALD", href: "/videos/trap-back-open" },
    { year: "2025", title: "“CEO” single and video", note: "Video shot by EliShotEm717", href: "/music/ceo" },
    { year: "2026", title: "“Doing Enough” official video", note: "Dir. Eli ShotEm · 18 Dec 2026", href: "/videos/doing-enough" },
  ];

  return (
    <>
      <JsonLd data={musicGroupJsonLd()} />
      <Hero
        slides={heroSlides}
        kicker="JadoeFromTheTrap — hip-hop artist"
        latestRelease={{ slug: latest.slug, title: latest.title, year: formatYear(latest.releaseDate) }}
        latestVideo={{ slug: LATEST_VIDEO.slug, title: LATEST_VIDEO.displayTitle }}
        backgroundVideo={
          backgroundVideo
            ? {
                id: backgroundVideo.youtubeId,
                title: backgroundVideo.displayTitle,
                poster: videoThumbnail(backgroundVideo),
              }
            : null
        }
      />

      {/* 01 — identity */}
      <section className="chapter chapter--chalk home-lead" aria-labelledby="lead-title">
        <div className="wrap home-lead__grid">
          <Reveal className="home-lead__copy">
            <p className="index mono"><span>01</span> The artist</p>
            <h2 id="lead-title" className="display home-lead__title">From the trap.<br /><span className="ink-crimson">On the record.</span></h2>
          </Reveal>
          <Reveal className="home-lead__side" delay={0.08}>
            <p className="home-lead__para">
              JadoeFromTheTrap is a hip-hop artist with {STATS.ownReleases} singles on the public streaming catalogue and{" "}
              {STATS.videos} videos on record. The music runs from the 2022 debut “Get it & go” to the December 2026 single “Stay In Ya Lane”.
            </p>
            {latestNews && (
              <Link href="/news" className="home-lead__notice">
                <span className="mono"><i className="dot" aria-hidden="true" /> Latest update · {formatDate(latestNews.date)}</span>
                <strong>{latestNews.title}</strong>
                <span className="home-lead__notice-link">Read the news <ArrowRightIcon width={16} height={16} /></span>
              </Link>
            )}
            <dl className="stat-row">
              <div><dt className="mono">Own releases</dt><dd><CountUp value={STATS.ownReleases} /></dd></div>
              <div><dt className="mono">Videos indexed</dt><dd><CountUp value={STATS.videos} /></dd></div>
              <div><dt className="mono">On record since</dt><dd><CountUp value={STATS.firstYear} /></dd></div>
            </dl>
          </Reveal>
        </div>
      </section>

      {/* 02 — latest release + catalogue */}
      <section className="chapter chapter--chalk chapter--flush-top home-music" aria-labelledby="music-title">
        <div className="wrap">
          <div className="section-head">
            <div>
              <p className="index mono"><span>02</span> On the record</p>
              <h2 id="music-title" className="display section-title">The catalogue</h2>
            </div>
            <Link href="/music" className="section-link">All {STATS.ownReleases} releases <ArrowRightIcon width={18} height={18} /></Link>
          </div>

          <div className="home-feature">
            <Reveal className="home-feature__art">
              <div className="home-feature__disc" aria-hidden="true" />
              <Link href={`/music/${latest.slug}`} aria-label={`Open ${latest.title}`}>
                <Image
                  src={latest.artworkUrl}
                  alt={`Cover art for ${latest.title} by JadoeFromTheTrap`}
                  width={1000}
                  height={1000}
                  sizes="(max-width: 960px) 92vw, 44vw"
                  className="home-feature__img parallax-media parallax-media--cover"
                />
              </Link>
              <span className="mono home-feature__stamp">Latest release · {releaseCatalog(latest.slug)}</span>
            </Reveal>
            <Reveal className="home-feature__info" delay={0.08}>
              <p className="mono home-feature__meta">{latest.kind} · {formatDate(latest.releaseDate)} · {latest.duration}</p>
              <h3 className="display home-feature__title">{latest.shortTitle}</h3>
              <p className="home-feature__desc">{latest.summary}</p>
              <div className="home-feature__actions">
                <PlayTrackButton slug={latest.slug} className="btn btn--ink play-btn" />
                {appleLink && (
                  <a href={appleLink.url} target="_blank" rel="noopener noreferrer" className="btn btn--crimson">
                    <PlayIcon width={15} height={15} /> Listen on Apple Music
                  </a>
                )}
                {spotifyLink && (
                  <a href={spotifyLink.url} target="_blank" rel="noopener noreferrer" className="btn btn--ghost-ink">
                    Spotify <ArrowUpRightIcon width={15} height={15} />
                  </a>
                )}
                <Link href={`/music/${latest.slug}`} className="btn btn--ghost-ink">
                  Release page
                </Link>
              </div>
              <ul className="home-feature__rows">
                {recentRows.map((r) => (
                  <li key={r.slug}>
                    <Link href={`/music/${r.slug}`} className="home-feature__row">
                      <Image src={r.artworkUrl} alt="" width={56} height={56} className="home-feature__thumb" />
                      <span className="home-feature__row-text">
                        <strong>{r.title}</strong>
                        <span className="mono">{formatDate(r.releaseDate)} · {r.kind} · {r.duration}</span>
                      </span>
                      <ArrowRightIcon width={18} height={18} />
                    </Link>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 03 — videos */}
      <section className="chapter chapter--ink home-video" aria-labelledby="video-title">
        <div className="wrap">
          <div className="section-head section-head--dark">
            <div>
              <p className="index mono"><span>03</span> On camera</p>
              <h2 id="video-title" className="display section-title">The video archive</h2>
            </div>
            <Link href="/videos" className="section-link section-link--light">All {STATS.videos} videos <ArrowRightIcon width={18} height={18} /></Link>
          </div>

          <div className="home-video__grid">
            <Reveal>
              <VideoFacade youtubeId={featuredVideo.youtubeId} title={featuredVideo.displayTitle} thumbnailUrl={videoThumbnail(featuredVideo)} />
              <div className="home-video__caption">
                <p className="mono"><i className="dot" aria-hidden="true" /> Latest music video · {formatDate(featuredVideo.uploadDate)}</p>
                <h3>{featuredVideo.displayTitle}</h3>
                <p>{featuredVideo.description}</p>
                <div className="release-card__links" style={{ marginTop: 14 }}>
                  <Link href={`/videos/${featuredVideo.slug}`} className="text-link text-link--light">Open video page <ArrowRightIcon width={13} height={13} /></Link>
                  <a href={featuredVideo.sourceUrl} target="_blank" rel="noopener noreferrer" className="text-link text-link--light">Watch on YouTube <ArrowUpRightIcon width={13} height={13} /></a>
                </div>
              </div>
            </Reveal>

            <Reveal className="home-video__side" delay={0.08}>
              {sideVideos.map((v) => (
                <article key={v.slug} className="home-video__item">
                  <Link href={`/videos/${v.slug}`} className="home-video__thumb" aria-label={`Open video: ${v.displayTitle}`}>
                    <Image src={videoThumbnail(v)} alt="" fill sizes="132px" className="home-video__thumb-img" />
                  </Link>
                  <div>
                    <span className="mono">{formatDate(v.uploadDate)} · {VIDEO_CATEGORY_LABEL[v.category]}</span>
                    <h3><Link href={`/videos/${v.slug}`}>{v.displayTitle}</Link></h3>
                  </div>
                </article>
              ))}
              <div className="home-video__callout">
                <p>Freestyles, visualizers, mic performances, interviews</p>
                <p>Princess Diana Freestyle, Stand On It, Do It, the MOVE B!TCH visualizer, the Okay! mic performance and two 4x4 Productions interviews are all in the archive.</p>
                <Link href="/videos" className="btn btn--gold">Browse the archive <ArrowRightIcon width={16} height={16} /></Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 04 — career */}
      <section className="chapter chapter--chalk home-story" aria-labelledby="story-title">
        <div className="wrap home-story__grid">
          <Reveal>
            <p className="index mono"><span>04</span> The record so far</p>
            <h2 id="story-title" className="display section-title">Records,<br />videos,<br /><span className="ink-crimson">receipts.</span></h2>
            <p className="home-story__para">
              <strong>Four years on record.</strong> New singles every year since 2022, videos credited to Eli ShotEm, CM Ghapo, Marcel Richardson
              and BOSSWALD, and features that run both ways: Cache Capri, Lil Kurr, BuggUp, CelNoLackin, HBK Dinero, SMYKEENO and Vic Taur.
            </p>
            <div className="home-story__actions">
              <Link href="/career" className="btn btn--ink">Full career timeline <ArrowRightIcon width={16} height={16} /></Link>
              <Link href="/collaborations" className="btn btn--ghost-ink">Collaborations <ArrowUpRightIcon width={16} height={16} /></Link>
            </div>
          </Reveal>
          <Reveal className="home-story__visual" delay={0.08}>
            {storyStill && (
              <figure>
                <Image
                  src={videoThumbnail(storyStill)}
                  alt={`Official still from the ${storyStill.channel} video for ${storyStill.displayTitle}`}
                  width={1280}
                  height={720}
                  sizes="(max-width: 960px) 92vw, 44vw"
                  className="home-story__img parallax-media"
                />
                <figcaption className="mono">Still from the official “{storyStill.displayTitle}” video · {storyStill.channel}</figcaption>
              </figure>
            )}
            <ol className="milestone-list">
              {milestones.map((m) => (
                <li key={m.title}>
                  <span className="mono milestone-list__year">{m.year}</span>
                  <div>
                    <strong><Link href={m.href} style={{ textDecoration: "none" }}>{m.title}</Link></strong>
                    <span className="mono">{m.note}</span>
                  </div>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </section>

      {/* 05 — contact */}
      <section className="chapter chapter--crimson home-book" aria-labelledby="book-title">
        <div className="wrap home-book__grid">
          <Reveal>
            <p className="index mono"><span>05</span> Booking &amp; business</p>
            <h2 id="book-title" className="display home-book__title">Book<br /><span className="home-book__outline">Jadoe.</span></h2>
          </Reveal>
          <Reveal className="home-book__side" delay={0.08}>
            {UPCOMING_SHOW && (
              <Link href="/news" className="home-book__show">
                <span className="mono"><i className="dot" aria-hidden="true" /> Upcoming show · {formatDate(UPCOMING_SHOW.date)} · {UPCOMING_SHOW.city}</span>
                <strong>{UPCOMING_SHOW.title} — {UPCOMING_SHOW.billing.toLowerCase()}</strong>
                <span className="home-book__show-link">Details in News <ArrowRightIcon width={15} height={15} /></span>
              </Link>
            )}
            <p className="home-book__lead">Shows. Features. Brand work. Interviews. Press. Send one clear message and it reaches the inbox that handles it.</p>
            <ul className="home-book__cats">
              {["Live shows", "Feature verses", "Brand campaigns", "Interviews", "Press requests", "Music collaborations"].map((c, i) => (
                <li key={c}><span className="mono">{String(i + 1).padStart(2, "0")}</span>{c}</li>
              ))}
            </ul>
            <div className="home-book__actions">
              <Link href="/contact" className="btn btn--gold btn--big">Start an inquiry <ArrowRightIcon width={18} height={18} /></Link>
              <p className="mono">An inquiry is reviewed before anything is agreed. A form is never a confirmed booking.</p>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
