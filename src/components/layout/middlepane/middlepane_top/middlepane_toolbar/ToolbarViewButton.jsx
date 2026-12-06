import { Grid2X2, List } from "lucide-react";

const ToolbarViewButton = () => {
  return (
    <div className="flex shrink-0 items-center gap-1 rounded-lg border border-border bg-canvas p-1">
      <button className="rounded-md p-1">
        <Grid2X2 size={15} />
      </button>
      <button className="rounded-md p-1">
        <List size={15} />
      </button>
    </div>
  );
};

export default ToolbarViewButton;
