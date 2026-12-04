const MiddlePaneFilter = () => {
  return (
    <div className="flex w-full gap-2 min-w-0 items-center px-4 pb-3 pt-1 shrink-0">
      <div className="flex min-w-0 flex-1 items-center rounded-lg border border-border bg-canvas px-2.5 py-1.5">
        <input
          type="text"
          placeholder="Filter Notes...."
          className="w-full min-w-0 bg-transparent font-sans text-xs text-ink placeholder:text-muted focus:outline-none"
        />
      </div>
      <div className="flex shrink-0 items-center gap-1.5">
        <select
          name=""
          id=""
          className="cursor-pointer rounded-lg border border-border bg-canvas px-2 py-1.5 font-sans text-xs text-ink outline-none"
        >
          <option value="">All</option>
        </select>
        <select
          name=""
          id=""
          className="cursor-pointer rounded-lg border border-border bg-canvas px-2 py-1.5 font-sans text-xs text-ink outline-none"
        >
          <option value="">Tags</option>
        </select>
        <select
          name=""
          id=""
          className="cursor-pointer rounded-lg border border-border bg-canvas px-2 py-1.5 font-sans text-xs text-ink outline-none"
        >
          <option value="">Date</option>
        </select>
      </div>
    </div>
  );
};

export default MiddlePaneFilter;
