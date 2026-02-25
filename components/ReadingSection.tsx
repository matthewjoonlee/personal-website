"use client";

import { motion } from "framer-motion";
import { fadeUp, staggerContainer, staggerItem } from "@/styles/motion";
import type { ReadingItem } from "@/data/reading";

export default function ReadingSection({ title, items }: { title: string; items: ReadingItem[] }) {
  return (
    <section className="section-spacing border-t border-appLine pt-10">
      <motion.div {...fadeUp} viewport={{ once: true, amount: 0.35 }}>
        <h2 className="font-heading text-3xl">{title}</h2>
        <motion.div
          className="grid gap-4 pt-6 md:grid-cols-2"
          initial="hidden"
          variants={staggerContainer}
          viewport={{ once: true, amount: 0.2 }}
          whileInView="show"
        >
          {items.map((item) => (
            <motion.article className="soft-panel rounded-xl p-5" key={item.title} variants={staggerItem}>
              {item.link ? (
                <a className="link-underline font-medium" href={item.link} rel="noreferrer" target="_blank">
                  {item.title}
                </a>
              ) : (
                <p className="font-medium">{item.title}</p>
              )}
              <p className="muted pt-1 text-sm">{item.author ?? item.host ?? ""}</p>
            </motion.article>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
