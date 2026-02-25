"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { useMemo } from "react";
import { fadeUp } from "@/styles/motion";

const subtitleText = "Building products. Studying markets. Always learning.";
const DOME_START_DELAY = 2.95;
const ROCKET_DURATION = 2.65;

function GitHubIcon() {
  return (
    <svg aria-hidden="true" fill="currentColor" height="14" viewBox="0 0 24 24" width="14">
      <path d="M12 .5a12 12 0 0 0-3.79 23.39c.6.11.82-.26.82-.58v-2.23c-3.34.73-4.04-1.61-4.04-1.61-.54-1.38-1.33-1.75-1.33-1.75-1.09-.74.08-.73.08-.73 1.2.08 1.83 1.24 1.83 1.24 1.08 1.84 2.82 1.31 3.5 1 .11-.78.42-1.31.76-1.61-2.67-.31-5.48-1.34-5.48-5.96 0-1.31.47-2.38 1.23-3.22-.12-.3-.53-1.52.12-3.16 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.29-1.55 3.3-1.23 3.3-1.23.65 1.64.24 2.86.12 3.16.77.84 1.23 1.91 1.23 3.22 0 4.63-2.81 5.65-5.49 5.95.43.38.82 1.1.82 2.22v3.29c0 .32.22.7.83.58A12 12 0 0 0 12 .5Z" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg aria-hidden="true" fill="currentColor" height="14" viewBox="0 0 24 24" width="14">
      <path d="M22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003ZM7.119 20.452H3.555V9h3.564v11.452ZM5.337 7.433a2.062 2.062 0 1 1 0-4.124 2.062 2.062 0 0 1 0 4.124ZM20.452 20.452h-3.554v-5.569c0-1.328-.026-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.636-1.85 3.369-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286Z" />
    </svg>
  );
}

function EmailIcon() {
  return (
    <svg aria-hidden="true" fill="none" height="14" viewBox="0 0 24 24" width="14">
      <path d="M3.5 6.5H20.5V17.5H3.5V6.5Z" stroke="currentColor" strokeLinejoin="round" strokeWidth="1.8" />
      <path d="M4.5 7.5L12 13.2L19.5 7.5" stroke="currentColor" strokeLinecap="round" strokeWidth="1.8" />
    </svg>
  );
}

function NotreDameDomeArt({ startDelay = 0 }: { startDelay?: number }) {
  const domePaths = [
    // light rays
    "M76 28L66 17",
    "M94 18L88 6",
    "M112 14V2",
    "M130 18L136 6",
    "M148 28L158 17",
    // mary statue silhouette
    "M112 25C108.7 25 106.2 27.6 106.2 30.7C106.2 33.8 108.7 36.4 112 36.4C115.3 36.4 117.8 33.8 117.8 30.7C117.8 27.6 115.3 25 112 25",
    "M109.8 36.6C105.6 37.6 103.4 40.4 103 44.1C102.7 47.1 101.3 50.3 99.5 53.2C97.9 55.8 98.9 58.9 101.8 60.3C104.7 61.8 108.4 62.6 112 62.6C115.6 62.6 119.3 61.8 122.2 60.3C125.1 58.9 126.1 55.8 124.5 53.2C122.7 50.3 121.3 47.1 121 44.1C120.6 40.4 118.4 37.6 114.2 36.6",
    "M108.4 44.6C109.6 48.4 109.2 52.7 106.8 56.2",
    "M115.6 44.6C114.4 48.4 114.8 52.7 117.2 56.2",
    "M104.5 63H119.5",
    // transition cap
    "M96 73C99 66 105 62 112 62C119 62 125 66 128 73",
    "M94 73H130",
    "M100 86C105 80 119 80 124 86L127 95H97L100 86Z",
    // dome + base (symmetric)
    "M30 182L112 152L195 182",
    "M34 182L32 194L112 166L193 194L190 182",
    "M44 194V224",
    "M180 194V224",
    "M64 180C64 145 79 115 98 100",
    "M160 180C160 145 145 115 126 100",
    "M98 100C102 95 107 92 112 92C117 92 122 95 126 100",
    "M112 92V180"
  ];

  return (
    <motion.svg
      aria-hidden="true"
      className="h-full w-full text-[var(--dome-gold)]"
      fill="none"
      viewBox="0 0 225 225"
    >
      {domePaths.map((d, index) => (
        <motion.path
          animate={{ pathLength: [0, 1, 1, 0], opacity: [0, 1, 1, 0] }}
          d={d}
          key={`draw-${index}`}
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={index >= 10 ? 4.2 : 3.4}
          transition={{
            duration: 6.6,
            times: [0, 0.42, 0.78, 1],
            ease: "linear",
            repeat: Infinity,
            delay: startDelay + index * 0.16
          }}
        />
      ))}
    </motion.svg>
  );
}

export default function Hero() {
  const stars = useMemo(
    () =>
      Array.from({ length: 3 }).map((_, index) => {
        const startY = 24 + Math.floor(Math.random() * 160);
        const endY = startY - (90 + Math.floor(Math.random() * 70));
        const startX = -300 - Math.floor(Math.random() * 120);
        const endX = 980 + Math.floor(Math.random() * 180);
        const delay = index * 1.7 + Math.random() * 4.5;
        const duration = 1.7 + Math.random() * 1.1;
        const repeatDelay = 7 + Math.random() * 8;
        const length = 10 + Math.floor(Math.random() * 8);
        return { startY, endY, startX, endX, delay, duration, repeatDelay, length, index };
      }),
    []
  );

  return (
    <section className="section-spacing relative overflow-hidden pb-12">
      <div className="pointer-events-none absolute inset-0 hidden dark:block">
        {stars.map((star) => (
          <motion.span
            animate={{ opacity: [0, 1, 0], x: [star.startX, star.endX], y: [star.startY, star.endY] }}
            className="absolute left-0 top-0 h-[2px] rounded-full bg-[var(--dome-gold)]/85 blur-[0.45px]"
            key={`star-${star.index}`}
            style={{ width: `${star.length * 4}px` }}
            transition={{
              duration: star.duration,
              ease: "easeOut",
              repeat: Infinity,
              repeatDelay: star.repeatDelay,
              delay: star.delay
            }}
          />
        ))}
      </div>
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute right-2 top-1/2 hidden h-[280px] w-[280px] -translate-y-1/2 opacity-85 lg:block"
        initial={{ opacity: 0 }}
        transition={{ delay: 0.12, duration: 0.35 }}
        viewport={{ once: true, amount: 0.6 }}
        whileInView={{ opacity: 1 }}
      >
        <NotreDameDomeArt startDelay={DOME_START_DELAY} />
      </motion.div>
      <div className="relative z-10 grid gap-8 lg:grid-cols-[260px_minmax(0,1fr)] lg:items-center">
        <motion.div
          className="soft-panel mx-auto w-[240px] overflow-hidden rounded-2xl p-2 lg:mx-0"
          initial={{ opacity: 0, y: 8 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          viewport={{ once: true, amount: 0.4 }}
          whileInView={{ opacity: 1, y: 0 }}
        >
          <Image
            alt="Matthew Lee headshot"
            className="h-auto w-full rounded-xl object-cover"
            height={720}
            priority
            src="/Lee-Matthew_Headshot.JPG"
            width={540}
          />
        </motion.div>
        <motion.div {...fadeUp} viewport={{ once: true, amount: 0.7 }}>
          <motion.div
            animate={{ clipPath: "inset(0 0% 0 0)", opacity: 1, filter: "blur(0px)" }}
            className="relative max-w-2xl overflow-hidden"
            initial={{ clipPath: "inset(0 100% 0 0)", opacity: 0.12, filter: "blur(2px)" }}
            transition={{ delay: 0.08, duration: ROCKET_DURATION * 0.92, ease: "linear" }}
          >
            <p className="eyebrow inline-block">Builder & Product Operator</p>
            <h1 className="font-heading pt-4 text-5xl leading-[1.05] md:text-7xl">Matthew Lee</h1>
            <p className="muted pt-6 text-lg md:text-xl">{subtitleText}</p>
            <motion.span
              animate={{ opacity: [0, 1, 0], x: ["-14%", "108%"] }}
              className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-transparent via-[var(--dome-gold)]/40 to-transparent blur-[0.8px]"
              initial={{ opacity: 0, x: "-16%" }}
              transition={{ delay: 0.08, duration: ROCKET_DURATION, ease: "linear" }}
            />
          </motion.div>
          <div className="relative mt-3 hidden h-20 lg:block">
            <motion.svg
              aria-hidden="true"
              className="pointer-events-none absolute left-0 top-0 h-20 w-[760px] overflow-visible text-[var(--dome-gold)]"
              fill="none"
              initial="hidden"
              viewBox="0 0 760 88"
              viewport={{ once: true, amount: 0.5 }}
              whileInView="show"
            >
              <motion.g
                className="drop-shadow-[0_0_12px_rgba(212,175,55,0.95)]"
                variants={{
                  hidden: { opacity: 0, x: 0, y: 0, scale: 0.8, rotate: -5 },
                  show: {
                    opacity: [0, 1, 1, 0],
                    x: [0, 315, 724],
                    y: [0, -6, -21],
                    rotate: [-5, -3, -1],
                    scale: [0.8, 1.08, 1, 0.7],
                    transition: {
                      duration: ROCKET_DURATION,
                      times: [0, 0.52, 0.95, 1],
                      ease: "linear"
                    }
                  }
                }}
              >
                <path d="M8 38L28 44L8 50L13 44L8 38Z" fill="currentColor" />
                <path d="M1 44H13" stroke="currentColor" strokeLinecap="round" strokeOpacity="0.75" strokeWidth="3.4" />
                <circle cx="14.5" cy="44" fill="rgba(255,255,255,0.7)" r="2.1" />
                <path d="M5.2 41.2L9.8 44L5.2 46.8" fill="currentColor" fillOpacity="0.7" />
              </motion.g>
              <motion.g
                variants={{
                  hidden: { opacity: 0, scale: 0.7 },
                  show: {
                    opacity: [0, 1, 1, 0],
                    scale: [0.7, 1, 1.08, 1.22],
                    transition: {
                      delay: 2.18,
                      duration: 1.2,
                      times: [0, 0.18, 0.62, 1],
                      ease: [0.22, 1, 0.36, 1]
                    }
                  }
                }}
              >
                <motion.circle
                  animate={{ opacity: [0, 0.95, 0], r: [1.4, 11.5, 18.5] }}
                  cx="728"
                  cy="19"
                  fill="currentColor"
                  initial={{ opacity: 0, r: 1.4 }}
                  transition={{ delay: 2.18, duration: 1.18, ease: [0.16, 1, 0.3, 1], times: [0, 0.3, 1] }}
                />
                <motion.circle
                  animate={{ opacity: [0.85, 0], r: [8.5, 33] }}
                  cx="728"
                  cy="19"
                  fill="none"
                  initial={{ opacity: 0.85, r: 8.5 }}
                  stroke="currentColor"
                  strokeWidth="2.1"
                  transition={{ delay: 2.22, duration: 1.08, ease: "easeOut" }}
                />
                <motion.circle
                  animate={{ opacity: [0.6, 0], r: [11.5, 42] }}
                  cx="728"
                  cy="19"
                  fill="none"
                  initial={{ opacity: 0.6, r: 11.5 }}
                  stroke="currentColor"
                  strokeWidth="1.5"
                  transition={{ delay: 2.28, duration: 1.06, ease: "easeOut" }}
                />
                <motion.path
                  animate={{ opacity: [0, 0.68, 0], scale: [0.8, 1.2, 1.42] }}
                  d="M728 -4V42M705 19H751M711 2L745 36M745 2L711 36"
                  initial={{ opacity: 0, scale: 0.8 }}
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeWidth="2.2"
                  style={{ originX: 0.9579, originY: 0.2159 }}
                  transition={{ delay: 2.2, duration: 1.05, ease: [0.22, 1, 0.36, 1], times: [0, 0.35, 1] }}
                />
              </motion.g>
            </motion.svg>
          </div>
          <div className="flex flex-wrap gap-3 pt-8">
            <Link
              className="button-base"
              href="https://calendar.app.google/38YmyFTWSh4t4CvbA"
              rel="noreferrer"
              target="_blank"
            >
              Schedule 30-Min Conversation →
            </Link>
            <Link className="button-base" href="mailto:mlee55@nd.edu">
              <span className="inline-flex items-center gap-2">
                <EmailIcon />
                Email
              </span>
            </Link>
            <Link className="button-base" href="https://github.com/matthewjoonlee" rel="noreferrer" target="_blank">
              <span className="inline-flex items-center gap-2">
                <GitHubIcon />
                GitHub
              </span>
            </Link>
            <Link className="button-base" href="https://www.linkedin.com/in/matthewjoonlee/" rel="noreferrer" target="_blank">
              <span className="inline-flex items-center gap-2">
                <LinkedInIcon />
                LinkedIn
              </span>
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
