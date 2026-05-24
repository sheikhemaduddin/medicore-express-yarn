const router = require("express").Router();
const {
  PATIENTS, DOCTORS, APPOINTMENTS, PRESCRIPTIONS, BILLING, LAB_ORDERS,
} = require("../data/seed");

router.get("/", (req, res) => {
  const { q } = req.query;
  if (!q || q.length < 2) return res.status(400).json({ error: "Query must be at least 2 characters" });
  const term = q.toLowerCase();
  const patients = PATIENTS.filter(p =>
    `${p.firstName} ${p.lastName} ${p.mrn}`.toLowerCase().includes(term)
  ).slice(0, 10).map(p => ({ type: "patient", id: p.id, label: `${p.firstName} ${p.lastName}`, sub: p.mrn, ward: p.ward }));
  const doctors = DOCTORS.filter(d =>
    d.name.toLowerCase().includes(term) || d.specialty.toLowerCase().includes(term)
  ).slice(0, 5).map(d => ({ type: "doctor", id: d.id, label: d.name, sub: d.specialty }));
  const appointments = APPOINTMENTS.filter(a => a.id.toLowerCase().includes(term)).slice(0, 5)
    .map(a => ({ type: "appointment", id: a.id, label: a.id, sub: `${a.date} ${a.time}` }));
  const prescriptions = PRESCRIPTIONS.filter(r => r.drug.toLowerCase().includes(term)).slice(0, 5)
    .map(r => ({ type: "prescription", id: r.id, label: r.drug, sub: r.patientId }));
  const bills = BILLING.filter(b => b.id.toLowerCase().includes(term)).slice(0, 5)
    .map(b => ({ type: "billing", id: b.id, label: b.id, sub: `$${b.total}` }));
  const labs = LAB_ORDERS.filter(l => l.test.toLowerCase().includes(term) || l.id.toLowerCase().includes(term)).slice(0, 5)
    .map(l => ({ type: "lab", id: l.id, label: l.test, sub: l.id }));
  res.json({ query: q, results: [...patients, ...doctors, ...appointments, ...prescriptions, ...bills, ...labs] });
});

module.exports = router;
