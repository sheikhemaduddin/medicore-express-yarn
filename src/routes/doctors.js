const router = require("express").Router();
const { DOCTORS } = require("../data/seed");
router.get("/", (req, res) => {
  const { specialty, dept } = req.query;
  let list = [...DOCTORS];
  if (specialty) list = list.filter(d => d.specialty.toLowerCase().includes(specialty.toLowerCase()));
  if (dept) list = list.filter(d => d.dept.toLowerCase() === dept.toLowerCase());
  res.json({ count: list.length, doctors: list });
});
router.get("/:id", (req, res) => {
  const d = DOCTORS.find(d => d.id === req.params.id);
  if (!d) return res.status(404).json({ error: "Doctor not found" });
  res.json(d);
});
module.exports = router;