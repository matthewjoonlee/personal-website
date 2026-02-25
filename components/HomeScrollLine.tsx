"use client";

import { motion, useScroll, useTransform } from "@/lib/motion";

export default function HomeScrollLine() {
  const { scrollYProgress } = useScroll();
  const pathLength = useTransform(scrollYProgress, [0.08, 0.72], [0, 1]);
  const pathOpacity = useTransform(scrollYProgress, [0.06, 0.1, 0.75], [0, 0.95, 0.85]);

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[1]">
      <div className="mx-auto h-full max-w-[76rem] px-6">
        <motion.svg className="h-full w-full text-[var(--dome-gold)]" fill="none" viewBox="0 0 1216 1900">
          <motion.path
            d="M118 500H950C1046 500 1108 558 1108 652V962C1108 1060 1048 1124 946 1124H284C178 1124 94 1194 86 1300V1508H1110"
            pathLength={pathLength}
            stroke="currentColor"
            strokeLinecap="round"
            strokeWidth="2.1"
            style={{ opacity: pathOpacity }}
          />
        </motion.svg>
      </div>
    </div>
  );
}
