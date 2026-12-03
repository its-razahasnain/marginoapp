import SidebarMiddle from "./sidebar_middle/SidebarMiddle";
import SidebarTop from "./sidebar_top/SidebarTop";

const Sidebar = (props) => {
  return (
    <div className="bg-sage w-1/5 h-screen border-r-border">
      <SidebarTop />
      <SidebarMiddle sections={props.sections} />
    </div>
  );
};

export default Sidebar;
