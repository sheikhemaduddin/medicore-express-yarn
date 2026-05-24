const router = require("express").Router();
const { LAB_ORDERS, PATIENTS } = require("../data/seed");

router.get("/", (req, res) => {
  const { status, priority, patientId, test } = req.query;
  let list = [...LAB_ORDERS];
  if (status) list = list.filter(l => l.status === status);
  if (priority) list = list.filter(l => l.priority === priority);
  if (patientId) list = list.filter(l => l.patientId === patientId);
  if (test) list = list.filter(l => l.test.toLowerCase().includes(test.toLowerCase()));
  res.json({ count: list.length, orders: list });
});

router.get("/stats", (req, res) => {
  const pending = LAB_ORDERS.filter(l => ["ordered","collected","processing"].includes(l.status)).length;
  const stat = LAB_ORDERS.filter(l => l.priority === "stat" && l.status !== "completed").length;
  const completed = LAB_ORDERS.filter(l => l.status === "completed").length;
  res.json({ total: LAB_ORDERS.length, pending, statOrders: stat, completedToday: completed });
});

router.get("/:id", (req, res) => {
  const order = LAB_ORDERS.find(l => l.id === req.params.id);
  if (!order) return res.status(404).json({ error: "Lab order not found" });
  const patient = PATIENTS.find(p => p.id === order.patientId);
  res.json({ ...order, patient: patient ? { id: patient.id, name: `${patient.firstName} ${patient.lastName}`, mrn: patient.mrn } : null });
});

router.post("/", (req, res) => {
  const { patientId, test, priority, orderedBy } = req.body;
  if (!patientId || !test) return res.status(400).json({ error: "patientId and test required" });
  const order = {
    id: `LAB${String(LAB_ORDERS.length + 1).padStart(3, "0")}`,
    patientId, test, priority: priority || "routine", orderedBy: orderedBy || req.user.id,
    status: "ordered", orderedAt: new Date().toISOString().split("T")[0], completedAt: null, results: null,
    facility: "Main Campus",
  };
  LAB_ORDERS.push(order);
  res.status(201).json(order);
});

router.patch("/:id", (req, res) => {
  const idx = LAB_ORDERS.findIndex(l => l.id === req.params.id);
  if (idx < 0) return res.status(404).json({ error: "Lab order not found" });
  LAB_ORDERS[idx] = { ...LAB_ORDERS[idx], ...req.body };
  res.json(LAB_ORDERS[idx]);
});

module.exports = router;
