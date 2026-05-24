const router = require("express").Router();
const {
  PATIENTS, DOCTORS, APPOINTMENTS, BILLING, LAB_ORDERS, RADIOLOGY,
  ADMISSIONS, EMERGENCY, CLAIMS, PHARMACY, INVENTORY, WARDS, STAFF,
} = require("../data/seed");

router.get("/", (req, res) => {
  const admitted = PATIENTS.filter(p => ["admitted","critical","stable","observation"].includes(p.status)).length;
  const critical = PATIENTS.filter(p => p.status === "critical").length;
  const bedOccupancy = {};
  WARDS.forEach(w => {
    const wardPatients = PATIENTS.filter(p => p.ward === w.name && ["admitted","critical","stable","observation"].includes(p.status)).length;
    bedOccupancy[w.name] = { total: w.total, occupied: wardPatients, facility: w.facility };
  });
  const today = new Date().toISOString().split("T")[0];
  const todayAppts = APPOINTMENTS.filter(a => a.date === today).length;
  const pendingBilling = BILLING.filter(b => ["pending","partial","overdue"].includes(b.status)).reduce((a, b) => a + b.total, 0);
  const edActive = EMERGENCY.filter(e => !["discharged","left_ama","transferred"].includes(e.status)).length;
  const labPending = LAB_ORDERS.filter(l => l.status !== "completed").length;
  const lowStock = PHARMACY.filter(p => p.stock <= p.reorderLevel).length;

  res.json({
    patients: { total: PATIENTS.length, admitted, critical, outpatient: PATIENTS.filter(p => p.status === "outpatient").length },
    doctors: { total: DOCTORS.length, onDuty: DOCTORS.filter(d => d.status === "on_duty").length },
    staff: { total: STAFF.length },
    appointments: { today: todayAppts, total: APPOINTMENTS.length, scheduled: APPOINTMENTS.filter(a => a.status === "scheduled").length },
    bedOccupancy,
    pendingBilling: +pendingBilling.toFixed(2),
    emergency: { active: edActive, waiting: EMERGENCY.filter(e => e.status === "waiting").length },
    lab: { pending: labPending, stat: LAB_ORDERS.filter(l => l.priority === "stat" && l.status !== "completed").length },
    radiology: { pending: RADIOLOGY.filter(r => r.status !== "reported").length },
    admissions: { active: ADMISSIONS.filter(a => a.status === "active").length },
    claims: { pending: CLAIMS.filter(c => ["submitted","processing"].includes(c.status)).length },
    pharmacy: { lowStock },
    inventory: { lowStock: INVENTORY.filter(i => i.stock <= i.reorderLevel).length },
  });
});

router.get("/admissions", (req, res) => {
  const days = ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"];
  res.json(days.map((d, i) => ({
    day: d,
    admissions: Math.floor(8 + Math.random() * 12),
    discharges: Math.floor(5 + Math.random() * 10),
    edVisits: Math.floor(15 + Math.random() * 20),
  })));
});

router.get("/diagnoses", (req, res) => {
  const counts = {};
  ADMISSIONS.forEach(a => { counts[a.diagnosis] = (counts[a.diagnosis] || 0) + 1; });
  PATIENTS.forEach(p => p.conditions.forEach(c => { counts[c] = (counts[c] || 0) + 1; }));
  const sorted = Object.entries(counts).sort((a, b) => b[1] - a[1]).slice(0, 10);
  res.json(sorted.map(([condition, count]) => ({ condition, count })));
});

router.get("/revenue", (req, res) => {
  const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
  res.json(months.map(m => ({
    month: m,
    revenue: Math.floor(800000 + Math.random() * 400000),
    expenses: Math.floor(600000 + Math.random() * 300000),
    claims: Math.floor(200 + Math.random() * 150),
  })));
});

module.exports = router;
