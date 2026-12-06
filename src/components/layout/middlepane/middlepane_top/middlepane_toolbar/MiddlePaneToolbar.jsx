import ToolbarFilter from "./ToolbarFilter";
import ToolbarButton from "./ToolbarButton";
import ToolbarViewButton from "./ToolbarViewButton";

const MiddlePaneToolbar = (props) => {
  return (
    <div className="flex w-full min-w-0 items-center justify-between gap-2 px-4 py-2.5 shrink-0">
      <ToolbarViewButton />
      <div className="flex min-w-0 items-center gap-4">
        <ToolbarFilter sortFilterValue={props.sortFilterValue} onSortFilterChange={props.onSortFilterChange}/>
        <ToolbarButton />
      </div>
    </div>
  );
};

export default MiddlePaneToolbar;
