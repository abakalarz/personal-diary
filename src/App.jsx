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
  const [selectedDate, setSelectedDate] = useState("");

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
    setSelectedDate("");
  }

  function handleCloseAdd() {
    setIsAddOpen(false);
    setSelectedDate("");
  }

  function handleNewEntry(newEntry) {
    setEntries([...entries, newEntry]);
    setIsAddOpen(false);
    setSelectedDate("");
  }

  function handleDelete(entry) {
    setEntries(
      entries.filter((currentEntry) => {
        return currentEntry.id !== entry.id;
      }),
    );
    setSelectedEntry(null);
  }

  function handleSelectDate(calenderDate) {
    setSelectedDate(calenderDate);
    setIsAddOpen(true);
  }

  const existingDates = entries.map((entry) => entry.date);

  return (
    <div className="flex min-h-screen flex-col bg-base-200">
      <Header onAddClick={handleAddButton} />

      <div className="flex flex-1 flex-col lg:flex-row">
        <aside className="flex w-full shrink-0 flex-col gap-6 border-b border-base-300 p-6 lg:w-[22rem] lg:border-b-0 lg:border-r">
          <Calendar entries={entries} onSelect={handleSelectEntry} onAddForDate={handleSelectDate} />
        </aside>

        <main className="flex-1 p-6">
          <p className="mb-6 text-sm text-base-content/60">
            Your thoughts, memories and moments · {entries.length} {entries.length === 1 ? "entry" : "entries"}
          </p>
          <EntryList entries={entries} onSelect={handleSelectEntry} />
        </main>
      </div>

      <ViewEntryModal entry={selectedEntry} onClose={handleCloseButton} onDelete={handleDelete} />
      <AddEntryModal isOpen={isAddOpen} onClose={handleCloseAdd} onAdd={handleNewEntry} existingDates={existingDates} initialDate={selectedDate} />
    </div>
  );
}

export default App;
