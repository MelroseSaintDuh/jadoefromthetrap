"use client";

import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { LATEST_PLAYABLE_TRACK, PLAYER_TRACKS, type PlayerTrack } from "@data/player";
import { formatSeconds } from "@/lib/format";
import {
  ChevronDownIcon,
  ChevronUpIcon,
  CloseIcon,
  MuteIcon,
  NextIcon,
  PauseIcon,
  PlayIcon,
  PrevIcon,
  QueueIcon,
  SearchIcon,
  VolumeIcon,
} from "@/components/ui/Icons";

interface PlayerContextValue {
  queue: PlayerTrack[];
  currentTrack: PlayerTrack | null;
  isPlaying: boolean;
  started: boolean;
  currentTime: number;
  duration: number;
  error: string | null;
  queueOpen: boolean;
  collapsed: boolean;
  playTrack: (track: PlayerTrack) => void;
  playSlug: (slug: string) => void;
  toggle: () => void;
  next: () => void;
  prev: () => void;
  seek: (seconds: number) => void;
  setQueueOpen: (open: boolean) => void;
  setCollapsed: (collapsed: boolean) => void;
}

const PlayerContext = createContext<PlayerContextValue | null>(null);

/** Printed catalogue number for the deck: FTT–001 … */
const catNo = (n: number) => `FTT–${String(n + 1).padStart(3, "0")}`;

export function usePlayer(): PlayerContextValue {
  const ctx = useContext(PlayerContext);
  if (!ctx) throw new Error("usePlayer must be used inside MusicPlayerProvider");
  return ctx;
}

/**
 * One persistent player for the whole site. Mounted once in the site layout,
 * so it keeps playing across client-side navigation. Exactly one Audio
 * instance is created, and it loads a preview clip only after the visitor
 * presses play (no autoplay).
 */
export function MusicPlayerProvider({ children }: { children: ReactNode }) {
  const tracks = PLAYER_TRACKS;
  const [currentIndex, setCurrentIndex] = useState(0);
  const [started, setStarted] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTimeState] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolumeState] = useState(0.8);
  const [muted, setMuted] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [queueOpen, setQueueOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const indexRef = useRef(0);
  const startedRef = useRef(false);
  const pendingPlayRef = useRef(false);

  useEffect(() => {
    indexRef.current = currentIndex;
  }, [currentIndex]);
  useEffect(() => {
    startedRef.current = started;
  }, [started]);

  // Keep the page bottom padding in step with the collapsed state.
  useEffect(() => {
    document.documentElement.classList.toggle("player-collapsed", collapsed);
    return () => document.documentElement.classList.remove("player-collapsed");
  }, [collapsed]);

  const goTo = useCallback((rawIndex: number, shouldPlay: boolean) => {
    const q = PLAYER_TRACKS;
    if (q.length === 0) return;
    const bounded = ((rawIndex % q.length) + q.length) % q.length;
    pendingPlayRef.current = shouldPlay;
    indexRef.current = bounded;
    startedRef.current = true;
    setCurrentIndex(bounded);
    setStarted(true);
    setError(null);
    setCurrentTimeState(0);
    setDuration(0);
  }, []);

  const next = useCallback(() => goTo(indexRef.current + 1, true), [goTo]);

  // One and only one Audio instance for the whole site.
  useEffect(() => {
    const audio = new Audio();
    audio.preload = "metadata";
    audio.volume = 0.8;
    audioRef.current = audio;

    const onTime = () => setCurrentTimeState(audio.currentTime || 0);
    const onLoaded = () =>
      setDuration(Number.isFinite(audio.duration) && audio.duration > 0 ? audio.duration : 0);
    const onPlay = () => setIsPlaying(true);
    const onPause = () => setIsPlaying(false);
    const onEnded = () => {
      const q = PLAYER_TRACKS;
      if (q.length <= 1) return;
      const idx = (((indexRef.current + 1) % q.length) + q.length) % q.length;
      pendingPlayRef.current = true;
      indexRef.current = idx;
      setCurrentIndex(idx);
      setCurrentTimeState(0);
      setDuration(0);
    };
    const onError = () => {
      if (!audio.src) return;
      setError("This preview could not play. Try another track.");
      setIsPlaying(false);
    };

    audio.addEventListener("timeupdate", onTime);
    audio.addEventListener("loadedmetadata", onLoaded);
    audio.addEventListener("durationchange", onLoaded);
    audio.addEventListener("play", onPlay);
    audio.addEventListener("pause", onPause);
    audio.addEventListener("ended", onEnded);
    audio.addEventListener("error", onError);

    return () => {
      audio.pause();
      audio.removeAttribute("src");
      audio.load();
      audio.removeEventListener("timeupdate", onTime);
      audio.removeEventListener("loadedmetadata", onLoaded);
      audio.removeEventListener("durationchange", onLoaded);
      audio.removeEventListener("play", onPlay);
      audio.removeEventListener("pause", onPause);
      audio.removeEventListener("ended", onEnded);
      audio.removeEventListener("error", onError);
      audioRef.current = null;
    };
  }, []);

  // Load the selected preview only after the visitor asks for playback.
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !started) return;
    const track = PLAYER_TRACKS[currentIndex];
    if (!track) return;
    if (audio.dataset.trackId !== track.id) {
      audio.dataset.trackId = track.id;
      audio.src = track.previewUrl;
      audio.load();
    }
    if (pendingPlayRef.current) {
      pendingPlayRef.current = false;
      audio.play().catch(() => {
        setError("Playback was blocked. Press play to start the preview.");
        setIsPlaying(false);
      });
    }
  }, [currentIndex, started]);

  const toggle = useCallback(() => {
    const audio = audioRef.current;
    if (!audio || PLAYER_TRACKS.length === 0) return;
    setError(null);
    if (!startedRef.current) {
      pendingPlayRef.current = true;
      startedRef.current = true;
      setStarted(true);
      return;
    }
    if (audio.paused) {
      audio.play().catch(() => {
        setError("Playback was blocked. Press play to start the preview.");
        setIsPlaying(false);
      });
    } else {
      audio.pause();
    }
  }, []);

  const prev = useCallback(() => {
    const audio = audioRef.current;
    if (audio && audio.currentTime > 3) {
      audio.currentTime = 0;
      setCurrentTimeState(0);
      return;
    }
    goTo(indexRef.current - 1, true);
  }, [goTo]);

  const playTrack = useCallback(
    (track: PlayerTrack) => {
      const idx = PLAYER_TRACKS.findIndex((t) => t.id === track.id);
      if (idx !== -1) goTo(idx, true);
    },
    [goTo],
  );

  const playSlug = useCallback(
    (slug: string) => {
      const idx = PLAYER_TRACKS.findIndex((t) => t.slug === slug);
      if (idx !== -1) goTo(idx, true);
    },
    [goTo],
  );

  const seek = useCallback((seconds: number) => {
    const audio = audioRef.current;
    if (!audio) return;
    const max = Number.isFinite(audio.duration) ? audio.duration : 30;
    audio.currentTime = Math.min(Math.max(0, seconds), max || 0);
    setCurrentTimeState(audio.currentTime);
  }, []);

  const setVolume = useCallback((v: number) => {
    const audio = audioRef.current;
    const clamped = Math.min(1, Math.max(0, v));
    setVolumeState(clamped);
    if (audio) {
      audio.volume = clamped;
      audio.muted = clamped === 0;
    }
    setMuted(clamped === 0);
  }, []);

  const toggleMute = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    const nextMuted = !audio.muted;
    audio.muted = nextMuted;
    setMuted(nextMuted);
  }, []);

  const currentTrack = started ? (tracks[currentIndex] ?? null) : null;
  const value = useMemo<PlayerContextValue>(
    () => ({
      queue: tracks,
      currentTrack,
      isPlaying,
      started,
      currentTime,
      duration,
      error,
      queueOpen,
      collapsed,
      playTrack,
      playSlug,
      toggle,
      next,
      prev,
      seek,
      setQueueOpen,
      setCollapsed,
    }),
    [tracks, currentTrack, isPlaying, started, currentTime, duration, error, queueOpen, collapsed, playTrack, playSlug, toggle, next, prev, seek],
  );

  return (
    <PlayerContext.Provider value={value}>
      {children}
      <PlayerDeck muted={muted} volume={volume} onVolume={setVolume} onToggleMute={toggleMute} />
    </PlayerContext.Provider>
  );
}

function PlayerDeck({
  muted,
  volume,
  onVolume,
  onToggleMute,
}: {
  muted: boolean;
  volume: number;
  onVolume: (v: number) => void;
  onToggleMute: () => void;
}) {
  const {
    queue,
    currentTrack,
    isPlaying,
    started,
    currentTime,
    duration,
    error,
    queueOpen,
    collapsed,
    playTrack,
    toggle,
    next,
    prev,
    seek,
    setQueueOpen,
    setCollapsed,
  } = usePlayer();
  const [query, setQuery] = useState("");
  const reduce = useReducedMotion();
  const max = duration > 0 ? duration : 30;
  const pct = Math.min(100, Math.max(0, (currentTime / max) * 100));
  const activeIndex = currentTrack ? queue.findIndex((t) => t.id === currentTrack.id) : -1;
  const latest = LATEST_PLAYABLE_TRACK;
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return queue
      .map((t, i) => ({ t, i }))
      .filter(({ t }) => !q || `${t.title} ${t.artist} ${t.releaseTitle}`.toLowerCase().includes(q));
  }, [queue, query]);

  if (queue.length === 0) return null;

  return (
    <section
      className="player"
      aria-label="Music player"
      data-started={started ? "true" : "false"}
      data-collapsed={collapsed ? "true" : "false"}
      data-queue-open={queueOpen ? "true" : "false"}
      data-playing={isPlaying ? "true" : "false"}
    >
      <AnimatePresence initial={false}>
        {queueOpen && (
          <motion.div
            key="player-queue-shell"
            className="player__queue-shell"
            initial={reduce ? false : { height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
            transition={
              reduce
                ? { duration: 0 }
                : {
                    height: { duration: 0.32, ease: [0.22, 1, 0.36, 1] },
                    opacity: { duration: 0.22, ease: "easeOut" },
                  }
            }
          >
            <div className="player__queue" id="player-queue" aria-label="Track list">
          <div className="player__queue-head">
            <div>
              <span className="mono player__queue-kicker">Track list · 30-second previews</span>
              <strong>{filtered.length} of {queue.length} tracks</strong>
            </div>
            <label className="player__queue-search">
              <span className="sr-only">Search tracks in the player</span>
              <SearchIcon width={16} height={16} />
              <input
                type="search"
                placeholder="Search tracks or releases"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </label>
            <button type="button" className="player__icon" onClick={() => setQueueOpen(false)} aria-label="Close track list">
              <CloseIcon width={18} height={18} />
            </button>
          </div>
          <p className="player__queue-note">30-second previews. The full song opens on Apple Music.</p>
          <ol className="player__queue-list">
            {filtered.map(({ t, i }) => (
              <li key={t.id}>
                <button
                  type="button"
                  className="player__queue-item"
                  aria-current={t.id === currentTrack?.id ? "true" : undefined}
                  onClick={() => playTrack(t)}
                >
                  <span className="mono player__queue-no" aria-hidden="true">A{String(i + 1).padStart(2, "0")}</span>
                  <span className="player__queue-art">
                    <Image src={t.artworkUrl} alt="" width={40} height={40} />
                  </span>
                  <span className="player__queue-text">
                    <strong>{t.title}</strong>
                    <span>
                      {t.artist}
                      {t.featuring.length > 0 && t.artist === "JadoeFromTheTrap" ? ` feat. ${t.featuring.join(", ")}` : ""} · {t.releaseTitle}
                    </span>
                  </span>
                  {t.id === currentTrack?.id && isPlaying ? (
                    <span className="player__eq" aria-label="Playing">
                      <i />
                      <i />
                      <i />
                    </span>
                  ) : (
                    <PlayIcon width={15} height={15} />
                  )}
                </button>
              </li>
            ))}
            {filtered.length === 0 && <li className="player__queue-empty">No tracks match “{query}”.</li>}
          </ol>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="player__bar">
        {!started && latest ? (
          <div className="player__idle">
            <motion.div
              key="player-idle"
              className="player__now"
              initial={reduce ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={reduce ? { duration: 0 } : { duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="player__art-wrap">
                <Image src={latest.artworkUrl} alt="" width={52} height={52} className="player__art" />
              </span>
              <div className="player__meta">
                <span className="mono player__eyebrow"><i className="player__preview-tag">Preview</i> {queue.length} tracks</span>
                <strong className="player__title">Play JadoeFromTheTrap</strong>
                <span className="player__release">Start with the latest: {latest.title} · 30-second clips</span>
              </div>
            </motion.div>
            <div className="player__idle-actions">
              <button type="button" className="player__play player__play--latest" onClick={toggle} aria-label={`Play latest preview: ${latest.title}`}>
                <span className="player__icon-swap" key="idle-play" aria-hidden="true"><PlayIcon width={20} height={20} /></span>
                <span>Play latest</span>
              </button>
              <button
                type="button"
                className="player__tracks-btn"
                onClick={() => setQueueOpen(!queueOpen)}
                aria-expanded={queueOpen}
                aria-controls="player-queue"
                aria-label="Track list"
              >
                <QueueIcon width={18} height={18} />
                <span>Tracks</span>
              </button>
            </div>
          </div>
        ) : (
          currentTrack && (
            <>
              <motion.div
                key={`player-track-${currentTrack.id}`}
                className="player__now"
                initial={reduce ? false : { opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={reduce ? { duration: 0 } : { duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              >
                <span className="player__art-wrap">
                  {currentTrack.artworkUrl ? (
                    <Image src={currentTrack.artworkUrl} alt="" width={52} height={52} className="player__art" />
                  ) : null}
                </span>
                <div className="player__meta">
                  <span className="mono player__eyebrow">
                    <span className="player__cat" aria-hidden="true">{activeIndex >= 0 ? catNo(activeIndex) : "FTT–000"}</span>{" "}
                    <i className="player__preview-tag">Preview</i>{" "}
                    {isPlaying ? (
                      <>
                        <span className="player__eq player__eq--inline" aria-hidden="true"><i /><i /><i /></span> Now playing
                      </>
                    ) : (
                      "Paused"
                    )}
                  </span>
                  <strong className="player__title">{currentTrack.title}</strong>
                  <span className="player__release">
                    {currentTrack.artist}
                    {currentTrack.featuring.length > 0 && currentTrack.artist === "JadoeFromTheTrap"
                      ? ` feat. ${currentTrack.featuring.join(", ")}`
                      : ""}
                  </span>
                </div>
              </motion.div>

              <div className="player__controls">
                <button type="button" className="player__ctrl" onClick={prev} aria-label="Previous track" disabled={queue.length < 2}>
                  <PrevIcon width={18} height={18} />
                </button>
                <button
                  type="button"
                  className="player__play"
                  onClick={toggle}
                  aria-label={isPlaying ? "Pause preview" : "Play preview"}
                >
                  <span className="player__icon-swap" key={isPlaying ? "pause" : "play"} aria-hidden="true">
                    {isPlaying ? <PauseIcon width={20} height={20} /> : <PlayIcon width={20} height={20} />}
                  </span>
                </button>
                <button type="button" className="player__ctrl" onClick={next} aria-label="Next track" disabled={queue.length < 2}>
                  <NextIcon width={18} height={18} />
                </button>
              </div>

              <div className="player__scrub">
                <span className="mono player__time">{formatSeconds(currentTime)}</span>
                <div className="player__range-wrap">
                  <div className="player__range-track" aria-hidden="true">
                    <span style={{ width: `${pct}%` }} />
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={max}
                    step={0.1}
                    value={Math.min(currentTime, max)}
                    onChange={(e) => seek(Number(e.target.value))}
                    aria-label="Preview progress"
                  />
                </div>
                <span className="mono player__time">{formatSeconds(duration || 30)}</span>
              </div>

              <div className="player__extras">
                <button type="button" className="player__ctrl player__mute" onClick={onToggleMute} aria-label={muted ? "Unmute" : "Mute"}>
                  {muted || volume === 0 ? <MuteIcon width={18} height={18} /> : <VolumeIcon width={18} height={18} />}
                </button>
                <input
                  className="player__volume"
                  type="range"
                  min={0}
                  max={1}
                  step={0.05}
                  value={muted ? 0 : volume}
                  onChange={(e) => onVolume(Number(e.target.value))}
                  aria-label="Volume"
                />
                <button
                  type="button"
                  className="player__tracks-btn"
                  onClick={() => setQueueOpen(!queueOpen)}
                  aria-expanded={queueOpen}
                  aria-controls="player-queue"
                  aria-label="Track list"
                >
                  <QueueIcon width={18} height={18} />
                  <span>Tracks</span>
                </button>
              </div>
            </>
          )
        )}

        <button
          type="button"
          className="player__icon player__collapse"
          onClick={() => setCollapsed(!collapsed)}
          aria-label={collapsed ? "Expand player" : "Collapse player"}
          aria-expanded={!collapsed}
        >
          <span className="player__icon-swap" key={collapsed ? "expand" : "collapse"} aria-hidden="true">
            {collapsed ? <ChevronUpIcon width={18} height={18} /> : <ChevronDownIcon width={18} height={18} />}
          </span>
        </button>

        {started && (
          <div className="player__mobile-progress" aria-hidden="true">
            <span style={{ width: `${pct}%` }} />
          </div>
        )}
      </div>
      {error && (
        <p className="player__error" role="status">
          {error}
        </p>
      )}
    </section>
  );
}
