"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { AnimatePresence, motion } from "@/lib/motion";

function SunIcon() {
  return (
    <svg aria-hidden="true" fill="none" height="16" viewBox="0 0 24 24" width="16">
      <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.8" />
      <path
        d="M12 2V5M12 19V22M2 12H5M19 12H22M4.93 4.93L7.05 7.05M16.95 16.95L19.07 19.07M19.07 4.93L16.95 7.05M7.05 16.95L4.93 19.07"
        stroke="currentColor"
        strokeLinecap="round"
        strokeWidth="1.8"
      />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg aria-hidden="true" fill="none" height="16" viewBox="0 0 24 24" width="16">
      <path
        d="M20 15.5A8.5 8.5 0 0 1 8.5 4a8.75 8.75 0 1 0 11.5 11.5Z"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.8"
      />
    </svg>
  );
}

export default function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <button
        aria-label="Toggle theme"
        className="inline-flex h-9 w-[70px] items-center rounded-full border border-appLine px-1 outline-none ring-0 focus:outline-none focus:ring-0 focus-visible:outline-none focus-visible:ring-0 [-webkit-tap-highlight-color:transparent]"
      />
    );
  }

  const isDark = theme === "dark";
  const nextTheme = isDark ? "light" : "dark";

  const handleToggle = () => {
    const doc = document as Document & {
      startViewTransition?: (callback: () => void) => { ready: Promise<void> };
    };
    if (!doc.startViewTransition) {
      setTheme(nextTheme);
      return;
    }
    doc.startViewTransition(() => {
      setTheme(nextTheme);
    });
  };

  return (
    <button
      aria-pressed={isDark}
      aria-label="Toggle theme"
      className="group relative inline-flex h-9 w-[70px] items-center rounded-full border border-appLine px-1 outline-none ring-0 transition-colors duration-200 hover:border-[var(--dome-gold)] focus:outline-none focus:ring-0 focus-visible:outline-none focus-visible:ring-0 [-webkit-tap-highlight-color:transparent]"
      onClick={handleToggle}
      type="button"
    >
      <span className="pointer-events-none absolute left-[9px] text-[color:var(--text-secondary)]/65 transition-colors group-hover:text-[var(--dome-gold)]">
        <SunIcon />
      </span>
      <span className="pointer-events-none absolute right-[9px] text-[color:var(--text-secondary)]/65 transition-colors group-hover:text-[var(--dome-gold)]">
        <MoonIcon />
      </span>
      <motion.span
        className="flex w-full"
        animate={{ justifyContent: isDark ? "flex-end" : "flex-start" }}
        transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
      >
        <motion.span
          className="flex h-7 w-7 items-center justify-center rounded-full border border-appLine bg-[color:var(--background-secondary)] text-appTextPrimary shadow-[0_3px_10px_rgba(0,0,0,0.16)]"
          layout
          transition={{ type: "spring", stiffness: 430, damping: 30, mass: 0.36 }}
        >
          <AnimatePresence initial={false} mode="wait">
            <motion.span
              animate={{ opacity: 1, rotate: 0, scale: 1 }}
              exit={{ opacity: 0, rotate: -90, scale: 0.65 }}
              initial={{ opacity: 0, rotate: 90, scale: 0.65 }}
              key={isDark ? "moon" : "sun"}
              transition={{ duration: 0.2, ease: "easeOut" }}
            >
              {isDark ? <MoonIcon /> : <SunIcon />}
            </motion.span>
          </AnimatePresence>
        </motion.span>
      </motion.span>
    </button>
  );
}
