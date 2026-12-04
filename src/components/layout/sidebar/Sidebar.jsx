import SidebarMiddle from "./sidebar_middle/SidebarMiddle";
import SidebarTop from "./sidebar_top/SidebarTop";

const Sidebar = (props) => {
  return (
    <div className="px-3 py-4 h-full flex flex-col">
      <SidebarTop />
      <SidebarMiddle sections={props.sections} onValueChange = {props.onValueChange} value = {props.value}/>
    </div>
  );
};

export default Sidebar;
