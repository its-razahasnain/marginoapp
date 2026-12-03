const EditorPaneHeading = (props) => {
  return (
    <div>
      <input
        type="text"
        placeholder="Heading Here.."
        value={props.heading}
        onChange={(e) => props.setHeading(e.target.value)}
        className="w-full flex-wrap border-0 outline-0 text-5xl text-black font-serif font-semibold"
      />
    </div>
  );
};

export default EditorPaneHeading;
