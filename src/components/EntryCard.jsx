import { formatDate } from "../utils/dates";

function EntryCard({ entry }) {
  return (
    <div className="card bg-base-100 shadow">
      <figure>
        <img src={entry.imageUrl} alt={entry.title} className="h-48 w-full object-cover" />
      </figure>
      <div className="card-body">
        <p className="text-sm">{formatDate(entry.date)}</p>
        <h2 className="card-title">{entry.title}</h2>
      </div>
    </div>
  );
}

export default EntryCard;
