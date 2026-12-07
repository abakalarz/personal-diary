import { useState } from "react";

function EntryForm({ onAdd, existingDates }) {
  const [title, setTitle] = useState("");
  const [date, setDate] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [content, setContent] = useState("");
  const [error, setError] = useState("");

  function handleTitleChange(event) {
    setTitle(event.target.value);
  }

  function handleDateChange(event) {
    const newDate = event.target.value;
    const year = newDate.split("-")[0];
    if (year.length > 4) {
      return;
    }
    setDate(newDate);
  }

  function handleImageUrlChange(event) {
    setImageUrl(event.target.value);
  }

  function handleContentChange(event) {
    setContent(event.target.value);
  }

  function handleSubmit(event) {
    event.preventDefault();
    setError("");
    const fields = [title, date, imageUrl, content];

    if (fields.some((field) => field.trim() === "")) {
      setError("Please fill in all fields.");
      return;
    }

    if (existingDates.includes(date)) {
      setError("You already have an entry for this day. Come back tomorrow!");
      return;
    }

    const newEntry = {
      id: Date.now(),
      title: title,
      date: date,
      imageUrl: imageUrl,
      content: content,
    };
    onAdd(newEntry);
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <label className="flex flex-col gap-1">
        <span className="text-sm font-semibold">Title</span>
        <input type="text" className="input w-full" value={title} onChange={handleTitleChange} />
      </label>

      <label className="flex flex-col gap-1">
        <span className="text-sm font-semibold">Date</span>
        <input type="date" className="input w-full" value={date} onChange={handleDateChange} />
      </label>

      <label className="flex flex-col gap-1">
        <span className="text-sm font-semibold">Image URL</span>
        <input type="text" className="input w-full" value={imageUrl} onChange={handleImageUrlChange} />
      </label>

      <label className="flex flex-col gap-1">
        <span className="text-sm font-semibold">Content</span>
        <textarea className="textarea h-32 w-full" value={content} onChange={handleContentChange} />
      </label>
      {error !== "" && <p className="text-error">{error}</p>}
      <button type="submit" className="btn btn-primary">
        Save entry
      </button>
    </form>
  );
}

export default EntryForm;
