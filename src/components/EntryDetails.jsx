import { formatDate } from "../utils/dates";

function EntryDetails({ entry }) {
  return (
    <div className="flex flex-col gap-6 md:h-[60vh] md:flex-row">
      <img src={entry.imageUrl} alt={entry.title} className="aspect-[3/2] w-full rounded-lg object-cover md:aspect-auto md:h-full md:w-1/2" />
      <div className="flex flex-col py-4 md:w-1/2">
        <p className="text-sm">{formatDate(entry.date)}</p>
        <h2 className="mt-1 text-2xl font-bold">{entry.title}</h2>
        <p className="mt-4 overflow-y-auto pr-2">{entry.content}</p>
      </div>
    </div>
  );
}

export default EntryDetails;
