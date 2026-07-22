import React from "react";

function NoteItem({ note, onDelete, onEdit, onTogglePin }) {
  const formattedDate = new Date(note.createdAt).toLocaleString();

  return (
    <div className={`note-card ${note.isPinned ? "pinned" : ""}`}>
      <div className="note-header">
        <h3>{note.title}</h3>
        {note.isPinned && <span className="pin-badge">📌 Pinned</span>}
      </div>
      <p className="note-content">{note.content}</p>
      <small className="note-date">Created: {formattedDate}</small>

      <div className="note-actions">
        <button onClick={() => onTogglePin(note._id)}>
          {note.isPinned ? "Unpin" : "Pin"}
        </button>
        <button onClick={() => onEdit(note)}>Edit</button>
        <button onClick={() => onDelete(note._id)} className="delete-btn">
          Delete
        </button>
      </div>
    </div>
  );
}

export default NoteItem;
