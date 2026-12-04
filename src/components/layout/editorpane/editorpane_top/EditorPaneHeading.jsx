const EditorPaneHeading = (props) => {
  return (
    <div className="w-full min-w-0">
      <input
        type="text"
        placeholder="Untitled note.."
        value={props.heading}
        onChange={(e) => props.setHeading(e.target.value)}
        className="w-full min-w-0 bg-transparent font-serif text-3xl md:text-4xl font-semibold leading-tight tracking-tight text-ink placeholder:text-muted/40 border-0 outline-none"
      />
    </div>
  );
};

export default EditorPaneHeading;
