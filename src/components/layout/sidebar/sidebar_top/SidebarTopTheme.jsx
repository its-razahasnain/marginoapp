import { Moon, Sun } from "lucide-react";

const SidebarTopTheme = ({theme = "light", onToggleTheme}) => {
  const isDark = theme === "dark";
  return (
    <button type="button" className="shrink-0 rounded-lg p-1.5 text-white/80">
      {isDark ? <Sun size={18}/> : <Moon size={18}/>}
    </button>
  );
};

export default SidebarTopTheme;
