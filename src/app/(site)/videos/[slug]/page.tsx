import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { VideoFacade } from "@/components/site/VideoFacade";
import { JsonLd } from "@/components/site/JsonLd";
import { ArrowRightIcon, ArrowUpRightIcon } from "@/components/ui/Icons";
import { VIDEOS, VIDEO_CATEGORY_LABEL, getVideo, videoThumbnail } from "@data/videos";
import { getReleaseByVideoSlug, getFeatureByVideoSlug } from "@data/releases";
import { buildPageMetadata } from "@/lib/seo";
import { breadcrumbJsonLd, videoObjectJsonLd } from "@/lib/jsonld";
import { formatDate } from "@/lib/format";

export function generateStaticParams() {
  return VIDEOS.map((v) => ({ slug: v.slug }));
}

type Params = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const video = getVideo(slug);
  if (!video) return {};
  return buildPageMetadata({
    path: `/videos/${video.slug}`,
    title: `${video.displayTitle} — ${VIDEO_CATEGORY_LABEL[video.category]}`,
    description: video.description,
    image: videoThumbnail(video),
    type: "article",
  });
}

export default async function VideoPage({ params }: Params) {
  const { slug } = await params;
  const video = getVideo(slug);
  if (!video) notFound();

  const release = video.releaseSlug ? getReleaseByVideoSlug(video.slug) : undefined;
  const feature = video.featureSlug ? getFeatureByVideoSlug(video.slug) : undefined;
  const more = VIDEOS.filter((v) => v.slug !== video.slug && v.category === video.category).slice(0, 4);
  const moreOrOthers = more.length > 0 ? more : VIDEOS.filter((v) => v.slug !== video.slug).slice(0, 4);

  return (
    <>
      <JsonLd
        data={[
          videoObjectJsonLd(video),
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Videos", path: "/videos" },
            { name: video.displayTitle, path: `/videos/${video.slug}` },
          ]),
        ]}
      />
      <article>
        <header className="watch">
          <div className="wrap">
            <nav className="crumbs" aria-label="Breadcrumb">
              <Link href="/">Home</Link><span aria-hidden="true">/</span>
              <Link href="/videos">Videos</Link><span aria-hidden="true">/</span>
              <span aria-current="page">{VIDEO_CATEGORY_LABEL[video.category]}</span>
            </nav>
            <div className="watch__head">
              <p className="watch__kicker mono">
                <span>{VIDEO_CATEGORY_LABEL[video.category]}</span>
                <span>{formatDate(video.uploadDate, { month: "long" })}</span>
                <span>{video.channel}</span>
              </p>
              <h1 className="watch__title">{video.displayTitle}</h1>
            </div>
            <div className="watch__frame">
              <VideoFacade youtubeId={video.youtubeId} title={video.title} thumbnailUrl={videoThumbnail(video)} autoPlay priority />
            </div>
            <div className="watch__foot">
              <div className="watch__desc">
                <strong>About this video</strong>
                <p>{video.description}</p>
                {video.credits.length > 0 && (
                  <p style={{ marginTop: 10 }}><strong style={{ display: "inline", marginRight: 6 }}>Credits:</strong>{video.credits.join(" · ")}</p>
                )}
                <p className="mono" style={{ marginTop: 12, fontSize: 11, color: "var(--chalk-muted)" }}>
                  Exact title on YouTube: “{video.title}”
                </p>
              </div>
              <div className="watch__source">
                <a href={video.sourceUrl} target="_blank" rel="noopener noreferrer" className="btn btn--gold">
                  Watch on YouTube <ArrowUpRightIcon width={15} height={15} />
                </a>
                <a href={video.channelUrl} target="_blank" rel="noopener noreferrer" className="btn btn--ghost-light">
                  {video.channel} channel
                </a>
                {release && (
                  <Link href={`/music/${release.slug}`} className="btn btn--ghost-light">
                    Open the release
                  </Link>
                )}
                {feature && (
                  <Link href={`/collaborations#${feature.slug}`} className="btn btn--ghost-light">
                    Open the collaboration
                  </Link>
                )}
              </div>
            </div>
          </div>
        </header>

        <section className="chapter chapter--chalk" aria-labelledby="more-videos">
          <div className="wrap">
            <div className="section-head">
              <div>
                <p className="index mono"><span>More</span> Keep watching</p>
                <h2 id="more-videos" className="display section-title" style={{ fontSize: "clamp(2rem,4vw,3.8rem)" }}>More from the archive</h2>
              </div>
              <Link href="/videos" className="section-link">All {VIDEOS.length} videos <ArrowRightIcon width={18} height={18} /></Link>
            </div>
            <div className="video-grid">
              {moreOrOthers.map((v) => (
                <article key={v.slug} className="video-card">
                  <Link href={`/videos/${v.slug}`} className="video-facade" aria-label={`Open video: ${v.displayTitle}`} style={{ display: "block" }}>
                    <Image src={videoThumbnail(v)} alt={`Official thumbnail for ${v.displayTitle}`} fill sizes="(max-width: 540px) 92vw, (max-width: 960px) 45vw, 30vw" className="video-facade__img" />
                  </Link>
                  <div className="video-card__meta">
                    <span className="mono video-card__cat">{VIDEO_CATEGORY_LABEL[v.category]}</span>
                    <span className="mono video-card__date">{formatDate(v.uploadDate)}</span>
                  </div>
                  <h3 className="video-card__title"><Link href={`/videos/${v.slug}`}>{v.displayTitle}</Link></h3>
                </article>
              ))}
            </div>
          </div>
        </section>
      </article>
    </>
  );
}
