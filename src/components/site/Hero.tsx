"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { cn } from "@/lib/format";
import { ArrowRightIcon, ArrowUpRightIcon } from "@/components/ui/Icons";
import { PlayTrackButton } from "./PlayTrackButton";

export interface HeroSlide {
  image: string;
  alt: string;
  kicker: string;
  line: string;
}

interface HeroProps {
  slides: HeroSlide[];
  kicker: string;
  latestRelease?: { slug: string; title: string; year: string } | null;
  latestVideo?: { slug: string; title: string } | null;
  /** Official music video from her own channel, played muted behind the hero. */
  backgroundVideo?: { id: string; title: string; poster: string } | null;
}

export function Hero({ slides, kicker, latestRelease, latestVideo, backgroundVideo }: HeroProps) {
  const safeSlides = slides.length > 0 ? slides : [{ image: "", alt: "", kicker: "JadoeFromTheTrap", line: kicker }];
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement | null>(null);
  const iframeRef = useRef<HTMLIFrameElement | null>(null);
  const [loadVideo, setLoadVideo] = useState(false);
  const [inView, setInView] = useState(true);
  const [tabVisible, setTabVisible] = useState(true);
  const [videoPlaying, setVideoPlaying] = useState(false);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const stageY = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);

  useEffect(() => {
    if (reduce || paused || safeSlides.length < 2) return;
    const id = window.setInterval(() => setIndex((i) => (i + 1) % safeSlides.length), 6500);
    return () => window.clearInterval(id);
  }, [reduce, paused, safeSlides.length]);

  // Background video: load the embed only after the page has settled. Skip it
  // for reduced motion and for visitors who turn on data saving.
  useEffect(() => {
    if (reduce !== false || !backgroundVideo) return;
    const nav = navigator as Navigator & { connection?: { saveData?: boolean } };
    if (nav.connection?.saveData) return;
    let cancelled = false;
    const start = () => {
      if (!cancelled) setLoadVideo(true);
    };
    const w = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    if (typeof w.requestIdleCallback === "function") {
      const id = w.requestIdleCallback(start, { timeout: 2500 });
      return () => {
        cancelled = true;
        w.cancelIdleCallback?.(id);
      };
    }
    const timer = window.setTimeout(start, 1400);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [reduce, backgroundVideo]);

  // Pause the hero video when the hero scrolls out of view.
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) setInView(entry.isIntersecting);
      },
      { threshold: 0.08 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Pause the hero video when the tab is hidden.
  useEffect(() => {
    const onVisibility = () => setTabVisible(!document.hidden);
    document.addEventListener("visibilitychange", onVisibility);
    onVisibility();
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  const sendVideoCommand = useCallback((func: string, args: unknown[] = []) => {
    iframeRef.current?.contentWindow?.postMessage(JSON.stringify({ event: "command", func, args }), "*");
  }, []);

  const hideVideoCaptions = useCallback(() => {
    sendVideoCommand("unloadModule", ["captions"]);
  }, [sendVideoCommand]);

  // The YouTube embed only reports its state after this listening handshake.
  const sendVideoListening = useCallback(() => {
    iframeRef.current?.contentWindow?.postMessage(
      JSON.stringify({ event: "listening", id: "hero-bg", channel: "widget" }),
      "*",
    );
  }, []);

  // Handshake and start after the embed mounts; retry until the player reports
  // that it is playing, in case the embed itself is still loading.
  useEffect(() => {
    if (!loadVideo || reduce !== false || videoPlaying) return;
    const timers = [0, 500, 1100, 1800, 2800, 4000, 5500, 7500, 10000].map((ms, i) =>
      window.setTimeout(() => {
        sendVideoListening();
        if (i < 3) hideVideoCaptions();
        if (inView && tabVisible) {
          sendVideoCommand("mute");
          sendVideoCommand("playVideo");
        }
      }, ms),
    );
    return () => timers.forEach((timer) => window.clearTimeout(timer));
  }, [loadVideo, reduce, videoPlaying, inView, tabVisible, sendVideoCommand, sendVideoListening, hideVideoCaptions]);

  // Play only while the hero is on screen and the tab is visible. The hero
  // video is always muted, so it never competes with the sticky music player.
  useEffect(() => {
    if (!loadVideo || reduce !== false) return;
    if (!inView || !tabVisible) {
      sendVideoCommand("pauseVideo");
      return;
    }
    sendVideoListening();
    sendVideoCommand("mute");
    sendVideoCommand("playVideo");
  }, [loadVideo, reduce, inView, tabVisible, sendVideoCommand, sendVideoListening]);

  // Track the player state reported by the YouTube embed. If it ever reports
  // that sound is on, mute it again: the hero is visual only.
  useEffect(() => {
    const onMessage = (event: MessageEvent) => {
      if (!event.origin.includes("youtube")) return;
      if (typeof event.data !== "string") return;
      try {
        const data = JSON.parse(event.data) as {
          event?: string;
          info?: { playerState?: number; muted?: boolean };
        };
        if (data.event === "onReady") hideVideoCaptions();
        const info = data.info;
        if (!info) return;
        if (info.muted === false) sendVideoCommand("mute");
        if (typeof info.playerState === "number") setVideoPlaying(info.playerState === 1);
      } catch {
        // Ignore messages that are not JSON.
      }
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, [sendVideoCommand, hideVideoCaptions]);

  const videoSrc =
    backgroundVideo && typeof window !== "undefined"
      ? `https://www.youtube-nocookie.com/embed/${backgroundVideo.id}?autoplay=1&mute=1&loop=1&playlist=${backgroundVideo.id}&controls=0&modestbranding=1&playsinline=1&rel=0&iv_load_policy=3&cc_load_policy=0&disablekb=1&fs=0&enablejsapi=1&origin=${encodeURIComponent(window.location.origin)}`
      : null;

  const active = safeSlides[index] ?? safeSlides[0];

  return (
    <section
      ref={ref}
      className={cn("hero", videoPlaying && "hero--video")}
      aria-label="JadoeFromTheTrap — official website"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="hero__grid">
        <div className="hero__content">
          <motion.p
            className="hero__cat mono"
            initial={reduce ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1], delay: 0.02 }}
          >
            <b>FTT–LP–001</b><span>Side A</span><span>33⅓ RPM</span><span>Fromthetrap Ent.</span>
          </motion.p>
          <motion.p
            className="hero__kicker mono"
            initial={reduce ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1], delay: 0.05 }}
          >
            <span className="dot" aria-hidden="true" /> {kicker}
          </motion.p>
          <h1 className="hero__title">
            <span className="hero__line">
              <motion.span
                className="hero__word"
                initial={reduce ? false : { y: "108%" }}
                animate={{ y: "0%" }}
                transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1], delay: 0.12 }}
              >
                JADOE
              </motion.span>
            </span>
            <span className="hero__line hero__line--two">
              <motion.span
                className="hero__word hero__word--outline"
                initial={reduce ? false : { y: "108%" }}
                animate={{ y: "0%" }}
                transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1], delay: 0.24 }}
              >
                FROMTHETRAP<span className="hero__word-dot">.</span>
              </motion.span>
            </span>
          </h1>
          <motion.p
            className="hero__tag"
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: 0.7 }}
          >
            <span className="mono">Singles. Videos. Features.</span>
            <span className="mono">On the record since 2022.</span>
          </motion.p>
        </div>

        <div className="hero__media">
          <div className="hero__record" aria-hidden="true" />
          <div className="hero__frame">
            <motion.div className="hero__stage" style={reduce ? undefined : { y: stageY }}>
              {safeSlides.map((s, i) => (
                <div key={`${s.image}-${i}`} className={cn("hero__slide", i === index && "is-active")} aria-hidden={i !== index}>
                  {s.image && (
                    <Image
                      src={s.image}
                      alt={i === index ? s.alt : ""}
                      fill
                      priority={i === 0}
                      fetchPriority={i === 0 ? "high" : "auto"}
                      sizes="(max-width: 960px) 100vw, 52vw"
                      className="hero__img"
                    />
                  )}
                </div>
              ))}
              {backgroundVideo && (
                <div className="hero__video" aria-hidden="true">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={backgroundVideo.poster} alt="" className="hero__video-poster" decoding="async" />
                  {loadVideo && reduce === false && videoSrc && (
                    <div className={cn("hero__video-frame", videoPlaying && "is-playing")}>
                      <iframe
                        ref={iframeRef}
                        src={videoSrc}
                        title={`${backgroundVideo.title} music video background`}
                        tabIndex={-1}
                        allow="autoplay; encrypted-media; picture-in-picture"
                        referrerPolicy="strict-origin-when-cross-origin"
                        onLoad={() => {
                          sendVideoListening();
                          hideVideoCaptions();
                          if (inView && tabVisible && reduce === false) {
                            sendVideoCommand("mute");
                            sendVideoCommand("playVideo");
                          }
                        }}
                      />
                    </div>
                  )}
                </div>
              )}
              <div className="hero__scrim" aria-hidden="true" />
            </motion.div>

            {safeSlides.length > 1 && (
              <div className="hero__dots" role="tablist" aria-label="Hero stills">
                {safeSlides.map((s, i) => (
                  <button
                    key={i}
                    type="button"
                    role="tab"
                    aria-selected={i === index}
                    aria-label={`Show still ${String(i + 1).padStart(2, "0")}: ${s.kicker}`}
                    className={cn("hero__dot", i === index && "is-active")}
                    onClick={() => setIndex(i)}
                  >
                    <span className="mono">A{i + 1}</span>
                    <i aria-hidden="true" />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="hero__meta">
            <div className="hero__bug mono"><i className="dot pulse" aria-hidden="true" /> New single <span>·</span> {latestRelease ? latestRelease.title.replace(/\s*\(feat\..*\)$/i, "") : "Stay In Ya Lane"}</div>
            <p className="hero__rail mono" aria-hidden="true"><span>Hip-hop</span><span>Since 2022</span><span>Official site</span></p>
            <div className="hero__scroll mono" aria-hidden="true">Scroll <span /></div>
          </div>
        </div>

        <motion.div
          className="hero__lower"
          initial={reduce ? false : { opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.82 }}
        >
          <div className="hero__still" key={index}>
            <span className="mono">Still {String(index + 1).padStart(2, "0")} / {String(safeSlides.length).padStart(2, "0")} — {active.kicker}</span>
            <p>{active.line}</p>
          </div>
          <div className="hero__actions">
            {latestRelease && (
              <PlayTrackButton
                slug={latestRelease.slug}
                className="btn btn--gold play-btn"
                label={`Play latest: ${latestRelease.title.replace(/\s*\(feat\..*\)$/i, "")}`}
              />
            )}
            {latestRelease && (
              <Link href={`/music/${latestRelease.slug}`} className="btn btn--ghost-light">
                New release <ArrowRightIcon width={15} height={15} />
              </Link>
            )}
            {latestVideo && (
              <Link href={`/videos/${latestVideo.slug}`} className="btn btn--ghost-light">
                Watch the video <ArrowUpRightIcon width={15} height={15} />
              </Link>
            )}
            <Link href="/contact" className="hero__text-link">
              Book Jadoe <ArrowRightIcon width={18} height={18} />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
