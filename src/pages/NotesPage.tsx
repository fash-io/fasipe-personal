import { getNotes } from "../content/notes";
import PageIntro from "../components/PageIntro";

export default function NotesPage() {
  const notes = getNotes();

  return (
    <>
      <PageIntro
        description="Small thoughts, things learned, and whatever else I don’t want to forget."
        label="Notes"
        title="Things worth keeping."
      />
      {notes.length ? (
        <div className="max-w-reading border-t border-border">
          {notes.map((note) => (
            <article
              className="grid gap-3 border-b border-border py-row md:grid-cols-[8rem_1fr]"
              key={`${note.date}-${note.body}`}
            >
              <time className="text-meta text-muted" dateTime={note.date}>
                {note.date}
              </time>
              <p className="mb-0 whitespace-pre-wrap text-support text-muted">
                {note.body}
              </p>
            </article>
          ))}
        </div>
      ) : (
        <p className="text-support text-muted">
          Nothing here yet. I’ll add a note when I have something I want to keep.
        </p>
      )}
    </>
  );
}
