const Canvas = (props) => {
  return (
    <div className="flex flex-1 min-h-0 w-full flex-col">
      <textarea
        placeholder="Start writing your note..."
        value={props.content}
        onChange={(e) => {
          props.setContent(e.target.value);
        }}
        className="custom-scrollbar w-full h-full flex-1 resize-none border-none outline-0 px-8 py-6 text-lg leading-relaxed text-ink font-serif bg-transparent placeholder:text-muted/40 outline-none"
      ></textarea>
    </div>
  );
};

export default Canvas;
