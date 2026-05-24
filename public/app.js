(() => {
  "use strict";

  const $ = (s, p = document) => p.querySelector(s);
  const $$ = (s, p = document) => [...p.querySelectorAll(s)];

  let TOKEN = localStorage.getItem("medicore_token");
  let USER = JSON.parse(localStorage.getItem("medicore_user") || "null");
  let socket = null;
  let currentVitalsSub = null;
  let patientMap = {};
  let doctorMap = {};

  const TITLES = {
    dashboard: "Executive Dashboard", reports: "Reports & Analytics", patients: "Patients & EHR",
    admissions: "Admissions (ADT)", emergency: "Emergency Department", appointments: "Appointments",
    doctors: "Physicians", lab: "Laboratory", radiology: "Radiology / Imaging",
    prescriptions: "Prescriptions", pharmacy: "Pharmacy Inventory", billing: "Billing",
    claims: "Insurance Claims", staff: "Staff & HR", departments: "Departments",
    inventory: "Supply Chain", audit: "Audit Trail",
  };

  const api = async (path, opts = {}) => {
    const res = await fetch(`/api${path}`, {
      headers: { "Content-Type": "application/json", ...(TOKEN ? { Authorization: `Bearer ${TOKEN}` } : {}) },
      ...opts,
    });
    if (res.status === 401) { logout(); throw new Error("Session expired"); }
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || "Request failed");
    return data;
  };

  const fmtMoney = (n) => "$" + Number(n).toLocaleString(undefined, { minimumFractionDigits: 0, maximumFractionDigits: 0 });
  const fmtTime = (iso) => iso ? new Date(iso).toLocaleString() : "—";
  const pName = (id) => patientMap[id] || id;
  const dName = (id) => doctorMap[id] || id;

  function statusBadge(s) {
    const map = {
      admitted: "info", critical: "danger", stable: "success", outpatient: "neutral", discharged: "neutral", observation: "info",
      scheduled: "info", completed: "success", in_progress: "warning", cancelled: "neutral", no_show: "neutral",
      active: "success", pending: "warning", partial: "warning", paid: "success", overdue: "danger", submitted: "info",
      ordered: "info", collected: "warning", processing: "warning", reported: "success", stat: "danger",
      waiting: "warning", in_treatment: "info", approved: "success", denied: "danger", appealed: "warning",
      pending_discharge: "warning", dispensed: "success", maintenance: "warning", operational: "success",
    };
    return `<span class="badge badge-${map[s] || "neutral"}">${(s || "").replace(/_/g, " ")}</span>`;
  }

  async function loadLookups() {
    try {
      const [p, d] = await Promise.all([api("/patients"), api("/doctors")]);
      patientMap = Object.fromEntries(p.patients.map(x => [x.id, `${x.firstName} ${x.lastName} (${x.mrn})`]));
      doctorMap = Object.fromEntries(d.doctors.map(x => [x.id, x.name]));
    } catch { /* ignore */ }
  }

  // ── Auth ──────────────────────────────────────────────
  function showLogin() { $("#login-screen").classList.remove("hidden"); $("#app").classList.add("hidden"); }

  function showApp() {
    $("#login-screen").classList.add("hidden");
    $("#app").classList.remove("hidden");
    $("#user-badge").innerHTML = `<strong>${USER.name}</strong><small>${USER.role} · ${USER.dept}</small>`;
    applyRoleNav();
    connectSocket();
    loadNotifications();
    loadLookups();
    navigate("dashboard");
  }

  function logout() {
    TOKEN = USER = null;
    localStorage.removeItem("medicore_token");
    localStorage.removeItem("medicore_user");
    if (socket) socket.disconnect();
    showLogin();
  }

  function applyRoleNav() {
    $$(".nav-section").forEach(sec => {
      const roles = sec.dataset.roles;
      if (roles === "all") return;
      const allowed = roles.split(",").includes(USER.role) || USER.role === "admin";
      sec.classList.toggle("hidden", !allowed);
    });
  const billingSec = $$(".nav-section").find(s => s.dataset.roles === "admin,billing");
    if (billingSec && USER.role === "admin") billingSec.classList.remove("hidden");
  }

  $("#login-form").addEventListener("submit", async (e) => {
    e.preventDefault();
    const btn = $("#login-btn"), errEl = $("#login-error");
    btn.disabled = true; btn.textContent = "Signing in…"; errEl.classList.add("hidden");
    try {
      const data = await fetch("/api/auth/login", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: $("#email").value, password: $("#password").value }),
      }).then(r => r.json());
      if (data.error) throw new Error(data.error);
      TOKEN = data.token; USER = data.user;
      localStorage.setItem("medicore_token", TOKEN);
      localStorage.setItem("medicore_user", JSON.stringify(USER));
      showApp();
    } catch (err) { errEl.textContent = err.message; errEl.classList.remove("hidden"); }
    finally { btn.disabled = false; btn.textContent = "Sign In"; }
  });

  $$(".account-chip").forEach(b => b.addEventListener("click", () => { $("#email").value = b.dataset.email; $("#password").value = "password123"; }));
  $("#logout-btn").addEventListener("click", logout);

  // ── Socket ────────────────────────────────────────────
  function connectSocket() { socket = io(); }
  function subscribeVitals(patientId) {
    if (currentVitalsSub) socket.emit("subscribe:vitals", { patientId: "__none" });
    socket.emit("subscribe:vitals", { patientId });
    currentVitalsSub = patientId;
  }

  // ── Notifications ─────────────────────────────────────
  async function loadNotifications() {
    try {
      const data = await api("/notifications?unread=true");
      const badge = $("#notif-count");
      if (data.unreadCount > 0) { badge.textContent = data.unreadCount; badge.classList.remove("hidden"); }
      else badge.classList.add("hidden");
      window._notifications = data.notifications;
    } catch { /* ignore */ }
  }

  $("#notif-btn").addEventListener("click", () => {
    const panel = $("#notif-panel");
    if (panel.classList.contains("hidden")) {
      const notifs = window._notifications || [];
      panel.innerHTML = notifs.length ? notifs.map(n => `
        <div class="notif-item ${n.read ? "" : "unread"} ${n.type}">
          <strong>${n.type.toUpperCase()}</strong> · ${n.module}<br>${n.msg}
          <div style="font-size:.6875rem;color:var(--text-secondary);margin-top:4px">${fmtTime(n.timestamp)}</div>
        </div>`).join("") : '<div class="notif-item">No notifications</div>';
      panel.classList.remove("hidden");
    } else panel.classList.add("hidden");
  });
  document.addEventListener("click", (e) => { if (!e.target.closest("#notif-btn") && !e.target.closest("#notif-panel")) $("#notif-panel").classList.add("hidden"); });

  // ── Global Search ─────────────────────────────────────
  let searchTimer;
  $("#global-search").addEventListener("input", (e) => {
    clearTimeout(searchTimer);
    const q = e.target.value.trim();
    const dd = $("#search-results");
    if (q.length < 2) { dd.classList.add("hidden"); return; }
    searchTimer = setTimeout(async () => {
      try {
        const data = await api(`/search?q=${encodeURIComponent(q)}`);
        dd.innerHTML = data.results.length ? data.results.map(r => `
          <div class="search-item" data-type="${r.type}" data-id="${r.id}">
            <strong>${r.label}</strong><small>${r.type} · ${r.sub || ""}</small>
          </div>`).join("") : '<div class="search-item">No results</div>';
        dd.classList.remove("hidden");
        $$(".search-item[data-id]", dd).forEach(el => el.addEventListener("click", () => {
          const map = { patient: "patients", doctor: "doctors", lab: "lab", billing: "billing", appointment: "appointments", prescription: "prescriptions" };
          navigate(map[el.dataset.type] || "dashboard", el.dataset.id);
          dd.classList.add("hidden");
          e.target.value = "";
        }));
      } catch { dd.classList.add("hidden"); }
    }, 300);
  });

  // ── Navigation ────────────────────────────────────────
  function navigate(page, detail) {
    $$(".sidebar-nav a").forEach(a => a.classList.toggle("active", a.dataset.page === page));
    $("#page-title").textContent = TITLES[page] || page;
    $("#live-indicator").classList.add("hidden");
    currentVitalsSub = null;
    if (socket) socket.off("vitals:update");
    const content = $("#page-content");
    content.innerHTML = '<div class="loader"><div class="spinner"></div>Loading…</div>';
    const pages = {
      dashboard: renderDashboard, reports: renderReports, patients: renderPatients,
      admissions: renderAdmissions, emergency: renderEmergency, appointments: renderAppointments,
      doctors: renderDoctors, lab: renderLab, radiology: renderRadiology,
      prescriptions: renderPrescriptions, pharmacy: renderPharmacy, billing: renderBilling,
      claims: renderClaims, staff: renderStaff, departments: renderDepartments,
      inventory: renderInventory, audit: renderAudit,
    };
    if (pages[page]) pages[page](content, detail);
  }

  $$(".sidebar-nav a").forEach(a => a.addEventListener("click", (e) => { e.preventDefault(); navigate(a.dataset.page); }));

  // ── Dashboard ─────────────────────────────────────────
  async function renderDashboard(el) {
    try {
      const [dash, admissions, diagnoses, revenue] = await Promise.all([
        api("/dashboard"), api("/dashboard/admissions"), api("/dashboard/diagnoses"), api("/dashboard/revenue"),
      ]);
      const p = dash.patients;
      const maxDiag = Math.max(...diagnoses.map(d => d.count), 1);
      el.innerHTML = `
        <div class="page-header"><p>Real-time hospital operations across 3 facilities · ${dash.staff.total} staff · ${Object.keys(dash.bedOccupancy).length} wards</p></div>
        <div class="stats-grid">
          <div class="stat-card accent"><div class="label">Total Patients</div><div class="value">${p.total}</div><div class="sub">${p.admitted} in-house · ${p.critical} critical</div></div>
          <div class="stat-card"><div class="label">Physicians On Duty</div><div class="value">${dash.doctors.onDuty}</div><div class="sub">${dash.doctors.total} total physicians</div></div>
          <div class="stat-card warning"><div class="label">ED Active Cases</div><div class="value">${dash.emergency.active}</div><div class="sub">${dash.emergency.waiting} waiting triage</div></div>
          <div class="stat-card danger"><div class="label">STAT Lab Orders</div><div class="value">${dash.lab.stat}</div><div class="sub">${dash.lab.pending} pending total</div></div>
          <div class="stat-card"><div class="label">Today's Appointments</div><div class="value">${dash.appointments.today}</div><div class="sub">${dash.appointments.scheduled} scheduled</div></div>
          <div class="stat-card warning"><div class="label">Pending Billing</div><div class="value">${fmtMoney(dash.pendingBilling)}</div><div class="sub">${dash.claims.pending} claims pending</div></div>
          <div class="stat-card"><div class="label">Active Admissions</div><div class="value">${dash.admissions.active}</div><div class="sub">ADT workflow</div></div>
          <div class="stat-card danger"><div class="label">Low Stock Alerts</div><div class="value">${dash.pharmacy.lowStock + dash.inventory.lowStock}</div><div class="sub">Pharmacy + supplies</div></div>
        </div>

        <div class="grid-2">
          <div class="card"><div class="card-header">Bed Occupancy — All Wards</div><div class="card-body">
            <div class="occupancy-grid">${Object.entries(dash.bedOccupancy).map(([ward, d]) => {
              const pct = Math.round(d.occupied / d.total * 100);
              return `<div class="occ-card"><div class="occ-label">${ward}</div><div class="occ-bar"><div class="occ-fill ${pct > 85 ? "high" : pct > 70 ? "medium" : ""}" style="width:${pct}%"></div></div><div class="occ-text">${d.occupied}/${d.total} (${pct}%) · ${d.facility}</div></div>`;
            }).join("")}</div>
          </div></div>
          <div class="card"><div class="card-header">Top Diagnoses & Conditions</div><div class="card-body">
            ${diagnoses.slice(0, 8).map(d => `<div class="diag-bar-row"><div class="diag-label">${d.condition}</div><div class="diag-track"><div class="diag-fill" style="width:${Math.round(d.count / maxDiag * 100)}%">${d.count}</div></div></div>`).join("")}
          </div></div>
        </div>

        <div class="grid-2">
          <div class="card"><div class="card-header">Weekly Volume</div><div class="card-body table-wrap"><table>
            <thead><tr><th>Day</th><th>Admissions</th><th>Discharges</th><th>ED Visits</th><th>Net</th></tr></thead>
            <tbody>${admissions.map(d => `<tr><td><strong>${d.day}</strong></td><td>${d.admissions}</td><td>${d.discharges}</td><td>${d.edVisits}</td><td style="color:${d.admissions - d.discharges >= 0 ? "var(--success)" : "var(--danger)"}">${d.admissions - d.discharges >= 0 ? "+" : ""}${d.admissions - d.discharges}</td></tr>`).join("")}</tbody>
          </table></div></div>
          <div class="card"><div class="card-header">Revenue Trend (YTD)</div><div class="card-body">
            ${revenue.slice(0, 6).map(r => {
              const margin = Math.round((r.revenue - r.expenses) / r.revenue * 100);
              return `<div class="diag-bar-row"><div class="diag-label">${r.month}</div><div class="diag-track"><div class="diag-fill" style="width:${Math.round(r.revenue / 1200000 * 100)}%;background:var(--success)">${fmtMoney(r.revenue)}</div></div></div>`;
            }).join("")}
          </div></div>
        </div>`;
    } catch (err) { el.innerHTML = `<p class="error-msg">${err.message}</p>`; }
  }

  // ── Patients ──────────────────────────────────────────
  async function renderPatients(el, detail) {
    if (detail) return renderPatientDetail(el, detail);
    try {
      const data = await api("/patients");
      el.innerHTML = `
        <div class="page-header"><p>${data.count} patient records · EHR integrated</p></div>
        <div class="filter-bar"><input type="text" id="patient-search" placeholder="Search by name or MRN…" style="flex:1">
          <select id="ward-filter"><option value="">All Wards</option>${[...new Set(data.patients.map(p => p.ward))].map(w => `<option>${w}</option>`).join("")}</select>
          <select id="status-filter"><option value="">All Statuses</option><option>admitted</option><option>critical</option><option>stable</option><option>outpatient</option></select>
        </div>
        <div class="card"><div class="table-wrap"><table>
          <thead><tr><th>MRN</th><th>Name</th><th>Ward</th><th>Bed</th><th>Status</th><th>Insurance</th><th>Physician</th></tr></thead>
          <tbody id="patients-body">${patientRows(data.patients)}</tbody>
        </table></div></div>`;
      const refresh = async () => {
        const q = $("#patient-search").value.trim();
        const ward = $("#ward-filter").value;
        const status = $("#status-filter").value;
        let path = "/patients?";
        if (q) path += `q=${encodeURIComponent(q)}&`;
        if (ward) path += `ward=${encodeURIComponent(ward)}&`;
        if (status) path += `status=${status}&`;
        const d = await api(path);
        $("#patients-body").innerHTML = patientRows(d.patients);
        bindPatientLinks();
      };
      $("#patient-search").addEventListener("input", refresh);
      $("#ward-filter").addEventListener("change", refresh);
      $("#status-filter").addEventListener("change", refresh);
      bindPatientLinks();
    } catch (err) { el.innerHTML = `<p class="error-msg">${err.message}</p>`; }
  }

  function patientRows(patients) {
    return patients.map(p => `<tr>
      <td><a href="#" class="link patient-link" data-id="${p.id}">${p.mrn}</a></td>
      <td>${p.firstName} ${p.lastName}</td><td>${p.ward}</td><td>${p.bed || "—"}</td>
      <td>${statusBadge(p.status)}</td><td>${p.insuranceProvider || "—"}</td><td>${dName(p.doctorId)}</td>
    </tr>`).join("");
  }

  function bindPatientLinks() {
    $$(".patient-link").forEach(a => a.addEventListener("click", (e) => { e.preventDefault(); navigate("patients", a.dataset.id); }));
  }

  async function renderPatientDetail(el, id) {
    try {
      const [patient, vitalsData] = await Promise.all([api(`/patients/${id}`), api(`/patients/${id}/vitals`)]);
      const p = patient;
      const latest = vitalsData.vitals[vitalsData.vitals.length - 1];
      el.innerHTML = `
        <a class="back-link" id="back-patients">&larr; All Patients</a>
        <div class="detail-header">
          <div class="detail-avatar">${p.firstName[0]}${p.lastName[0]}</div>
          <div class="detail-meta"><strong>${p.firstName} ${p.lastName}</strong>
            ${p.mrn} · ${p.gender === "M" ? "Male" : "Female"} · DOB ${p.dob} · ${p.bloodType} ${statusBadge(p.status)}
          </div>
        </div>
        <div class="grid-3">
          <div class="card"><div class="card-header">Demographics & Coverage</div><div class="card-body" style="font-size:.8125rem;line-height:2">
            <b>Facility:</b> ${p.facility}<br><b>Ward/Bed:</b> ${p.ward} / ${p.bed || "N/A"}<br>
            <b>Phone:</b> ${p.phone}<br><b>Insurance:</b> ${p.insuranceProvider}<br>
            <b>Emergency:</b> ${p.emergencyContact}<br><b>Physician:</b> ${dName(p.doctorId)}
          </div></div>
          <div class="card"><div class="card-header">Clinical Summary</div><div class="card-body" style="font-size:.8125rem;line-height:2">
            <b>Allergies:</b> ${p.allergies.length ? p.allergies.map(a => `<span class="badge badge-danger">${a}</span>`).join(" ") : "None"}<br>
            <b>Conditions:</b> ${p.conditions.join(", ")}<br>
            ${p.admittedAt ? `<b>Admitted:</b> ${p.admittedAt}` : "Outpatient"}
          </div></div>
          <div class="card"><div class="card-header">Live Vitals <span class="live-indicator" style="margin-left:auto"><span class="live-dot"></span> Live</span></div>
            <div class="card-body"><div class="vitals-grid" id="vitals-panel">${renderVitalBoxes(latest)}</div></div>
          </div>
        </div>`;
      $("#back-patients").addEventListener("click", () => navigate("patients"));
      $("#live-indicator").classList.remove("hidden");
      subscribeVitals(id);
      socket.on("vitals:update", (v) => { if (v.patientId === id) { const panel = $("#vitals-panel"); if (panel) panel.innerHTML = renderVitalBoxes(v); } });
    } catch (err) { el.innerHTML = `<p class="error-msg">${err.message}</p>`; }
  }

  function renderVitalBoxes(v) {
    if (!v) return "<p>No vitals</p>";
    const items = [
      { label: "Heart Rate", value: v.heartRate, unit: "bpm", danger: v.heartRate > 120, warn: v.heartRate > 100 || v.heartRate < 60 },
      { label: "Blood Pressure", value: `${v.systolic}/${v.diastolic}`, unit: "mmHg", danger: v.systolic > 160, warn: v.systolic > 140 },
      { label: "SpO2", value: v.spo2, unit: "%", danger: v.spo2 < 95, warn: v.spo2 < 97 },
      { label: "Temperature", value: v.temp, unit: "°C", danger: v.temp > 38.5, warn: v.temp > 37.5 },
    ];
    return items.map(i => `<div class="vital-box ${i.danger ? "danger" : i.warn ? "warning" : ""}"><div class="vital-label">${i.label}</div><div class="vital-value">${i.value}</div><div class="vital-unit">${i.unit}</div></div>`).join("");
  }

  // ── Generic table renderer ────────────────────────────
  async function renderTablePage(el, opts) {
    try {
      const data = await api(opts.endpoint);
      const rows = data[opts.key];
      el.innerHTML = `
        <div class="page-header"><p>${opts.subtitle || ""}</p></div>
        ${opts.kpis ? `<div class="stats-grid">${opts.kpis.map(k => `<div class="stat-card ${k.cls || ""}"><div class="label">${k.label}</div><div class="value">${k.value}</div></div>`).join("")}</div>` : ""}
        <div class="card"><div class="card-header">${opts.title || ""}</div><div class="table-wrap"><table>
          <thead><tr>${opts.columns.map(c => `<th>${c.label}</th>`).join("")}</tr></thead>
          <tbody>${rows.map(r => `<tr>${opts.columns.map(c => `<td>${typeof c.render === "function" ? c.render(r) : (r[c.field] ?? "—")}</td>`).join("")}</tr>`).join("")}</tbody>
        </table></div></div>`;
    } catch (err) { el.innerHTML = `<p class="error-msg">${err.message}</p>`; }
  }

  async function renderAdmissions(el) {
    try {
      const [data, stats] = await Promise.all([api("/admissions"), api("/admissions/stats")]);
      el.innerHTML = `
        <div class="stats-grid">
          <div class="stat-card accent"><div class="label">Active</div><div class="value">${stats.active}</div></div>
          <div class="stat-card warning"><div class="label">Pending Discharge</div><div class="value">${stats.pendingDischarge}</div></div>
          <div class="stat-card"><div class="label">Today's Admissions</div><div class="value">${stats.todayAdmissions}</div></div>
        </div>
        <div class="card"><div class="card-header">Admission, Discharge & Transfer (ADT)</div><div class="table-wrap"><table>
          <thead><tr><th>ID</th><th>Patient</th><th>Type</th><th>Ward</th><th>Bed</th><th>Diagnosis</th><th>Acuity</th><th>Status</th><th>Admitted</th></tr></thead>
          <tbody>${data.admissions.map(a => `<tr>
            <td>${a.id}</td><td>${pName(a.patientId)}</td><td>${a.type}</td><td>${a.ward}</td><td>${a.bed || "—"}</td>
            <td>${a.diagnosis}</td><td>${statusBadge(a.acuity)}</td><td>${statusBadge(a.status)}</td><td>${a.admittedAt}</td>
          </tr>`).join("")}</tbody>
        </table></div></div>`;
    } catch (err) { el.innerHTML = `<p class="error-msg">${err.message}</p>`; }
  }

  async function renderEmergency(el) {
    try {
      const board = await api("/emergency/board");
      el.innerHTML = `
        <div class="stats-grid">
          <div class="stat-card danger"><div class="label">Active Cases</div><div class="value">${board.totalActive}</div></div>
          <div class="stat-card warning"><div class="label">Waiting</div><div class="value">${board.waiting}</div></div>
          <div class="stat-card"><div class="label">In Treatment</div><div class="value">${board.inTreatment}</div></div>
          <div class="stat-card"><p class="label">Avg Wait</div><div class="value">${board.avgWaitMinutes}m</div></div>
          <div class="stat-card success"><div class="label">Beds Available</div><div class="value">${board.bedsAvailable}</div></div>
        </div>
        <div class="card"><div class="card-header">ED Tracking Board</div><div class="card-body"><div class="ed-board">
          ${board.cases.map(c => `<div class="ed-card ${c.triageLevel.toLowerCase()}">
            <div style="display:flex;justify-content:space-between;align-items:center">
              <strong>${c.id}</strong>${statusBadge(c.triageLevel)} ${statusBadge(c.status)}
            </div>
            <div style="margin-top:8px;font-weight:500">${c.chiefComplaint}</div>
            <div class="ed-meta">Patient: ${pName(c.patientId)} · Bed: ${c.bed || "Unassigned"}<br>
              Arrived: ${fmtTime(c.arrivalTime)} · ${c.assignedTo || "Awaiting assignment"}</div>
          </div>`).join("")}
        </div></div></div>`;
    } catch (err) { el.innerHTML = `<p class="error-msg">${err.message}</p>`; }
  }

  async function renderDoctors(el) {
    try {
      const data = await api("/doctors");
      el.innerHTML = `
        <div class="page-header"><p>${data.count} physicians across ${[...new Set(data.doctors.map(d => d.facility))].length} facilities</p></div>
        <div class="doc-grid">${data.doctors.map(d => `
          <div class="doc-card">
            <h3>${d.name}</h3><div class="spec">${d.specialty}</div>
            <div class="meta">${d.dept} · ${d.facility}<br>${d.experience} yrs · ${d.patients} patients<br>${d.schedule}<br>${d.phone} · ${statusBadge(d.status)}</div>
          </div>`).join("")}</div>`;
    } catch (err) { el.innerHTML = `<p class="error-msg">${err.message}</p>`; }
  }

  async function renderAppointments(el) {
    try {
      const data = await api("/appointments");
      el.innerHTML = `<div class="page-header"><p>${data.count} appointments scheduled</p></div>
        <div class="card"><div class="table-wrap"><table>
          <thead><tr><th>ID</th><th>Patient</th><th>Physician</th><th>Type</th><th>Date</th><th>Time</th><th>Duration</th><th>Facility</th><th>Status</th></tr></thead>
          <tbody>${data.appointments.map(a => `<tr>
            <td>${a.id}</td><td>${pName(a.patientId)}</td><td>${dName(a.doctorId)}</td><td>${a.type}</td>
            <td>${a.date}</td><td>${a.time}</td><td>${a.duration}m</td><td>${a.facility || "—"}</td><td>${statusBadge(a.status)}</td>
          </tr>`).join("")}</tbody>
        </table></div></div>`;
    } catch (err) { el.innerHTML = `<p class="error-msg">${err.message}</p>`; }
  }

  async function renderLab(el) {
    try {
      const [data, stats] = await Promise.all([api("/lab"), api("/lab/stats")]);
      el.innerHTML = `
        <div class="stats-grid">
          <div class="stat-card"><div class="label">Total Orders</div><div class="value">${stats.total}</div></div>
          <div class="stat-card warning"><div class="label">Pending</div><div class="value">${stats.pending}</div></div>
          <div class="stat-card danger"><div class="label">STAT Orders</div><div class="value">${stats.statOrders}</div></div>
        </div>
        <div class="card"><div class="card-header">Laboratory Orders & Results</div><div class="table-wrap"><table>
          <thead><tr><th>ID</th><th>Patient</th><th>Test</th><th>Priority</th><th>Status</th><th>Ordered</th><th>Results</th></tr></thead>
          <tbody>${data.orders.map(l => `<tr>
            <td>${l.id}</td><td>${pName(l.patientId)}</td><td>${l.test}</td><td>${statusBadge(l.priority)}</td>
            <td>${statusBadge(l.status)}</td><td>${l.orderedAt}</td>
            <td>${l.results ? `<span class="badge badge-success">Available</span>` : "—"}</td>
          </tr>`).join("")}</tbody>
        </table></div></div>`;
    } catch (err) { el.innerHTML = `<p class="error-msg">${err.message}</p>`; }
  }

  async function renderRadiology(el) {
    try {
      const [data, stats] = await Promise.all([api("/radiology"), api("/radiology/stats")]);
      el.innerHTML = `
        <div class="stats-grid">
          <div class="stat-card"><div class="label">Total Studies</div><div class="value">${stats.total}</div></div>
          <div class="stat-card warning"><div class="label">Scheduled</div><div class="value">${stats.scheduled}</div></div>
          <div class="stat-card"><div class="label">Awaiting Report</div><div class="value">${stats.awaitingReport}</div></div>
        </div>
        <div class="card"><div class="card-header">Imaging Studies</div><div class="table-wrap"><table>
          <thead><tr><th>ID</th><th>Patient</th><th>Modality</th><th>Body Part</th><th>Priority</th><th>Status</th><th>Radiologist</th><th>Findings</th></tr></thead>
          <tbody>${data.studies.map(r => `<tr>
            <td>${r.id}</td><td>${pName(r.patientId)}</td><td>${r.modality}</td><td>${r.bodyPart}</td>
            <td>${statusBadge(r.priority)}</td><td>${statusBadge(r.status)}</td><td>${r.radiologist || "—"}</td>
            <td style="max-width:200px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${r.findings || "—"}</td>
          </tr>`).join("")}</tbody>
        </table></div></div>`;
    } catch (err) { el.innerHTML = `<p class="error-msg">${err.message}</p>`; }
  }

  async function renderPrescriptions(el) {
    try {
      const data = await api("/prescriptions");
      el.innerHTML = `<div class="card"><div class="card-header">${data.count} Prescriptions</div><div class="table-wrap"><table>
        <thead><tr><th>ID</th><th>Patient</th><th>Drug</th><th>Frequency</th><th>Duration</th><th>Pharmacy</th><th>Status</th></tr></thead>
        <tbody>${data.prescriptions.map(r => `<tr>
          <td>${r.id}</td><td>${pName(r.patientId)}</td><td>${r.drug}</td><td>${r.frequency}</td><td>${r.duration}</td>
          <td>${statusBadge(r.pharmacyStatus)}</td><td>${statusBadge(r.status)}</td>
        </tr>`).join("")}</tbody>
      </table></div></div>`;
    } catch (err) { el.innerHTML = `<p class="error-msg">${err.message}</p>`; }
  }

  async function renderPharmacy(el) {
    try {
      const [inv, stats, disp] = await Promise.all([api("/pharmacy/inventory"), api("/pharmacy/stats"), api("/pharmacy/dispensing")]);
      el.innerHTML = `
        <div class="stats-grid">
          <div class="stat-card"><div class="label">Inventory Items</div><div class="value">${stats.totalItems}</div></div>
          <div class="stat-card danger"><div class="label">Low Stock</div><div class="value">${stats.lowStock}</div></div>
          <div class="stat-card accent"><div class="label">Inventory Value</div><div class="value">${fmtMoney(stats.totalValue)}</div></div>
          <div class="stat-card warning"><div class="label">Pending Rx</div><div class="value">${stats.pendingPrescriptions}</div></div>
        </div>
        <div class="grid-2">
          <div class="card"><div class="card-header">Formulary Inventory</div><div class="table-wrap"><table>
            <thead><tr><th>Drug</th><th>Category</th><th>Stock</th><th>Location</th><th>Expiry</th></tr></thead>
            <tbody>${inv.inventory.slice(0, 20).map(p => `<tr>
              <td>${p.drug}</td><td>${p.category}</td>
              <td>${p.stock <= p.reorderLevel ? `<span style="color:var(--danger);font-weight:600">${p.stock}</span>` : p.stock}</td>
              <td>${p.location}</td><td>${p.expiryDate}</td>
            </tr>`).join("")}</tbody>
          </table></div></div>
          <div class="card"><div class="card-header">Dispensing Queue</div><div class="table-wrap"><table>
            <thead><tr><th>Rx ID</th><th>Patient</th><th>Drug</th><th>Status</th></tr></thead>
            <tbody>${disp.prescriptions.slice(0, 15).map(r => `<tr>
              <td>${r.id}</td><td>${pName(r.patientId)}</td><td>${r.drug}</td><td>${statusBadge(r.pharmacyStatus)}</td>
            </tr>`).join("")}</tbody>
          </table></div></div>
        </div>`;
    } catch (err) { el.innerHTML = `<p class="error-msg">${err.message}</p>`; }
  }

  async function renderBilling(el) {
    try {
      const data = await api("/billing");
      const total = data.bills.reduce((s, b) => s + b.total, 0);
      el.innerHTML = `
        <div class="stats-grid">
          <div class="stat-card accent"><div class="label">Total Outstanding</div><div class="value">${fmtMoney(total)}</div></div>
          <div class="stat-card"><div class="label">Invoices</div><div class="value">${data.count}</div></div>
        </div>
        <div class="card"><div class="table-wrap"><table>
          <thead><tr><th>ID</th><th>Patient</th><th>Items</th><th>Total</th><th>Insurance</th><th>Patient Owes</th><th>Due</th><th>Status</th></tr></thead>
          <tbody>${data.bills.map(b => `<tr>
            <td>${b.id}</td><td>${pName(b.patientId)}</td><td>${b.items.length}</td><td>${fmtMoney(b.total)}</td>
            <td>${b.insuranceCoverage}%</td><td style="font-weight:600">${fmtMoney(b.patientPortion)}</td>
            <td>${b.dueDate}</td><td>${statusBadge(b.status)}</td>
          </tr>`).join("")}</tbody>
        </table></div></div>`;
    } catch (err) { el.innerHTML = `<p class="error-msg">${err.message}</p>`; }
  }

  async function renderClaims(el) {
    try {
      const [data, stats] = await Promise.all([api("/claims"), api("/claims/stats")]);
      el.innerHTML = `
        <div class="stats-grid">
          <div class="stat-card"><div class="label">Total Claims</div><div class="value">${stats.total}</div></div>
          <div class="stat-card warning"><div class="label">Pending</div><div class="value">${stats.pending}</div></div>
          <div class="stat-card success"><div class="label">Approved Amount</div><div class="value">${fmtMoney(stats.approvedAmount)}</div></div>
          <div class="stat-card danger"><div class="label">Denied</div><div class="value">${stats.denied}</div></div>
        </div>
        <div class="card"><div class="table-wrap"><table>
          <thead><tr><th>Claim ID</th><th>Patient</th><th>Provider</th><th>Amount</th><th>Approved</th><th>Status</th><th>Submitted</th></tr></thead>
          <tbody>${data.claims.map(c => `<tr>
            <td>${c.id}</td><td>${pName(c.patientId)}</td><td>${c.provider}</td><td>${fmtMoney(c.amount)}</td>
            <td>${fmtMoney(c.approvedAmount)}</td><td>${statusBadge(c.status)}</td><td>${c.submittedAt}</td>
          </tr>`).join("")}</tbody>
        </table></div></div>`;
    } catch (err) { el.innerHTML = `<p class="error-msg">${err.message}</p>`; }
  }

  async function renderStaff(el) {
    try {
      const [staff, schedules, stats] = await Promise.all([api("/staff"), api("/staff/schedules"), api("/staff/stats")]);
      el.innerHTML = `
        <div class="stats-grid">
          <div class="stat-card"><div class="label">Total Staff</div><div class="value">${stats.totalStaff}</div></div>
          <div class="stat-card"><div class="label">Physicians</div><div class="value">${stats.totalDoctors}</div></div>
          <div class="stat-card success"><div class="label">On Duty</div><div class="value">${stats.onDuty}</div></div>
        </div>
        <div class="grid-2">
          <div class="card"><div class="card-header">Staff Directory</div><div class="table-wrap"><table>
            <thead><tr><th>Name</th><th>Role</th><th>Department</th><th>Facility</th><th>License</th></tr></thead>
            <tbody>${staff.staff.map(s => `<tr>
              <td>${s.name}</td><td>${statusBadge(s.role)}</td><td>${s.dept}</td><td>${s.facility}</td><td>${s.license || "—"}</td>
            </tr>`).join("")}</tbody>
          </table></div></div>
          <div class="card"><div class="card-header">Weekly Schedules</div><div class="table-wrap"><table>
            <thead><tr><th>Name</th><th>Role</th><th>Mon</th><th>Tue</th><th>Wed</th><th>Thu</th><th>Fri</th></tr></thead>
            <tbody>${schedules.schedules.map(s => `<tr>
              <td>${s.name}</td><td>${s.role}</td>
              ${s.week.slice(0, 5).map(d => `<td style="font-size:.6875rem">${d.shift.replace(" ", "<br>")}</td>`).join("")}
            </tr>`).join("")}</tbody>
          </table></div></div>
        </div>`;
    } catch (err) { el.innerHTML = `<p class="error-msg">${err.message}</p>`; }
  }

  async function renderDepartments(el) {
    try {
      const [depts, facilities, wards] = await Promise.all([api("/departments"), api("/departments/facilities"), api("/departments/wards")]);
      el.innerHTML = `
        <div class="stats-grid">${facilities.facilities.map(f => `
          <div class="stat-card"><div class="label">${f.name}</div><div class="value" style="font-size:1.25rem">${f.beds} beds</div><div class="sub">${f.erLevel}</div></div>`).join("")}</div>
        <div class="grid-2">
          <div class="card"><div class="card-header">Departments (${depts.count})</div><div class="card-body"><div class="dept-grid">
            ${depts.departments.map(d => `<div class="dept-card"><h3>${d.name}</h3><div class="head">Head: ${d.head}</div>
              <div class="dept-stat"><span>Staff</span><span>${d.staff}</span></div>
              <div class="dept-stat"><span>Budget</span><span>${fmtMoney(d.budget)}</span></div>
              <div class="dept-stat"><span>Facility</span><span>${d.facility}</span></div>
            </div>`).join("")}
          </div></div></div>
          <div class="card"><div class="card-header">Ward Occupancy</div><div class="card-body"><div class="occupancy-grid">
            ${wards.wards.map(w => `<div class="occ-card"><div class="occ-label">${w.name}</div>
              <div class="occ-bar"><div class="occ-fill ${w.occupancyPct > 85 ? "high" : w.occupancyPct > 70 ? "medium" : ""}" style="width:${w.occupancyPct}%"></div></div>
              <div class="occ-text">${w.occupied}/${w.total} · Floor ${w.floor} · ${w.facility}</div>
            </div>`).join("")}
          </div></div></div>
        </div>`;
    } catch (err) { el.innerHTML = `<p class="error-msg">${err.message}</p>`; }
  }

  async function renderInventory(el) {
    try {
      const [supplies, equipment, stats] = await Promise.all([api("/inventory/supplies"), api("/inventory/equipment"), api("/inventory/stats")]);
      el.innerHTML = `
        <div class="stats-grid">
          <div class="stat-card"><div class="label">Supply Items</div><div class="value">${stats.supplyItems}</div></div>
          <div class="stat-card danger"><div class="label">Low Stock</div><div class="value">${stats.lowStock}</div></div>
          <div class="stat-card"><div class="label">Equipment</div><div class="value">${stats.equipmentCount}</div></div>
          <div class="stat-card warning"><div class="label">Maintenance Due</div><div class="value">${stats.maintenanceDue}</div></div>
        </div>
        <div class="grid-2">
          <div class="card"><div class="card-header">Medical Supplies</div><div class="table-wrap"><table>
            <thead><tr><th>Item</th><th>Category</th><th>Stock</th><th>Location</th><th>Supplier</th></tr></thead>
            <tbody>${supplies.supplies.map(i => `<tr>
              <td>${i.name}</td><td>${i.category}</td>
              <td>${i.stock <= i.reorderLevel ? `<span style="color:var(--danger);font-weight:600">${i.stock}</span>` : i.stock}</td>
              <td>${i.location}</td><td>${i.supplier}</td>
            </tr>`).join("")}</tbody>
          </table></div></div>
          <div class="card"><div class="card-header">Biomedical Equipment</div><div class="table-wrap"><table>
            <thead><tr><th>Equipment</th><th>Location</th><th>Status</th><th>Next Maintenance</th></tr></thead>
            <tbody>${equipment.equipment.map(e => `<tr>
              <td>${e.name}<br><small style="color:var(--text-secondary)">${e.serialNumber}</small></td>
              <td>${e.location}</td><td>${statusBadge(e.status)}</td><td>${e.nextMaintenance}</td>
            </tr>`).join("")}</tbody>
          </table></div></div>
        </div>`;
    } catch (err) { el.innerHTML = `<p class="error-msg">${err.message}</p>`; }
  }

  async function renderReports(el) {
    try {
      const [exec, clinical, financial] = await Promise.all([api("/reports/executive"), api("/reports/clinical"), api("/reports/financial")]);
      el.innerHTML = `
        <div class="page-header"><p>Executive, clinical & financial analytics</p></div>
        <div class="card"><div class="card-header">Executive Summary</div><div class="card-body">
          <div class="stats-grid">
            <div class="stat-card accent"><div class="label">Patients In-House</div><div class="value">${exec.patients.admitted}</div></div>
            <div class="stat-card success"><div class="label">Revenue (Total)</div><div class="value">${fmtMoney(exec.revenue.total)}</div></div>
            <div class="stat-card"><div class="label">Collection Rate</div><div class="value">${exec.revenue.collectionRate}%</div></div>
            <div class="stat-card warning"><div class="label">Pending Claims</div><div class="value">${exec.claims.pending}</div></div>
          </div>
        </div></div>
        <div class="grid-2">
          <div class="card"><div class="card-header">Clinical Operations</div><div class="card-body" style="font-size:.875rem;line-height:2.2">
            <b>Lab Orders:</b> ${exec.operations.labOrders} (${clinical.lab.pending} pending, ${clinical.lab.stat} STAT)<br>
            <b>Imaging Studies:</b> ${exec.operations.imagingStudies} (${clinical.radiology.pending} pending)<br>
            <b>ED Cases:</b> ${exec.operations.edCases} (${clinical.emergency.active} active)<br>
            <b>Active Admissions:</b> ${clinical.admissions.active}<br>
            <b>Physicians On Duty:</b> ${clinical.doctors.onDuty} / ${clinical.doctors.total}
          </div></div>
          <div class="card"><div class="card-header">Financial Overview</div><div class="card-body" style="font-size:.875rem;line-height:2.2">
            <b>Total Claims:</b> ${financial.claims.total} (${financial.claims.approved} approved, ${financial.claims.denied} denied)<br>
            <b>Avg Insurance Coverage:</b> ${financial.avgInsuranceCoverage}%<br>
            <b>Pharmacy Low Stock:</b> ${exec.pharmacy.lowStock} items<br>
            <b>Supply Low Stock:</b> ${exec.inventory.lowStock} items<br>
            ${Object.entries(financial.billing.byStatus).map(([s, v]) => `<b>${s}:</b> ${fmtMoney(v)}<br>`).join("")}
          </div></div>
        </div>`;
    } catch (err) { el.innerHTML = `<p class="error-msg">${err.message}</p>`; }
  }

  async function renderAudit(el) {
    try {
      const [logs, stats] = await Promise.all([api("/audit?limit=40"), api("/audit/stats")]);
      el.innerHTML = `
        <div class="page-header"><p>HIPAA-compliant audit trail · ${stats.totalEvents} events logged</p></div>
        <div class="kpi-row">${Object.entries(stats.byAction).map(([a, c]) => `<div class="kpi-pill"><span>${a}</span>${c}</div>`).join("")}</div>
        <div class="card"><div class="card-header">Recent Audit Events</div><div class="table-wrap"><table>
          <thead><tr><th>Timestamp</th><th>User</th><th>Role</th><th>Action</th><th>Resource</th><th>IP</th><th>Details</th></tr></thead>
          <tbody>${logs.logs.map(l => `<tr>
            <td style="white-space:nowrap">${fmtTime(l.timestamp)}</td><td>${l.userName}</td><td>${l.role}</td>
            <td>${statusBadge(l.action.toLowerCase())}</td><td>${l.resource}</td><td>${l.ip}</td><td>${l.details}</td>
          </tr>`).join("")}</tbody>
        </table></div></div>`;
    } catch (err) { el.innerHTML = `<p class="error-msg">${err.message}</p>`; }
  }

  // ── Init ──────────────────────────────────────────────
  if (TOKEN && USER) showApp();
  else showLogin();
})();
