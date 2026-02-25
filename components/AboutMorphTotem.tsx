"use client";

import { motion, useAnimationFrame, useMotionValue } from "@/lib/motion";
import { Construction, Handshake, MenuBook, Paid, TrendingUp } from "@material-symbols-svg/react";

function ComputerIcon() {
  return (
    <svg aria-hidden="true" fill="none" height="62" viewBox="0 0 48 48" width="62">
      <rect height="24" rx="2.8" stroke="currentColor" strokeWidth="2.6" width="34" x="7" y="7" />
      <path d="M16 39H32" stroke="currentColor" strokeLinecap="round" strokeWidth="2.6" />
      <path d="M24 31V39" stroke="currentColor" strokeLinecap="round" strokeWidth="2.6" />
      <path d="M18 17L15 19.5L18 22" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.2" />
      <path d="M30 17L33 19.5L30 22" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.2" />
      <path d="M22 24H26" stroke="currentColor" strokeLinecap="round" strokeWidth="2.2" />
    </svg>
  );
}

const cubeFaces = [
  { key: "front", Icon: Construction, transform: "translateZ(64px)" },
  { key: "back", Icon: TrendingUp, transform: "rotateY(180deg) translateZ(64px)" },
  { key: "right", Icon: Handshake, transform: "rotateY(90deg) translateZ(64px)" },
  { key: "left", Icon: ComputerIcon, transform: "rotateY(-90deg) translateZ(64px)" },
  { key: "top", Icon: Paid, transform: "rotateX(90deg) translateZ(64px)" },
  { key: "bottom", Icon: MenuBook, transform: "rotateX(-90deg) translateZ(64px)" }
];

export default function AboutMorphTotem() {
  const rotateX = useMotionValue(196);
  const rotateY = useMotionValue(22);
  const rotateZ = useMotionValue(12);
  const bobY = useMotionValue(0);

  useAnimationFrame((time, delta) => {
    // Diagonal 3-axis spin with periodic upside-down passes.
    rotateY.set((rotateY.get() + delta * 0.03) % 360);
    rotateX.set((rotateX.get() + delta * 0.018) % 360);
    rotateZ.set((rotateZ.get() + delta * 0.012) % 360);
    bobY.set(Math.sin(time / 900) * -5);
  });

  return (
    <div className="relative">
      <motion.div
        animate={{ opacity: [0.4, 1, 0.4], scale: [0.96, 1.04, 0.96] }}
        className="pointer-events-none absolute -inset-4 border border-[var(--dome-gold)]/35"
        transition={{ duration: 3.2, ease: "easeInOut", repeat: Infinity }}
      />
      <motion.div
        className="soft-panel relative h-[260px] w-[260px] border-2 border-[var(--dome-gold)]/55 p-6 text-[var(--dome-gold)]"
      >
        <div className="relative flex h-full items-center justify-center [perspective:1100px]">
          <motion.div
            className="relative h-[128px] w-[128px] [transform-style:preserve-3d]"
            style={{ rotateX, rotateY, rotateZ, y: bobY }}
          >
            {cubeFaces.map((face) => (
              <div
                className="absolute inset-0 flex items-center justify-center border border-[var(--dome-gold)]/75 bg-[color:var(--background-secondary)]/60"
                key={face.key}
                style={{ transform: face.transform }}
              >
                <face.Icon aria-hidden="true" height={62} width={62} />
              </div>
            ))}
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}
