const router = require("express").Router();
const { BILLING } = require("../data/seed");
router.get("/", (req, res) => {
  const { patientId, status } = req.query;
  let list = [...BILLING];
  if (patientId) list = list.filter(b => b.patientId === patientId);
  if (status) list = list.filter(b => b.status === status);
  res.json({ count: list.length, bills: list.map(b => ({ ...b, patientPortion: +(b.total * (1 - b.insuranceCoverage/100)).toFixed(2) })) });
});
router.get("/:id", (req, res) => {
  const bill = BILLING.find(b => b.id === req.params.id);
  if (!bill) return res.status(404).json({ error: "Bill not found" });
  res.json({ ...bill, patientPortion: +(bill.total * (1 - bill.insuranceCoverage/100)).toFixed(2) });
});
module.exports = router;