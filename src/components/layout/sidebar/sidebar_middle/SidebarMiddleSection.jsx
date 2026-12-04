import Sections from "./Sections";

const SidebarMiddleSection = (props) => {
  return (
    <div className="flex-1 min-h-0 overflow-y-auto flex flex-col gap-1.5 pr-2 custom-scrollbar">
      {props.sections.map(function (section, idx) {
        return (
          <Sections
            key={idx}
            section_name={section.section_name}
            file_count={section.file_count}
          />
        );
      })}
    </div>
  );
};

export default SidebarMiddleSection;
