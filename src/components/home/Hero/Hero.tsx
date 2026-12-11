"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Button } from "@/components/common/Button/Button";
import { EDITORIAL_EASE } from "@/providers/AnimationProvider";
import "./Hero.scss";

const LINE_ONE = "Education Rooted in Values.";
const LINE_TWO = "Excellence Beyond Boundaries.";
const TOTAL_LENGTH = LINE_ONE.length + LINE_TWO.length;

export function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [charCount, setCharCount] = useState(0);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.78], [1, 0.15]);

  // Reliable, instant muted autoplay once faststart metadata/first frame is ready
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.defaultMuted = true;
    video.muted = true;
    video.playsInline = true;

    const startPlayback = () => {
      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {
          // Ignore browser autoplay interruptions
        });
      }
    };

    if (video.readyState >= 2) {
      startPlayback();
      return;
    }

    video.addEventListener("loadeddata", startPlayback, { once: true });
    video.addEventListener("canplay", startPlayback, { once: true });

    return () => {
      video.removeEventListener("loadeddata", startPlayback);
      video.removeEventListener("canplay", startPlayback);
    };
  }, []);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      const immediate = window.setTimeout(() => {
        setCharCount(TOTAL_LENGTH);
      }, 0);
      return () => window.clearTimeout(immediate);
    }

    let intervalId: number | null = null;
    const startDelay = window.setTimeout(() => {
      intervalId = window.setInterval(() => {
        setCharCount((prev) => {
          if (prev >= TOTAL_LENGTH) {
            if (intervalId !== null) {
              window.clearInterval(intervalId);
            }
            return TOTAL_LENGTH;
          }
          return prev + 1;
        });
      }, 42);
    }, 240);

    return () => {
      window.clearTimeout(startDelay);
      if (intervalId !== null) {
        window.clearInterval(intervalId);
      }
    };
  }, []);

  const typedLineOne = LINE_ONE.slice(0, Math.min(charCount, LINE_ONE.length));
  const typedLineTwo =
    charCount > LINE_ONE.length
      ? LINE_TWO.slice(0, charCount - LINE_ONE.length)
      : "";
  const isTypingDone = charCount >= TOTAL_LENGTH;
  const isTypingLineOne = charCount <= LINE_ONE.length;

  return (
    <section ref={heroRef} className="home-hero" aria-label="Introduction">
      <div className="home-hero__media">
        <video
          ref={videoRef}
          className="home-hero__video"
          src="/video/hero_banner_web.mp4"
          autoPlay
          muted
          playsInline
          preload="auto"
          aria-hidden="true"
        />
      </div>

      <div className="home-hero__overlay" aria-hidden="true" />

      <div className="home-hero__container">
        <motion.div
          className="home-hero__content"
          style={{ y: contentY, opacity: contentOpacity }}
        >
          <h1
            className="home-hero__title"
            aria-label={`${LINE_ONE} ${LINE_TWO}`}
          >
            <span className="home-hero__title-line" aria-hidden="true">
              {typedLineOne}
              {!isTypingDone && isTypingLineOne && (
                <span className="home-hero__cursor" />
              )}
            </span>
            <span className="home-hero__title-accent" aria-hidden="true">
              {typedLineTwo}
              {!isTypingDone && !isTypingLineOne && (
                <span className="home-hero__cursor" />
              )}
            </span>
          </h1>

          <motion.p
            className="home-hero__lead"
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.28, ease: EDITORIAL_EASE }}
          >
            An enduring seat of learning in Poonch, Jammu &amp; Kashmir—nurturing
            intellectual rigor, Islamic ethical character and purposeful
            leadership for generations of young scholars.
          </motion.p>

          <motion.div
            className="home-hero__actions"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: EDITORIAL_EASE }}
          >
            <Button href="/about" variant="secondary" size="lg" withArrow>
              Explore Our School
            </Button>
            <Button href="/campus" variant="outline-light" size="lg">
              Discover Our Campus
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
