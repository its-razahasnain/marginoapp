import Sidebar from "./components/layout/sidebar/Sidebar.jsx";
import MiddlePane from "./components/layout/middlepane/MiddlePane.jsx";
import EditorPane from "./components/layout/editorpane/EditorPane.jsx";
import { useEffect, useState } from "react";

const App = () => {
  const [notes, setNotes] = useState(() => {
    const prev_notes = JSON.parse(localStorage.getItem("notes"));
    return prev_notes ? prev_notes : [];
  });

  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(notes));
  }, [notes]);

  const addNote = (newNote) => {
    setNotes((prev_notes) => [...prev_notes, newNote]);
  };

  const sections = [
    { section_name: "All Notes", file_count: 24 },
    { section_name: "Favorites", file_count: 5 },
    { section_name: "Recently Edited", file_count: 8 },
    { section_name: "Archive", file_count: 0 },
    { section_name: "Traah", file_count: 0 },
  ];

  return (
    <div className="bg-canvas h-screen w-full flex">
      <Sidebar sections={sections} />
      <MiddlePane notes={notes} />
      <EditorPane onAddNote={addNote} />
    </div>
  );
};

export default App;
