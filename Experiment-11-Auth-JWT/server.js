const express = require("express");
const jwt = require("jsonwebtoken");

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const JWT_SECRET = process.env.JWT_SECRET || "fsd-workshop-25va351-dev-secret";

app.use(express.json());

const DEMO_USER = {
  username: "tushar",
  name: "Tushar Bisht",
  rollNo: "2025B03110158",
  role: "student"
};

function verifyToken(req, res, next) {
  const authHeader = req.header("authorization") || "";
  const [scheme, token] = authHeader.split(" ");

  if (scheme !== "Bearer" || !token) {
    return res.status(401).json({ error: "Missing or malformed Bearer token" });
  }

  try {
    req.user = jwt.verify(token, JWT_SECRET);
    next();
  } catch {
    return res.status(403).json({ error: "Invalid or expired token" });
  }
}

app.get("/", (req, res) => {
  res.json({
    experiment: "11",
    course: "FSD Workshop-I (25VA351)",
    student: DEMO_USER.name,
    rollNo: DEMO_USER.rollNo,
    routes: ["POST /api/auth/login", "GET /api/profile (Bearer token)"]
  });
});

app.post("/api/auth/login", (req, res) => {
  const { username, rollNo } = req.body || {};
  if (username !== DEMO_USER.username || rollNo !== DEMO_USER.rollNo) {
    return res.status(401).json({ error: "Invalid credentials" });
  }

  const token = jwt.sign(
    { username: DEMO_USER.username, rollNo: DEMO_USER.rollNo, role: DEMO_USER.role },
    JWT_SECRET,
    { expiresIn: "1h" }
  );

  res.json({ tokenType: "Bearer", expiresIn: "1h", token });
});

app.get("/api/profile", verifyToken, (req, res) => {
  res.json({
    message: "Authorized access granted",
    user: req.user
  });
});

app.listen(PORT, () => {
  console.log(`Auth server running at http://localhost:${PORT}`);
});