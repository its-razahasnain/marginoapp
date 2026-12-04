import SidebarMiddleSearch from "./SidebarMiddleSearch";
import SidebarMiddleSection from "./SidebarMiddleSection";

const SidebarMiddle = (props) => {
  return (
    <div className="flex-1 min-h-0 flex flex-col gap-4 pt-4 pb-2">
      <SidebarMiddleSearch onValueChange={props.onValueChange} value={props.value} />
      <SidebarMiddleSection sections={props.sections} />
    </div>
  );
};

export default SidebarMiddle;
