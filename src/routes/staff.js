const router = require("express").Router();
const { STAFF, SCHEDULES, DOCTORS } = require("../data/seed");

router.get("/", (req, res) => {
  const { role, dept, facility } = req.query;
  let list = STAFF.map(({ password, ...s }) => s);
  if (role) list = list.filter(s => s.role === role);
  if (dept) list = list.filter(s => s.dept.toLowerCase().includes(dept.toLowerCase()));
  if (facility) list = list.filter(s => s.facility === facility);
  res.json({ count: list.length, staff: list });
});

router.get("/schedules", (req, res) => {
  const { dept, role } = req.query;
  let list = [...SCHEDULES];
  if (dept) list = list.filter(s => s.dept.toLowerCase().includes(dept.toLowerCase()));
  if (role) list = list.filter(s => s.role === role);
  res.json({ count: list.length, schedules: list });
});

router.get("/stats", (req, res) => {
  const byRole = {};
  STAFF.forEach(s => { byRole[s.role] = (byRole[s.role] || 0) + 1; });
  res.json({
    totalStaff: STAFF.length,
    totalDoctors: DOCTORS.length,
    byRole,
    onDuty: DOCTORS.filter(d => d.status === "on_duty").length,
  });
});

router.get("/:id", (req, res) => {
  const member = STAFF.find(s => s.id === req.params.id);
  if (!member) return res.status(404).json({ error: "Staff member not found" });
  const { password, ...safe } = member;
  const schedule = SCHEDULES.find(s => s.staffId === member.id);
  res.json({ ...safe, schedule: schedule || null });
});

module.exports = router;
