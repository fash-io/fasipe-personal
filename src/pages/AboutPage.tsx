import Contact from "../components/Contact";
import Eyebrow from "../components/Eyebrow";

export default function AboutPage() {
  return (
    <article className="max-w-[650px]">
      <Eyebrow>A little about me</Eyebrow>
      <h1 className="mb-6 text-[clamp(38px,6vw,58px)] leading-[1.08] font-[450] tracking-[-0.065em]">
        Still figuring it out.
      </h1>
      <p className="mb-[52px] max-w-[540px] text-[clamp(17px,2.2vw,20px)] leading-[1.65] tracking-[-0.02em] text-muted">
        I’m Fasipe — a software engineer who likes making things for the internet and asking what else might be possible.
      </p>
      <h2 className="mt-10 mb-[13px] text-[15px] font-[550] tracking-[-0.01em]">How I got here</h2>
      <p className="text-base leading-[1.85] text-muted">
        Software became a way to turn ideas into things people can use. I’m interested in how the pieces fit together:
        not only what an interface looks like, but the systems and decisions underneath it.
      </p>
      <h2 className="mt-10 mb-[13px] text-[15px] font-[550] tracking-[-0.01em]">Curious about more</h2>
      <p className="text-base leading-[1.85] text-muted">
        Outside of programming, I’m drawn to mathematics, AI, robotics, and the ways technology connects to the physical
        world. I’d like to learn more about art and other disciplines too. I’m still exploring, and I’m happy to leave
        some questions open.
      </p>
      <p className="text-base leading-[1.85] text-muted">
        This site is a place to share the things I make, what I’m learning, and whatever I find interesting along the way.
      </p>
      <Contact />
    </article>
  );
}
