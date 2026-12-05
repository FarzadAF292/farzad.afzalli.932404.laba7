const { DatabaseSync } = require("node:sqlite");
const path = require("path");

// Connect to the SQLite database
const db = new DatabaseSync(path.join(__dirname, "database.db"));

// Create the notes table if it does not exist
db.exec(`
  CREATE TABLE IF NOT EXISTS notes (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    body TEXT,
    tags TEXT NOT NULL DEFAULT '[]'
  )
`);

console.log("Database initialized successfully");

// Export the database connection
module.exports = db;
