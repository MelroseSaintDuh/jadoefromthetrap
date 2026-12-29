import { BRAND_MARK_PATH, BRAND_MARK_VIEWBOX } from "@/lib/brand";

/** Inline JF crest used in the header lockup. Colour comes from CSS (`currentColor`). */
export function BrandMark({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox={BRAND_MARK_VIEWBOX} aria-hidden="true" focusable="false">
      <path d={BRAND_MARK_PATH} fill="currentColor" />
    </svg>
  );
}
