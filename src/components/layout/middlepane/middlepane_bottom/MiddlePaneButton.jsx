import { Plus } from "lucide-react";

const MiddlePaneButton = () => {
  return (
    <button className="bg-sage flex py-3 px-2 text-white w-full rounded-lg items-center justify-center gap-2">
      <Plus />
      <p className="font-semibold">Create New Note</p>
    </button>
  );
};

export default MiddlePaneButton;
