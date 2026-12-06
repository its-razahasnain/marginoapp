import { Plus } from "lucide-react";

const ToolbarButton = () => {
  return (
    <button className="shrink-0 inline-flex items-center gap-1 whitespace-nowrap rounded-lg bg-sage px-3 py-1.5 font-sans text-xs font-medium text-white">
      <Plus size={15} />
      <span>Create Note</span>
    </button>
  );
};

export default ToolbarButton;
