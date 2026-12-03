import MiddlePaneFilter from "./MiddlePaneFilter";
import MiddlePaneHeading from "./MiddlePaneHeading";
import MiddlePaneTotal from "./MiddlePaneTotal";

const MiddlePaneTop = () => {
  return (
    <div className="flex flex-col items-center justify-center h-1/4 gap-4 border-b border-border">
      <MiddlePaneHeading />
      <div className="flex w-full items-center justify-between">
        <MiddlePaneFilter />
        <MiddlePaneTotal />
      </div>
    </div>
  );
};

export default MiddlePaneTop;
