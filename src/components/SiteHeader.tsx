import type { Theme } from "../hooks/useTheme";
import ThemeToggle from "./ThemeToggle";

const navigationLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/work", label: "Work" },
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
    <header className="flex min-h-[82px] items-center border-b border-border max-[600px]:min-h-[68px]">
      <nav aria-label="Main navigation" className="flex w-full items-center justify-between gap-3">
        <div className="flex items-center gap-[30px] max-[600px]:flex-wrap max-[600px]:gap-x-[18px] max-[600px]:gap-y-2">
          {navigationLinks.map(({ href, label }) => (
            <a
              aria-current={path === href || (href === "/work" && path.startsWith("/work/")) ? "page" : undefined}
              className="text-[13px] text-muted transition-colors duration-150 hover:text-copy aria-[current=page]:text-copy"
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
