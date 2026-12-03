import { Notebook } from "lucide-react";

const Sections = (elem) => {
  return (
    <div className="border-2 py-2 px-5 w-[90%] rounded-lg flex items-center justify-between text-white mb-2">
      <div className="flex gap-3">
        <Notebook />
        <h4>{elem.section_name}</h4>
      </div>
      <p>{elem.file_count}</p>
    </div>
  );
};

export default Sections;
