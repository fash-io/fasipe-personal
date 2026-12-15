import { links } from "../content/links";
import Arrow from "../components/Arrow";
import PageIntro from "../components/PageIntro";

export default function LinksPage() {
  const linkEntries = [
    { label: "GitHub", href: links.github },
    { label: "LinkedIn", href: links.linkedin },
    { label: "Spotify", href: links.spotify },
    ...(links.email ? [{ label: "Email", href: `mailto:${links.email}` }] : []),
    { label: "Atelier", href: links.atelier },
    { label: "Projects", href: "/" },
  ].filter((link) => link.href);

  return (
    <>
      <PageIntro label="Elsewhere" title="Other places where you can find me." />
      {linkEntries.length ? (
        <div className="border-t border-border">
          {linkEntries.map(({ label, href }) => (
            <a
              className="group flex min-h-16 items-center justify-between border-b border-border py-5 text-base transition-colors hover:text-hover"
              href={href}
              key={label}
              rel={href.startsWith("http") ? "noreferrer" : undefined}
              target={href.startsWith("http") ? "_blank" : undefined}
            >
              <span>{label}</span>
              <Arrow />
            </a>
          ))}
        </div>
      ) : (
        <p className="text-support text-muted">More links will find their way here.</p>
      )}
    </>
  );
}
