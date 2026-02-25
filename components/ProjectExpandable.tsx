"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "@/lib/motion";
import { usePathname } from "next/navigation";
import { fadeUp } from "@/styles/motion";
import type { ProjectRecord, SubProjectRecord } from "@/data/projects";

type ExpandableProject = ProjectRecord | SubProjectRecord;

function hasSubProjects(project: ExpandableProject): project is ProjectRecord {
  return "subProjects" in project && Array.isArray(project.subProjects);
}

export default function ProjectExpandable({
  project,
  nested = false,
  onProjectHover
}: {
  project: ExpandableProject;
  nested?: boolean;
  onProjectHover?: (project: ExpandableProject) => void;
}) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <motion.article
      {...fadeUp}
      className={`soft-panel relative transform-gpu ${nested ? "p-5" : "p-6"}`}
      onMouseEnter={() => {
        setHovered(true);
        onProjectHover?.(project);
      }}
      onMouseLeave={() => setHovered(false)}
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      viewport={{ once: true, amount: 0.25 }}
      whileHover={{
        y: -4,
        scale: 1.01,
        boxShadow: "0 14px 32px color-mix(in srgb, var(--background) 76%, transparent), 0 0 0 1px color-mix(in srgb, var(--dome-gold) 36%, transparent), 0 0 22px color-mix(in srgb, var(--dome-gold) 28%, transparent)"
      }}
    >
      <motion.span
        aria-hidden="true"
        animate={{ opacity: hovered ? 1 : 0.45, scale: hovered ? 1.22 : 1 }}
        className="pointer-events-none absolute left-1/2 top-1/2 h-28 w-28 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--dome-gold)]/20 blur-2xl"
        transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
      />
      <button
        className="relative z-10 w-full text-left"
        onClick={() => setOpen((value) => !value)}
        onFocus={() => onProjectHover?.(project)}
        type="button"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <motion.h3
              animate={{ fontSize: open ? (nested ? "1.35rem" : "1.62rem") : nested ? "1.25rem" : "1.5rem" }}
              className="font-heading leading-tight"
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            >
              {project.title}
            </motion.h3>
            <p className="muted pt-1 text-sm">{project.date}</p>
          </div>
          <motion.span
            animate={{ fontSize: open ? "0.9rem" : "0.75rem", scale: open ? 1.06 : 1 }}
            className="muted text-sm"
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          >
            {open ? "Collapse" : "Expand"}
          </motion.span>
        </div>
        <motion.p
          animate={{ fontSize: open ? "1.04rem" : "1rem" }}
          className="pt-4 leading-relaxed"
          transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
        >
          {project.preview}
        </motion.p>
        {project.projectLink ? (
          <a
            className="button-base mt-4 inline-block"
            href={project.projectLink}
            onClick={(event) => event.stopPropagation()}
            rel="noreferrer"
            target="_blank"
          >
            Visit Project
          </a>
        ) : null}
      </button>

      <AnimatePresence initial={false}>
        {open ? (
          <motion.div
            animate={{ height: "auto", opacity: 1 }}
            className="overflow-hidden"
            exit={{ height: 0, opacity: 0 }}
            initial={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            <motion.div
              animate={{ opacity: 1, y: 0 }}
              className="mt-4 border-t border-appLine pt-4"
              initial={{ opacity: 0, y: 6 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="bg-[color:var(--background-secondary)]/55 border border-appLine p-4 md:p-5">
                <p className="leading-relaxed text-sm md:text-base">{project.description}</p>

                {hasSubProjects(project) && project.subProjects && project.subProjects.length > 0 ? (
                  <div className="space-y-3 pt-4">
                    <p className="eyebrow">SIBC Projects</p>
                    {project.subProjects.map((subProject) => (
                      <ProjectExpandable
                        key={`${subProject.title}-${subProject.date}`}
                        nested
                        onProjectHover={onProjectHover}
                        project={subProject}
                      />
                    ))}
                  </div>
                ) : null}

                {project.deckLink ? (
                  <a className="button-base mt-4 inline-block" href={project.deckLink} rel="noreferrer" target="_blank">
                    Download Deck
                  </a>
                ) : null}
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </motion.article>
  );
}
