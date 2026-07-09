import { useEffect, useState } from "react";
import {
  createNote,
  deleteNote,
  listCategories,
  listNotes,
  listTags,
  updateNote,
} from "../api/notesApi";
import NoteCard from "../components/NoteCard.jsx";
import NoteForm from "../components/NoteForm.jsx";
import TagFilter from "../components/TagFilter.jsx";

export default function NotesPage() {
  const [notes, setNotes] = useState([]);
  const [tags, setTags] = useState([]);
  const [categories, setCategories] = useState([]);
  const [activeTag, setActiveTag] = useState(null);
  const [activeCategory, setActiveCategory] = useState(null);
  const [search, setSearch] = useState("");
  const [editingNote, setEditingNote] = useState(null);
  const [error, setError] = useState(null);

  async function refresh() {
    try {
      const [notesData, tagsData, categoriesData] = await Promise.all([
        listNotes({ tag: activeTag, category: activeCategory, search }),
        listTags(),
        listCategories(),
      ]);
      setNotes(notesData);
      setTags(tagsData);
      setCategories(categoriesData);
    } catch (err) {
      setError(err.message);
    }
  }

  useEffect(() => {
    // Data fetching in response to changed filters, not derived state from props.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    refresh();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeTag, activeCategory, search]);

  async function handleCreateOrUpdate(noteData) {
    try {
      if (editingNote) {
        await updateNote(editingNote.id, noteData);
        setEditingNote(null);
      } else {
        await createNote(noteData);
      }
      await refresh();
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleDelete(id) {
    try {
      await deleteNote(id);
      await refresh();
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="notes-page">
      <h1>Notes</h1>
      {error && <p className="error">{error}</p>}

      <NoteForm
        key={editingNote?.id ?? "new"}
        initialNote={editingNote}
        onSubmit={handleCreateOrUpdate}
        onCancel={() => setEditingNote(null)}
      />

      <input
        className="search"
        placeholder="Search notes..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <TagFilter
        tags={tags}
        categories={categories}
        activeTag={activeTag}
        activeCategory={activeCategory}
        onChange={({ tag, category }) => {
          setActiveTag(tag);
          setActiveCategory(category);
        }}
      />

      <div className="note-grid">
        {notes.map((note) => (
          <NoteCard
            key={note.id}
            note={note}
            onEdit={setEditingNote}
            onDelete={handleDelete}
          />
        ))}
        {notes.length === 0 && <p>No notes yet.</p>}
      </div>
    </div>
  );
}
