import { useState } from "react";

function EntryForm() {
  const [title, setTitle] = useState("");
  const [date, setDate] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [content, setContent] = useState("");

  function handleTitleChange(event) {
    setTitle(event.target.value);
  }

  function handleDateChange(event) {
    setDate(event.target.value);
  }

  function handleImageUrlChange(event) {
    setImageUrl(event.target.value);
  }

  function handleContentChange(event) {
    setContent(event.target.value);
  }

  function handleSubmit(event) {
    event.preventDefault();

    console.log({ title, date, imageUrl, content });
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

      <button type="submit" className="btn btn-primary">
        Save entry
      </button>
    </form>
  );
}

export default EntryForm;
