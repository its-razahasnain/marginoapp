import NoteCard from "./NoteCard";

const MiddlePaneMiddle = (props) => {
  return (
    <div className="h-3/4 p-5 flex flex-col items-center gap-2 flex-nowrap shrink-0 overflow-y-auto">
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