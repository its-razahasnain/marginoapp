import SidebarMiddleSearch from "./SidebarMiddleSearch";
import SidebarMiddleSection from "./SidebarMiddleSection";

const SidebarMiddle = (props) => {
  return (
    <div className="flex-1 min-h-0 flex flex-col gap-6 py-5">
      <SidebarMiddleSearch />
      <SidebarMiddleSection sections={props.sections} />
    </div>
  );
};

export default SidebarMiddle;
