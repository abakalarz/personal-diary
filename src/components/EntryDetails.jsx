import { formatDate } from "../utils/dates";

function EntryDetails({ entry }) {
  function handleImageError(event) {
    event.target.onerror = null;
    event.target.src = "/placeholder.svg";
  }

  return (
    <div className="flex flex-col gap-6 md:h-[60vh] md:flex-row">
      <img
        src={entry.imageUrl}
        alt={entry.title}
        onError={handleImageError}
        className="aspect-[3/2] w-full rounded-lg border border-base-300 object-cover md:aspect-auto md:h-full md:w-1/2"
      />
      <div className="flex min-h-0 flex-col md:w-1/2">
        <p className="text-xs font-semibold uppercase tracking-widest text-primary">{formatDate(entry.date)}</p>
        <h2 className="mt-2 pr-8 font-display text-4xl font-semibold leading-tight">{entry.title}</h2>
        <div className="mt-4 overflow-y-auto whitespace-pre-line pr-2 leading-relaxed text-base-content/80">{entry.content}</div>
      </div>
    </div>
  );
}

export default EntryDetails;
