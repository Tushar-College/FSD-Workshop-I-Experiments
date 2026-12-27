const express = require("express");
const path = require("path");

const app = express();
const PORT = 3000;

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.static(path.join(__dirname, "public")));
app.use(express.urlencoded({ extended: false }));

const entries = [
  { name: "Tushar Bisht", topic: "Express Routing & CRUD" }
];

app.get("/", (req, res) => {
  res.render("index", {
    student: "Tushar Bisht",
    rollNo: "2025B03110158",
    entries,
    submitted: null
  });
});

app.post("/submit", (req, res) => {
  const name = (req.body.name || "").trim();
  const topic = (req.body.topic || "").trim();

  if (!name || !topic) {
    return res.status(400).send("Name and topic are required.");
  }

  const submitted = { name, topic };
  entries.unshift(submitted);

  res.render("index", {
    student: "Tushar Bisht",
    rollNo: "2025B03110158",
    entries,
    submitted
  });
});

app.listen(PORT, () => {
  console.log(`EJS server running at http://localhost:${PORT}`);
});