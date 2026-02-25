import ProjectExpandable from "@/components/ProjectExpandable";
import type { ProjectRecord, SubProjectRecord } from "@/data/projects";

export default function ProjectSection({
  project,
  onProjectHover
}: {
  project: ProjectRecord;
  onProjectHover?: (project: ProjectRecord | SubProjectRecord) => void;
}) {
  return (
    <section className="border-t border-appLine py-6 md:py-7">
      <ProjectExpandable onProjectHover={onProjectHover} project={project} />
    </section>
  );
}
