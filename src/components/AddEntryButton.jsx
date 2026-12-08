function AddEntryButton({ onClick }) {
  return (
    <button className="btn btn-primary rounded-lg px-6 shadow-md shadow-primary/30" onClick={onClick}>
      + Add Entry
    </button>
  );
}

export default AddEntryButton;
