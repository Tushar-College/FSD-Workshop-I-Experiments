const express = require("express");
const fs = require("fs").promises;
const path = require("path");

const router = express.Router();
const DATA_PATH = path.join(__dirname, "..", "data", "notes.json");

async function readNotes() {
  const raw = await fs.readFile(DATA_PATH, "utf8");
  return JSON.parse(raw);
}

async function writeNotes(notes) {
  await fs.writeFile(DATA_PATH, JSON.stringify(notes, null, 2) + "\n", "utf8");
}

router.get("/", async (req, res, next) => {
  try {
    const notes = await readNotes();
    res.json(notes);
  } catch (err) {
    next(err);
  }
});

router.post("/", async (req, res, next) => {
  try {
    const title = (req.body?.title || "").trim();
    if (!title) {
      return res.status(400).json({ error: "title is required" });
    }

    const notes = await readNotes();
    const nextId = notes.length ? Math.max(...notes.map((n) => n.id)) + 1 : 1;
    const created = {
      id: nextId,
      title,
      owner: "Tushar Bisht",
      rollNo: "2025B03110158"
    };

    notes.push(created);
    await writeNotes(notes);
    res.status(201).json(created);
  } catch (err) {
    next(err);
  }
});

router.delete("/:id", async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    const notes = await readNotes();
    const index = notes.findIndex((n) => n.id === id);

    if (index === -1) {
      return res.status(404).json({ error: "Note not found" });
    }

    const [deleted] = notes.splice(index, 1);
    await writeNotes(notes);
    res.json({ deleted });
  } catch (err) {
    next(err);
  }
});

module.exports = router;