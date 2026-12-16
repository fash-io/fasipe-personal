import type { ProjectBlock } from "../content/projects";
import ProjectMedia from "./ProjectMedia";

export default function ProjectContentBlock({ block }: { block: ProjectBlock }) {
  if (block.type === "media") {
    return <ProjectMedia items={block.items} layout={block.layout} />;
  }

  if (block.type === "callout") {
    return (
      <aside className="border-l border-hover pl-5">
        <p className="mb-2 text-meta font-medium tracking-meta text-muted uppercase">{block.label}</p>
        <p className="m-0 max-w-reading text-support text-muted">{block.text}</p>
      </aside>
    );
  }

  if (block.type === "list") {
    return (
      <section>
        <h2 className="mb-4 font-display text-section font-normal text-copy">{block.title}</h2>
        {block.intro && <p className="mb-4 max-w-reading text-body text-muted">{block.intro}</p>}
        <ul className="m-0 grid list-none gap-3 p-0">
          {block.items.map((item) => (
            <li className="border-b border-border pb-3 text-body text-muted last:border-0" key={item}>
              {item}
            </li>
          ))}
        </ul>
      </section>
    );
  }

  return (
    <section>
      <h2 className="mb-4 font-display text-section font-normal text-copy">{block.title}</h2>
      <div className="grid gap-4">
        {block.paragraphs.map((paragraph) => (
          <p className="m-0 max-w-reading text-body text-muted" key={paragraph}>
            {paragraph}
          </p>
        ))}
      </div>
    </section>
  );
}
