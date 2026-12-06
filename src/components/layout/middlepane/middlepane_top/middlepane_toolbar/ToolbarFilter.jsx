const ToolbarFilter = (props) => {

  return (
    <select
      value={props.sortFilterValue}
      onChange={(e) => {
        props.onSortFilterChange(e.target.value);
      }}
      className="min-w-0 cursor-pointer rounded-lg border border-border bg-canvas px-2.5 py-1.5 font-sans text-sans text-xs text-ink outline-none"
    >
      <option value="byLatest">Sort by: Latest</option>
      <option value="byOldest">Sort by: Oldest</option>
      <option value="byName">Sort by: Name</option>
    </select>
  );
};

export default ToolbarFilter;
