function AddEntryButton({ onClick }) {
  return (
    <button className="btn btn-primary rounded-full px-6 shadow-sm" onClick={onClick}>
      + Add Entry
    </button>
  );
}

export default AddEntryButton;
