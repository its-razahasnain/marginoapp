import MarginoLogo from "../../../MarginoLogo";

const NoteCard = (props) => {
  return (
    <article className="group w-full flex items-start p-3.5 gap-4 rounded-xl border border-border shrink-0">

      <div className=" w-20 h-20 rounded-lg shrink-0 overflow-hidden bg-surface border border-border flex items-start justify-center">
        <MarginoLogo className="h-full w-full object-cover"/>
      </div>

      <div className="h-full flex flex-col min-w-0 flex-1 justify-between min-h-20">
        <h3 className="font-serif font-medium text-[16px] leading-snug text-ink truncate">{props.heading}</h3>
        <p className="mt-1 text-xs leading-relaxed text-muted font-sans line-clamp-2 wrap-break-word ">{props.tagline}</p>
      </div>
      

    </article>
  );
};

export default NoteCard;
