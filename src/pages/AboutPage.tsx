import Contact from "../components/Contact";
import Eyebrow from "../components/Eyebrow";

export default function AboutPage() {
  return (
    <article className="max-w-reading">
      <Eyebrow>A little about me</Eyebrow>
      <h1 className="mb-copy font-display text-page-title text-copy">
        Still figuring it out.
      </h1>
      <p className="mb-section max-w-reading text-lead text-muted max-mobile:mb-section-mobile">
        I’m Fasipe — a software engineer who likes making things for the internet and asking what else might be possible.
      </p>
      <h2 className="mt-10 mb-copy font-display text-section font-normal text-copy">How I got here</h2>
      <p className="mb-copy text-body text-muted">
        Software became a way to turn ideas into things people can use. I’m interested in how the pieces fit together:
        not only what an interface looks like, but the systems and decisions underneath it.
      </p>
      <h2 className="mt-10 mb-copy font-display text-section font-normal text-copy">Curious about more</h2>
      <p className="mb-copy text-body text-muted">
        Outside of programming, I’m drawn to mathematics, AI, robotics, and the ways technology connects to the physical
        world. I’d like to learn more about art and other disciplines too. I’m still exploring, and I’m happy to leave
        some questions open.
      </p>
      <p className="mb-copy text-body text-muted">
        This site is a place to share the things I make, what I’m learning, and whatever I find interesting along the way.
      </p>
      <div className="mt-section">
        <Contact />
      </div>
    </article>
  );
}
