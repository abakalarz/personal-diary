import { useState } from "react";

function EntryForm({ onAdd, existingDates, initialDate }) {
  const [formData, setFormData] = useState({
    title: "",
    date: initialDate || "",
    imageUrl: "",
    content: "",
  });
  const [error, setError] = useState("");

  function handleChange(event) {
    setFormData((prev) => ({ ...prev, [event.target.name]: event.target.value }));
  }

  function handleDateChange(event) {
    const newDate = event.target.value;
    const year = newDate.split("-")[0];

    if (year.length > 4) {
      return;
    }

    setFormData((prev) => ({ ...prev, date: newDate }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    const imageUrl = formData.imageUrl.trim();
    setError("");

    const fields = [formData.title, formData.date, formData.imageUrl, formData.content];
    if (fields.some((field) => field.trim() === "")) {
      setError("Please fill in all fields.");
      return;
    }

    if (!(imageUrl.startsWith("http://") || imageUrl.startsWith("https://"))) {
      setError("Please enter a valid image URL starting with http:// or https://");
      return;
    }

    if (existingDates.includes(formData.date)) {
      setError("You already have an entry for this day. Come back tomorrow!");
      return;
    }

    const newEntry = {
      id: Date.now(),
      title: formData.title,
      date: formData.date,
      imageUrl: imageUrl,
      content: formData.content,
    };

    onAdd(newEntry);
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      <label className="flex flex-col gap-2">
        <span className="text-xs font-semibold uppercase tracking-widest text-base-content/60">Title</span>
        <input type="text" name="title" className="input w-full" value={formData.title} onChange={handleChange} />
      </label>

      <label className="flex flex-col gap-2">
        <span className="text-xs font-semibold uppercase tracking-widest text-base-content/60">Date</span>
        <input type="date" name="date" className="input w-full" value={formData.date} onChange={handleDateChange} />
      </label>

      <label className="flex flex-col gap-2">
        <span className="text-xs font-semibold uppercase tracking-widest text-base-content/60">Image URL</span>
        <input type="text" name="imageUrl" className="input w-full" value={formData.imageUrl} onChange={handleChange} />
      </label>

      <label className="flex flex-col gap-2">
        <span className="text-xs font-semibold uppercase tracking-widest text-base-content/60">Content</span>
        <textarea name="content" className="textarea h-32 w-full" value={formData.content} onChange={handleChange} />
      </label>

      {error !== "" && <p className="rounded-lg bg-error/10 px-3 py-2 text-sm text-error">{error}</p>}

      <button type="submit" className="btn btn-primary mt-1">
        Save entry
      </button>
    </form>
  );
}

export default EntryForm;
