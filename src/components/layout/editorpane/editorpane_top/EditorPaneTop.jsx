import EditorPaneHeading from "./EditorPaneHeading";
import EditorPaneTagline from "./EditorPaneTagline";

const EditorPaneTop = (props) => {
  return (
    <div className="flex flex-col justify-center h-3/15 border-b border-border gap-3">
      <EditorPaneHeading
        heading={props.heading}
        setHeading={props.setHeading}
      />
      <EditorPaneTagline
        tagline={props.tagline}
        setTagline={props.setTagline}
      />
    </div>
  );
};

export default EditorPaneTop;