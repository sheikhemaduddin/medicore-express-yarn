const router = require("express").Router();
const { PHARMACY, PRESCRIPTIONS } = require("../data/seed");

router.get("/inventory", (req, res) => {
  const { category, lowStock } = req.query;
  let list = [...PHARMACY];
  if (category) list = list.filter(p => p.category === category);
  if (lowStock === "true") list = list.filter(p => p.stock <= p.reorderLevel);
  res.json({ count: list.length, inventory: list });
});

router.get("/stats", (req, res) => {
  const lowStock = PHARMACY.filter(p => p.stock <= p.reorderLevel).length;
  const totalValue = PHARMACY.reduce((s, p) => s + p.stock * p.costPerUnit, 0);
  const pendingRx = PRESCRIPTIONS.filter(r => r.pharmacyStatus === "pending").length;
  res.json({ totalItems: PHARMACY.length, lowStock, totalValue: +totalValue.toFixed(2), pendingPrescriptions: pendingRx });
});

router.get("/inventory/:id", (req, res) => {
  const item = PHARMACY.find(p => p.id === req.params.id);
  if (!item) return res.status(404).json({ error: "Item not found" });
  res.json(item);
});

router.patch("/inventory/:id", (req, res) => {
  const idx = PHARMACY.findIndex(p => p.id === req.params.id);
  if (idx < 0) return res.status(404).json({ error: "Item not found" });
  PHARMACY[idx] = { ...PHARMACY[idx], ...req.body };
  res.json(PHARMACY[idx]);
});

router.get("/dispensing", (req, res) => {
  const { status } = req.query;
  let list = PRESCRIPTIONS.filter(r => r.pharmacyStatus);
  if (status) list = list.filter(r => r.pharmacyStatus === status);
  res.json({ count: list.length, prescriptions: list });
});

module.exports = router;
