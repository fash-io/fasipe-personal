import { projects } from "../content/projects";
import NotFoundPage from "./NotFoundPage";

export default function ProjectPage({ slug }: { slug: string }) {
  const project = projects.find((item) => item.slug === slug);
  if (!project) return <NotFoundPage />;

  return (
    <article className="pt-px">
      <a
        className="mb-copy inline-block text-nav text-muted transition-colors hover:text-copy"
        href="/"
      >
        ← Home
      </a>
      <p className="mb-copy text-meta font-medium tracking-meta text-muted uppercase">
        {project.kind} <span aria-hidden="true">·</span> {project.role}
      </p>
      <h1 className="mb-copy font-display text-display text-copy">
        {project.name}
      </h1>
      <p className="mb-0 max-w-reading border-b border-border pb-11 text-lead text-muted">
        {project.detail}
      </p>
      <div className="max-w-reading py-4 pb-10">
        {project.sections.map(({ title, body }) => (
          <section className="mt-10" key={title}>
            <h2 className="mb-3 text-lg font-medium text-copy">{title}</h2>
            <p className="m-0 text-body text-muted">{body}</p>
          </section>
        ))}
      </div>
      <a
        className="mt-6 inline-block text-nav text-muted transition-colors hover:text-copy"
        href="/"
      >
        ← Home
      </a>
    </article>
  );
}
