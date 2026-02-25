"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import ProjectSection from "@/components/ProjectSection";
import SIBCSection from "@/components/SIBCSection";
import type { ProjectRecord, SubProjectRecord } from "@/data/projects";
import { projects } from "@/data/projects";

type ExpandableProject = ProjectRecord | SubProjectRecord;
const tvEase = [0.22, 1, 0.36, 1] as const;
const channelTransition = {
  initial: { opacity: 0, x: 18, filter: "blur(2px)" },
  animate: { opacity: 1, x: 0, filter: "blur(0px)" },
  exit: { opacity: 0, x: -18, filter: "blur(2px)" },
  transition: { duration: 0.26, ease: tvEase }
} as const;

export default function ProjectsPage() {
  const sibcProject = projects.find((project) => project.title === "Student International Business Council (SIBC)");
  const nonSibcTitles = [
    "Vensoc - Stablecoin-Native Social Payments",
    "Ford - Digital Product Management",
    "NDVC - General Atlantic Value Creation Advisory",
    "Consulting Connect - Strategic Expansion Case Competition"
  ];
  const nonSibcProjects = nonSibcTitles
    .map((title) => projects.find((project) => project.title === title))
    .filter((project): project is NonNullable<typeof project> => Boolean(project));
  const [activeProject, setActiveProject] = useState<ExpandableProject | null>(null);
  const [mobilePreviewOpen, setMobilePreviewOpen] = useState(false);

  const handleProjectHover = (project: ExpandableProject) => {
    setActiveProject(project);
  };
  const previewProject = activeProject;
  const previewDeck = activeProject?.deckLink;

  return (
    <div className="pb-10">
      <section className="section-spacing pb-8">
        <p className="eyebrow">Selected Work</p>
        <h1 className="font-heading pt-3 text-5xl">Projects</h1>
        <p className="muted max-w-2xl pt-4 leading-relaxed">
          Product, strategy, and market-driven projects across enterprise collaboration, fintech infrastructure, and
          venture evaluation.
        </p>
      </section>

      {previewDeck ? (
        <section className="pb-6 lg:hidden">
          <div className="soft-panel rounded-2xl p-4">
            <button
              aria-expanded={mobilePreviewOpen}
              className="flex w-full items-center justify-between text-left"
              onClick={() => setMobilePreviewOpen((value) => !value)}
              type="button"
            >
              <div>
                <p className="eyebrow">Deck Preview</p>
                <p className="font-heading pt-1 text-xl">{previewProject?.title ?? "Selected Project"}</p>
              </div>
              <motion.span animate={{ rotate: mobilePreviewOpen ? 180 : 0 }} className="muted text-sm">
                {mobilePreviewOpen ? "Hide" : "Show"}
              </motion.span>
            </button>

            <AnimatePresence initial={false} mode="wait">
              {mobilePreviewOpen ? (
                <motion.div
                  animate={{ height: "auto", opacity: 1 }}
                  className="overflow-hidden"
                  exit={{ height: 0, opacity: 0 }}
                  initial={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                >
                  <AnimatePresence mode="wait">
                    <motion.div key={previewDeck} {...channelTransition}>
                      <p className="muted pt-2 text-sm">{previewProject?.date ?? ""}</p>
                      <div className="mt-4 overflow-hidden rounded-xl border border-appLine bg-appBg">
                        <iframe
                          className="h-[320px] w-full"
                          src={`${previewDeck}#page=1&view=FitH&toolbar=0&navpanes=0&scrollbar=0`}
                          title="Project deck preview mobile"
                        />
                      </div>
                      <a className="button-base mt-4 w-full" href={previewDeck} rel="noreferrer" target="_blank">
                        Open Deck
                      </a>
                    </motion.div>
                  </AnimatePresence>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>
        </section>
      ) : null}

      <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_360px]">
        <div>
          {sibcProject ? <SIBCSection onProjectHover={handleProjectHover} project={sibcProject} /> : null}

          {nonSibcProjects.map((project) => (
            <ProjectSection key={project.title} onProjectHover={handleProjectHover} project={project} />
          ))}
        </div>

        <aside className="hidden lg:block">
          <div className="sticky top-24">
            <AnimatePresence initial={false} mode="wait">
              {previewDeck ? (
                <motion.div
                  animate={{ opacity: 1, y: 0, height: "auto", scaleY: 1 }}
                  className="soft-panel relative overflow-visible rounded-[28px] border-2 p-4 shadow-[0_10px_28px_rgba(0,0,0,0.22)]"
                  exit={{ opacity: 0, y: 8, height: 0, scaleY: 0.04 }}
                  initial={{ opacity: 0, y: 8, height: 0, scaleY: 0.04 }}
                  transition={{ duration: 0.36, ease: tvEase }}
                >
                  <div className="pointer-events-none absolute -top-7 left-24 h-7 w-[2px] -rotate-[28deg] bg-appLine" />
                  <div className="pointer-events-none absolute -top-7 left-32 h-7 w-[2px] rotate-[28deg] bg-appLine" />
                  <div className="pointer-events-none absolute -bottom-3 left-10 h-2 w-12 rounded-full bg-appLine/55" />
                  <div className="pointer-events-none absolute -bottom-3 right-10 h-2 w-12 rounded-full bg-appLine/55" />
                  <div className="absolute left-5 right-5 top-2 h-1 rounded-full bg-appLine/45" />
                  <AnimatePresence mode="wait">
                    <motion.div key={previewDeck} {...channelTransition}>
                      <p className="eyebrow">Deck Preview</p>
                      <h2 className="font-heading pt-2 text-2xl">{previewProject?.title ?? "Selected Project"}</h2>
                      <p className="muted pt-1 text-sm">{previewProject?.date ?? ""}</p>
                      <div className="relative mt-4 overflow-hidden rounded-[18px] border border-appLine bg-black">
                        <iframe
                          className="h-[440px] w-full"
                          src={`${previewDeck}#page=1&view=FitH&toolbar=0&navpanes=0&scrollbar=0`}
                          title="Project deck preview"
                        />
                      </div>
                      <a className="button-base mt-4 w-full" href={previewDeck} rel="noreferrer" target="_blank">
                        Open Deck
                      </a>
                    </motion.div>
                  </AnimatePresence>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>
        </aside>
      </div>
    </div>
  );
}
