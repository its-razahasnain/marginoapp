import { Notebook } from "lucide-react";

const Sections = (elem) => {
  return (
    <div className="border-2 rounded-lg flex items-center justify-between text-white w-full px-3 py-1.5">
      <div className="flex gap-2 w-[80%]">
        <Notebook className="shrink-0"/>
        <h4 className="min-w-0 truncate">{elem.section_name}</h4>
      </div>
      <p className="shrink-0 w-[15%] text-center">{elem.file_count}</p>
    </div>
  );
};

export default Sections;
