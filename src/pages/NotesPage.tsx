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
        <div className="border-t border-border">
          {notes.map((note) => (
            <article className="border-b border-border py-[25px] pb-[30px]" key={`${note.date}-${note.title}`}>
              <div className="mb-3 flex gap-[15px] font-mono text-[11px] text-muted">
                {note.date && <time dateTime={note.date}>{note.date}</time>}
                {note.category && <span>{note.category}</span>}
              </div>
              <h2 className="mb-[9px] text-[19px] font-medium">{note.title}</h2>
              <p className="mb-0 max-w-[650px] whitespace-pre-wrap text-sm leading-[1.75] text-muted">
                {note.body}
              </p>
            </article>
          ))}
        </div>
      ) : (
        <p className="text-sm leading-[1.7] text-muted">
          Nothing here yet. I’ll add a note when I have something I want to keep.
        </p>
      )}
    </>
  );
}
