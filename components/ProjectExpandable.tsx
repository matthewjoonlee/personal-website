"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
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
  onProjectHover,
  defaultOpen = false
}: {
  project: ExpandableProject;
  nested?: boolean;
  onProjectHover?: (project: ExpandableProject) => void;
  defaultOpen?: boolean;
}) {
  const pathname = usePathname();
  const [open, setOpen] = useState(defaultOpen);

  useEffect(() => {
    setOpen(defaultOpen);
  }, [pathname, defaultOpen]);

  return (
    <motion.article
      {...fadeUp}
      className={`soft-panel ${nested ? "rounded-xl p-5" : "rounded-2xl p-6"}`}
      onMouseEnter={() => onProjectHover?.(project)}
      viewport={{ once: true, amount: 0.25 }}
      whileHover={{ y: -2 }}
    >
      <button
        className="w-full text-left"
        onClick={() => setOpen((value) => !value)}
        onFocus={() => onProjectHover?.(project)}
        type="button"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 className={`font-heading ${nested ? "text-xl" : "text-2xl"}`}>{project.title}</h3>
            <p className="muted pt-1 text-sm">{project.date}</p>
          </div>
          <motion.span
            animate={{ rotate: open ? 180 : 0 }}
            className="muted text-sm"
            transition={{ duration: 0.22 }}
          >
            {open ? "Collapse" : "Expand"}
          </motion.span>
        </div>
        <p className="pt-4 leading-relaxed">{project.preview}</p>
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
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="space-y-4 border-t border-appLine pt-5 text-sm md:text-base">
              <p className="leading-relaxed">{project.description}</p>

              {hasSubProjects(project) && project.subProjects && project.subProjects.length > 0 ? (
                <div className="space-y-4 pt-2">
                  <p className="eyebrow">SIBC Projects</p>
                  {project.subProjects.map((subProject) => (
                    <ProjectExpandable
                      defaultOpen
                      key={`${subProject.title}-${subProject.date}`}
                      nested
                      onProjectHover={onProjectHover}
                      project={subProject}
                    />
                  ))}
                </div>
              ) : null}

              {project.deckLink ? (
                <a className="button-base inline-block" href={project.deckLink} rel="noreferrer" target="_blank">
                  Download Deck
                </a>
              ) : null}
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </motion.article>
  );
}
