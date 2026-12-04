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
    <form onSubmit={submitHandler} className="flex h-full min-h-0 flex-1 flex-col bg-canvas">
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
