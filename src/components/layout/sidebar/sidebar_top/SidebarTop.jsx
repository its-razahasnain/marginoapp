import SidebarTopLogo from "./SidebarTopLogo";
import SidebarTopTheme from "./SidebarTopTheme";

const SidebarTop = () => {
  return (
    <div className="flex items-center justify-between py-1.5 border-b border-border shrink-0">
      <SidebarTopLogo />
      <SidebarTopTheme />
    </div>
  );
};

export default SidebarTop;
