import { projects } from "../content/projects";
import Arrow from "./Arrow";

export default function ProjectList() {
  return (
    <div className="border-t border-border">
      {projects.map((project) => (
        <a
          className="group flex min-h-24 items-center justify-between gap-8 border-b border-border py-row max-mobile:gap-4"
          href={`/work/${project.slug}`}
          key={project.slug}
        >
          <span className="flex min-w-0 flex-1 items-baseline justify-between gap-10 max-mobile:flex-col max-mobile:items-start max-mobile:gap-1">
            <span className="shrink-0 font-display text-project">{project.name}</span>
            <span className="text-support text-muted">
              {project.description}
            </span>
          </span>
          <Arrow />
        </a>
      ))}
    </div>
  );
}
