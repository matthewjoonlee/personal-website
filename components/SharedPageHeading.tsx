"use client";

import { motion } from "@/lib/motion";

export default function SharedPageHeading({
  eyebrow,
  title,
  description
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <section className="section-spacing pb-8">
      <motion.p className="eyebrow" layoutId="page-heading-eyebrow">
        {eyebrow}
      </motion.p>
      <motion.h1 className="font-heading pt-3 text-5xl" layoutId="page-heading-title">
        {title}
      </motion.h1>
      {description ? (
        <motion.p className="muted max-w-2xl pt-4 leading-relaxed" layoutId="page-heading-description">
          {description}
        </motion.p>
      ) : null}
      <motion.div className="mt-4 h-[2px] w-24 rounded-full bg-appAccent/65" layoutId="page-heading-accent" />
    </section>
  );
}

