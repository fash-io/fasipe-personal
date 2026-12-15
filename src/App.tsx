import { useEffect } from "react";
import { projects } from "./content/projects";
import useTheme from "./hooks/useTheme";
import AboutPage from "./pages/AboutPage";
import HomePage from "./pages/HomePage";
import LinksPage from "./pages/LinksPage";
import NotesPage from "./pages/NotesPage";
import NotFoundPage from "./pages/NotFoundPage";
import ProjectPage from "./pages/ProjectPage";
import SiteFooter from "./components/SiteFooter";
import SiteHeader from "./components/SiteHeader";

function currentPath() {
  return window.location.pathname.replace(/\/+$/, "") || "/";
}

export default function App() {
  const [theme, toggleTheme] = useTheme();
  const path = currentPath();
  const projectSlug = path.startsWith("/work/") ? path.slice("/work/".length) : "";
  const projectTitle = projects.find((project) => project.slug === projectSlug)?.name;

  useEffect(() => {
    const pageTitle =
      path === "/" ? "Fasipe Akinola — Personal website" :
      path === "/about" ? "About — Fasipe Akinola" :
      path === "/notes" ? "Notes — Fasipe Akinola" :
      path === "/links" ? "Links — Fasipe Akinola" :
      projectTitle ? `${projectTitle} — Fasipe Akinola` :
      "Page not found — Fasipe Akinola";
    document.title = pageTitle;
  }, [path, projectTitle]);

  const page =
    path === "/" ? <HomePage /> :
    path === "/about" ? <AboutPage /> :
    path === "/notes" ? <NotesPage /> :
    path === "/links" ? <LinksPage /> :
    projectSlug ? <ProjectPage slug={projectSlug} /> :
    <NotFoundPage />;

  return (
    <div
      className="mx-auto flex min-h-screen w-full max-w-site flex-col px-shell"
      id="top"
    >
      <SiteHeader onToggle={toggleTheme} path={path} theme={theme} />
      <main
        className={`flex-1 py-page max-mobile:py-page-mobile ${
          path.startsWith("/work/") ? "mx-auto w-full max-w-project" : ""
        }`}
      >
        {page}
      </main>
      <SiteFooter />
    </div>
  );
}
