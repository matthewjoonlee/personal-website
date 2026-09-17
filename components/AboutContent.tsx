"use client";

import Link from "next/link";
import { motion } from "@/lib/motion";
import { Person } from "@material-symbols-svg/react";
import { sectionItem, sectionStagger } from "@/styles/motion";
import AboutMorphTotem from "@/components/AboutMorphTotem";

export default function AboutContent() {
  return (
    <motion.section
      className="section-spacing pb-8 pt-5 md:pt-6"
      initial="hidden"
      variants={sectionStagger}
      viewport={{ once: true, amount: 0.35 }}
      whileInView="show"
    >
      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_300px] lg:items-center">
        <div>
          <motion.p className="eyebrow" variants={sectionItem}>
            <span className="inline-flex items-center gap-1.5">
              <Person aria-hidden="true" height={13} width={13} />
              About
            </span>
          </motion.p>
          <motion.h1 className="font-heading pt-3 text-5xl" variants={sectionItem}>
            About Me
          </motion.h1>
          <motion.p className="max-w-3xl pt-6 text-lg leading-relaxed" variants={sectionItem}>
            Hi, my name is Matthew Lee. I am a senior at the University of Notre Dame studying Computer Science with
            minors in Business and Theology. I lived in O&apos;Neill Family Hall and now live off-campus, and I am
            originally from Santa Clarita, California.
          </motion.p>
          <motion.p className="max-w-3xl pt-5 text-lg leading-relaxed" variants={sectionItem}>
            I am passionate about building and scaling user-first products in fast-paced environments, and I have a
            strong pull toward startups, valuing their speed, ownership, and impact. I am especially interested in
            building AI and fintech products and the intersection of product, startups, and venture capital. I am
            also fascinated by how technology is reshaping finance, from prediction markets and new asset classes to
            faster, more efficient ways to move money.
          </motion.p>
          <motion.p className="max-w-3xl pt-5 text-lg leading-relaxed" variants={sectionItem}>
            After graduation, I&apos;ll be in New York, and I&apos;m excited to meet founders and teams building
            there. I love learning new things and am inspired by meeting passionate, curious people.
          </motion.p>
          <motion.div className="flex flex-wrap gap-3 pt-6" variants={sectionItem}>
            <Link className="button-base" href="/projects">
              See my projects
            </Link>
          </motion.div>
        </div>

        <motion.div
          className="relative mx-auto hidden w-[260px] lg:block"
          initial={{ opacity: 0, x: 14 }}
          transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
          viewport={{ once: true, amount: 0.45 }}
          whileInView={{ opacity: 1, x: 0 }}
        >
          <AboutMorphTotem />
        </motion.div>
      </div>
    </motion.section>
  );
}
