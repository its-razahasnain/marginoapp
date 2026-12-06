import NoteCard from "./NoteCard";

const MiddlePaneMiddle = (props) => {
  const filterType = props.sortFilterValue;
  const sortedNotes = [...props.notes].sort((firstNote, SecondNote) => {
    if (filterType === "byLatest") {
      return new Date(SecondNote.createdAt) - new Date(firstNote.createdAt);
    } else if (filterType === "byOldest") {
      return new Date(firstNote.createdAt) - new Date(SecondNote.createdAt);
    } else if (filterType === "byName") {
      return firstNote.heading.localeCompare(SecondNote.heading)
    }
  });

  if (sortedNotes.length === 0) {
    return (
      <div className="flex min-h-0 flex-1 flex-col items-center justify-center px-6 text-center">
        <p className="font-serif text-base text-ink">No notes found</p>
        <p className="mt-1 font-sans text-xs text-muted">
          Write a note in the editor
        </p>
      </div>
    );
  }

  return (
    <div className="flex-1 min-h-0 overflow-y-auto custom-scrollbar flex flex-col gap-3">
      {sortedNotes.map(function (note, idx) {
        return (
          <NoteCard
            key={idx}
            heading={note.heading}
            tagline={note.tagline}
            createdAt={note.createdAt}
          />
        );
      })}
    </div>
  );
};
export default MiddlePaneMiddle;
