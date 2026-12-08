import { useState, useEffect } from "react";
import { loadEntries, saveEntries } from "./utils/storage";
import Header from "./components/Header";
import EntryList from "./components/EntryList";
import ViewEntryModal from "./components/ViewEntryModal";
import AddEntryModal from "./components/AddEntryModal";
import Calendar from "./components/Calendar";

function App() {
  const [entries, setEntries] = useState(loadEntries);
  const [selectedEntry, setSelectedEntry] = useState(null);
  const [isAddOpen, setIsAddOpen] = useState(false);

  useEffect(() => {
    saveEntries(entries);
  }, [entries]);

  function handleSelectEntry(entry) {
    setSelectedEntry(entry);
  }

  function handleCloseButton() {
    setSelectedEntry(null);
  }

  function handleAddButton() {
    setIsAddOpen(true);
  }

  function handleCloseAdd() {
    setIsAddOpen(false);
  }

  function handleNewEntry(newEntry) {
    setEntries([...entries, newEntry]);
    setIsAddOpen(false);
  }

  function handleDelete(entry) {
    setEntries(
      entries.filter((currentEntry) => {
        return currentEntry.id !== entry.id;
      }),
    );
    setSelectedEntry(null);
  }

  const existingDates = entries.map((entry) => entry.date);

  return (
    <div className="min-h-screen bg-base-200">
      <Header onAddClick={handleAddButton} />
      <div className="flex flex-col gap-6 p-6 lg:flex-row">
        <aside className="w-full shrink-0 lg:w-72">
          <Calendar entries={entries} onSelect={handleSelectEntry} />
        </aside>
        <main className="flex-1">
          <EntryList entries={entries} onSelect={handleSelectEntry} />
        </main>
      </div>
      <ViewEntryModal entry={selectedEntry} onClose={handleCloseButton} onDelete={handleDelete} />
      <AddEntryModal isOpen={isAddOpen} onClose={handleCloseAdd} onAdd={handleNewEntry} existingDates={existingDates} />
    </div>
  );
}

export default App;
