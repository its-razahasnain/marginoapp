import Sections from "./Sections";

const SidebarMiddleSection = (props) => {
  return (
    <div className="w-full h-80 flex flex-col items-center justify-evenly py-5 flex-nowrap shrink-0 overflow-y-auto border-b border-border">
      {props.sections.map(function (section) {
        return (
          <Sections
            section_name={section.section_name}
            file_count={section.file_count}
          />
        );
      })}
    </div>
  );
};

export default SidebarMiddleSection;
