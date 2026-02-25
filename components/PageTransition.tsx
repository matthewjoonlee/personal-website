"use client";

import { AnimatePresence, motion } from "@/lib/motion";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { pageTransition } from "@/styles/motion";

export default function PageTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  return (
    <AnimatePresence initial={false} mode="wait">
      <motion.div className="relative" key={pathname}>
        <motion.div
          animate={pageTransition.animate}
          exit={pageTransition.exit}
          initial={pageTransition.initial}
          transition={pageTransition.transition}
        >
          {children}
        </motion.div>
        <motion.div
          animate={{ opacity: 0, scaleX: 1 }}
          className="pointer-events-none absolute inset-x-0 top-0 h-px origin-left bg-appAccent/60"
          exit={{ opacity: 0 }}
          initial={{ opacity: 0.7, scaleX: 0 }}
          transition={{ duration: 0.52, ease: [0.22, 1, 0.36, 1] }}
        />
      </motion.div>
    </AnimatePresence>
  );
}
