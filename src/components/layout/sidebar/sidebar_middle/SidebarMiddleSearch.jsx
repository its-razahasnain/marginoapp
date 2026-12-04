import { Search } from "lucide-react";

const SidebarMiddleSearch = (props) => {
  return (
    <div className="shrink-0">
      <div className="flex items-center gap-2 rounded-lg border border-white/15 bg-white/5 px-3 py-1.5">
        <Search color="white" size={15} className="shrink-0 text-white/50" />
        <input
          type="text"
          placeholder="Search Notes...."
          value={props.value}
          onChange={(e) => props.onValueChange(e.target.value)}
          className="w-full min-w-0 flex-1 bg-transparent font-sans text-xs text-white placeholder:text-white/40 focus:outline-none"
        />
        <kbd className="shrink-0 font-sans text-[10px] text-white/50">⌘K</kbd>
      </div>
    </div>
  );
};

export default SidebarMiddleSearch;
