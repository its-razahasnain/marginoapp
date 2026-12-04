const EditorPaneTagline = (props) => {
  return (
    <div className="w-full min-w-0">
      <input
        type="text"
        placeholder="Add a brief tagline or summary..."
        value={props.tagline}
        onChange={(e) => {
          props.setTagline(e.target.value);
        }}
        className="w-full min-w-0 bg-transparent font-sans text-base font-normal text-muted placeholder:text-muted/45 border-0 outline-none"
      />
    </div>
  );
};

export default EditorPaneTagline;
