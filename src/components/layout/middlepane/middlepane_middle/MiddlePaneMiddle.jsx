import NoteCard from "./NoteCard";

const MiddlePaneMiddle = (props) => {
  return (
    <div className="flex-1 min-h-0 overflow-y-auto custom-scrollbar flex flex-col gap-3">
      {props.notes.map(function (note) {
        return (
          <NoteCard
            heading={note.heading}
            tagline={note.tagline}
          />
        );
      })}
    </div>
  )
}

export default MiddlePaneMiddle