"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { GALLERY_KIND_LABEL, type GalleryItem, type GalleryKind } from "@data/gallery";
import { ArrowUpRightIcon } from "@/components/ui/Icons";

const KINDS: GalleryKind[] = ["artwork", "still", "press"];

export function GalleryGrid({ items }: { items: GalleryItem[] }) {
  const [kind, setKind] = useState<"all" | GalleryKind>("all");

  const counts = useMemo(() => {
    const c: Record<string, number> = { all: items.length };
    for (const i of items) c[i.kind] = (c[i.kind] || 0) + 1;
    return c;
  }, [items]);

  const filtered = useMemo(() => (kind === "all" ? items : items.filter((i) => i.kind === kind)), [items, kind]);

  return (
    <div>
      <div className="library__toolbar">
        <div className="chip-row" role="group" aria-label="Filter gallery">
          <button type="button" className={`chip ${kind === "all" ? "is-active" : ""}`} aria-pressed={kind === "all"} onClick={() => setKind("all")}>
            All <span>{counts.all}</span>
          </button>
          {KINDS.filter((k) => counts[k]).map((k) => (
            <button key={k} type="button" className={`chip ${kind === k ? "is-active" : ""}`} aria-pressed={kind === k} onClick={() => setKind(k)}>
              {GALLERY_KIND_LABEL[k]} <span>{counts[k]}</span>
            </button>
          ))}
        </div>
      </div>

      <p className="library__count mono" role="status" aria-live="polite">
        Showing {filtered.length} of {items.length} official images
      </p>

      <div className="gallery-grid">
        {filtered.map((g) => (
          <figure key={g.id} className="gallery-card">
            <a href={g.sourceUrl} target="_blank" rel="noopener noreferrer" className={g.kind === "artwork" ? "gallery-card__frame" : "gallery-card__frame gallery-card__frame--wide"} aria-label={`Open the official source for ${g.title}`}>
              <Image
                src={g.image}
                alt={g.alt}
                fill
                sizes="(max-width: 540px) 92vw, (max-width: 960px) 45vw, (max-width: 1180px) 30vw, 22vw"
                className="gallery-card__img"
              />
              <span className="gallery-card__kind">{GALLERY_KIND_LABEL[g.kind]}</span>
            </a>
            <figcaption className="gallery-card__body">
              <h3>{g.title}</h3>
              <p className="gallery-card__meta">{g.meta}</p>
              <p className="gallery-card__credit">{g.credit}</p>
              <div className="gallery-card__links">
                {g.href && <Link href={g.href} className="text-link">Open page</Link>}
                <a href={g.sourceUrl} target="_blank" rel="noopener noreferrer" className="text-link">
                  Source <ArrowUpRightIcon width={12} height={12} />
                </a>
              </div>
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}
