const express = require("express");

const app = express();
const PORT = 3000;

app.use(express.json());

let courses = [
  { id: 1, code: "25VA351", title: "FSD Workshop-I", credits: 2 },
  { id: 2, code: "25EC201", title: "Electronic Circuits", credits: 4 }
];

app.get("/", (req, res) => {
  res.json({
    experiment: "05",
    student: "Tushar Bisht",
    rollNo: "2025B03110158",
    routes: ["GET /courses", "GET /courses/:id", "POST /courses", "PUT /courses/:id", "DELETE /courses/:id"]
  });
});

app.get("/courses", (req, res) => {
  const { code } = req.query;
  if (code) {
    return res.json(courses.filter((c) => c.code.toLowerCase() === String(code).toLowerCase()));
  }
  res.json(courses);
});

app.get("/courses/:id", (req, res) => {
  const course = courses.find((c) => c.id === Number(req.params.id));
  if (!course) return res.status(404).json({ error: "Course not found" });
  res.json(course);
});

app.post("/courses", (req, res) => {
  const { code, title, credits } = req.body || {};
  if (!code || !title) {
    return res.status(400).json({ error: "code and title are required" });
  }
  const newCourse = {
    id: courses.length ? Math.max(...courses.map((c) => c.id)) + 1 : 1,
    code: String(code).trim(),
    title: String(title).trim(),
    credits: Number(credits) || 3
  };
  courses.push(newCourse);
  res.status(201).json(newCourse);
});

app.put("/courses/:id", (req, res) => {
  const idx = courses.findIndex((c) => c.id === Number(req.params.id));
  if (idx === -1) return res.status(404).json({ error: "Course not found" });
  courses[idx] = { ...courses[idx], ...req.body, id: courses[idx].id };
  res.json(courses[idx]);
});

app.delete("/courses/:id", (req, res) => {
  const idx = courses.findIndex((c) => c.id === Number(req.params.id));
  if (idx === -1) return res.status(404).json({ error: "Course not found" });
  const [deleted] = courses.splice(idx, 1);
  res.json({ deleted });
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});