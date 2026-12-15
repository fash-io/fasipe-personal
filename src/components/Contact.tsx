import { links } from "../content/links";
import Arrow from "./Arrow";
import Eyebrow from "./Eyebrow";

export default function Contact() {
  return (
    <section className="border-t border-border pt-[26px]" id="contact">
      <Eyebrow>A note on availability</Eyebrow>
      <p className="mb-3 text-[19px] tracking-[-0.025em]">
        Available for freelance projects and collaborations.
      </p>
      {links.email ? (
        <a className="group inline-flex items-center gap-2 text-sm" href={`mailto:${links.email}`}>
          {links.email}
          <Arrow />
        </a>
      ) : (
        <p className="text-xs text-muted">Email contact will be added here.</p>
      )}
    </section>
  );
}
