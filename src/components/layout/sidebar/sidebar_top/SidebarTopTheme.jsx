import { Moon, Sun } from "lucide-react";

const SidebarTopTheme = () => {
  return (
    <div className="flex gap-1">
      <Sun color="white" className="hidden"/>
      <Moon color="white"/>
    </div>
  );
};

export default SidebarTopTheme;
