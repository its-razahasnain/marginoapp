import Sidebar from "./components/layout/sidebar/Sidebar.jsx";
import MiddlePane from "./components/layout/middlepane/MiddlePane.jsx";
import EditorPane from "./components/layout/editorpane/EditorPane.jsx";
import { useEffect, useState } from "react";

const App = () => {
  const [notes, setNotes] = useState(() => {
    const prev_notes = JSON.parse(localStorage.getItem("notes"));
    return prev_notes ? prev_notes : [];
  });

  const [targetedNote, setTargetedNote] = useState("");
  const [sortFilterValue, setSortFilterValue] = useState("byLatest");

  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(notes));
  }, [notes]);

  const addNote = (newNote) => {
    setNotes((prev_notes) => [newNote, ...prev_notes]);
  };

  const query = targetedNote.trim().toLowerCase();
  const filteredNotes = query
    ? notes.filter(
        (note) =>
          note.heading?.toLowerCase().includes(query) ||
          note.tagline?.toLowerCase().includes(query) ||
          note.content?.toLowerCase().includes(query),
      )
    : notes;

  const sections = [
    { section_name: "All Notes", file_count: notes.length },
    { section_name: "Favorites", file_count: 5 },
    { section_name: "Recently Edited", file_count: 8 },
    { section_name: "Archive", file_count: 0 },
    { section_name: "Trash", file_count: 0 },
  ];

  return (
    <div className="grid h-screen grid-cols-1 md:grid-cols-[256px_420px_1fr] bg-canvas text-ink overflow-hidden">
      <aside className="hidden md:flex flex-col bg-sage border-r border-border h-full min-h-0">
        <Sidebar
          sections={sections}
          onValueChange={setTargetedNote}
          value={targetedNote}
        />
      </aside>
      <section className="bg-surface border-r border-border flex flex-col h-full min-h-0">
        <MiddlePane
          notes={filteredNotes}
          notesCount={notes.length}
          sortFilterValue={sortFilterValue}
          onSortFilterChange={setSortFilterValue}
        />
      </section>
      <main className="hidden md:flex md:flex-col bg-canvas h-full min-h-0 overflow-hidden">
        <EditorPane onAddNote={addNote} />
      </main>
    </div>
  );
};

export default App;
