/**
 * JadoeFromTheTrap brand mark.
 *
 * One custom shape: an interlocked JF crest on a 64x64 grid.
 * The left stem and arms draw the F; the right stem and foot draw the J.
 * They share the top bar and lock together, with cut top-left and bottom-right corners.
 * Keep this path in sync with public/icon.svg and the exported icon PNGs.
 */
export const BRAND_MARK_VIEWBOX = "0 0 64 64";
export const BRAND_MARK_PATH = "M14 6H58V50L50 58H18V46H46V18H18V24H36V36H6V14Z";
export const BRAND_CRIMSON = "#d8232a";
export const BRAND_NIGHT = "#0b0b0d";

/** Standalone mark as an SVG string (transparent background, crimson fill). */
export function brandMarkSvg(): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${BRAND_MARK_VIEWBOX}"><path d="${BRAND_MARK_PATH}" fill="${BRAND_CRIMSON}"/></svg>`;
}

/** Favicon tile: the crimson mark on a solid night square. */
export function brandMarkTileSvg(): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${BRAND_MARK_VIEWBOX}"><rect width="64" height="64" fill="${BRAND_NIGHT}"/><path d="${BRAND_MARK_PATH}" fill="${BRAND_CRIMSON}"/></svg>`;
}
