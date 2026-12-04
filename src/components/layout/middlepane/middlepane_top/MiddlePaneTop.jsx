import MiddlePaneHeading from "./MiddlePaneHeading";
import MiddlePaneTotal from "./MiddlePaneTotal";

const MiddlePaneTop = (props) => {
  return (
    <div className="min-w-0 flex items-start justify-between shrink-0 p-2 gap-4 w-full">
      <MiddlePaneHeading />
      <MiddlePaneTotal notesCount={props.notesCount}/>
    </div>
  );
};

export default MiddlePaneTop;
