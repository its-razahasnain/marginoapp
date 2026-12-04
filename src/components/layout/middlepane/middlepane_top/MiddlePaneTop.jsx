import MiddlePaneHeading from "./MiddlePaneHeading";
import MiddlePaneTotal from "./MiddlePaneTotal";

const MiddlePaneTop = () => {
  return (
    <div className="min-w-0 flex items-start justify-between shrink-0 p-2 gap-4 w-full">
      <MiddlePaneHeading />
      <MiddlePaneTotal />
    </div>
  );
};

export default MiddlePaneTop;
