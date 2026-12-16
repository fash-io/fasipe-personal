import type { ProjectMediaItem } from "../content/projects";

export default function ProjectMedia({
  items,
  layout,
}: {
  items: ProjectMediaItem[];
  layout: "wide" | "pair";
}) {
  return (
    <div className={`grid gap-5 ${layout === "pair" ? "md:grid-cols-2" : ""}`}>
      {items.map((item) => {
        const aspect =
          layout === "pair"
            ? "aspect-4/3"
            : "src" in item
              ? "aspect-[16/11]"
              : "aspect-16/8";

        return (
          <figure
            className="m-0 min-w-0"
            key={`${"src" in item ? item.src : item.label}-${item.caption}`}
          >
            <div
              className={`flex items-center justify-center overflow-hidden border border-border bg-surface ${aspect}`}
            >
              {"src" in item ? (
                <img
                  alt={item.alt}
                  className="h-full w-full object-contain"
                  decoding="async"
                  loading="lazy"
                  src={item.src}
                />
              ) : (
                <span className="px-5 text-center text-meta font-medium tracking-meta text-muted">
                  {item.label}
                </span>
              )}
            </div>
            <figcaption className="mt-3 max-w-reading text-support text-muted">
              {item.caption}
            </figcaption>
          </figure>
        );
      })}
    </div>
  );
}
