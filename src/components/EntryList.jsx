import EntryCard from "./EntryCard";

const EntryList = ({ entries, onSelect }) => {
  // Rozpakowanie w nowe nawiasy robi kopię tablicy, więc sortowanie nie zmienia stanu.
  const sortedEntries = [...entries].sort((a, b) => b.date.localeCompare(a.date));

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
      {sortedEntries.map((entry) => (
        <EntryCard key={entry.id} entry={entry} onClick={() => onSelect(entry)} />
      ))}
    </div>
  );
};

export default EntryList;
