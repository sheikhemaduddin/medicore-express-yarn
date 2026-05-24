# MediCore Enterprise — Hospital Management Platform

Full-scale enterprise hospital management system with EHR, lab, radiology, pharmacy, billing, HR, supply chain, and real-time operations across 3 facilities.

## Platform Overview

| Module | Description |
|--------|-------------|
| **Executive Dashboard** | KPIs, bed occupancy, revenue trends, ED/lab alerts |
| **Patients & EHR** | 60 patient records with insurance, allergies, live vitals |
| **Admissions (ADT)** | Admission, discharge & transfer workflow |
| **Emergency Dept** | ED tracking board with ESI triage levels |
| **Laboratory** | 40+ lab orders with priorities and results |
| **Radiology** | Imaging studies with reporting workflow |
| **Pharmacy** | Formulary inventory, dispensing queue |
| **Billing & Claims** | Revenue cycle with insurance claims |
| **Staff & HR** | 12 staff roles, schedules, directory |
| **Departments** | 15 departments across 3 facilities, 12 wards |
| **Supply Chain** | Medical supplies + biomedical equipment |
| **Audit Trail** | HIPAA-style activity logging |
| **Reports** | Executive, clinical & financial analytics |
| **Global Search** | Cross-module patient/doctor/lab search |

## Setup

```bash
npm install
cp .env.example .env
npm run dev      # http://localhost:4002
```

## Demo Credentials

All accounts use password: `password123`

| Role | Email |
|------|-------|
| Admin | admin@medicore.com |
| Doctor | dr.chen@medicore.com |
| Nurse | nurse@medicore.com |
| Pharmacist | pharmacy@medicore.com |
| Lab Tech | lab@medicore.com |
| Billing | billing@medicore.com |

## API Modules

```
/api/auth          /api/patients       /api/admissions
/api/appointments  /api/doctors        /api/emergency
/api/lab           /api/radiology      /api/pharmacy
/api/prescriptions /api/billing        /api/claims
/api/staff         /api/departments    /api/inventory
/api/dashboard     /api/reports        /api/audit
/api/notifications /api/search
```

WebSocket: subscribe to `vitals:{patientId}` for live patient vitals (every 3s).

## Architecture

- **Backend:** Express 4, Socket.IO, JWT auth, rate limiting, audit middleware
- **Data:** In-memory seed with programmatic generators (60 patients, 18 doctors, 40 lab orders, etc.)
- **Frontend:** Enterprise SPA with role-based navigation, global search, notifications
- **Roles:** admin, doctor, nurse, pharmacist, lab_tech, radiologist, billing, hr, receptionist
