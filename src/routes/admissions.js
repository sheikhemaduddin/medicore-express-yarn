const router = require("express").Router();
const { ADMISSIONS, PATIENTS } = require("../data/seed");

router.get("/", (req, res) => {
  const { status, ward, type, acuity } = req.query;
  let list = [...ADMISSIONS];
  if (status) list = list.filter(a => a.status === status);
  if (ward) list = list.filter(a => a.ward.toLowerCase().includes(ward.toLowerCase()));
  if (type) list = list.filter(a => a.type === type);
  if (acuity) list = list.filter(a => a.acuity === acuity);
  res.json({ count: list.length, admissions: list });
});

router.get("/stats", (req, res) => {
  const active = ADMISSIONS.filter(a => a.status === "active").length;
  const pendingDischarge = ADMISSIONS.filter(a => a.status === "pending_discharge").length;
  const today = new Date().toISOString().split("T")[0];
  const todayAdmissions = ADMISSIONS.filter(a => a.admittedAt === today).length;
  res.json({ total: ADMISSIONS.length, active, pendingDischarge, todayAdmissions });
});

router.get("/:id", (req, res) => {
  const adm = ADMISSIONS.find(a => a.id === req.params.id);
  if (!adm) return res.status(404).json({ error: "Admission not found" });
  const patient = PATIENTS.find(p => p.id === adm.patientId);
  res.json({ ...adm, patient: patient ? { id: patient.id, name: `${patient.firstName} ${patient.lastName}`, mrn: patient.mrn } : null });
});

router.post("/", (req, res) => {
  const { patientId, type, ward, bed, diagnosis, acuity, admittingPhysician } = req.body;
  if (!patientId || !ward) return res.status(400).json({ error: "patientId and ward required" });
  const adm = {
    id: `ADM${String(ADMISSIONS.length + 1).padStart(3, "0")}`,
    patientId, type: type || "emergency", ward, bed: bed || null,
    admittedAt: new Date().toISOString().split("T")[0], dischargedAt: null,
    status: "active", admittingPhysician: admittingPhysician || req.user.id,
    diagnosis: diagnosis || "Pending evaluation", acuity: acuity || "medium",
  };
  ADMISSIONS.push(adm);
  res.status(201).json(adm);
});

router.patch("/:id", (req, res) => {
  const idx = ADMISSIONS.findIndex(a => a.id === req.params.id);
  if (idx < 0) return res.status(404).json({ error: "Admission not found" });
  ADMISSIONS[idx] = { ...ADMISSIONS[idx], ...req.body };
  res.json(ADMISSIONS[idx]);
});

module.exports = router;
