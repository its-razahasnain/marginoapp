import SidebarMiddleSearch from "./SidebarMiddleSearch";
import SidebarMiddleSection from "./SidebarMiddleSection";

const SidebarMiddle = (props) => {
  return (
    <div>
      <SidebarMiddleSearch />
      <SidebarMiddleSection sections={props.sections} />
    </div>
  );
};

export default SidebarMiddle;
