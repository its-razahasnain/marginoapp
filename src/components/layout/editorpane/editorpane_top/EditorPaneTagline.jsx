const EditorPaneTagline = (props) => {
  return (
    <div>
      <input
        type="text"
        placeholder="Tagline Here.."
        value={props.tagline}
        onChange={(e) => {
          props.setTagline(e.target.value);
        }}
        className="border-0 outline-0 text-2xl w-full font-serif"
      />
    </div>
  );
};

export default EditorPaneTagline;
