const fs = require("fs/promises");
const path = require("path");

const filePath = path.join(__dirname, "notes.txt");

async function runFileCrud() {
  try {

    await fs.writeFile(filePath, "FSD Workshop-I\n", "utf8");
    console.log("File created.");

    const original = await fs.readFile(filePath, "utf8");
    console.log("Original content:\n" + original.trimEnd());

    await fs.appendFile(filePath, "Learning Node.js file system module.\n", "utf8");
    const updated = await fs.readFile(filePath, "utf8");
    console.log("Updated content:\n" + updated.trimEnd());

    await fs.unlink(filePath);
    console.log("File deleted.");
  } catch (err) {
    console.error("File operation failed:", err.message);
  }
}

runFileCrud();