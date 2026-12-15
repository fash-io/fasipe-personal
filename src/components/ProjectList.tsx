import { projects } from "../content/projects";
import Arrow from "./Arrow";

export default function ProjectList({ compact = false }: { compact?: boolean }) {
  return (
    <div className="border-t border-border">
      {projects.map((project, index) => (
        <a
          className={`group grid min-h-24 grid-cols-[46px_1fr_24px] items-center gap-4 border-b border-border px-1 py-[17px] max-[600px]:grid-cols-[30px_1fr_20px] max-[600px]:gap-[10px] ${compact ? "min-h-[77px]" : ""}`}
          href={`/work/${project.slug}`}
          key={project.slug}
        >
          <span className="font-mono text-[11px] text-muted max-[600px]:text-[10px]">
            {String(index + 1).padStart(2, "0")}
          </span>
          <span className="grid gap-[5px]">
            <span className="text-[17px] font-medium tracking-[-0.025em]">{project.name}</span>
            <span className="text-sm leading-[1.5] text-muted max-[600px]:text-[13px]">
              {project.description}
            </span>
            {!compact && (
              <span className="mt-[3px] font-mono text-[11px] text-muted">
                {project.kind} <span aria-hidden="true" className="mx-[5px]">·</span> {project.role}
              </span>
            )}
          </span>
          <Arrow />
        </a>
      ))}
    </div>
  );
}
