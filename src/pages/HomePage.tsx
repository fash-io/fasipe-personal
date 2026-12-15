import { lately } from "../content/site";
import Contact from "../components/Contact";
import Eyebrow from "../components/Eyebrow";
import ProjectList from "../components/ProjectList";

export default function HomePage() {
  return (
    <>
      <section className="mb-[76px] max-w-[590px] max-[600px]:mb-[62px]">
        <Eyebrow>A little corner of the internet</Eyebrow>
        <h1 className="mb-[18px] text-[clamp(38px,6vw,58px)] leading-[1.08] font-[450] tracking-[-0.065em]">
          Hi, I’m Fasipe.
        </h1>
        <p className="mb-0 max-w-[540px] text-[clamp(17px,2.2vw,20px)] leading-[1.65] tracking-[-0.02em] text-muted">
          I make things for the internet, and I’m curious about a lot of things beyond it.
        </p>
      </section>

      <section className="mb-[76px] max-[600px]:mb-[62px]">
        <div className="mb-[19px] flex items-baseline justify-between gap-5">
          <h2 className="m-0 text-[15px] font-medium tracking-[-0.015em]">Things I’ve made</h2>
          <a
            className="whitespace-nowrap text-[13px] text-muted transition-colors duration-150 hover:text-copy"
            href="/work"
          >
            All work <span aria-hidden="true">↗</span>
          </a>
        </div>
        <ProjectList compact />
      </section>

      <section className="mb-[78px] max-[600px]:mb-[62px]">
        <div className="mb-[19px] flex items-baseline justify-between gap-5">
          <h2 className="m-0 text-[15px] font-medium tracking-[-0.015em]">Lately</h2>
          <span className="text-xs text-muted">A few things on my mind</span>
        </div>
        <dl className="m-0 border-t border-border">
          {lately.map(({ label, value }) => (
            <div
              className="grid grid-cols-[145px_1fr] gap-6 border-b border-border py-[15px] max-[600px]:grid-cols-[95px_1fr] max-[600px]:gap-[14px]"
              key={label}
            >
              <dt className="text-[13px] text-muted">{label}</dt>
              <dd className="m-0 text-sm leading-[1.6]">{value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <Contact />
    </>
  );
}
