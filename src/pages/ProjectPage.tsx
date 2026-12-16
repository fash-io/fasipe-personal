import { projects } from "../content/projects";
import ProjectContentBlock from "../components/ProjectContentBlock";
import NotFoundPage from "./NotFoundPage";

export default function ProjectPage({ slug }: { slug: string }) {
  const project = projects.find((item) => item.slug === slug);
  if (!project) return <NotFoundPage />;

  return (
    <article className="pt-px">
      <h1 className="mb-3 font-display text-display text-copy">
        {project.name}
      </h1>
      <p className="mb-4 text-meta text-xs font-medium tracking-meta text-muted ">
        {project.kind} <span aria-hidden="true">·</span> {project.status}
      </p>
      <p className="mb-3 font-display text-section text-copy">
        {project.headline}
      </p>
      <p className="mb-section max-w-reading text-lead text-muted">
        {project.introduction}
      </p>
      <div className="grid gap-section">
        {project.blocks.map((block, index) => (
          <ProjectContentBlock block={block} key={`${block.type}-${index}`} />
        ))}
      </div>
      {project.externalLink && (
        <a
          className="mt-section inline-flex items-center gap-2 border-b border-border pb-1 text-support text-copy transition-colors hover:text-hover"
          href={project.externalLink.href}
          rel="noreferrer"
          target="_blank"
        >
          {project.externalLink.label}
        </a>
      )}
      <a
        className="mt-section block text-nav text-muted transition-colors hover:text-copy"
        href="/"
      >
        ← Home
      </a>
    </article>
  );
}
