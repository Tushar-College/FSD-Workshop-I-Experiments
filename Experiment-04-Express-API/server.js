const express = require("express");

const app = express();
const PORT = 3000;

app.use(express.json());

app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
  next();
});

let items = [
  { id: 1, name: "Event Loop Notes" },
  { id: 2, name: "FS Module Lab" }
];

app.get("/", (req, res) => {
  res.json({
    course: "FSD Workshop-I (25VA351)",
    student: "Tushar Bisht",
    rollNo: "2025B03110158",
    status: "OK"
  });
});

app.get("/items", (req, res) => {
  res.json(items);
});

app.post("/items", (req, res) => {
  const { name } = req.body || {};
  if (!name || typeof name !== "string") {
    return res.status(400).json({ error: "Field 'name' is required" });
  }
  const newItem = { id: items.length + 1, name: name.trim() };
  items.push(newItem);
  res.status(201).json(newItem);
});

app.listen(PORT, () => {
  console.log(`Express server running at http://localhost:${PORT}`);
});