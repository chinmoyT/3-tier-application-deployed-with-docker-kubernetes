export default function NoteCard({ note, onEdit, onDelete }) {
  return (
    <div className="note-card">
      <div className="note-card-header">
        <h3>{note.title}</h3>
        {note.category && <span className="badge">{note.category}</span>}
      </div>
      <p className="note-content">{note.content}</p>
      {note.tags.length > 0 && (
        <div className="tag-list">
          {note.tags.map((tag) => (
            <span key={tag} className="tag">
              {tag}
            </span>
          ))}
        </div>
      )}
      <div className="note-card-actions">
        <button onClick={() => onEdit(note)}>Edit</button>
        <button onClick={() => onDelete(note.id)} className="danger">
          Delete
        </button>
      </div>
    </div>
  );
}
