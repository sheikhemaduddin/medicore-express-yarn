const router = require("express").Router();
let { PRESCRIPTIONS } = require("../data/seed");
router.get("/", (req, res) => {
  const { patientId, status } = req.query;
  let list = [...PRESCRIPTIONS];
  if (patientId) list = list.filter(p => p.patientId === patientId);
  if (status) list = list.filter(p => p.status === status);
  res.json({ count: list.length, prescriptions: list });
});
router.post("/", (req, res) => {
  const { patientId, doctorId, drug, frequency, duration, instructions } = req.body;
  if (!patientId || !drug || !frequency) return res.status(400).json({ error: "patientId, drug, frequency required" });
  const rx = { id: "RX" + String(PRESCRIPTIONS.length + 1).padStart(3,"0"), patientId, doctorId: doctorId || req.user.id, drug, frequency, duration, instructions, status: "active", issuedAt: new Date().toISOString().split("T")[0] };
  PRESCRIPTIONS.push(rx);
  res.status(201).json(rx);
});
router.patch("/:id/cancel", (req, res) => {
  const rx = PRESCRIPTIONS.find(p => p.id === req.params.id);
  if (!rx) return res.status(404).json({ error: "Prescription not found" });
  rx.status = "cancelled";
  res.json(rx);
});
module.exports = router;