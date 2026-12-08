import EntryCard from "./EntryCard";

function EntryList({ entries, onSelect }) {
  if (entries.length === 0) {
    return (
      <div className="flex flex-col items-center rounded-box border border-dashed border-base-300 px-6 py-16 text-center">
        <svg
          viewBox="0 0 48 48"
          className="h-12 w-12 text-primary/60"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M24 42V20" />
          <path d="M24 28C16 28 11 22 11 14c8 0 13 6 13 14z" />
          <path d="M24 22c0-7 4-12 12-13 0 8-5 13-12 13z" />
        </svg>
        <p className="mt-4 font-display text-2xl font-semibold">No entries yet</p>
        <p className="mt-1 text-sm text-base-content/60">Click "Add Entry" to write your first memory.</p>
      </div>
    );
  }

  const sortedEntries = [...entries].sort((a, b) => {
    return b.date.localeCompare(a.date);
  });

  return (
    <div className="grid gap-8 sm:grid-cols-2 xl:grid-cols-3">
      {sortedEntries.map((entry) => {
        return <EntryCard key={entry.id} entry={entry} onClick={() => onSelect(entry)} />;
      })}
    </div>
  );
}

export default EntryList;
