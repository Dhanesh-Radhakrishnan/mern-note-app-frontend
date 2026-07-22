import React, { useState, useEffect } from "react";
import NoteForm from "./NoteForm";
import NoteItem from "./NoteItem";
import { getNotes, createNote, updateNote, deleteNote, togglePin } from "./api";
import "./index.css";

function App() {
  // "notes" is our client-side state mirroring what's in MongoDB.
  const [notes, setNotes] = useState([]);
  const [editingNote, setEditingNote] = useState(null); // null = "add" mode
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  // useEffect with [] dependency = runs once on mount, like a Java constructor/init method
  useEffect(() => {
    fetchNotes();
  }, []);

  const fetchNotes = async () => {
    try {
      setLoading(true);
      const res = await getNotes();
      setNotes(res.data);
      setError("");
    } catch (err) {
      setError("Failed to load notes. Is the backend running?");
    } finally {
      setLoading(false);
    }
  };

  // CREATE or UPDATE depending on whether we're editing
  const handleFormSubmit = async (data) => {
    try {
      if (editingNote) {
        const res = await updateNote(editingNote._id, data);
        // Update the note in local state immediately (no full refetch needed)
        setNotes((prev) =>
          prev.map((n) => (n._id === editingNote._id ? res.data : n))
        );
        setEditingNote(null);
      } else {
        const res = await createNote(data);
        setNotes((prev) => [res.data, ...prev]);
      }
      setError("");
    } catch (err) {
      setError("Failed to save note.");
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteNote(id);
      setNotes((prev) => prev.filter((n) => n._id !== id));
    } catch (err) {
      setError("Failed to delete note.");
    }
  };

  const handleTogglePin = async (id) => {
    try {
      const res = await togglePin(id);
      setNotes((prev) => {
        const updated = prev.map((n) => (n._id === id ? res.data : n));
        // Re-sort so pinned notes float to the top, matching backend behavior
        return [...updated].sort((a, b) => {
          if (a.isPinned !== b.isPinned) return b.isPinned - a.isPinned;
          return new Date(b.createdAt) - new Date(a.createdAt);
        });
      });
    } catch (err) {
      setError("Failed to update pin status.");
    }
  };

  const handleEdit = (note) => setEditingNote(note);
  const handleCancelEdit = () => setEditingNote(null);

  return (
    <div className="app-container">
      <h1>📝 Notes App</h1>

      {error && <div className="error-banner">{error}</div>}

      <NoteForm
        onSubmit={handleFormSubmit}
        editingNote={editingNote}
        onCancelEdit={handleCancelEdit}
      />

      {loading ? (
        <p>Loading notes...</p>
      ) : notes.length === 0 ? (
        <p>No notes yet. Add one above!</p>
      ) : (
        <div className="notes-list">
          {notes.map((note) => (
            <NoteItem
              key={note._id}
              note={note}
              onDelete={handleDelete}
              onEdit={handleEdit}
              onTogglePin={handleTogglePin}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default App;
