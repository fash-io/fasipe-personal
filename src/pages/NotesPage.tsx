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
            <article className="border-b border-border py-row" key={`${note.date}-${note.title}`}>
              <div className="mb-copy flex gap-4 text-meta text-muted">
                {note.date && <time dateTime={note.date}>{note.date}</time>}
                {note.category && <span>{note.category}</span>}
              </div>
              <h2 className="mb-3 font-display text-project font-normal text-copy">{note.title}</h2>
              <p className="mb-0 whitespace-pre-wrap text-support text-muted">{note.body}</p>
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
