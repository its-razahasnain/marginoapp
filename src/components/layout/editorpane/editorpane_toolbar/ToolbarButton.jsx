const ToolbarButton = () => {
  return (
    <div className="w-full h-1/15 flex items-center justify-end">
      <button type="submit" className="bg-muted p-2 rounded-lg px-5">
        <p className="text-lg font-sans text-white font-semibold">Publish</p>
      </button>
    </div>
  );
};

export default ToolbarButton;
