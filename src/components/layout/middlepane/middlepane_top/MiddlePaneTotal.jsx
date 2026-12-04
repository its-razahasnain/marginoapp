const MiddlePaneTotal = (props) => {
  return (
    <div className="p-2 border border-border rounded-lg bg-muted shrink-0 whitespace-nowrap">
        <p className="font-sans text-white text-xs font-medium tabular-nums">{props.notesCount} Notes</p>
    </div>
  )
}

export default MiddlePaneTotal