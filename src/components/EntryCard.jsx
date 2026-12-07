import { formatDate } from "../utils/dates";

function EntryCard({ entry, onClick }) {
  return (
    <div className="card cursor-pointer bg-base-100 shadow" onClick={onClick}>
      <figure>
        <img src={entry.imageUrl} alt={entry.title} className="aspect-video w-full object-cover " />
      </figure>
      <div className="card-body">
        <p className="text-sm">{formatDate(entry.date)}</p>
        <h2 className="card-title">{entry.title}</h2>
      </div>
    </div>
  );
}

export default EntryCard;
