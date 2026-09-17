"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "@/lib/motion";
import { Analytics, DirectionsCar, Drone, SmartToy, Storefront } from "@material-symbols-svg/react";
import { fadeUp, sectionItem } from "@/styles/motion";

type CurrentlyItem = {
  text: string;
  icon: typeof DirectionsCar;
  link?: string;
};

const items: CurrentlyItem[] = [
  {
    text: "Building and writing software for an autonomous driving robot",
    icon: DirectionsCar
  },
  {
    text: "Writing software for a multi-drone fleet built for search-and-rescue operations",
    icon: Drone
  },
  {
    text: "Implementing AI automation for small businesses in South Bend",
    icon: Storefront
  },
  {
    text: "Building a mobile AI personal assistant with a persistent personal-context layer, RAG, and intelligent model routing across specialized agents",
    icon: SmartToy
  },
  {
    text: "Building a Prediction Market Intelligence Engine that surfaces mispriced markets across Kalshi and Polymarket",
    icon: Analytics
  }
];

const CARD_GAP = 20;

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
        </div>
      </motion.div>
    </section>
  );
}
