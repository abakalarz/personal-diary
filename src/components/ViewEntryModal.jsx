import EntryDetails from "./EntryDetails";

function ViewEntryModal({ entry, onClose, onDelete }) {
  if (entry === null) {
    return null;
  }

  function handleDeleteClick() {
    const confirmed = window.confirm("Are you sure you want to delete this entry?");

    if (confirmed) {
      onDelete(entry);
    }
  }

  return (
    <dialog className="modal modal-open">
      <div className="modal-box w-11/12 max-w-5xl rounded-box border border-base-300 bg-base-100 p-6 md:p-8">
        <button className="btn btn-sm btn-circle btn-ghost absolute right-3 top-3" onClick={onClose}>
          ✕
        </button>
        <EntryDetails entry={entry} />
        <div className="modal-action mt-6 border-t border-base-300 pt-4">
          <button className="btn btn-outline btn-error btn-sm" onClick={handleDeleteClick}>
            Delete entry
          </button>
        </div>
      </div>
    </dialog>
  );
}

export default ViewEntryModal;
