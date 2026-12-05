const express = require("express");
const path = require("path");
const db = require("./database");
const notes = require("./notes");

const app = express();
const PORT = 3000;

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

// Get all notes
app.get("/api/notes", (req, res) => {
  try {
    const allNotes = notes.getAllNotes();
    res.json(allNotes);
  } catch (error) {
    console.error(error);
    res.status(500).json({
      error: "Failed to retrieve notes",
    });
  }
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server started on port ${PORT}`);
});
