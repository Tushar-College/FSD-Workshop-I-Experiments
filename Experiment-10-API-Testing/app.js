const express = require("express");

const app = express();
app.use(express.json());

let tasks = [
  { id: 1, title: "Complete Experiment 10", done: false }
];

app.get("/", (req, res) => {
  res.json({
    experiment: "10",
    course: "FSD Workshop-I (25VA351)",
    student: "Tushar Bisht",
    rollNo: "2025B03110158"
  });
});

app.get("/api/tasks", (req, res) => {
  res.json(tasks);
});

app.post("/api/tasks", (req, res) => {
  const title = (req.body?.title || "").trim();
  if (!title) {
    return res.status(400).json({ error: "title is required" });
  }
  const created = {
    id: tasks.length ? Math.max(...tasks.map((t) => t.id)) + 1 : 1,
    title,
    done: false
  };
  tasks.push(created);
  res.status(201).json(created);
});

app.patch("/api/tasks/:id", (req, res) => {
  const task = tasks.find((t) => t.id === Number(req.params.id));
  if (!task) {
    return res.status(404).json({ error: "Task not found" });
  }
  if (typeof req.body?.done === "boolean") {
    task.done = req.body.done;
  }
  res.json(task);
});

module.exports = app;