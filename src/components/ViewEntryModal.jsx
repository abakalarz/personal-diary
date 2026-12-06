import EntryDetails from "./EntryDetails";

function ViewEntryModal({ entry, onClose }) {
  // jeśli nie ma wybranego wpisu, nie pokazujemy nic
  if (entry === null) {
    return null;
  }

  return (
    <dialog className="modal modal-open">
      <div className="modal-box w-11/12 max-w-5xl!">
        <button className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2" onClick={onClose}>
          ✕
        </button>
        <EntryDetails entry={entry} />
      </div>
    </dialog>
  );
}

export default ViewEntryModal;
