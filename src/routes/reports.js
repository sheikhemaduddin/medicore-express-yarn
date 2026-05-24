const router = require("express").Router();
const {
  PATIENTS, DOCTORS, APPOINTMENTS, BILLING, LAB_ORDERS, RADIOLOGY,
  ADMISSIONS, EMERGENCY, CLAIMS, PHARMACY, INVENTORY,
} = require("../data/seed");

router.get("/executive", (req, res) => {
  const revenue = BILLING.reduce((s, b) => s + b.total, 0);
  const collected = BILLING.filter(b => b.status === "paid").reduce((s, b) => s + b.total, 0);
  res.json({
    patients: { total: PATIENTS.length, admitted: PATIENTS.filter(p => ["admitted","critical","stable","observation"].includes(p.status)).length },
    revenue: { total: +revenue.toFixed(2), collected: +collected.toFixed(2), collectionRate: +(collected / revenue * 100).toFixed(1) },
    operations: { appointments: APPOINTMENTS.length, labOrders: LAB_ORDERS.length, imagingStudies: RADIOLOGY.length, edCases: EMERGENCY.length },
    claims: { total: CLAIMS.length, pending: CLAIMS.filter(c => ["submitted","processing"].includes(c.status)).length },
    pharmacy: { lowStock: PHARMACY.filter(p => p.stock <= p.reorderLevel).length },
    inventory: { lowStock: INVENTORY.filter(i => i.stock <= i.reorderLevel).length },
  });
});

router.get("/clinical", (req, res) => {
  res.json({
    lab: { total: LAB_ORDERS.length, pending: LAB_ORDERS.filter(l => l.status !== "completed").length, stat: LAB_ORDERS.filter(l => l.priority === "stat").length },
    radiology: { total: RADIOLOGY.length, pending: RADIOLOGY.filter(r => r.status !== "reported").length },
    admissions: { active: ADMISSIONS.filter(a => a.status === "active").length, pendingDischarge: ADMISSIONS.filter(a => a.status === "pending_discharge").length },
    emergency: { active: EMERGENCY.filter(e => !["discharged","left_ama"].includes(e.status)).length },
    doctors: { total: DOCTORS.length, onDuty: DOCTORS.filter(d => d.status === "on_duty").length },
  });
});

router.get("/financial", (req, res) => {
  const byStatus = {};
  BILLING.forEach(b => { byStatus[b.status] = (byStatus[b.status] || 0) + b.total; });
  res.json({
    billing: { total: BILLING.length, byStatus },
    claims: { total: CLAIMS.length, approved: CLAIMS.filter(c => c.status === "approved").length, denied: CLAIMS.filter(c => c.status === "denied").length },
    avgInsuranceCoverage: +(BILLING.reduce((s, b) => s + b.insuranceCoverage, 0) / BILLING.length).toFixed(1),
  });
});

module.exports = router;
