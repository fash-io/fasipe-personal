import { lately, site } from "../content/site";
import { links } from "../content/links";
import { projects } from "../content/projects";
import Arrow from "../components/Arrow";
import Contact from "../components/Contact";
import ProjectList from "../components/ProjectList";

export default function HomePage() {
  const featuredProjects = projects.filter((project) => project.featured);
  const otherProjects = projects.filter((project) => !project.featured);

  return (
    <>
      <section className="mb-section max-w-reading max-mobile:mb-section-mobile">
        <h1 className="mb-4 font-display text-display text-copy">Fasipe Akinola</h1>
        <p className="mb-6 max-w-reading text-lead text-muted max-md:text-sm">
          I build digital products, working across software engineering and product development.
        </p>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
          <span className="hidden items-center gap-2 text-meta font-medium tracking-meta text-muted uppercase">
            <span aria-hidden="true" className="size-1.5 rounded-full bg-hover" />
            {site.availability.status}
          </span>
          {links.email && (
            <a
              className="group inline-flex items-center gap-2 border-b border-border pb-1 text-support text-copy transition-colors hover:text-hover"
              href={`mailto:${links.email}`}
            >
              Get in touch <Arrow />
            </a>
          )}
        </div>
      </section>

      <section className="mb-section max-mobile:mb-section-mobile">
        <div className="mb-copy">
          <h2 className="m-0 font-display text-section font-normal text-copy">What i've worked on</h2>
        </div>
        <ProjectList items={featuredProjects} />
      </section>

      {otherProjects.length > 0 && (
        <section className="mb-section max-mobile:mb-section-mobile">
          <div className="mb-copy">
            <h2 className="m-0 font-display text-section font-normal text-copy">Collaborations</h2>
          </div>
          <ProjectList items={otherProjects} showMeta />
        </section>
      )}

      <section className="mb-section max-mobile:mb-section-mobile">
        <div className="mb-copy">
          <h2 className="m-0 font-display text-section font-normal text-copy">Lately</h2>
        </div>
        <dl className="m-0 grid grid-cols-3 gap-8 max-mobile:grid-cols-1 max-mobile:gap-6">
          {lately.map(({ label, value }) => (
            <div className="space-y-2" key={label}>
              <dt className="text-meta font-medium tracking-meta text-muted uppercase">{label}</dt>
              <dd className="m-0 text-support text-muted">{value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <Contact />
    </>
  );
}
