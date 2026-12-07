import EntryForm from "./EntryForm";

function AddEntryModal({ isOpen, onClose }) {
  if (isOpen === false) {
    return null;
  }

  return (
    <dialog className="modal modal-open">
      <div className="modal-box w-11/12 max-w-lg">
        <button className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2" onClick={onClose}>
          ✕
        </button>
        <h2 className="mb-6 pr-8 text-2xl font-bold">New Entry</h2>
        <EntryForm />
      </div>
    </dialog>
  );
}

export default AddEntryModal;
