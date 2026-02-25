"use client";

import { motion, useScroll, useTransform } from "framer-motion";

export default function HomeScrollLine() {
  const { scrollYProgress } = useScroll();
  const pathLength = useTransform(scrollYProgress, [0, 0.9], [0.02, 1]);
  const pathOpacity = useTransform(scrollYProgress, [0, 0.1, 0.95], [0.08, 0.42, 0.5]);
  const floatY = useTransform(scrollYProgress, [0, 1], [18, -56]);
  const dashOffset = useTransform(scrollYProgress, [0, 1], [0, -105]);

  return (
    <motion.div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[1] hidden lg:block">
      <motion.svg className="h-full w-full" fill="none" style={{ y: floatY }} viewBox="0 0 100 100">
        <motion.path
          d="M86 4C92 9 93 15 88 20C84 24 84 29 89 34C94 39 94 45 88 50C83 55 84 60 90 66C95 72 94 79 88 85C84 89 84 94 90 98"
          pathLength={pathLength}
          stroke="var(--accent)"
          strokeLinecap="round"
          strokeWidth="0.26"
          style={{ opacity: pathOpacity, strokeDasharray: "0.9 0.7", strokeDashoffset: dashOffset }}
        />
      </motion.svg>
    </motion.div>
  );
}
