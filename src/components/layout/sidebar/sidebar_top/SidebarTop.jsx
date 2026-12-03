import SidebarTopLogo from "./SidebarTopLogo";
import SidebarTopTheme from "./SidebarTopTheme";

const SidebarTop = () => {
  return (
    <div className="w-full flex items-center justify-between py-4 px-3 border-b border-border">
      <SidebarTopLogo />
      <SidebarTopTheme />
    </div>
  );
};

export default SidebarTop;
