"use client";

import { motion } from "@/lib/motion";
import { Handshake, MenuBook, Payments, SmartToy, SportsBaseball, TrendingUp } from "@material-symbols-svg/react";
import { sectionItem, sectionStagger } from "@/styles/motion";

const interests = [
  { label: "Fintech & Stablecoins", icon: Payments },
  { label: "Transformers", icon: SmartToy },
  { label: "Market arbitrage and inefficiencies", icon: Handshake },
  { label: "Prediction markets", icon: TrendingUp },
  { label: "Deep-value investing", icon: MenuBook },
  { label: "The Dodgers", icon: SportsBaseball }
];

export default function Interests() {
  return (
    <motion.section
      className="section-spacing border-t border-appLine pt-10"
      initial="hidden"
      variants={sectionStagger}
      viewport={{ once: true, amount: 0.22 }}
      whileInView="show"
    >
        <motion.h2 className="font-heading text-3xl" variants={sectionItem}>
          Interests
        </motion.h2>
      <motion.div className="grid gap-3 pt-6 sm:grid-cols-2 lg:grid-cols-3" variants={sectionStagger}>
        {interests.map((interest) => (
          <motion.p className="soft-panel rounded-xl px-4 py-3" key={interest.label} variants={sectionItem}>
            <span className="inline-flex items-center gap-2">
              <interest.icon aria-hidden="true" height={16} width={16} />
              {interest.label}
            </span>
          </motion.p>
        ))}
      </motion.div>
    </motion.section>
  );
}
