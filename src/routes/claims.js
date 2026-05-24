const router = require("express").Router();
const { CLAIMS, PATIENTS } = require("../data/seed");

router.get("/", (req, res) => {
  const { status, provider } = req.query;
  let list = [...CLAIMS];
  if (status) list = list.filter(c => c.status === status);
  if (provider) list = list.filter(c => c.provider === provider);
  res.json({ count: list.length, claims: list });
});

router.get("/stats", (req, res) => {
  const pending = CLAIMS.filter(c => ["submitted","processing","appealed"].includes(c.status)).length;
  const approved = CLAIMS.filter(c => c.status === "approved").length;
  const denied = CLAIMS.filter(c => c.status === "denied").length;
  const totalAmount = CLAIMS.reduce((s, c) => s + c.amount, 0);
  const approvedAmount = CLAIMS.filter(c => c.status === "approved").reduce((s, c) => s + c.approvedAmount, 0);
  res.json({ total: CLAIMS.length, pending, approved, denied, totalAmount, approvedAmount });
});

router.get("/:id", (req, res) => {
  const claim = CLAIMS.find(c => c.id === req.params.id);
  if (!claim) return res.status(404).json({ error: "Claim not found" });
  const patient = PATIENTS.find(p => p.id === claim.patientId);
  res.json({ ...claim, patient: patient ? { id: patient.id, name: `${patient.firstName} ${patient.lastName}`, mrn: patient.mrn } : null });
});

router.patch("/:id", (req, res) => {
  const idx = CLAIMS.findIndex(c => c.id === req.params.id);
  if (idx < 0) return res.status(404).json({ error: "Claim not found" });
  CLAIMS[idx] = { ...CLAIMS[idx], ...req.body };
  res.json(CLAIMS[idx]);
});

module.exports = router;
