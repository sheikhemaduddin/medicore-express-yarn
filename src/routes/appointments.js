const router = require("express").Router();
let { APPOINTMENTS } = require("../data/seed");
router.get("/", (req, res) => {
  const { date, doctorId, patientId, status } = req.query;
  let list = [...APPOINTMENTS];
  if (date) list = list.filter(a => a.date === date);
  if (doctorId) list = list.filter(a => a.doctorId === doctorId);
  if (patientId) list = list.filter(a => a.patientId === patientId);
  if (status) list = list.filter(a => a.status === status);
  res.json({ count: list.length, appointments: list });
});
router.post("/", (req, res) => {
  const { patientId, doctorId, type, date, time, duration, notes } = req.body;
  if (!patientId || !doctorId || !date || !time) return res.status(400).json({ error: "patientId, doctorId, date, time required" });
  const appt = { id: "A" + String(APPOINTMENTS.length + 1).padStart(3,"0"), patientId, doctorId, type: type||"General", date, time, duration: duration||30, status: "scheduled", notes: notes||"" };
  APPOINTMENTS.push(appt);
  res.status(201).json(appt);
});
router.patch("/:id", (req, res) => {
  const idx = APPOINTMENTS.findIndex(a => a.id === req.params.id);
  if (idx < 0) return res.status(404).json({ error: "Appointment not found" });
  APPOINTMENTS[idx] = { ...APPOINTMENTS[idx], ...req.body };
  res.json(APPOINTMENTS[idx]);
});
module.exports = router;