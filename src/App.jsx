import { useState } from "react";
import sampleEntries from "./data/sampleEntries";
import Header from "./components/Header";
import EntryList from "./components/EntryList";

const App = () => {
  const [entries] = useState(sampleEntries);

  return (
    <div className="min-h-screen bg-base-200">
      <Header />
      <main className="mx-auto max-w-6xl p-6">
        <EntryList entries={entries} />
      </main>
    </div>
  );
};

export default App;
