import MarginoLogo from "../../../MarginoLogo";

const NoteCard = (props) => {
  return (
    <div className="w-full flex items-center h-1/5 p-4 gap-5 rounded-lg border border-border bg-card">
      <div className=" w-1/4 h-full rounded-lg">
        <MarginoLogo className="h-full w-full object-cover"/>
      </div>

      <div className="w-3/4 h-full flex flex-col gap-1">
        <h3 className="font-sans font-semibold">{props.heading}</h3>
        <p className="text-xs font-sans">{props.tagline}</p>
      </div>
    </div>
  );
};

export default NoteCard;
