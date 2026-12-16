
export type Note = {
  date: string;
  body: string;
};

const noteFiles = import.meta.glob("./notes/*.md", {
  eager: true,
  query: "?raw",
  import: "default",
}) as Record<string, string>;

export function getNotes(): Note[] {
  const raw = noteFiles["./notes/all-notes.md"];

  if (!raw) return [];

  return raw
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => {
      const separator = line.lastIndexOf(" // ");

      if (separator === -1) return null;

      return {
        body: line.slice(0, separator).trim(),
        date: line.slice(separator + 4).trim(),
      };
    })
    .filter((note): note is Note => note !== null)
    .filter((note) => note.body && note.date)
    .reverse()
}
