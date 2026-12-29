"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { releaseCatalog, type Release } from "@data/releases";
import { formatDate } from "@/lib/format";
import { ArrowUpRightIcon, SearchIcon } from "@/components/ui/Icons";
import { PlayTrackButton } from "./PlayTrackButton";
import { Reveal } from "./Reveal";

type Filter = "all" | "features" | "freestyle" | string;

export function MusicLibrary({ releases }: { releases: Release[] }) {
  const [filter, setFilter] = useState<Filter>("all");
  const [query, setQuery] = useState("");
  const latestSlug = releases[0]?.slug;

  const years = useMemo(
    () => Array.from(new Set(releases.map((r) => r.releaseDate.slice(0, 4)))).sort((a, b) => b.localeCompare(a)),
    [releases],
  );

  const counts = useMemo(() => {
    const c: Record<string, number> = { all: releases.length };
    for (const r of releases) {
      const y = r.releaseDate.slice(0, 4);
      c[y] = (c[y] || 0) + 1;
      if (r.features.length > 0) c.features = (c.features || 0) + 1;
      if (r.kind === "Freestyle") c.freestyle = (c.freestyle || 0) + 1;
    }
    return c;
  }, [releases]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return releases.filter((r) => {
      let filterOk = true;
      if (filter === "features") filterOk = r.features.length > 0;
      else if (filter === "freestyle") filterOk = r.kind === "Freestyle";
      else if (filter !== "all") filterOk = r.releaseDate.startsWith(filter);
      const qOk =
        !q ||
        `${r.title} ${r.shortTitle} ${r.features.join(" ")} ${r.kind} ${r.releaseDate.slice(0, 4)}`
          .toLowerCase()
          .includes(q);
      return filterOk && qOk;
    });
  }, [releases, filter, query]);

  const chips: Array<{ value: Filter; label: string }> = [
    { value: "all", label: "All" },
    ...years.map((y) => ({ value: y, label: y })),
    { value: "features", label: "Collaborations" },
    { value: "freestyle", label: "Freestyles" },
  ];

  return (
    <div className="library">
      <div className="library__toolbar">
        <div className="chip-row" role="group" aria-label="Filter releases">
          {chips.map((c) => (
            <button
              key={c.value}
              type="button"
              className={`chip ${filter === c.value ? "is-active" : ""}`}
              aria-pressed={filter === c.value}
              onClick={() => setFilter(c.value)}
            >
              {c.label} <span>{counts[c.value] ?? 0}</span>
            </button>
          ))}
        </div>
        <div className="library__inputs">
          <label className="search-field">
            <span className="sr-only">Search releases</span>
            <SearchIcon width={18} height={18} />
            <input type="search" placeholder="Search titles or featured artists" value={query} onChange={(e) => setQuery(e.target.value)} />
          </label>
        </div>
      </div>

      <p className="library__count mono" role="status" aria-live="polite">
        Showing {filtered.length} of {releases.length} releases{query ? ` · “${query}”` : ""}
      </p>

      {filtered.length === 0 ? (
        <div className="empty-state">
          <span className="mono">Nothing matched</span>
          <h2>No releases match that search.</h2>
          <p>Try another year or clear the search.</p>
          <button type="button" className="btn btn--ink" onClick={() => { setFilter("all"); setQuery(""); }}>Reset filters</button>
        </div>
      ) : (
        <div className="release-grid">
          {filtered.map((r, i) => (
            <Reveal key={r.slug} as="article" className="release-card" delay={Math.min(i, 7) * 0.04}>
              <Link href={`/music/${r.slug}`} className="release-card__art" aria-label={`Open ${r.title}`}>
                <Image
                  src={r.artworkUrl}
                  alt={`Cover art for ${r.title} by JadoeFromTheTrap`}
                  fill
                  sizes="(max-width: 540px) 92vw, (max-width: 960px) 45vw, (max-width: 1180px) 30vw, 22vw"
                  className="release-card__img"
                />
                <span className="mono release-card__tag">{r.kind}</span>
                {r.slug === latestSlug && <span className="mono release-card__star">Latest</span>}
              </Link>
              <div className="release-card__band mono">
                <b>{releaseCatalog(r.slug)}</b>
                <span>{r.kind} · Side A</span>
              </div>
              <div className="release-card__body">
                <h3><Link href={`/music/${r.slug}`}>{r.title}</Link></h3>
                <p className="mono release-card__meta">
                  {formatDate(r.releaseDate)} · {r.duration}
                </p>
                <div className="release-card__links">
                  <PlayTrackButton slug={r.slug} compact />
                  <Link href={`/music/${r.slug}`} className="text-link">Details</Link>
                  {r.links.map((l) => (
                    <a key={l.platform} href={l.url} target="_blank" rel="noopener noreferrer" className="text-link">
                      {l.platform} <ArrowUpRightIcon width={12} height={12} />
                    </a>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      )}
    </div>
  );
}
