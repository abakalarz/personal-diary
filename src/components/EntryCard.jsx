import { formatDate } from "../utils/dates";

function EntryCard({ entry, onClick }) {
  function handleImageError(event) {
    event.target.onerror = null;
    event.target.src = "/placeholder.svg";
  }

  return (
    <article
      className="group flex cursor-pointer flex-col rounded-box border border-base-300 bg-base-100 p-3 shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-lg"
      onClick={onClick}
    >
      <div className="relative">
        <img src={entry.imageUrl} alt={entry.title} onError={handleImageError} className="aspect-video w-full rounded-lg object-cover" />
        <span className="absolute -bottom-3 left-3 rounded-md border border-base-300 bg-base-100 px-2.5 py-1 text-xs font-semibold uppercase tracking-wider text-base-content/70">
          {formatDate(entry.date)}
        </span>
      </div>

      <div className="flex flex-1 flex-col px-1 pt-7">
        <h3 className="font-display text-2xl font-semibold leading-tight">{entry.title}</h3>
        <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-base-content/70">{entry.content}</p>
        <span className="mt-auto self-end pt-3 text-xl text-primary transition duration-200 group-hover:translate-x-1" aria-hidden="true">
          →
        </span>
      </div>
    </article>
  );
}

export default EntryCard;
