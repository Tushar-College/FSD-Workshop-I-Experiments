const express = require("express");

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const startedAt = Date.now();

app.use(express.json());

let labs = [
  { id: 1, exp: "01", title: "Event Loop", completed: true },
  { id: 11, exp: "11", title: "JWT Auth & Protected Routes", completed: true }
];

app.get("/", (req, res) => {
  res.json({
    experiment: "12",
    course: "FSD Workshop-I (25VA351)",
    college: "ABES Engineering College, Ghaziabad",
    student: "Tushar Bisht",
    section: "ECE-2",
    rollNo: "2025B03110158",
    docs: "/api/docs",
    health: "/health"
  });
});

app.get("/health", (req, res) => {
  res.json({
    status: "healthy",
    uptimeSeconds: Math.floor((Date.now() - startedAt) / 1000),
    timestamp: new Date().toISOString()
  });
});

app.get("/api/docs", (req, res) => {
  res.json({
    service: "FSD Workshop-I Capstone API",
    endpoints: [
      { method: "GET", path: "/health", desc: "Service health and uptime" },
      { method: "GET", path: "/api/labs", desc: "List tracked experiments" },
      { method: "POST", path: "/api/labs", desc: "Add an experiment record" },
      { method: "DELETE", path: "/api/labs/:id", desc: "Remove an experiment record" }
    ]
  });
});

app.get("/api/labs", (req, res) => {
  res.json(labs);
});

app.post("/api/labs", (req, res) => {
  const { exp, title, completed } = req.body || {};
  if (!exp || !title) {
    return res.status(400).json({ error: "exp and title are required" });
  }
  const id = labs.length ? Math.max(...labs.map((l) => l.id)) + 1 : 1;
  const entry = {
    id,
    exp: String(exp).padStart(2, "0"),
    title: String(title).trim(),
    completed: Boolean(completed)
  };
  labs.push(entry);
  res.status(201).json(entry);
});

app.delete("/api/labs/:id", (req, res) => {
  const idx = labs.findIndex((l) => l.id === Number(req.params.id));
  if (idx === -1) return res.status(404).json({ error: "Lab entry not found" });
  const [deleted] = labs.splice(idx, 1);
  res.json({ deleted });
});

app.listen(PORT, () => {
  console.log(`Capstone API running at http://localhost:${PORT}`);
});