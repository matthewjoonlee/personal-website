"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "@/lib/motion";
import { Handshake, MenuBook, Payments, SmartToy, SportsBaseball, TrendingUp } from "@material-symbols-svg/react";
import { RocketLaunchW600 } from "@material-symbols-svg/react/icons/rocket-launch";
import { useEffect, useState } from "react";
import { fadeUp } from "@/styles/motion";

const subtitleText = "I build products and study how they scale.";
const ROCKET_DURATION = 2.65;
const ROCKET_IMPACT_DELAY = ROCKET_DURATION - 0.02;
const EXPLOSION_DURATION = 2.2;
const ROCKET_X = [0, 120, 340, 560, 724];
const ROCKET_Y = [33, 31, 26, 18, 11];
const ROCKET_ROTATE = [31, 33, 36, 38, 39];
const ROCKET_SCALE = [0.7, 0.84, 1.02, 1, 0.96];
const FLIGHT_LANE_HEIGHT = 88;
const EXPLOSION_CANVAS_WIDTH = 560;
const EXPLOSION_CANVAS_HEIGHT = 240;
const EXPLOSION_CENTER_X = 540;
const EXPLOSION_CENTER_Y = 130;
const SMOKE_DURATION = 2.35;
const ROCKET_SMOKE = [
  { x: 52, y: 42, size: 4.6, delay: 0.2, alpha: 0.3 },
  { x: 112, y: 41, size: 5.1, delay: 0.38, alpha: 0.28 },
  { x: 188, y: 39, size: 5.8, delay: 0.58, alpha: 0.26 },
  { x: 278, y: 36, size: 6.6, delay: 0.8, alpha: 0.24 },
  { x: 382, y: 32, size: 7.3, delay: 1.06, alpha: 0.22 },
  { x: 500, y: 27, size: 8, delay: 1.34, alpha: 0.2 },
  { x: 632, y: 22, size: 8.8, delay: 1.66, alpha: 0.18 }
];
const HERO_INTERESTS = [
  { label: "Fintech & Stablecoins", icon: Payments, spanClass: "md:col-span-5" },
  { label: "Transformers", icon: SmartToy, spanClass: "md:col-span-3" },
  { label: "Market arbitrage and inefficiencies", icon: Handshake, spanClass: "md:col-span-4" },
  { label: "Prediction markets", icon: TrendingUp, spanClass: "md:col-span-5" },
  { label: "Deep-value investing", icon: MenuBook, spanClass: "md:col-span-4" },
  { label: "The Dodgers", icon: SportsBaseball, spanClass: "md:col-span-3" }
];
const FIREWORK_SPARKS = [
  { dx: -96, dy: -40, fall: 74, delay: 0 },
  { dx: -78, dy: -58, fall: 86, delay: 0.03 },
  { dx: -42, dy: -74, fall: 96, delay: 0.01 },
  { dx: 0, dy: -84, fall: 104, delay: 0.02 },
  { dx: 42, dy: -74, fall: 96, delay: 0.04 },
  { dx: 78, dy: -58, fall: 86, delay: 0.02 },
  { dx: 96, dy: -40, fall: 74, delay: 0.01 },
  { dx: -58, dy: -20, fall: 88, delay: 0.05 },
  { dx: 58, dy: -20, fall: 88, delay: 0.06 }
];
const SHOOTING_STARS = [
  { startY: 44, endY: -52, startX: -360, endX: 1010, delay: 0.7, duration: 2.2, repeatDelay: 10.3, length: 15 },
  { startY: 121, endY: 24, startX: -420, endX: 1092, delay: 3.1, duration: 1.95, repeatDelay: 12.7, length: 12 },
  { startY: 176, endY: 82, startX: -300, endX: 980, delay: 6.0, duration: 2.0, repeatDelay: 11.4, length: 14 }
];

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
  const [rocketReady, setRocketReady] = useState(false);
  const [domeReady, setDomeReady] = useState(false);
  const [interestsReady, setInterestsReady] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setRocketReady(true), 180);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!rocketReady) return;
    const timer = window.setTimeout(() => setDomeReady(true), (ROCKET_IMPACT_DELAY + EXPLOSION_DURATION * 0.55) * 1000);
    return () => window.clearTimeout(timer);
  }, [rocketReady]);

  useEffect(() => {
    if (!rocketReady) return;
    const smokeMaxDelay = Math.max(...ROCKET_SMOKE.map((puff) => puff.delay));
    const timer = window.setTimeout(() => setInterestsReady(true), (smokeMaxDelay + SMOKE_DURATION + 0.12) * 1000);
    return () => window.clearTimeout(timer);
  }, [rocketReady]);

  return (
    <section className="section-spacing relative overflow-hidden pb-12">
      <div className="pointer-events-none absolute inset-0 hidden dark:block">
        {SHOOTING_STARS.map((star, index) => (
          <motion.span
            animate={{ opacity: [0, 1, 0], x: [star.startX, star.endX], y: [star.startY, star.endY] }}
            className="absolute left-0 top-0 h-[2px] rounded-full bg-[var(--dome-gold)]/85 blur-[0.45px]"
            key={`star-${index}`}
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
        animate={{ opacity: domeReady ? 1 : 0 }}
        className="pointer-events-none absolute right-0 top-1/2 z-[20] hidden h-[240px] w-[240px] -translate-y-1/2 md:block lg:h-[300px] lg:w-[300px]"
        initial={{ opacity: 0 }}
        transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
      >
        {domeReady ? <NotreDameDomeArt /> : null}
      </motion.div>
      <div className="relative z-10 grid gap-8 lg:grid-cols-[260px_minmax(0,1fr)] lg:items-center">
        <motion.div
          className="soft-panel mx-auto w-[240px] overflow-hidden p-2 lg:mx-0"
          initial={{ opacity: 0, y: 8 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          viewport={{ once: true, amount: 0.4 }}
          whileInView={{ opacity: 1, y: 0 }}
        >
          <Image
            alt="Matthew Lee headshot"
            className="h-auto w-full object-cover"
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
          <motion.div
            animate={{
              height: interestsReady ? 0 : FLIGHT_LANE_HEIGHT,
              opacity: interestsReady ? 0 : 1,
              marginTop: interestsReady ? 0 : 10
            }}
            className="relative w-full max-w-[760px] overflow-visible"
            initial={{ height: FLIGHT_LANE_HEIGHT, opacity: 1, marginTop: 10 }}
            transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
          >
            <motion.div
              aria-hidden="true"
              animate={
                rocketReady
                  ? {
                      opacity: [0, 1, 1, 1, 0],
                      x: ROCKET_X,
                      y: ROCKET_Y,
                      rotate: ROCKET_ROTATE,
                      scale: ROCKET_SCALE
                    }
                  : { opacity: 0, x: 0, y: 32, scale: 0.72, rotate: 34 }
              }
              className="pointer-events-none absolute left-0 top-0 z-10 text-[var(--dome-gold)] drop-shadow-[0_0_12px_rgba(212,175,55,0.95)]"
              initial={{ opacity: 0, x: 0, y: 32, scale: 0.72, rotate: 34 }}
              transition={{
                duration: ROCKET_DURATION,
                times: [0, 0.22, 0.56, 0.84, 0.98],
                ease: "linear"
              }}
            >
              <RocketLaunchW600 aria-hidden="true" height={34} width={34} />
            </motion.div>
            <motion.svg
              aria-hidden="true"
              className="pointer-events-none absolute left-0 top-0 z-0 h-[88px] w-full overflow-visible text-[var(--dome-gold)]"
              fill="none"
              animate={rocketReady ? "show" : "hidden"}
              initial="hidden"
              preserveAspectRatio="none"
              viewBox="0 0 760 88"
            >
              {ROCKET_SMOKE.map((puff, index) => (
                (() => {
                  // Ensure each puff starts only after the rocket has passed that x-position.
                  const positionDelay = (puff.x / ROCKET_X[ROCKET_X.length - 1]) * ROCKET_DURATION + 0.28;
                  const smokeDelay = Math.max(puff.delay, positionDelay);
                  return (
                    <motion.circle
                      animate={
                        rocketReady
                          ? {
                              opacity: [0, puff.alpha, puff.alpha * 0.7, 0.22, 0],
                              x: [0, -10, -20],
                              y: [0, -1, -3],
                              scale: [0.42, 0.95, 1.34, 1.7, 2.05]
                            }
                          : { opacity: 0, x: 0, y: 0, scale: 0.42 }
                      }
                      cx={puff.x}
                      cy={puff.y}
                      fill="currentColor"
                      key={`smoke-${index}`}
                      r={puff.size}
                      transition={{
                        delay: smokeDelay,
                        duration: SMOKE_DURATION,
                        ease: "easeOut",
                        times: [0, 0.18, 0.45, 0.76, 1]
                      }}
                    />
                  );
                })()
              ))}
            </motion.svg>
            <motion.svg
              aria-hidden="true"
              className="pointer-events-none absolute right-[-16px] top-[-110px] overflow-visible text-[var(--dome-gold)]"
              fill="none"
              animate={rocketReady ? "show" : "hidden"}
              initial="hidden"
              style={{ width: EXPLOSION_CANVAS_WIDTH, height: EXPLOSION_CANVAS_HEIGHT }}
              viewBox={`0 0 ${EXPLOSION_CANVAS_WIDTH} ${EXPLOSION_CANVAS_HEIGHT}`}
            >
              <motion.circle
                animate={
                  rocketReady
                    ? { opacity: [0, 0, 0.95, 0], r: [1.2, 1.2, 36, 56] }
                    : { opacity: 0, r: 1.2 }
                }
                cx={EXPLOSION_CENTER_X}
                cy={EXPLOSION_CENTER_Y}
                fill="currentColor"
                initial={{ opacity: 0, r: 1.2 }}
                transition={{
                  delay: ROCKET_IMPACT_DELAY,
                  duration: 1.28,
                  ease: [0.16, 1, 0.3, 1],
                  times: [0, 0.08, 0.34, 1]
                }}
              />
              <motion.circle
                animate={
                  rocketReady ? { opacity: [0, 0, 0.78, 0], r: [16, 16, 16, 96] } : { opacity: 0, r: 16 }
                }
                cx={EXPLOSION_CENTER_X}
                cy={EXPLOSION_CENTER_Y}
                fill="none"
                initial={{ opacity: 0, r: 16 }}
                stroke="currentColor"
                strokeWidth="2.4"
                transition={{ delay: ROCKET_IMPACT_DELAY + 0.04, duration: 1.2, ease: "easeOut", times: [0, 0.08, 0.22, 1] }}
              />
              <motion.circle
                animate={
                  rocketReady ? { opacity: [0, 0, 0.52, 0], r: [26, 26, 26, 128] } : { opacity: 0, r: 26 }
                }
                cx={EXPLOSION_CENTER_X}
                cy={EXPLOSION_CENTER_Y}
                fill="none"
                initial={{ opacity: 0, r: 26 }}
                stroke="currentColor"
                strokeWidth="1.9"
                transition={{ delay: ROCKET_IMPACT_DELAY + 0.1, duration: 1.18, ease: "easeOut", times: [0, 0.09, 0.24, 1] }}
              />
              {FIREWORK_SPARKS.map((spark, index) => (
                <motion.circle
                  animate={
                    rocketReady
                      ? {
                          opacity: [0, 1, 0.75, 0],
                          x: [0, spark.dx, spark.dx * 0.74],
                          y: [0, spark.dy, spark.dy + spark.fall],
                          r: [0.8, 1.8, 1.2, 0.25]
                        }
                      : { opacity: 0, x: 0, y: 0, r: 0.8 }
                  }
                  cx={EXPLOSION_CENTER_X}
                  cy={EXPLOSION_CENTER_Y}
                  fill="currentColor"
                  initial={{ opacity: 0, x: 0, y: 0, r: 0.8 }}
                  key={`spark-${index}`}
                  transition={{
                    delay: ROCKET_IMPACT_DELAY + spark.delay,
                    duration: 2.2,
                    ease: "easeOut",
                    times: [0, 0.18, 0.54, 1]
                  }}
                />
              ))}
            </motion.svg>
          </motion.div>
          <AnimatePresence initial={false}>
            {interestsReady ? (
              <motion.div
                animate={{ opacity: 1, y: 0 }}
                className="max-w-[980px] pt-5 md:pr-[260px] lg:pr-[300px]"
                exit={{ opacity: 0, y: 6 }}
                initial={{ opacity: 0, y: 10 }}
                transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
              >
                <p className="eyebrow">Interests</p>
                <div className="grid grid-cols-2 gap-2 pt-3 md:grid-cols-12">
                  {HERO_INTERESTS.map((interest, index) => (
                    <motion.p
                      animate={{ opacity: 1, x: 0, y: 0 }}
                      className={`soft-panel col-span-1 px-2.5 py-1.5 text-xs md:text-sm ${interest.spanClass}`}
                      initial={{ opacity: 0, x: -16, y: 4 }}
                      key={interest.label}
                      transition={{ delay: 0.07 * index, duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <span className="inline-flex items-center gap-1.5">
                        <interest.icon aria-hidden="true" height={14} width={14} />
                        {interest.label}
                      </span>
                    </motion.p>
                  ))}
                </div>
              </motion.div>
            ) : null}
          </AnimatePresence>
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
