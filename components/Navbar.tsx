"use client";

import Link from "next/link";
import { motion, useMotionValueEvent, useScroll, useSpring, useTransform } from "@/lib/motion";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { LocalLibrary, Workspaces } from "@material-symbols-svg/react";
import ThemeToggle from "@/components/ThemeToggle";

const navItems = [
  { href: "/projects", label: "Projects", icon: Workspaces },
  { href: "/reading", label: "Library", icon: LocalLibrary }
];

export default function Navbar() {
  const pathname = usePathname();
  const { scrollY, scrollYProgress } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [condensed, setCondensed] = useState(false);
  const [hoveredHref, setHoveredHref] = useState<string | null>(null);
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 26, mass: 0.35 });
  const progressScale = useTransform(progress, (v) => Math.max(0.03, v));

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() ?? 0;
    if (latest < 28) {
      setCondensed(false);
      setHidden(false);
      return;
    }
    setCondensed(true);
    setHidden(latest > previous);
  });

  return (
    <motion.header
      animate={{ y: hidden ? -80 : 0, opacity: hidden ? 0.95 : 1 }}
      className="sticky top-0 z-40"
      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="shell pt-5">
        <motion.nav
          animate={{
            paddingTop: condensed ? 6 : 10,
            paddingBottom: condensed ? 8 : 12
          }}
          className="relative flex items-center justify-between border-b border-appLine/80 px-1"
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.div
            className="absolute inset-x-0 top-0 h-[2px] origin-left bg-appAccent/70"
            style={{ scaleX: progressScale, backgroundColor: "color-mix(in srgb, var(--dome-gold) 82%, transparent)" }}
          />
          <Link className="font-heading text-2xl tracking-wide text-appTextPrimary drop-shadow-[0_0_8px_rgba(30,58,138,0.24)]" href="/">
            Matthew Lee
          </Link>
          <div className="ml-auto mr-2 hidden items-center gap-1 text-xs sm:flex">
            {navItems.map((item) => (
              <Link
                className="relative link-underline muted flex h-8 items-center justify-center rounded-md px-2.5 hover:text-appTextPrimary"
                href={item.href}
                key={item.href}
                onMouseEnter={() => setHoveredHref(item.href)}
                onMouseLeave={() => setHoveredHref(null)}
              >
                {hoveredHref === item.href ? (
                  <motion.span
                    className="absolute inset-0 rounded-md"
                    layoutId="nav-hover-pill"
                    style={{ backgroundColor: "color-mix(in srgb, var(--dome-gold) 18%, transparent)" }}
                    transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                  />
                ) : null}
                <motion.span
                  animate={{ y: condensed ? -0.5 : 0 }}
                  className="relative z-10 inline-flex items-center gap-1.5"
                  transition={{ duration: 0.25 }}
                >
                  <item.icon aria-hidden="true" height={15} width={15} />
                  {item.label}
                </motion.span>
                {pathname === item.href ? (
                  <motion.span
                    className="absolute bottom-[4px] left-2 right-2 h-[2px]"
                    layoutId="nav-active-line"
                    style={{ backgroundColor: "var(--dome-gold)" }}
                    transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  />
                ) : null}
              </Link>
            ))}
          </div>
          <div className="ml-auto mr-2 flex items-center gap-2 text-[11px] sm:hidden">
            {navItems.map((item) => (
              <Link
                className={`muted transition-colors ${pathname === item.href ? "text-appTextPrimary" : ""}`}
                href={item.href}
                key={`mobile-${item.href}`}
              >
                <span className="inline-flex items-center gap-1">
                  <item.icon aria-hidden="true" height={12} width={12} />
                  {item.label}
                </span>
              </Link>
            ))}
          </div>
          <motion.div
            animate={{ gap: condensed ? 10 : 12 }}
            className="flex items-center sm:ml-2"
            transition={{ duration: 0.25 }}
          >
            <ThemeToggle />
          </motion.div>
        </motion.nav>
      </div>
    </motion.header>
  );
}
