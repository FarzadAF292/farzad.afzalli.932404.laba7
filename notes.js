const db = require("./database");

// Convert stored JSON tags into a JavaScript array
function parseNote(note) {
  return {
    ...note,
    tags: JSON.parse(note.tags),
  };
}

// Read all notes
function getAllNotes() {
  const notes = db
    .prepare(
      `
    SELECT * FROM notes
  `,
    )
    .all();

  return notes.map(parseNote);
}

// Read a note by ID
function getNoteById(id) {
  const note = db
    .prepare(
      `
    SELECT * FROM notes WHERE id = ?
  `,
    )
    .get(id);

  return note ? parseNote(note) : null;
}

// Create a new note
function createNote(title, body, tags) {
  const result = db
    .prepare(
      `
    INSERT INTO notes (title, body, tags)
    VALUES (?, ?, ?)
  `,
    )
    .run(title, body, JSON.stringify(tags));

  return getNoteById(result.lastInsertRowid);
}

// Update an existing note
function updateNote(id, title, body, tags) {
  const result = db
    .prepare(
      `
    UPDATE notes
    SET title = ?, body = ?, tags = ?
    WHERE id = ?
  `,
    )
    .run(title, body, JSON.stringify(tags), id);

  if (result.changes === 0) {
    return null;
  }

  return getNoteById(id);
}

// Delete a note
function deleteNote(id) {
  const result = db
    .prepare(
      `
    DELETE FROM notes WHERE id = ?
  `,
    )
    .run(id);

  return result.changes > 0;
}

// Export CRUD functions
module.exports = {
  getAllNotes,
  getNoteById,
  createNote,
  updateNote,
  deleteNote,
};
