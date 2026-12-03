import { Search } from "lucide-react";

const SidebarMiddleSearch = () => {
  return (
    <div className="px-3 pt-5 w-full">
      <div className="flex justify-center w-full border-2 border-border py-2 rounded-full px-3 gap-2">
        <Search color="white" />
        <input
          type="text"
          placeholder="Search Notes...."
          className="text-white w-2/3 border-none outline-none text-semibold"
        />
      </div>
    </div>
  );
};

export default SidebarMiddleSearch;
