const router = require("express").Router();
const { RADIOLOGY, PATIENTS } = require("../data/seed");

router.get("/", (req, res) => {
  const { status, priority, modality, patientId } = req.query;
  let list = [...RADIOLOGY];
  if (status) list = list.filter(r => r.status === status);
  if (priority) list = list.filter(r => r.priority === priority);
  if (modality) list = list.filter(r => r.modality.toLowerCase().includes(modality.toLowerCase()));
  if (patientId) list = list.filter(r => r.patientId === patientId);
  res.json({ count: list.length, studies: list });
});

router.get("/stats", (req, res) => {
  res.json({
    total: RADIOLOGY.length,
    scheduled: RADIOLOGY.filter(r => r.status === "scheduled").length,
    inProgress: RADIOLOGY.filter(r => r.status === "in_progress").length,
    awaitingReport: RADIOLOGY.filter(r => r.status === "completed").length,
    reported: RADIOLOGY.filter(r => r.status === "reported").length,
  });
});

router.get("/:id", (req, res) => {
  const study = RADIOLOGY.find(r => r.id === req.params.id);
  if (!study) return res.status(404).json({ error: "Study not found" });
  const patient = PATIENTS.find(p => p.id === study.patientId);
  res.json({ ...study, patient: patient ? { id: patient.id, name: `${patient.firstName} ${patient.lastName}`, mrn: patient.mrn } : null });
});

router.post("/", (req, res) => {
  const { patientId, modality, bodyPart, priority, orderedBy } = req.body;
  if (!patientId || !modality) return res.status(400).json({ error: "patientId and modality required" });
  const study = {
    id: `RAD${String(RADIOLOGY.length + 1).padStart(3, "0")}`,
    patientId, modality, bodyPart: bodyPart || "Unspecified", priority: priority || "routine",
    orderedBy: orderedBy || req.user.id, status: "scheduled",
    scheduledAt: new Date().toISOString().split("T")[0], reportedAt: null, findings: null,
    radiologist: null,
  };
  RADIOLOGY.push(study);
  res.status(201).json(study);
});

router.patch("/:id", (req, res) => {
  const idx = RADIOLOGY.findIndex(r => r.id === req.params.id);
  if (idx < 0) return res.status(404).json({ error: "Study not found" });
  RADIOLOGY[idx] = { ...RADIOLOGY[idx], ...req.body };
  res.json(RADIOLOGY[idx]);
});

module.exports = router;
