import { projects } from "../content/projects";
import Arrow from "../components/Arrow";
import NotFoundPage from "./NotFoundPage";

export default function ProjectPage({ slug }: { slug: string }) {
  const project = projects.find((item) => item.slug === slug);
  if (!project) return <NotFoundPage />;

  return (
    <article className="pt-px">
      <a
        className="mb-14 inline-block text-[13px] text-muted transition-colors hover:text-copy max-[600px]:mb-[43px]"
        href="/work"
      >
        ← All work
      </a>
      <p className="mb-[18px] font-mono text-[11px] leading-[1.5] tracking-[0.045em] text-muted uppercase">
        {project.kind} <span aria-hidden="true">·</span> {project.role}
      </p>
      <h1 className="mb-[18px] text-[clamp(44px,8vw,76px)] leading-[1.08] font-[450] tracking-[-0.065em]">
        {project.name}
      </h1>
      <p className="mb-0 max-w-[620px] border-b border-border pb-11 text-[clamp(17px,2.2vw,20px)] leading-[1.65] tracking-[-0.02em] text-muted">
        {project.detail}
      </p>
      <div className="max-w-[600px] py-[10px] pb-10">
        {project.sections.map(({ title, body }) => (
          <section key={title}>
            <h2 className="mt-[34px] mb-[13px] text-[15px] font-[550] tracking-[-0.01em]">{title}</h2>
            <p className="m-0 text-base leading-[1.85] text-muted">{body}</p>
          </section>
        ))}
      </div>
      <a
        className="mt-[18px] inline-flex items-center gap-2 text-[13px] text-muted transition-colors hover:text-copy"
        href="/work"
      >
        ← All work
        <Arrow />
      </a>
    </article>
  );
}
