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
    <section className="section-spacing border-t border-appLine pt-10">
      <ProjectExpandable onProjectHover={onProjectHover} project={project} />
    </section>
  );
}
