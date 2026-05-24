require("dotenv").config();
const path = require("path");
const express = require("express");
const http = require("http");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");
const rateLimit = require("express-rate-limit");
const { Server } = require("socket.io");

const authRouter = require("./routes/auth");
const patientsRouter = require("./routes/patients");
const appointmentsRouter = require("./routes/appointments");
const doctorsRouter = require("./routes/doctors");
const prescriptionsRouter = require("./routes/prescriptions");
const billingRouter = require("./routes/billing");
const dashboardRouter = require("./routes/dashboard");
const labRouter = require("./routes/lab");
const radiologyRouter = require("./routes/radiology");
const pharmacyRouter = require("./routes/pharmacy");
const admissionsRouter = require("./routes/admissions");
const inventoryRouter = require("./routes/inventory");
const staffRouter = require("./routes/staff");
const emergencyRouter = require("./routes/emergency");
const claimsRouter = require("./routes/claims");
const departmentsRouter = require("./routes/departments");
const notificationsRouter = require("./routes/notifications");
const auditRouter = require("./routes/audit");
const reportsRouter = require("./routes/reports");
const searchRouter = require("./routes/search");
const { authMiddleware } = require("./middleware/auth");
const { auditMiddleware } = require("./services/audit");
const { startVitalsStream } = require("./services/vitals");

const app = express();
const server = http.createServer(app);
const io = new Server(server, { cors: { origin: "*" } });

app.use(helmet({ contentSecurityPolicy: false }));
app.use(cors());
app.use(morgan("dev"));
app.use(express.json({ limit: "2mb" }));
app.use(rateLimit({ windowMs: 15 * 60 * 1000, max: 500, standardHeaders: true, legacyHeaders: false }));
app.use(express.static(path.join(__dirname, "..", "public")));

app.get("/api", (req, res) => res.json({
  name: "MediCore Enterprise Hospital Platform",
  version: "2.0.0",
  description: "Enterprise hospital management system — EHR, lab, radiology, pharmacy, billing, HR, and real-time operations",
  modules: ["auth","patients","appointments","doctors","prescriptions","billing","dashboard","lab","radiology","pharmacy","admissions","inventory","staff","emergency","claims","departments","notifications","audit","reports","search"],
  facilities: 3,
  websocket: "Subscribe to vitals:{patientId} or ward:{ward} for live streams",
}));

app.use("/api/auth", authRouter);
app.use("/api", authMiddleware, auditMiddleware);
app.use("/api/patients", patientsRouter);
app.use("/api/appointments", appointmentsRouter);
app.use("/api/doctors", doctorsRouter);
app.use("/api/prescriptions", prescriptionsRouter);
app.use("/api/billing", billingRouter);
app.use("/api/dashboard", dashboardRouter);
app.use("/api/lab", labRouter);
app.use("/api/radiology", radiologyRouter);
app.use("/api/pharmacy", pharmacyRouter);
app.use("/api/admissions", admissionsRouter);
app.use("/api/inventory", inventoryRouter);
app.use("/api/staff", staffRouter);
app.use("/api/emergency", emergencyRouter);
app.use("/api/claims", claimsRouter);
app.use("/api/departments", departmentsRouter);
app.use("/api/notifications", notificationsRouter);
app.use("/api/audit", auditRouter);
app.use("/api/reports", reportsRouter);
app.use("/api/search", searchRouter);

app.get("/", (req, res, next) => {
  if (req.accepts("html")) return res.sendFile(path.join(__dirname, "..", "public", "index.html"));
  next();
});

app.use((err, req, res, next) => res.status(err.status || 500).json({ error: err.message }));

io.on("connection", socket => {
  socket.on("subscribe:vitals", ({ patientId }) => socket.join(`vitals:${patientId}`));
  socket.on("subscribe:ward", ({ ward }) => socket.join(`ward:${ward}`));
  socket.on("disconnect", () => {});
});

startVitalsStream(io);

const PORT = process.env.PORT || 4002;
server.listen(PORT, () => console.log(`MediCore Enterprise Platform on http://localhost:${PORT}`));
module.exports = { app };
