const router = require("express").Router();
const { DEPARTMENTS, FACILITIES, WARDS } = require("../data/seed");

router.get("/", (req, res) => res.json({ count: DEPARTMENTS.length, departments: DEPARTMENTS }));

router.get("/facilities", (req, res) => res.json({ count: FACILITIES.length, facilities: FACILITIES }));

router.get("/wards", (req, res) => {
  const { facility } = req.query;
  let list = WARDS.map(w => {
    const occupied = Math.floor(w.total * (0.5 + Math.random() * 0.4));
    return { ...w, occupied, available: w.total - occupied, occupancyPct: Math.round(occupied / w.total * 100) };
  });
  if (facility) list = list.filter(w => w.facility === facility);
  res.json({ count: list.length, wards: list });
});

router.get("/:id", (req, res) => {
  const dept = DEPARTMENTS.find(d => d.id === req.params.id);
  if (!dept) return res.status(404).json({ error: "Department not found" });
  res.json(dept);
});

module.exports = router;
