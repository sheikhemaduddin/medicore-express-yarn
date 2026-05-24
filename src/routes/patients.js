const router = require("express").Router();
let { PATIENTS } = require("../data/seed");
const { v4: uuidv4 } = require("uuid");

router.get("/", (req, res) => {
  const { ward, status, q } = req.query;
  let list = [...PATIENTS];
  if (ward) list = list.filter(p => p.ward.toLowerCase() === ward.toLowerCase());
  if (status) list = list.filter(p => p.status === status);
  if (q) list = list.filter(p => `${p.firstName} ${p.lastName} ${p.mrn}`.toLowerCase().includes(q.toLowerCase()));
  res.json({ count: list.length, patients: list });
});
router.get("/:id", (req, res) => {
  const p = PATIENTS.find(p => p.id === req.params.id || p.mrn === req.params.id);
  if (!p) return res.status(404).json({ error: "Patient not found" });
  res.json(p);
});
router.post("/", (req, res) => {
  const { firstName, lastName, dob, gender, bloodType, phone, email } = req.body;
  if (!firstName || !lastName || !dob) return res.status(400).json({ error: "firstName, lastName, dob required" });
  const patient = { id: "P" + String(PATIENTS.length + 1).padStart(3,"0"), mrn: "MRN-" + (10000 + PATIENTS.length + 1), firstName, lastName, dob, gender, bloodType, phone, email, ward: "Unassigned", bed: null, status: "outpatient", admittedAt: null, allergies: [], conditions: [], doctorId: null };
  PATIENTS.push(patient);
  res.status(201).json(patient);
});
router.patch("/:id", (req, res) => {
  const idx = PATIENTS.findIndex(p => p.id === req.params.id);
  if (idx < 0) return res.status(404).json({ error: "Patient not found" });
  PATIENTS[idx] = { ...PATIENTS[idx], ...req.body, id: PATIENTS[idx].id, mrn: PATIENTS[idx].mrn };
  res.json(PATIENTS[idx]);
});
router.delete("/:id", (req, res) => {
  const idx = PATIENTS.findIndex(p => p.id === req.params.id);
  if (idx < 0) return res.status(404).json({ error: "Patient not found" });
  PATIENTS.splice(idx, 1);
  res.json({ message: "Patient record archived" });
});
router.get("/:id/vitals", (req, res) => {
  const points = Array.from({length:24},(_,i)=>({
    timestamp: new Date(Date.now()-i*3600000).toISOString(),
    heartRate: Math.floor(68+Math.random()*30),
    systolic: Math.floor(110+Math.random()*40),
    diastolic: Math.floor(70+Math.random()*20),
    spo2: +(96+Math.random()*4).toFixed(1),
    temp: +(36.2+Math.random()*1.5).toFixed(1),
    respiratoryRate: Math.floor(14+Math.random()*6),
  }));
  res.json({ patientId: req.params.id, vitals: points.reverse() });
});
module.exports = router;