import EditorPaneHeading from "./EditorPaneHeading";
import EditorPaneTagline from "./EditorPaneTagline";

const EditorPaneTop = (props) => {
  return (
    <div className="flex w-full min-w-0 shrink-0 flex-col justify-center gap-2 border-b border-border px-8 py-4">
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