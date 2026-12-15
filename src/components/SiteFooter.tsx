import { links } from "../content/links";
import { site } from "../content/site";

const footerSocials = [
  { label: "GitHub", href: links.github },
  { label: "LinkedIn", href: links.linkedin },
  { label: "Spotify", href: links.spotify },
].filter((link) => link.href);

const footerLinkClass = "text-xs text-muted transition-colors duration-150 hover:text-copy";

export default function SiteFooter() {
  return (
    <footer className="border-t border-border py-[21px] pb-7">
      <div className="flex items-center justify-between gap-6 max-[600px]:items-start max-[600px]:flex-col">
        <span className="text-xs text-muted">© {new Date().getFullYear()} {site.name}</span>
        <div className="flex flex-wrap justify-end gap-[19px] max-[600px]:justify-start max-[600px]:gap-x-[18px] max-[600px]:gap-y-[14px]">
          {footerSocials.map(({ href, label }) => (
            <a className={footerLinkClass} href={href} key={label} rel="noreferrer" target="_blank">
              {label}
            </a>
          ))}
          {links.email && <a className={footerLinkClass} href={`mailto:${links.email}`}>Email</a>}
          <a className={footerLinkClass} href="#top">Back to top ↑</a>
        </div>
      </div>
      <p className="mt-[22px] font-serif text-[15px] italic text-muted">Made with curiosity.</p>
    </footer>
  );
}
