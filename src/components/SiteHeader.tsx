import type { Theme } from "../hooks/useTheme";
import ThemeToggle from "./ThemeToggle";

const navigationLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/notes", label: "Notes" },
  { href: "/links", label: "Links" },
];

export default function SiteHeader({
  theme,
  onToggle,
  path,
}: {
  theme: Theme;
  onToggle: () => void;
  path: string;
}) {
  return (
    <header className="flex min-h-header items-center border-b border-border max-mobile:min-h-header-mobile">
      <nav aria-label="Main navigation" className="flex w-full items-center justify-between gap-4">
        <div className="flex items-center gap-8 max-mobile:flex-wrap max-mobile:gap-5">
          {navigationLinks.map(({ href, label }) => (
            <a
              aria-current={path === href || (href === "/" && path.startsWith("/work/")) ? "page" : undefined}
              className="text-nav text-muted transition-colors duration-150 hover:text-copy aria-[current=page]:text-copy"
              href={href}
              key={href}
            >
              {label}
            </a>
          ))}
        </div>
        <ThemeToggle onToggle={onToggle} theme={theme} />
      </nav>
    </header>
  );
}
