require("dotenv").config();

const express = require("express");
const cors = require("cors");
const helmet = require("helmet");

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const ALLOWED_ORIGIN = process.env.ALLOWED_ORIGIN || "http://localhost:3000";

app.use(helmet());
app.use(cors({ origin: ALLOWED_ORIGIN }));
app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    experiment: "09",
    course: "FSD Workshop-I (25VA351)",
    student: "Tushar Bisht",
    rollNo: "2025B03110158",
    env: process.env.NODE_ENV || "development",
    port: PORT
  });
});

app.post("/api/register", (req, res) => {
  const { name, email, section } = req.body || {};
  const errors = [];

  if (!name || typeof name !== "string" || name.trim().length < 2) {
    errors.push("name must be at least 2 characters");
  }
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.push("valid email is required");
  }
  if (!section || typeof section !== "string") {
    errors.push("section is required (e.g. ECE-2)");
  }

  if (errors.length) {
    return res.status(400).json({ valid: false, errors });
  }

  res.status(201).json({
    valid: true,
    registration: {
      name: name.trim(),
      email: email.trim().toLowerCase(),
      section: section.trim().toUpperCase()
    }
  });
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});