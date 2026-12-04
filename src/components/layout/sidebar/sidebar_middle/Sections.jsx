import { Notebook } from "lucide-react";

const Sections = (elem) => {
  return (
    <button type="button" className="group flex w-full min-w-0 items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-left font-sans text-sm cursor-pointer text-white">
      <div className="flex min-w-0 flex-1 items-center gap-2.5">
        <div className="flex gap-2 w-[80%]">
          <Notebook size={16} className="shrink-0"/>
          <span className="min-w-0 flex-1 truncate">{elem.section_name}</span>
        </div>
        <span className="shrink-0 rounded-md px-1.5 py-0.5 text-xs tabular-nums">{elem.file_count}</span>
      </div>
    </button>
    );
};

export default Sections;
