import EntryForm from "./EntryForm";

function AddEntryModal({ isOpen, onClose, onAdd, existingDates, initialDate }) {
  if (isOpen === false) {
    return null;
  }

  return (
    <dialog className="modal modal-open">
      <div className="modal-box w-11/12 max-w-lg rounded-box border border-base-300 bg-base-100 p-6 md:p-8">
        <button className="btn btn-sm btn-circle btn-ghost absolute right-3 top-3" onClick={onClose}>
          ✕
        </button>
        <h2 className="font-display text-3xl font-semibold">New Entry</h2>
        <p className="mb-6 mt-1 text-sm text-base-content/60">Write down a thought, a memory or a moment.</p>
        <EntryForm onAdd={onAdd} existingDates={existingDates} initialDate={initialDate} />
      </div>
    </dialog>
  );
}

export default AddEntryModal;
