import { useState } from "react";
import sampleEntries from "./data/sampleEntries";
import Header from "./components/Header";
import EntryList from "./components/EntryList";
import ViewEntryModal from "./components/ViewEntryModal";

const App = () => {
  const [entries] = useState(sampleEntries);
  const [selectedEntry, setSelectedEntry] = useState(null);

  function handleSelectEntry(entry) {
    setSelectedEntry(entry);
  }

  function handleCloseButton() {
    setSelectedEntry(null);
  }

  return (
    <div className="min-h-screen bg-base-200">
      <Header />
      <main className="mx-auto max-w-6xl p-6">
        <EntryList entries={entries} onSelect={handleSelectEntry} />
      </main>
      <ViewEntryModal entry={selectedEntry} onClose={handleCloseButton} />
    </div>
  );
};

export default App;
