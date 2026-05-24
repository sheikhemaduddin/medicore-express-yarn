const router = require("express").Router();
const { EMERGENCY, PATIENTS } = require("../data/seed");

router.get("/", (req, res) => {
  const { status, triageLevel } = req.query;
  let list = [...EMERGENCY];
  if (status) list = list.filter(e => e.status === status);
  if (triageLevel) list = list.filter(e => e.triageLevel === triageLevel);
  list.sort((a, b) => a.triageLevel.localeCompare(b.triageLevel));
  res.json({ count: list.length, cases: list });
});

router.get("/board", (req, res) => {
  const waiting = EMERGENCY.filter(e => e.status === "waiting").length;
  const inTreatment = EMERGENCY.filter(e => e.status === "in_treatment").length;
  const avgWait = Math.floor(15 + Math.random() * 45);
  res.json({
    totalActive: EMERGENCY.filter(e => !["discharged","left_ama","transferred"].includes(e.status)).length,
    waiting, inTreatment,
    avgWaitMinutes: avgWait,
    bedsAvailable: 8 - inTreatment,
    cases: EMERGENCY.filter(e => !["discharged","left_ama"].includes(e.status)),
  });
});

router.get("/:id", (req, res) => {
  const c = EMERGENCY.find(e => e.id === req.params.id);
  if (!c) return res.status(404).json({ error: "Case not found" });
  const patient = PATIENTS.find(p => p.id === c.patientId);
  res.json({ ...c, patient: patient ? { id: patient.id, name: `${patient.firstName} ${patient.lastName}`, mrn: patient.mrn, allergies: patient.allergies } : null });
});

router.post("/", (req, res) => {
  const { patientId, chiefComplaint, triageLevel } = req.body;
  if (!patientId || !chiefComplaint) return res.status(400).json({ error: "patientId and chiefComplaint required" });
  const c = {
    id: `ED${String(EMERGENCY.length + 1).padStart(3, "0")}`,
    patientId, chiefComplaint, triageLevel: triageLevel || "ESI-3",
    arrivalTime: new Date().toISOString(), status: "waiting",
    assignedTo: null, bed: null, vitalsStable: true,
  };
  EMERGENCY.push(c);
  res.status(201).json(c);
});

router.patch("/:id", (req, res) => {
  const idx = EMERGENCY.findIndex(e => e.id === req.params.id);
  if (idx < 0) return res.status(404).json({ error: "Case not found" });
  EMERGENCY[idx] = { ...EMERGENCY[idx], ...req.body };
  res.json(EMERGENCY[idx]);
});

module.exports = router;
