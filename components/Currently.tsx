"use client";

import { motion } from "framer-motion";
import { fadeUp } from "@/styles/motion";

const items = [
  "Building a stablecoin-native payment layer (Vensoc) using Coinbase Developer Platform, Base, and Circle",
  "Building an arbitrage/value bot for prediction markets",
  "Studying deep-value small-cap equities",
  "Preparing for Confirmation in the Catholic Church"
];

export default function Currently() {
  return (
    <section className="section-spacing border-t border-appLine pt-10">
      <motion.div {...fadeUp} viewport={{ once: true, amount: 0.5 }}>
        <h2 className="font-heading text-3xl">Currently I am:</h2>
        <div className="grid gap-4 pt-6 md:grid-cols-2">
          {items.map((item) => (
            <motion.article
              className="soft-panel relative min-h-[128px] overflow-hidden rounded-2xl p-5"
              initial="rest"
              key={item}
              tabIndex={0}
              viewport={{ once: true, amount: 0.3 }}
              whileFocus="reveal"
              whileHover="reveal"
            >
              <motion.p
                className="pr-2 pt-1 text-base leading-relaxed md:text-lg"
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                variants={{
                  rest: { opacity: 0, y: 8 },
                  reveal: { opacity: 1, y: 0 }
                }}
              >
                {item}
              </motion.p>

              <motion.div
                className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center rounded-2xl border border-appLine bg-[color:var(--dome-gold)]/30"
                transition={{ duration: 0.52, ease: [0.2, 0.95, 0.28, 1] }}
                variants={{
                  rest: { y: 0, x: 0, rotate: 0, scale: 1, opacity: 1 },
                  reveal: { y: -170, x: 14, rotate: -10, scale: 0.95, opacity: 0.96 }
                }}
              >
                <div
                  className="absolute bottom-[-8px] left-0 h-3 w-full bg-[color:var(--dome-gold)]/40"
                  style={{ clipPath: "polygon(0 0, 7% 65%, 16% 20%, 25% 70%, 35% 30%, 47% 75%, 58% 25%, 68% 70%, 80% 20%, 90% 68%, 100% 0, 100% 100%, 0 100%)" }}
                />
              </motion.div>
            </motion.article>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
