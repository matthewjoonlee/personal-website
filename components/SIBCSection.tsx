import { motion } from "@/lib/motion";
import Link from "next/link";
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
    <section className="border-t border-appLine py-6 md:py-7">
      <motion.div {...fadeUp} viewport={{ once: true, amount: 0.35 }}>
        <h2 className="font-heading pt-2 text-3xl">
          <Link className="link-underline" href="https://www.sibc.nd.edu/home" rel="noreferrer" target="_blank">
            Student International Business Council (SIBC)
          </Link>
        </h2>
        <p className="max-w-3xl pt-3 text-xs leading-relaxed md:text-sm">
          Currently: Tech Division Director of the largest student organization on Notre Dame&apos;s campus (1,000+
          members).
        </p>
      </motion.div>
      <div className="mt-8 space-y-4">
        {project.subProjects?.map((subProject) => (
          <ProjectExpandable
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
