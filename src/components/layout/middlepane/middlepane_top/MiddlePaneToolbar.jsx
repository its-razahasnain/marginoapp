import { Grid2X2, List, Plus } from "lucide-react";

const MiddlePaneToolbar = () => {
  return (
    <div className="flex w-full min-w-0 items-center justify-between gap-2 border-b border-border px-4 py-2.5 shrink-0">
      <div className="flex shrink-0 items-center gap-1 rounded-lg border border-border bg-canvas p-1">
        <button className="rounded-md p-1"><Grid2X2 size={15}/></button>
        <button className="rounded-md p-1"><List size={15}/></button>
      </div>
      <div className="flex min-w-0 items-center gap-4">
        <select className="min-w-0 cursor-pointer rounded-lg border border-border bg-canvas px-2.5 py-1.5 font-sans text-sans text-xs text-ink outline-none">
          <option value="bylatest">Sort by: Latest</option>
          <option value="bylatest">Sort by: Oldest</option>
          <option value="bylatest">Sort by: Name</option>
        </select>
        <button className="shrink-0 inline-flex items-center gap-1 whitespace-nowrap rounded-lg bg-sage px-3 py-1.5 font-sans text-xs font-medium text-white">
          <Plus size={15}/>
          <span>Create Note</span>
        </button>
      </div>
    </div>
  );
};

export default MiddlePaneToolbar;
