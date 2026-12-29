"use client";

import Image from "next/image";
import { useState } from "react";
import { PlayIcon, ArrowUpRightIcon } from "@/components/ui/Icons";

export function VideoFacade({
  youtubeId,
  title,
  thumbnailUrl,
  priority = false,
  className,
  autoPlay = false,
}: {
  youtubeId: string;
  title: string;
  thumbnailUrl?: string | null;
  priority?: boolean;
  className?: string;
  /** Detail pages: show the embed immediately so the player is present in the rendered HTML. */
  autoPlay?: boolean;
}) {
  const [loaded, setLoaded] = useState(autoPlay);
  const [activating, setActivating] = useState(false);
  const thumb = thumbnailUrl || `https://i.ytimg.com/vi/${youtubeId}/hqdefault.jpg`;

  return (
    <div className={`video-facade ${className || ""}`.trim()}>
      {loaded ? (
        <>
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=${autoPlay ? 1 : 0}&rel=0&modestbranding=1`}
            title={`${title} — YouTube video`}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
            className="video-facade__iframe"
            onLoad={() => setActivating(false)}
          />
          {activating && (
            <span className="video-facade__loading" aria-hidden="true"><i /><i /><i /></span>
          )}
        </>
      ) : (
        <button
          type="button"
          className="video-facade__btn"
          onClick={() => {
            setActivating(true);
            setLoaded(true);
          }}
          aria-label={`Play video: ${title}`}
        >
          <Image src={thumb} alt="" fill sizes="(max-width: 760px) 100vw, (max-width: 1200px) 50vw, 640px" className="video-facade__img" priority={priority} />
          <span className="video-facade__shade" aria-hidden="true" />
          <span className="video-facade__play" aria-hidden="true"><PlayIcon width={24} height={24} /></span>
          <span className="mono video-facade__label"><span>Play</span> <ArrowUpRightIcon width={13} height={13} /></span>
        </button>
      )}
      <span className="sr-only" role="status" aria-live="polite">{loaded && activating ? `Loading video: ${title}` : ""}</span>
    </div>
  );
}
