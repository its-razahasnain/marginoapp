import MiddlePaneMiddle from "./middlepane_middle/MiddlePaneMiddle";
import MiddlePaneToolbar from "./middlepane_top/middlepane_toolbar/MiddlePaneToolbar";
import MiddlePaneFilter from "./middlepane_top/MiddlePaneFilter";
import MiddlePaneTop from "./middlepane_top/MiddlePaneTop";

const MiddlePane = (props) => {
  return (
    <div className="h-full grid grid-rows-[auto_auto_auto_1fr] min-h-0 bg-surface">
      <div className="flex min-h-12 items-center border-b border-border px-3.5 py-2">
        <MiddlePaneToolbar sortFilterValue={props.sortFilterValue} onSortFilterChange={props.onSortFilterChange}/>
      </div>
      <div className="flex items-start justify-between gap-2 px-4 pt-3.5 pb-2 border-b border-border">
        <MiddlePaneTop notesCount = {props.notesCount}/>
      </div>
      <div className="flex items-center gap-1.5 border-b border-border px-4 py-2.5">
        <MiddlePaneFilter />
      </div>
      <div className="min-h-0 flex flex-col px-3 py-2">
        <MiddlePaneMiddle notes={props.notes} sortFilterValue={props.sortFilterValue}/>
      </div>
    </div>
  );
};

export default MiddlePane;
