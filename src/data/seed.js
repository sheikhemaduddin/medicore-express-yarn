const {
  WARDS, generateDoctors, generatePatients, generateAppointments, generatePrescriptions,
  generateBilling, generateLabOrders, generateRadiology, generatePharmacyInventory,
  generateAdmissions, generateInventory, generateEmergencyCases, generateClaims,
  generateSchedules, generateNotifications, generateAuditLog, generateEquipment,
} = require("./generators");

const PW = "$2a$10$pWJpb9qbUqu7L3Pzgq2lj.hUVwSjbU7FZnUIL3/SIcEYogMQ.xJwK"; // password123

exports.STAFF = [
  { id: "s1", email: "dr.chen@medicore.com", password: PW, role: "doctor", name: "Dr. Sarah Chen", dept: "Cardiology", license: "MD-1001", facility: "Main Campus" },
  { id: "s2", email: "admin@medicore.com", password: PW, role: "admin", name: "Admin User", dept: "Administration", license: null, facility: "Main Campus" },
  { id: "s3", email: "nurse@medicore.com", password: PW, role: "nurse", name: "Nurse Williams", dept: "General Medicine", license: "RN-2203", facility: "Main Campus" },
  { id: "s4", email: "pharmacy@medicore.com", password: PW, role: "pharmacist", name: "Alex Rivera", dept: "Pharmacy", license: "RPh-3301", facility: "Main Campus" },
  { id: "s5", email: "lab@medicore.com", password: PW, role: "lab_tech", name: "Jordan Lee", dept: "Laboratory", license: "MLT-4402", facility: "Main Campus" },
  { id: "s6", email: "radiology@medicore.com", password: PW, role: "radiologist", name: "Dr. Kim Radiologist", dept: "Radiology", license: "MD-5501", facility: "Main Campus" },
  { id: "s7", email: "billing@medicore.com", password: PW, role: "billing", name: "Patricia Moore", dept: "Revenue Cycle", license: null, facility: "Main Campus" },
  { id: "s8", email: "hr@medicore.com", password: PW, role: "hr", name: "Robert Hayes", dept: "Human Resources", license: null, facility: "Main Campus" },
  { id: "s9", email: "reception@medicore.com", password: PW, role: "receptionist", name: "Emily Clark", dept: "Front Desk", license: null, facility: "Main Campus" },
  { id: "s10", email: "it@medicore.com", password: PW, role: "admin", name: "IT Administrator", dept: "Information Systems", license: null, facility: "Main Campus" },
  { id: "s11", email: "dr.webb@medicore.com", password: PW, role: "doctor", name: "Dr. Marcus Webb", dept: "General Medicine", license: "MD-1042", facility: "Main Campus" },
  { id: "s12", email: "nurse.icu@medicore.com", password: PW, role: "nurse", name: "Nurse Thompson", dept: "ICU", license: "RN-2208", facility: "Main Campus" },
];

exports.DEPARTMENTS = [
  { id: "DEPT01", name: "Administration", head: "Admin User", staff: 12, budget: 2400000, facility: "Main Campus" },
  { id: "DEPT02", name: "Cardiology", head: "Dr. Sarah Chen", staff: 45, budget: 8500000, facility: "Main Campus" },
  { id: "DEPT03", name: "General Medicine", head: "Dr. Marcus Webb", staff: 62, budget: 9200000, facility: "Main Campus" },
  { id: "DEPT04", name: "Emergency", head: "Dr. Emergency Chief", staff: 38, budget: 6800000, facility: "Main Campus" },
  { id: "DEPT05", name: "ICU", head: "Dr. ICU Director", staff: 28, budget: 7200000, facility: "Main Campus" },
  { id: "DEPT06", name: "Laboratory", head: "Jordan Lee", staff: 22, budget: 3100000, facility: "Main Campus" },
  { id: "DEPT07", name: "Radiology", head: "Dr. Kim Radiologist", staff: 18, budget: 5400000, facility: "Main Campus" },
  { id: "DEPT08", name: "Pharmacy", head: "Alex Rivera", staff: 16, budget: 4200000, facility: "Main Campus" },
  { id: "DEPT09", name: "Surgery", head: "Dr. Surgery Chief", staff: 34, budget: 11000000, facility: "Main Campus" },
  { id: "DEPT10", name: "Maternity", head: "Dr. Aisha Okonkwo", staff: 24, budget: 4800000, facility: "Main Campus" },
  { id: "DEPT11", name: "Oncology", head: "Dr. Oncology Lead", staff: 20, budget: 6500000, facility: "North Wing" },
  { id: "DEPT12", name: "Revenue Cycle", head: "Patricia Moore", staff: 14, budget: 1800000, facility: "Main Campus" },
  { id: "DEPT13", name: "Human Resources", head: "Robert Hayes", staff: 8, budget: 1200000, facility: "Main Campus" },
  { id: "DEPT14", name: "Information Systems", head: "IT Administrator", staff: 10, budget: 3500000, facility: "Main Campus" },
  { id: "DEPT15", name: "Rehabilitation", head: "Dr. Rehab Director", staff: 15, budget: 2900000, facility: "South Pavilion" },
];

exports.FACILITIES = [
  { id: "F01", name: "Main Campus", address: "1000 Medical Center Dr, New York, NY", beds: 280, erLevel: "Level I Trauma", phone: "555-1000" },
  { id: "F02", name: "North Wing", address: "1050 Medical Center Dr, New York, NY", beds: 80, erLevel: "Urgent Care", phone: "555-1001" },
  { id: "F03", name: "South Pavilion", address: "1100 Medical Center Dr, New York, NY", beds: 60, erLevel: "Rehab & Outpatient", phone: "555-1002" },
];

exports.WARDS = WARDS;

const DOCTORS = generateDoctors(18);
exports.DOCTORS = DOCTORS;

const PATIENTS = generatePatients(60, DOCTORS);
exports.PATIENTS = PATIENTS;

exports.APPOINTMENTS = generateAppointments(45, PATIENTS, DOCTORS);
exports.PRESCRIPTIONS = generatePrescriptions(35, PATIENTS, DOCTORS);
exports.BILLING = generateBilling(25, PATIENTS);
exports.LAB_ORDERS = generateLabOrders(40, PATIENTS, DOCTORS);
exports.RADIOLOGY = generateRadiology(30, PATIENTS, DOCTORS);
exports.PHARMACY = generatePharmacyInventory();
exports.ADMISSIONS = generateAdmissions(35, PATIENTS);
exports.INVENTORY = generateInventory();
exports.EMERGENCY = generateEmergencyCases(20, PATIENTS);
exports.CLAIMS = generateClaims(18, PATIENTS, exports.BILLING);
exports.SCHEDULES = generateSchedules(exports.STAFF);
exports.NOTIFICATIONS = generateNotifications();
exports.AUDIT_LOG = generateAuditLog(50, exports.STAFF);
exports.EQUIPMENT = generateEquipment();

exports.ROLE_PERMISSIONS = {
  admin: ["*"],
  doctor: ["patients", "appointments", "prescriptions", "lab", "radiology", "admissions", "emergency", "dashboard"],
  nurse: ["patients", "appointments", "admissions", "emergency", "dashboard", "vitals"],
  pharmacist: ["pharmacy", "prescriptions", "patients", "dashboard"],
  lab_tech: ["lab", "patients", "dashboard"],
  radiologist: ["radiology", "patients", "dashboard"],
  billing: ["billing", "claims", "patients", "dashboard"],
  hr: ["staff", "departments", "schedules", "dashboard"],
  receptionist: ["patients", "appointments", "admissions", "dashboard"],
};
