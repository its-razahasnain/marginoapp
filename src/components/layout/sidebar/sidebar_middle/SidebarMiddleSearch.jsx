import { Search } from "lucide-react";

const SidebarMiddleSearch = () => {
  return (
    <div>
      <div className="flex justify-center border-2 border-border rounded-lg gap-2 items-center py-1.5 px-3">
        <Search color="white" size={15} className="shrink-0"/>
        <input
          type="text"
          placeholder="Search Notes...."
          className="text-white border-none outline-none text-semibold min-w-0 truncate"
        />
      </div>
    </div>
  );
};

export default SidebarMiddleSearch;
