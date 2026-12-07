import EntryDetails from "./EntryDetails";

function ViewEntryModal({ entry, onClose, onDelete }) {
  // jeśli nie ma wybranego wpisu, nie pokazujemy nic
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
      <div className="modal-box w-11/12 max-w-5xl!">
        <button className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2" onClick={onClose}>
          ✕
        </button>
        <EntryDetails entry={entry} />
        <div className="modal-action">
          <button className="btn btn-error" onClick={handleDeleteClick}>
            Delete
          </button>
        </div>
      </div>
    </dialog>
  );
}

export default ViewEntryModal;
