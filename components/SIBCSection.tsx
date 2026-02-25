import { motion } from "framer-motion";
import ProjectExpandable from "@/components/ProjectExpandable";
import { fadeUp } from "@/styles/motion";
import type { ProjectRecord, SubProjectRecord } from "@/data/projects";

export default function SIBCSection({
  project,
  onProjectHover
}: {
  project: ProjectRecord;
  onProjectHover?: (project: ProjectRecord | SubProjectRecord) => void;
}) {
  return (
    <section className="section-spacing border-t border-appLine pt-10">
      <motion.div {...fadeUp} viewport={{ once: true, amount: 0.35 }}>
        <h2 className="font-heading pt-2 text-3xl">Student International Business Council (SIBC)</h2>
        <p className="muted pt-2 text-sm">Tech Division Director | 2023-Present</p>
        <p className="max-w-3xl pt-4 leading-relaxed">
          Leading strategy and execution across a 1000+ member organization, coordinating enterprise collaborations and
          producing operator-grade deliverables with cross-functional teams.
        </p>
      </motion.div>
      <div className="mt-8 space-y-4">
        {project.subProjects?.map((subProject) => (
          <ProjectExpandable
            defaultOpen
            key={`${subProject.title}-${subProject.date}`}
            nested
            onProjectHover={onProjectHover}
            project={subProject}
          />
        ))}
      </div>
    </section>
  );
}
