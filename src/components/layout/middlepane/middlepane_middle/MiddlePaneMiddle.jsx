import NoteCard from "./NoteCard";

const MiddlePaneMiddle = (props) => {
  return (
    <div className="flex-1 min-h-0 overflow-y-auto custom-scrollbar flex flex-col gap-3">
      {props.notes.map(function (note, idx) {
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
