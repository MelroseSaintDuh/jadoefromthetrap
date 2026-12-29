"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import type { VideoItem } from "@data/videos";
import { VIDEO_CATEGORIES, VIDEO_CATEGORY_LABEL, videoThumbnail } from "@data/videos";
import { formatDate } from "@/lib/format";
import { VideoFacade } from "./VideoFacade";
import { Reveal } from "./Reveal";
import { ArrowRightIcon, ArrowUpRightIcon, SearchIcon } from "@/components/ui/Icons";

export function VideoLibrary({ videos }: { videos: VideoItem[] }) {
  const [category, setCategory] = useState("all");
  const [query, setQuery] = useState("");

  const counts = useMemo(() => {
    const c: Record<string, number> = { all: videos.length };
    for (const v of videos) c[v.category] = (c[v.category] || 0) + 1;
    return c;
  }, [videos]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return videos.filter((v) => {
      const catOk = category === "all" || v.category === category;
      const qOk =
        !q || `${v.title} ${v.displayTitle} ${v.description} ${v.channel} ${v.credits.join(" ")}`.toLowerCase().includes(q);
      return catOk && qOk;
    });
  }, [videos, category, query]);

  return (
    <div className="library library--videos">
      <div className="library__toolbar">
        <div className="chip-row" role="group" aria-label="Filter videos by category">
          <button type="button" className={`chip ${category === "all" ? "is-active" : ""}`} aria-pressed={category === "all"} onClick={() => setCategory("all")}>
            All <span>{counts.all}</span>
          </button>
          {VIDEO_CATEGORIES.filter((c) => counts[c]).map((c) => (
            <button key={c} type="button" className={`chip ${category === c ? "is-active" : ""}`} aria-pressed={category === c} onClick={() => setCategory(c)}>
              {VIDEO_CATEGORY_LABEL[c]} <span>{counts[c]}</span>
            </button>
          ))}
        </div>
        <div className="library__inputs">
          <label className="search-field">
            <span className="sr-only">Search videos</span>
            <SearchIcon width={18} height={18} />
            <input type="search" placeholder="Search videos, credits or channels" value={query} onChange={(e) => setQuery(e.target.value)} />
          </label>
        </div>
      </div>

      <p className="library__count mono" role="status" aria-live="polite">
        Showing {filtered.length} of {videos.length} videos{category !== "all" ? ` · ${VIDEO_CATEGORY_LABEL[category as keyof typeof VIDEO_CATEGORY_LABEL]}` : ""}{query ? ` · “${query}”` : ""}
      </p>

      {filtered.length === 0 ? (
        <div className="empty-state">
          <span className="mono">Nothing matched</span>
          <h2>No videos match that search.</h2>
          <p>Try another category or clear the search.</p>
          <button type="button" className="btn btn--ink" onClick={() => { setCategory("all"); setQuery(""); }}>Reset filters</button>
        </div>
      ) : (
        <div className="video-grid">
          {filtered.map((v, i) => (
            <Reveal key={v.slug} as="article" className="video-card" delay={Math.min(i, 5) * 0.05}>
              <VideoFacade youtubeId={v.youtubeId} title={v.displayTitle} thumbnailUrl={videoThumbnail(v)} />
              <div className="video-card__meta">
                <span className="mono video-card__cat">{VIDEO_CATEGORY_LABEL[v.category]}</span>
                <span className="mono video-card__date">{formatDate(v.uploadDate)}</span>
              </div>
              <h3 className="video-card__title"><Link href={`/videos/${v.slug}`}>{v.displayTitle}</Link></h3>
              {v.credits.length > 0 && <p className="video-card__credits">{v.credits.join(" · ")}</p>}
              <div className="release-card__links">
                <Link href={`/videos/${v.slug}`} className="text-link">Details <ArrowRightIcon width={12} height={12} /></Link>
                <a href={v.sourceUrl} target="_blank" rel="noopener noreferrer" className="text-link">
                  YouTube <ArrowUpRightIcon width={12} height={12} />
                </a>
              </div>
            </Reveal>
          ))}
        </div>
      )}
    </div>
  );
}
