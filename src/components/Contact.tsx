import { links } from "../content/links";
import Arrow from "./Arrow";
import Eyebrow from "./Eyebrow";

export default function Contact() {
  return (
    <section className="border-t border-border pt-6" id="contact">
      <Eyebrow>A note on availability</Eyebrow>
      <p className="mb-copy text-lg font-medium text-copy">
        Available for freelance projects and collaborations.
      </p>
      {links.email ? (
        <a className="group inline-flex items-center gap-2 text-support" href={`mailto:${links.email}`}>
          {links.email}
          <Arrow />
        </a>
      ) : (
        <p className="text-support text-muted">Email contact will be added here.</p>
      )}
    </section>
  );
}
