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

    const heading = noteHeading.trim()
    const tagline = noteTagline.trim()
    const content = noteContent.trim()

    if (!heading) {
      alert("Heading can't be empty!");
      return;
    } else if (!tagline) {
      alert("Tagline can't be empty!");
      return;
    } else if (!content) {
      alert("Content can't be empty!");
      return;
    }

    onAddNote({
      createdAt: new Date().toLocaleDateString("en-PK"),
      heading: noteHeading,
      tagline: noteTagline,
      content: noteContent,
    });
    setNoteHeading("");
    setNoteTagline("");
    setNoteContent("");
  };

  return (
    <form
      onSubmit={submitHandler}
      className="flex h-full min-h-0 flex-1 flex-col bg-canvas"
    >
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
