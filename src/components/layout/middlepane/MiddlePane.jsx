import MiddlePaneBottom from "./middlepane_bottom/MiddlePaneBottom";
import MiddlePaneMiddle from "./middlepane_middle/MiddlePaneMiddle";
import MiddlePaneTop from "./middlepane_top/MiddlePaneTop";

const MiddlePane = (props) => {
  
  return (
    <div className="bg-surface h-screen w-1/4 border-r border-border px-10 flex flex-col justify-between py-10">
      <MiddlePaneTop />
      <MiddlePaneMiddle notes={props.notes}/>
      <MiddlePaneBottom />
    </div>
  );
};

export default MiddlePane;
