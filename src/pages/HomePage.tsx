import { lately } from "../content/site";
import Contact from "../components/Contact";
import ProjectList from "../components/ProjectList";

export default function HomePage() {
  return (
    <>
      <section className="mb-section max-w-reading max-mobile:mb-section-mobile">
        <h1 className="mb-copy font-display text-display text-copy">
          Hi, I’m Fasipe.
        </h1>
        <p className="mb-0 max-w-reading text-lead text-muted">
          I make things for the internet, and I’m curious about a lot of things beyond it.
        </p>
      </section>

      <section className="mb-section max-mobile:mb-section-mobile">
        <div className="mb-copy">
          <h2 className="m-0 font-display text-section font-normal text-copy">Things I’ve made</h2>
        </div>
        <ProjectList />
      </section>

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
