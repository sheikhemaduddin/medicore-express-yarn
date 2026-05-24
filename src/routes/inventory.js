const router = require("express").Router();
const { INVENTORY, EQUIPMENT } = require("../data/seed");

router.get("/supplies", (req, res) => {
  const { category, lowStock, location } = req.query;
  let list = [...INVENTORY];
  if (category) list = list.filter(i => i.category === category);
  if (lowStock === "true") list = list.filter(i => i.stock <= i.reorderLevel);
  if (location) list = list.filter(i => i.location === location);
  res.json({ count: list.length, supplies: list });
});

router.get("/equipment", (req, res) => {
  const { status, location } = req.query;
  let list = [...EQUIPMENT];
  if (status) list = list.filter(e => e.status === status);
  if (location) list = list.filter(e => e.location === location);
  res.json({ count: list.length, equipment: list });
});

router.get("/stats", (req, res) => {
  const lowStock = INVENTORY.filter(i => i.stock <= i.reorderLevel).length;
  const maintenanceDue = EQUIPMENT.filter(e => e.status === "maintenance" || new Date(e.nextMaintenance) < new Date()).length;
  const totalValue = INVENTORY.reduce((s, i) => s + i.stock * i.costPerUnit, 0);
  res.json({ supplyItems: INVENTORY.length, lowStock, equipmentCount: EQUIPMENT.length, maintenanceDue, totalSupplyValue: +totalValue.toFixed(2) });
});

router.patch("/supplies/:id", (req, res) => {
  const idx = INVENTORY.findIndex(i => i.id === req.params.id);
  if (idx < 0) return res.status(404).json({ error: "Supply not found" });
  INVENTORY[idx] = { ...INVENTORY[idx], ...req.body };
  res.json(INVENTORY[idx]);
});

module.exports = router;
