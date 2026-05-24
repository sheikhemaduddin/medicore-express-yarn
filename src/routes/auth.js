const router = require("express").Router();
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");
const { STAFF } = require("../data/seed");
const SECRET = process.env.JWT_SECRET || "medicore-secret";

router.post("/login", async (req, res) => {
  const { email, password } = req.body;
  const user = STAFF.find(u => u.email === email);
  if (!user || !(await bcrypt.compare(password, user.password))) return res.status(401).json({ error: "Invalid credentials" });
  const token = jwt.sign({ id: user.id, email: user.email, role: user.role, name: user.name, dept: user.dept }, SECRET, { expiresIn: "12h" });
  res.json({ token, user: { id: user.id, email: user.email, role: user.role, name: user.name, dept: user.dept } });
});
router.get("/me", require("../middleware/auth").authMiddleware, (req, res) => res.json({ user: req.user }));
module.exports = router;