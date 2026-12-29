import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { JsonLd } from "@/components/site/JsonLd";
import { ArrowRightIcon, ArrowUpRightIcon } from "@/components/ui/Icons";
import { RELEASES, getRelease, releaseCatalog } from "@data/releases";
import { getVideo, videoThumbnail } from "@data/videos";
import { buildPageMetadata } from "@/lib/seo";
import { breadcrumbJsonLd, musicAlbumJsonLd } from "@/lib/jsonld";
import { formatDate } from "@/lib/format";
import { PlayTrackButton } from "@/components/site/PlayTrackButton";
import { Reveal } from "@/components/site/Reveal";

export function generateStaticParams() {
  return RELEASES.map((r) => ({ slug: r.slug }));
}

type Params = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const release = getRelease(slug);
  if (!release) return {};
  return buildPageMetadata({
    path: `/music/${release.slug}`,
    title: `${release.title} — ${release.kind}`,
    description: `${release.title} by JadoeFromTheTrap. ${release.kind}, released ${formatDate(release.releaseDate)} on ${release.label.replace(/^℗\s*/, "")}. ${release.summary}`,
    image: release.artworkUrl,
    type: "article",
  });
}

export default async function ReleasePage({ params }: Params) {
  const { slug } = await params;
  const release = getRelease(slug);
  if (!release) notFound();

  const index = RELEASES.findIndex((r) => r.slug === release.slug);
  const prev = index > 0 ? RELEASES[index - 1] : null;
  const next = index < RELEASES.length - 1 ? RELEASES[index + 1] : null;
  const video = release.videoSlug ? getVideo(release.videoSlug) : undefined;
  const apple = release.links.find((l) => l.platform === "Apple Music");
  const appleEmbed = apple?.url.replace("https://music.apple.com/us/album/", "https://embed.music.apple.com/us/album/");
  const related = RELEASES.filter((r) => r.slug !== release.slug).slice(-4).reverse();

  return (
    <>
      <JsonLd
        data={[
          musicAlbumJsonLd(release),
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Music", path: "/music" },
            { name: release.shortTitle, path: `/music/${release.slug}` },
          ]),
        ]}
      />
      <article>
        <header className="release-hero">
          <div className="wrap">
            <nav className="crumbs" aria-label="Breadcrumb">
              <Link href="/">Home</Link><span aria-hidden="true">/</span>
              <Link href="/music">Music</Link><span aria-hidden="true">/</span>
              <span aria-current="page">{release.shortTitle}</span>
            </nav>
            <div className="release-hero__grid">
              <div className="release-hero__art-wrap">
                <div className="release-hero__disc" aria-hidden="true" />
                <div className="release-hero__art">
                  <Image src={release.artworkUrl} alt={`Cover art for ${release.title} by JadoeFromTheTrap`} width={1000} height={1000} sizes="(max-width: 960px) 300px, 380px" priority className="release-hero__img" />
                </div>
              </div>
              <div>
                <p className="mono release-hero__kicker">{release.kind} · {formatDate(release.releaseDate)} · {releaseCatalog(release.slug)}</p>
                <h1 className="release-hero__title">{release.title}</h1>
                <p className="release-hero__desc">{release.summary}</p>
                <div className="release-hero__facts">
                  <span className="fact">{release.duration}</span>
                  <span className="fact">{release.artists.join(" · ")}</span>
                  <span className="fact">{release.label.replace(/^℗\s*/, "")}</span>
                </div>
                <div className="release-hero__actions">
                  <PlayTrackButton slug={release.slug} className="btn btn--crimson play-btn" />
                </div>
              </div>
            </div>
          </div>
        </header>

        <section className="release-body">
          <div className="wrap release-body__grid">
            <Reveal className="release-block">
              <p className="index mono"><span>01</span> Release notes</p>
              <h2>About this release</h2>
              <p>{release.summary}</p>
              <dl className="facts-list">
                <div><dt>Title</dt><dd>{release.title}</dd></div>
                <div><dt>Type</dt><dd>{release.kind}</dd></div>
                <div><dt>Release date</dt><dd>{formatDate(release.releaseDate, { month: "long" })}</dd></div>
                <div><dt>Duration</dt><dd>{release.duration}</dd></div>
                <div><dt>Main artist</dt><dd>JadoeFromTheTrap</dd></div>
                {release.features.length > 0 && <div><dt>Featured artist{release.features.length > 1 ? "s" : ""}</dt><dd>{release.features.join(", ")}</dd></div>}
                <div><dt>Label credit</dt><dd>{release.label.replace(/^℗\s*/, "")}</dd></div>
                {release.credits?.map((c) => (
                  <div key={`${c.role}-${c.name}`}>
                    <dt>{c.role}</dt>
                    <dd>
                      {c.name}
                      {c.detail ? ` — ${c.detail}` : ""}
                    </dd>
                  </div>
                ))}
                {video && (
                  <div>
                    <dt>Video</dt>
                    <dd><Link href={`/videos/${video.slug}`}>{video.displayTitle} — open video page</Link></dd>
                  </div>
                )}
              </dl>

              {video && (
                <div className="related">
                  <div className="section-head">
                    <div>
                      <p className="index mono"><span>▶</span> Official video</p>
                      <h2 className="display" style={{ fontSize: "clamp(1.8rem,3vw,2.6rem)", textTransform: "uppercase" }}>{video.displayTitle}</h2>
                    </div>
                  </div>
                  <Link href={`/videos/${video.slug}`} className="video-facade" aria-label={`Open video page: ${video.displayTitle}`} style={{ display: "block" }}>
                    <Image src={videoThumbnail(video)} alt={`Official thumbnail for ${video.displayTitle}`} width={1280} height={720} sizes="(max-width: 960px) 92vw, 60vw" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                  </Link>
                  <div className="release-card__links" style={{ marginTop: 12 }}>
                    <Link href={`/videos/${video.slug}`} className="text-link">Watch on this site <ArrowRightIcon width={13} height={13} /></Link>
                    <a href={video.sourceUrl} target="_blank" rel="noopener noreferrer" className="text-link">YouTube <ArrowUpRightIcon width={13} height={13} /></a>
                  </div>
                </div>
              )}
            </Reveal>

            <aside>
              <Reveal className="listen-card" delay={0.08}>
                <p className="mono">Listen on</p>
                <h2>Play this release</h2>
                <ul className="stream-list">
                  {release.links.map((l) => (
                    <li key={l.platform}>
                      <a href={l.url} target="_blank" rel="noopener noreferrer" className="stream-link">
                        <span>{l.platform}</span><span className="mono">Open ↗</span>
                      </a>
                    </li>
                  ))}
                  {video && (
                    <li>
                      <Link href={`/videos/${video.slug}`} className="stream-link">
                        <span>Official video</span><span className="mono">Watch →</span>
                      </Link>
                    </li>
                  )}
                </ul>
                {appleEmbed && (
                  <>
                    <div className="embed-wrap">
                      <iframe
                        src={`${appleEmbed}?theme=dark`}
                        title={`Apple Music player for ${release.title}`}
                        allow="autoplay *; encrypted-media *; fullscreen *; clipboard-write"
                        sandbox="allow-forms allow-popups allow-same-origin allow-scripts allow-storage-access-by-user-activation"
                        loading="lazy"
                        referrerPolicy="strict-origin-when-cross-origin"
                      />
                    </div>
                    <p className="embed-note">Official Apple Music embed. If the player does not load, use the Apple Music link above.</p>
                  </>
                )}
              </Reveal>
            </aside>
          </div>

          <div className="wrap">
            <nav className="release-nav" aria-label="More releases">
              {prev ? (
                <Link href={`/music/${prev.slug}`}>
                  <span className="mono">← Previous release</span>
                  <strong>{prev.shortTitle}</strong>
                </Link>
              ) : <span />}
              {next ? (
                <Link href={`/music/${next.slug}`}>
                  <span className="mono">Next release →</span>
                  <strong>{next.shortTitle}</strong>
                </Link>
              ) : <span />}
            </nav>

            <div className="related">
              <div className="section-head">
                <div>
                  <p className="index mono"><span>More</span> From the catalogue</p>
                  <h2 className="display section-title" style={{ fontSize: "clamp(2rem,4vw,3.8rem)" }}>Keep listening</h2>
                </div>
                <Link href="/music" className="section-link">All {RELEASES.length} releases <ArrowRightIcon width={18} height={18} /></Link>
              </div>
              <div className="release-grid">
                {related.map((r, i) => (
                  <Reveal key={r.slug} as="article" className="release-card" delay={Math.min(i, 4) * 0.05}>
                    <Link href={`/music/${r.slug}`} className="release-card__art" aria-label={`Open ${r.title}`}>
                      <Image src={r.artworkUrl} alt={`Cover art for ${r.title}`} fill sizes="(max-width: 540px) 92vw, 22vw" className="release-card__img" />
                      <span className="mono release-card__tag">{r.kind}</span>
                    </Link>
                    <div className="release-card__band mono">
                      <b>{releaseCatalog(r.slug)}</b>
                      <span>{r.kind} · Side A</span>
                    </div>
                    <div className="release-card__body">
                      <h3><Link href={`/music/${r.slug}`}>{r.title}</Link></h3>
                      <p className="mono release-card__meta">{formatDate(r.releaseDate)} · {r.duration}</p>
                      <div className="release-card__links">
                        <PlayTrackButton slug={r.slug} compact />
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </section>
      </article>
    </>
  );
}
