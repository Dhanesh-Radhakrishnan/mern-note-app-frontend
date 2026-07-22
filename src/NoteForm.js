import React, { useState, useEffect } from "react";

// A reusable form for both CREATING a new note and EDITING an existing one.
// "editingNote" prop tells us which mode we're in.
function NoteForm({ onSubmit, editingNote, onCancelEdit }) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  // When editingNote changes (user clicked "Edit"), pre-fill the form
  useEffect(() => {
    if (editingNote) {
      setTitle(editingNote.title);
      setContent(editingNote.content);
    } else {
      setTitle("");
      setContent("");
    }
  }, [editingNote]);

  const handleSubmit = (e) => {
    e.preventDefault(); // stop page reload, like calling a JS "submit" without a real HTML form post
    if (!title.trim() || !content.trim()) return;

    onSubmit({ title, content });

    // reset form after submit
    setTitle("");
    setContent("");
  };

  return (
    <form onSubmit={handleSubmit} className="note-form">
      <h2>{editingNote ? "Edit Note" : "Add a New Note"}</h2>
      <input
        type="text"
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <textarea
        placeholder="Content"
        value={content}
        onChange={(e) => setContent(e.target.value)}
        rows={4}
      />
      <div className="form-actions">
        <button type="submit">{editingNote ? "Save Changes" : "Add Note"}</button>
        {editingNote && (
          <button type="button" onClick={onCancelEdit}>
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}

export default NoteForm;
