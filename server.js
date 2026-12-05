const express = require("express");
const path = require("path");
const db = require("./database");
const notes = require("./notes");

const app = express();
const PORT = 3000;
// Parse JSON request bodies
app.use(express.json());

// Serve static files
app.use("/img", express.static(path.join(__dirname, "img")));
app.use("/js", express.static(path.join(__dirname, "js")));
app.use("/srs", express.static(path.join(__dirname, "srs")));

// Serve the PWA manifest
app.get("/manifest.json", (req, res) => {
  res.sendFile(path.join(__dirname, "manifest.json"));
});

// Serve the service worker
app.get("/service-worker.js", (req, res) => {
  res.sendFile(path.join(__dirname, "service-worker.js"));
});

// Main page
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

// About page
app.get("/about", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

// Server status API
app.get("/api/status", (req, res) => {
  res.json({
    status: "ok",
    message: "Server is running",
    timestamp: new Date().toISOString(),
  });
});

// Convert temperature between Celsius, Fahrenheit and Kelvin
function convertTemperature(value, from, to) {
  let celsius;

  // Convert the input temperature to Celsius
  if (from === "C") {
    celsius = value;
  } else if (from === "F") {
    celsius = ((value - 32) * 5) / 9;
  } else if (from === "K") {
    celsius = value - 273.15;
  }

  // Convert Celsius to the requested unit
  if (to === "C") {
    return celsius;
  } else if (to === "F") {
    return (celsius * 9) / 5 + 32;
  } else if (to === "K") {
    return celsius + 273.15;
  }
}

// Temperature converter API
app.get("/api/temp", (req, res) => {
  const rawValue = req.query.value;
  const value = Number(rawValue);
  const from = req.query.from;
  const to = req.query.to;

  const validUnits = ["C", "F", "K"];

  // Validate the temperature value
  if (
    typeof rawValue !== "string" ||
    rawValue.trim() === "" ||
    !Number.isFinite(value)
  ) {
    return res.status(400).json({
      error: "Invalid temperature value",
    });
  }

  // Validate temperature units
  if (!validUnits.includes(from) || !validUnits.includes(to)) {
    return res.status(400).json({
      error: "Invalid temperature units",
    });
  }

  const result = convertTemperature(value, from, to);

  res.json({
    value: value,
    from: from,
    to: to,
    result: Number(result.toFixed(2)),
  });
});
// Validate note data
function validateNote(title, body, tags) {
  if (typeof title !== "string" || title.trim() === "") {
    return "Title must not be empty";
  }

  if (typeof body !== "string") {
    return "Body must be a string";
  }

  if (
    !Array.isArray(tags) ||
    !tags.every((tag) => typeof tag === "string" && tag.trim() !== "")
  ) {
    return "Tags must be an array of non-empty strings";
  }

  return null;
}

// Get all notes or filter notes by tag
app.get("/api/notes", (req, res) => {
  const tag = req.query.tag;

  // Validate the tag parameter
  if (tag !== undefined && (typeof tag !== "string" || tag.trim() === "")) {
    return res.status(400).json({
      error: "Invalid tag parameter",
    });
  }

  try {
    const allNotes = notes.getAllNotes(
      tag === undefined ? undefined : tag.trim(),
    );

    res.json(allNotes);
  } catch (error) {
    console.error(error);
    res.status(500).json({
      error: "Failed to retrieve notes",
    });
  }
});

// Create a new note
app.post("/api/notes", (req, res) => {
  const { title, body = "", tags = [] } = req.body || {};

  // Validate input data
  const validationError = validateNote(title, body, tags);

  if (validationError) {
    return res.status(400).json({
      error: validationError,
    });
  }

  try {
    const newNote = notes.createNote(
      title.trim(),
      body,
      tags.map((tag) => tag.trim()),
    );

    res.status(201).json(newNote);
  } catch (error) {
    console.error(error);
    res.status(500).json({
      error: "Failed to create note",
    });
  }
});

// Update an existing note
app.put("/api/notes/:id", (req, res) => {
  const id = Number(req.params.id);
  const { title, body = "", tags = [] } = req.body || {};

  // Validate the note ID
  if (!Number.isSafeInteger(id) || id <= 0) {
    return res.status(400).json({
      error: "Invalid note ID",
    });
  }

  // Validate input data
  const validationError = validateNote(title, body, tags);

  if (validationError) {
    return res.status(400).json({
      error: validationError,
    });
  }

  try {
    const updatedNote = notes.updateNote(
      id,
      title.trim(),
      body,
      tags.map((tag) => tag.trim()),
    );

    // Check if the note exists
    if (!updatedNote) {
      return res.status(404).json({
        error: "Note not found",
      });
    }

    res.json(updatedNote);
  } catch (error) {
    console.error(error);
    res.status(500).json({
      error: "Failed to update note",
    });
  }
});

// Delete an existing note
app.delete("/api/notes/:id", (req, res) => {
  const id = Number(req.params.id);

  // Validate the note ID
  if (!Number.isSafeInteger(id) || id <= 0) {
    return res.status(400).json({
      error: "Invalid note ID",
    });
  }

  try {
    const deleted = notes.deleteNote(id);

    // Check if the note exists
    if (!deleted) {
      return res.status(404).json({
        error: "Note not found",
      });
    }

    res.json({
      message: "Note deleted successfully",
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      error: "Failed to delete note",
    });
  }
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server started on port ${PORT}`);
});
