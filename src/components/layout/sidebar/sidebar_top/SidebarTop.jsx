import SidebarTopLogo from "./SidebarTopLogo";
import SidebarTopTheme from "./SidebarTopTheme";

const SidebarTop = () => {
  return (
    <div className="flex w-full min-w-0 items-center justify-between gap-2 py-1.5 border-b border-border shrink-0">
      <SidebarTopLogo />
      <SidebarTopTheme />
    </div>
  );
};

export default SidebarTop;
