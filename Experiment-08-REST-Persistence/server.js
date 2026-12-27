const express = require("express");
const notesRouter = require("./routes/notes.routes");

const app = express();
const PORT = 3000;

app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    experiment: "08",
    student: "Tushar Bisht",
    rollNo: "2025B03110158",
    endpoints: ["GET /api/notes", "POST /api/notes", "DELETE /api/notes/:id"]
  });
});

app.use("/api/notes", notesRouter);

app.use((err, req, res, next) => {
  res.status(err.status || 500).json({ error: err.message || "Internal Server Error" });
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});