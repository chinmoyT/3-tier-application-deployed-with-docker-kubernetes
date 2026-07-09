import { useState } from "react";

const emptyNote = { title: "", content: "", tags: "", category: "" };

function toFormState(note) {
  if (!note) return emptyNote;
  return {
    title: note.title,
    content: note.content,
    tags: note.tags.join(", "),
    category: note.category || "",
  };
}

export default function NoteForm({ initialNote, onSubmit, onCancel }) {
  const [form, setForm] = useState(() => toFormState(initialNote));

  function handleSubmit(e) {
    e.preventDefault();
    onSubmit({
      title: form.title.trim(),
      content: form.content.trim(),
      tags: form.tags
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
      category: form.category.trim() || null,
    });
  }

  return (
    <form className="note-form" onSubmit={handleSubmit}>
      <input
        placeholder="Title"
        value={form.title}
        onChange={(e) => setForm({ ...form, title: e.target.value })}
        required
      />
      <textarea
        placeholder="Write your note..."
        value={form.content}
        onChange={(e) => setForm({ ...form, content: e.target.value })}
        rows={4}
      />
      <input
        placeholder="Category (optional)"
        value={form.category}
        onChange={(e) => setForm({ ...form, category: e.target.value })}
      />
      <input
        placeholder="Tags, comma separated"
        value={form.tags}
        onChange={(e) => setForm({ ...form, tags: e.target.value })}
      />
      <div className="note-form-actions">
        <button type="submit">{initialNote ? "Save" : "Add note"}</button>
        {initialNote && (
          <button type="button" onClick={onCancel}>
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}
