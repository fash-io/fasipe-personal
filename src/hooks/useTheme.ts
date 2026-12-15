import { useEffect, useState } from "react";

export type Theme = "dark" | "light";

export default function useTheme(): [Theme, () => void] {
  const [theme, setTheme] = useState<Theme>(() => {
    const saved = window.localStorage.getItem("fasipe-theme");
    if (saved === "dark" || saved === "light") return saved;
    return window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
  });

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute(
      "content",
      theme === "dark" ? "#0d0d0c" : "#f4f2ed",
    );
    window.localStorage.setItem("fasipe-theme", theme);
  }, [theme]);

  return [theme, () => setTheme((value) => (value === "dark" ? "light" : "dark"))];
}
