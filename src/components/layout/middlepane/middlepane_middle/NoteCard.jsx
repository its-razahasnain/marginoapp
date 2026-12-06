import MarginoLogo from "../../../MarginoLogo";

const NoteCard = (props) => {

  const formatDateLabel = (createdAt) => {
    if (!createdAt) return "No Date";

    const datePart = new Date(createdAt).toLocaleDateString("en-PK");
    console.log(datePart)
    const todayStr = new Date().toLocaleDateString("en-PK")

    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1)
    const yesterdayStr = yesterday.toLocaleDateString("en-PK")

    if (datePart === todayStr) return "Today";
    if (datePart === yesterdayStr) return "Yesterday"
    return datePart;

  }
const dateLabel = formatDateLabel(props.createdAt)
  return (
    <article className="group w-full flex items-start p-3.5 gap-4 rounded-xl border border-border shrink-0">
      <div className=" w-20 h-20 rounded-lg shrink-0 overflow-hidden bg-surface border border-border flex items-start justify-center">
        <MarginoLogo className="h-full w-full object-cover" />
      </div>

      <div className="h-full flex flex-col min-w-0 flex-1 justify-between min-h-20">
        <h3 className="font-serif font-medium text-[16px] leading-snug text-ink truncate">
          {props.heading}
        </h3>
        <p className="mt-1 text-xs leading-relaxed text-muted font-sans line-clamp-2 wrap-break-word ">
          {props.tagline}
        </p>
        <div className="mt-2 min-w-0 shrink-0 flex justify-between gap-2">
          <span className="bg-sage flex items-center px-2.5 py-0.5 border border-border rounded-full text-xs text-white font-normal font-sans truncate">
            Productivity
          </span>
          <span className="shrink-0 font-sans text-[11px] tabular-nums text-muted">
            {dateLabel}
          </span>
        </div>
      </div>
    </article>
  );
};

export default NoteCard;
