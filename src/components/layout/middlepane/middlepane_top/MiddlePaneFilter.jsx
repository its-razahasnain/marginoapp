const MiddlePaneFilter = () => {
  return (
    <div className="w-2/3 bg">
      <div className="border-2 border-border py-2 rounded-lg px-3">
        <input
          type="text"
          placeholder="Filter Notes...."
          className="border-none outline-none text-semibold"
        />
      </div>
    </div>
  );
};

export default MiddlePaneFilter;
