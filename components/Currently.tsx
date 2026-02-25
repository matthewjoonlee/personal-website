"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "@/lib/motion";
import { Bolt, Code, Paid, TrendingUp } from "@material-symbols-svg/react";
import { fadeUp, sectionItem } from "@/styles/motion";

function CrossIcon() {
  return (
    <svg aria-hidden="true" fill="none" height="20" viewBox="0 0 24 24" width="20">
      <path d="M12 4V20" stroke="currentColor" strokeLinecap="round" strokeWidth="2.2" />
      <path d="M7.5 9.5H16.5" stroke="currentColor" strokeLinecap="round" strokeWidth="2.2" />
    </svg>
  );
}

const items = [
  {
    text: "Building a stablecoin-native payment layer (Vensoc) using Coinbase Developer Platform, Base, and Circle",
    icon: Paid
  },
  {
    text: "Building and growing Yelo",
    icon: Bolt,
    link: "https://www.rideyelo.com/"
  },
  {
    text: "Leading the Tech Division of Notre Dame's largest student organization with 1000+ members",
    icon: Bolt
  },
  {
    text: "Building an arbitrage & value bot for prediction markets (Kalshi & Polymarket)",
    icon: Code
  },
  {
    text: "Studying deep-value small to mid-cap equities",
    icon: TrendingUp
  },
  {
    text: "Receiving the Sacrament of Confirmation",
    icon: CrossIcon
  }
];

const CARD_GAP = 20;
const professionalTimeline = [
  { label: "Notre Dame Investment Office", timeframe: "January 2025-Present", tentative: false },
  { label: "Ford Product Management Intern", timeframe: "May 2025-August 2025", tentative: false },
  { label: "Yelo Product and Growth", timeframe: "March 2025-Present", tentative: false },
  { label: "Product Intern at Capital One", timeframe: "Summer 2026 (Offer)", tentative: true }
];

export default function Currently() {
  const [index, setIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [viewportWidth, setViewportWidth] = useState(0);
  const viewportRef = useRef<HTMLDivElement | null>(null);

  const paginate = (nextDirection: number) => {
    setIndex((current) => (current + nextDirection + items.length) % items.length);
  };

  useEffect(() => {
    const node = viewportRef.current;
    if (!node) return;
    const resizeObserver = new ResizeObserver((entries) => {
      const entry = entries[0];
      setViewportWidth(entry.contentRect.width);
    });
    resizeObserver.observe(node);
    return () => resizeObserver.disconnect();
  }, []);

  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(() => paginate(1), 5200);
    return () => window.clearInterval(timer);
  }, [isPaused]);

  const cardWidth = useMemo(() => {
    if (viewportWidth === 0) return 0;
    if (viewportWidth < 768) {
      return Math.min(540, Math.max(300, viewportWidth * 0.9));
    }
    return Math.min(820, Math.max(520, viewportWidth * 0.78));
  }, [viewportWidth]);

  const targetX = useMemo(() => {
    if (viewportWidth === 0) return 0;
    return (viewportWidth - cardWidth) / 2 - index * (cardWidth + CARD_GAP);
  }, [viewportWidth, cardWidth, index]);

  return (
    <section className="section-spacing border-t border-appLine pt-10">
      <motion.div {...fadeUp} viewport={{ once: true, amount: 0.5 }}>
        <motion.h2 className="font-heading text-3xl" variants={sectionItem}>
          Currently I am:
        </motion.h2>
        <div className="pt-6">
          <div
            className="overflow-hidden px-1 md:px-2"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            ref={viewportRef}
          >
            <motion.div
              animate={{ x: targetX }}
              className="flex"
              style={{ gap: `${CARD_GAP}px` }}
              transition={{ type: "spring", stiffness: 180, damping: 26, mass: 0.9 }}
            >
              {items.map((item, itemIndex) => {
                const distance = Math.abs(itemIndex - index);
                const isActive = itemIndex === index;
                return (
                  <motion.button
                    animate={{
                      opacity: isActive ? 1 : 0.7,
                      scale: isActive ? 1 : 0.92,
                      rotateY: isActive ? 0 : itemIndex < index ? 14 : -14
                    }}
                    className="soft-panel flex-none min-h-[228px] p-6 text-left"
                    key={item.text}
                    onClick={() => {
                      if (itemIndex === index) return;
                      setIndex(itemIndex);
                    }}
                    style={{ width: cardWidth || "100%", transformPerspective: 1200 }}
                    transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    type="button"
                  >
                    <div className="inline-flex items-center rounded-full border border-appLine bg-[color:var(--background-secondary)]/55 px-3.5 py-2">
                      <motion.span
                        animate={isActive ? { rotate: [0, -8, 8, 0], scale: [1, 1.06, 1] } : { rotate: 0, scale: 1 }}
                        transition={{ duration: 1.8, ease: "easeInOut" }}
                      >
                        <item.icon aria-hidden="true" height={22} width={22} />
                      </motion.span>
                    </div>
                    <p className="pt-4 text-lg leading-relaxed md:text-2xl">{item.text}</p>
                    {item.link ? (
                      <a
                        className="link-underline mt-4 inline-flex text-sm text-[var(--dome-gold)]"
                        href={item.link}
                        onClick={(event) => event.stopPropagation()}
                        rel="noreferrer"
                        target="_blank"
                      >
                        Visit website
                      </a>
                    ) : null}
                    {distance === 1 ? <span className="sr-only">Adjacent preview card</span> : null}
                  </motion.button>
                );
              })}
            </motion.div>
          </div>

          <div className="pt-4">
            <div className="h-[2px] w-full overflow-hidden bg-appLine/70">
              <motion.div
                animate={{ x: ["-100%", "0%"] }}
                className="h-full bg-[var(--dome-gold)]"
                key={`progress-${index}`}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              />
            </div>
            <div className="flex items-center justify-end gap-2 pt-3">
              <button
                aria-label="Previous card"
                className="button-base h-9 w-9 !p-0"
                onClick={() => paginate(-1)}
                type="button"
              >
                ←
              </button>
              <button
                aria-label="Next card"
                className="button-base h-9 w-9 !p-0"
                onClick={() => paginate(1)}
                type="button"
              >
                →
              </button>
            </div>
          </div>

          <div className="pt-6">
            <p className="eyebrow">Professional Timeline</p>
            <div className="mt-3 border-l border-appLine pl-4 md:grid md:grid-cols-4 md:gap-3 md:border-l-0 md:pl-0">
              {professionalTimeline.map((entry, entryIndex) => (
                <div
                  className={`relative pb-4 md:border-l md:border-appLine md:pb-0 md:pl-3 ${
                    entry.tentative ? "opacity-60" : ""
                  }`}
                  key={`${entry.label}-${entryIndex}`}
                >
                  <span className="absolute -left-[21px] top-1.5 h-2.5 w-2.5 border border-appLine bg-[var(--dome-gold)] md:-left-[6px]" />
                  <p className="text-sm leading-snug md:text-[0.92rem]">{entry.label}</p>
                  <p className="muted pt-1 text-xs">{entry.timeframe}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
