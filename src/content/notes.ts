export type Note = {
  title: string;
  date: string;
  category?: string;
  body: string;
};

const noteFiles = import.meta.glob("./notes/*.md", {
  eager: true,
  query: "?raw",
  import: "default",
}) as Record<string, string>;

export function getNotes(): Note[] {
  return Object.entries(noteFiles)
    .map(([path, raw]) => {
      const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
      const metadata = match?.[1] ?? "";
      const body = match?.[2] ?? raw;
      const field = (name: string) =>
        metadata.match(new RegExp(`^${name}:\\s*["']?(.+?)["']?\\s*$`, "m"))?.[1] ?? "";
      const heading = body.match(/^#\s+(.+)$/m)?.[1];

      return {
        title: field("title") || heading || path.split("/").pop()?.replace(/\.md$/, "") || "Untitled",
        date: field("date"),
        category: field("category") || undefined,
        body: body.replace(/^#\s+.+\r?\n/, "").trim(),
      };
    })
    .sort((a, b) => b.date.localeCompare(a.date));
}
