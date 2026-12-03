import { useState } from "react";
import Canvas from "./editorpane_middle/Canvas";
import ToolbarButton from "./editorpane_toolbar/ToolbarButton";
import EditorPaneTop from "./editorpane_top/EditorPaneTop";

const EditorPane = ({ onAddNote }) => {
  const [noteHeading, setNoteHeading] = useState("");
  const [noteTagline, setNoteTagline] = useState("");
  const [noteContent, setNoteContent] = useState("");

  const submitHandler = (e) => {
    e.preventDefault();

    if (noteHeading.trim() == "") {
      alert("Heading can't be empty!");
      return;
    } else if (noteTagline.trim() == "") {
      alert("Tagline can't be empty!");
      return;
    } else if (noteContent.trim() == "") {
      alert("Content can't be empty!");
      return;
    }

    onAddNote({
      heading: noteHeading,
      tagline: noteTagline,
      content: noteContent,
    });
    setNoteHeading("");
    setNoteTagline("");
    setNoteContent("");
  };

  return (
    <form onSubmit={submitHandler} className="w-3/5 py-10 px-15">
      <ToolbarButton />
      <EditorPaneTop
        heading={noteHeading}
        setHeading={setNoteHeading}
        tagline={noteTagline}
        setTagline={setNoteTagline}
      />
      <Canvas content={noteContent} setContent={setNoteContent} />
    </form>
  );
};

export default EditorPane;
