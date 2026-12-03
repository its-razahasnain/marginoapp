const Canvas = (props) => {
  return (
    <div className="h-11/15">
        <textarea placeholder="Start your Notes from Here.. " value={props.content} onChange={(e) => {props.setContent(e.target.value)}} className="w-full h-full resize-none border-none outline-0 py-5 text-xl font-serif bg-transparent"></textarea>
    </div>
  )
}

export default Canvas