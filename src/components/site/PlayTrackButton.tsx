"use client";

import { usePlayer } from "./Player";
import { getPlayerTrack } from "@data/player";
import { PauseIcon, PlayIcon } from "@/components/ui/Icons";

/**
 * Loads one track in the persistent player. `compact` renders a small chip for
 * release cards; the default renders a full button for release pages.
 */
export function PlayTrackButton({
  slug,
  label,
  compact = false,
  className,
}: {
  slug: string;
  label?: string;
  compact?: boolean;
  className?: string;
}) {
  const { currentTrack, isPlaying, playSlug, toggle } = usePlayer();
  const track = getPlayerTrack(slug);
  if (!track) return null;
  const isCurrent = currentTrack?.id === track.id;
  const playing = isCurrent && isPlaying;
  const text = playing ? "Pause" : (label ?? (compact ? "Play" : "Play preview"));
  return (
    <button
      type="button"
      className={className ?? (compact ? "play-chip" : "btn btn--ink play-btn")}
      onClick={() => {
        if (isCurrent) toggle();
        else playSlug(slug);
      }}
      aria-label={playing ? `Pause preview of ${track.title}` : `${text}: ${track.title} (30-second preview)`}
    >
      {playing ? <PauseIcon width={15} height={15} /> : <PlayIcon width={15} height={15} />}
      <span>{text}</span>
    </button>
  );
}
