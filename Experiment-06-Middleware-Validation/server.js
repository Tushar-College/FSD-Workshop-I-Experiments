const express = require("express");

const app = express();
const PORT = 3000;

app.use(express.json());

// Request timer and logger middleware
app.use((req, res, next) => {
  const start = Date.now();
  res.on("finish", () => {
    console.log(`${req.method} ${req.originalUrl} -> ${res.statusCode} (${Date.now() - start}ms)`);
  });
  next();
});

// Header-based API key guard for protected routes
function requireLabKey(req, res, next) {
  if (req.header("x-lab-key") !== "fsd-25va351") {
    return res.status(401).json({ error: "Missing or invalid x-lab-key header" });
  }
  next();
}

let submissions = [
  { id: 1, student: "Tushar Bisht", rollNo: "2025B03110158", experiment: 6, status: "submitted" }
];

app.get("/", (req, res) => {
  res.json({
    experiment: "06",
    student: "Tushar Bisht",
    rollNo: "2025B03110158",
    protectedRoute: "GET /submissions (header: x-lab-key: fsd-25va351)"
  });
});

app.get("/submissions", requireLabKey, (req, res) => {
  res.json(submissions);
});

app.post("/submissions", (req, res, next) => {
  const { student, rollNo, experiment } = req.body || {};
  if (!student || !rollNo || typeof experiment !== "number") {
    const err = new Error("student, rollNo, and numeric experiment are required");
    err.status = 400;
    return next(err);
  }
  const entry = {
    id: submissions.length + 1,
    student: String(student).trim(),
    rollNo: String(rollNo).trim(),
    experiment,
    status: "submitted"
  };
  submissions.push(entry);
  res.status(201).json(entry);
});

app.get("/boom", (req, res, next) => {
  const err = new Error("Simulated server failure");
  err.status = 500;
  next(err);
});

// 404 fallback
app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});

// Centralized error handler
app.use((err, req, res, next) => {
  res.status(err.status || 500).json({ error: err.message || "Internal Server Error" });
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});