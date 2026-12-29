"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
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
}

export function Hero({ slides, kicker, latestRelease, latestVideo }: HeroProps) {
  const safeSlides = slides.length > 0 ? slides : [{ image: "", alt: "", kicker: "JadoeFromTheTrap", line: kicker }];
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const stageY = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);

  useEffect(() => {
    if (reduce || paused || safeSlides.length < 2) return;
    const id = window.setInterval(() => setIndex((i) => (i + 1) % safeSlides.length), 6500);
    return () => window.clearInterval(id);
  }, [reduce, paused, safeSlides.length]);

  const active = safeSlides[index] ?? safeSlides[0];

  return (
    <section
      ref={ref}
      className="hero"
      aria-label="JadoeFromTheTrap — official website"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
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
                sizes="100vw"
                className="hero__img"
              />
            )}
          </div>
        ))}
        <div className="hero__scrim" aria-hidden="true" />
      </motion.div>

      <div className="hero__bug mono"><i className="dot pulse" aria-hidden="true" /> New single <span>·</span> {latestRelease ? latestRelease.title.replace(/\s*\(feat\..*\)$/i, "") : "Stay In Ya Lane"}</div>
      <p className="hero__rail mono" aria-hidden="true"><span>Hip-hop</span><span>Since 2022</span><span>Official site</span></p>

      <div className="hero__content">
        <p className="hero__kicker mono"><span className="dot" aria-hidden="true" /> {kicker}</p>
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
            <span className="hero__line" style={{ overflow: "hidden" }}>
              <motion.span
                className="hero__word hero__word--outline"
                initial={reduce ? false : { y: "108%" }}
                animate={{ y: "0%" }}
                transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1], delay: 0.24 }}
              >
                FROMTHETRAP<span className="hero__word-dot">.</span>
              </motion.span>
            </span>
            <motion.span
              className="hero__tag"
              initial={reduce ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: 0.7 }}
            >
              <span className="mono">Singles. Videos. Features.</span>
              <span className="mono">On the record since 2022.</span>
            </motion.span>
          </span>
        </h1>

        <motion.div
          className="hero__lower"
          initial={reduce ? false : { opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.82 }}
        >
          <div className="hero__still">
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
              <span className="mono">{String(i + 1).padStart(2, "0")}</span>
              <i aria-hidden="true" />
            </button>
          ))}
        </div>
      )}
      <div className="hero__scroll mono" aria-hidden="true">Scroll <span /></div>
    </section>
  );
}
