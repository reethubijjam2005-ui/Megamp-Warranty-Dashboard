
const defaultClaims = [
  { claimNo: "WC-1001", serial: "MB12-240518-0042", model: "MB-12V-100Ah", city: "Mysuru", date: "2026-11-28", status: "New" },
  { claimNo: "WC-1002", serial: "MB24-240520-0043", model: "MB-24V-150Ah", city: "Bengaluru", date: "2026-11-27", status: "Inspection" },
  { claimNo: "WC-1003", serial: "MB12-240521-0044", model: "MB-12V-120Ah", city: "Mandya", date: "2026-11-26", status: "Approved" },
  { claimNo: "WC-1004", serial: "MB48-240522-0045", model: "MB-48V-200Ah", city: "Hassan", date: "2026-11-25", status: "Rejected" },
  { claimNo: "WC-1005", serial: "MB12-240523-0046", model: "MB-12V-100Ah", city: "Mangaluru", date: "2026-11-24", status: "New" },
  { claimNo: "WC-1006", serial: "MB24-240524-0047", model: "MB-24V-150Ah", city: "Hubballi", date: "2026-11-23", status: "Inspection" },
  { claimNo: "WC-1007", serial: "MB12-240525-0048", model: "MB-12V-120Ah", city: "Belagavi", date: "2026-11-22", status: "Approved" },
  { claimNo: "WC-1008", serial: "MB48-240526-0049", model: "MB-48V-200Ah", city: "Tumakuru", date: "2026-11-21", status: "Rejected" },
  { claimNo: "WC-1009", serial: "MB12-240527-0050", model: "MB-12V-100Ah", city: "Chikkamagaluru", date: "2026-11-20", status: "New" },
  { claimNo: "WC-1010", serial: "MB24-240528-0051", model: "MB-24V-150Ah", city: "Udupi", date: "2026-11-19", status: "Inspection" },
  { claimNo: "WC-1011", serial: "MB12-240529-0052", model: "MB-12V-120Ah", city: "Davanagere", date: "2026-11-18", status: "Approved" },
  { claimNo: "WC-1012", serial: "MB48-240530-0053", model: "MB-48V-200Ah", city: "Shivamogga", date: "2026-11-17", status: "Rejected" },
  { claimNo: "WC-1013", serial: "MB12-240531-0054", model: "MB-12V-100Ah", city: "Chamarajanagar", date: "2026-11-16", status: "New" },
  { claimNo: "WC-1014", serial: "MB24-240601-0055", model: "MB-24V-150Ah", city: "Kolar", date: "2026-11-15", status: "Inspection" },
  { claimNo: "WC-1015", serial: "MB12-240602-0056", model: "MB-12V-120Ah", city: "Hassan", date: "2026-11-14", status: "Approved" }
];

const STORAGE_KEY = "megampWarrantyClaims";
const SETTINGS_KEY = "megampWarrantySettings";

function loadClaims() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch (error) {
    console.warn("Could not load saved claims:", error);
  }
  return [...defaultClaims.map(claim => ({ ...claim }))];
}

let claims = loadClaims();

function saveClaims() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(claims));
  } catch (error) {
    alert("Your browser could not save the changes. Please check browser storage settings.");
  }
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, character => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[character]);
}

function countStatus(status) {
  return claims.filter(claim => claim.status === status).length;
}

function updateSummary() {
  document.getElementById("totalClaims").textContent = claims.length;
  document.getElementById("newClaims").textContent = countStatus("New");
  document.getElementById("inspectionClaims").textContent = countStatus("Inspection");
  document.getElementById("approvedClaims").textContent = countStatus("Approved");
  document.getElementById("rejectedClaims").textContent = countStatus("Rejected");

  document.getElementById("reportTotal").textContent = claims.length;
  document.getElementById("reportPending").textContent =
    countStatus("New") + countStatus("Inspection");

  const approvalRate = claims.length
    ? Math.round((countStatus("Approved") / claims.length) * 100)
    : 0;

  document.getElementById("reportRate").textContent = `${approvalRate}%`;
}

function getActionMarkup(claim) {
  const claimId = escapeHTML(claim.claimNo);

  if (claim.status === "New") {
    return `<button class="action-btn" data-claim="${claimId}" data-action="inspect">Start Inspection</button>`;
  }

  if (claim.status === "Inspection") {
    return `
      <div class="action-group">
        <button class="action-btn approve-btn" data-claim="${claimId}" data-action="approve">Approve</button>
        <button class="action-btn reject-btn" data-claim="${claimId}" data-action="reject">Reject</button>
      </div>`;
  }

  return `<span class="completed-text">Completed</span>`;
}

function renderTable(tableId, list) {
  const tableBody = document.getElementById(tableId);

  if (!list.length) {
    tableBody.innerHTML = `
      <tr>
        <td colspan="7" class="empty-message">No warranty claims found.</td>
      </tr>`;
    return;
  }

  tableBody.innerHTML = list.map(claim => {
    const statusClass = `status-${claim.status.toLowerCase()}`;

    return `
      <tr>
        <td>${escapeHTML(claim.claimNo)}</td>
        <td>${escapeHTML(claim.serial)}</td>
        <td>${escapeHTML(claim.model)}</td>
        <td>${escapeHTML(claim.city)}</td>
        <td>${escapeHTML(claim.date)}</td>
        <td><span class="status-badge ${statusClass}">${escapeHTML(claim.status)}</span></td>
        <td>${getActionMarkup(claim)}</td>
      </tr>`;
  }).join("");
}

function filterClaims(searchValue, statusValue) {
  const search = searchValue.trim().toLowerCase();

  return claims.filter(claim => {
    const matchesSearch =
      claim.claimNo.toLowerCase().includes(search) ||
      claim.serial.toLowerCase().includes(search) ||
      claim.model.toLowerCase().includes(search) ||
      claim.city.toLowerCase().includes(search);

    const matchesStatus =
      statusValue === "All" || claim.status === statusValue;

    return matchesSearch && matchesStatus;
  });
}

function renderDashboardTable() {
  const results = filterClaims(
    document.getElementById("dashboardSearch").value,
    document.getElementById("dashboardFilter").value
  );

  renderTable("dashboardTable", results.slice(0, 8));
  document.getElementById("dashboardCount").textContent =
    `${results.length} matching ${results.length === 1 ? "record" : "records"}`;
}

function renderClaimsTable() {
  const results = filterClaims(
    document.getElementById("claimsSearch").value,
    document.getElementById("claimsFilter").value
  );

  renderTable("claimsTable", results);
  document.getElementById("claimsCount").textContent =
    `${results.length} ${results.length === 1 ? "record" : "records"}`;
}

function renderReports() {
  const statuses = ["New", "Inspection", "Approved", "Rejected"];
  const total = claims.length;

  document.getElementById("reportBreakdown").innerHTML = statuses.map(status => {
    const count = countStatus(status);
    const percentage = total ? Math.round((count / total) * 100) : 0;

    return `
      <div class="breakdown-row">
        <span>${status}</span>
        <div class="bar-track">
          <div class="bar-fill ${status.toLowerCase()}" style="width:${percentage}%"></div>
        </div>
        <strong>${count}</strong>
      </div>`;
  }).join("");
}

function renderAll() {
  updateSummary();
  renderDashboardTable();
  renderClaimsTable();
  renderReports();
}

/* Navigation between dashboard sections */

const views = {
  dashboard: "dashboardView",
  claims: "claimsView",
  "new-claim": "newClaimView",
  reports: "reportsView",
  settings: "settingsView",
  help: "helpView"
};

const pageTitles = {
  dashboard: "Warranty Dashboard",
  claims: "Claim List",
  "new-claim": "New Warranty Claim",
  reports: "Warranty Reports",
  settings: "Settings",
  help: "Help & Support"
};

function showView(viewName) {
  if (!views[viewName]) return;

  Object.values(views).forEach(id => {
    document.getElementById(id).classList.add("hidden");
  });

  document.getElementById(views[viewName]).classList.remove("hidden");
  document.getElementById("pageTitle").textContent = pageTitles[viewName];

  document.querySelectorAll(".nav-link").forEach(button => {
    button.classList.toggle("active", button.dataset.view === viewName);
  });

  if (viewName === "reports") renderReports();

  window.scrollTo({ top: 0, behavior: "smooth" });
}

document.querySelectorAll("[data-view]").forEach(button => {
  button.addEventListener("click", event => {
    event.preventDefault();
    showView(button.dataset.view);
  });
});

document.querySelectorAll("[data-go]").forEach(button => {
  button.addEventListener("click", () => showView(button.dataset.go));
});

/* Search and status filters */

document.getElementById("dashboardSearch")
  .addEventListener("input", renderDashboardTable);

document.getElementById("dashboardFilter")
  .addEventListener("change", renderDashboardTable);

document.getElementById("claimsSearch")
  .addEventListener("input", renderClaimsTable);

document.getElementById("claimsFilter")
  .addEventListener("change", renderClaimsTable);

/* Claim actions */

document.addEventListener("click", event => {
  const button = event.target.closest("button[data-action]");
  if (!button) return;

  const claim = claims.find(item => item.claimNo === button.dataset.claim);
  if (!claim) return;

  const action = button.dataset.action;
  const confirmSetting = document.getElementById("confirmToggle").checked;

  if (action === "inspect" && claim.status === "New") {
    claim.status = "Inspection";
  } else if (action === "approve" && claim.status === "Inspection") {
    if (confirmSetting && !confirm(`Approve claim ${claim.claimNo}?`)) return;
    claim.status = "Approved";
  } else if (action === "reject" && claim.status === "Inspection") {
    if (confirmSetting && !confirm(`Reject claim ${claim.claimNo}?`)) return;
    claim.status = "Rejected";
  } else {
    return;
  }

  saveClaims();
  renderAll();
});

/* Add a new warranty claim */

document.getElementById("newClaimForm").addEventListener("submit", event => {
  event.preventDefault();

  const form = event.currentTarget;
  const formData = new FormData(form);

  const serial = formData.get("serial").trim();
  const model = formData.get("model").trim();
  const city = formData.get("city").trim();
  const date = formData.get("date");

  if (!serial || !model || !city || !date) {
    document.getElementById("formMessage").textContent =
      "Please complete all fields.";
    return;
  }

  const duplicate = claims.some(claim =>
    claim.serial.toLowerCase() === serial.toLowerCase()
  );

  if (duplicate) {
    document.getElementById("formMessage").textContent =
      "A claim with this serial number already exists.";
    return;
  }

  const nextNumber = claims.reduce((largest, claim) => {
    const number = Number(claim.claimNo.replace("WC-", ""));
    return Number.isFinite(number) ? Math.max(largest, number) : largest;
  }, 1000) + 1;

  claims.unshift({
    claimNo: `WC-${nextNumber}`,
    serial,
    model,
    city,
    date,
    status: "New"
  });

  saveClaims();
  renderAll();
  form.reset();

  document.getElementById("formMessage").textContent =
    `Claim WC-${nextNumber} was added successfully.`;

  showView("claims");
});

/* Settings saved in this browser */

function loadSettings() {
  try {
    const settings = JSON.parse(localStorage.getItem(SETTINGS_KEY) || "{}");

    document.getElementById("statusToggle").checked =
      settings.showStatus !== false;

    document.getElementById("confirmToggle").checked =
      settings.confirmActions !== false;
  } catch (error) {
    console.warn("Could not load settings:", error);
  }

  updateStatusVisibility();
}

function saveSettings() {
  const settings = {
    showStatus: document.getElementById("statusToggle").checked,
    confirmActions: document.getElementById("confirmToggle").checked
  };

  localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  updateStatusVisibility();

  document.getElementById("settingsMessage").textContent =
    "Preferences saved successfully.";
}

function updateStatusVisibility() {
  document.querySelector(".system-status").style.display =
    document.getElementById("statusToggle").checked ? "" : "none";
}

document.getElementById("statusToggle").addEventListener("change", saveSettings);
document.getElementById("confirmToggle").addEventListener("change", saveSettings);

/* Download a CSV report */

document.getElementById("downloadReport").addEventListener("click", () => {
  const headings = ["Claim Number", "Serial Number", "Battery Model", "City", "Date", "Status"];

  const rows = claims.map(claim => [
    claim.claimNo, claim.serial, claim.model, claim.city, claim.date, claim.status
  ]);

  const csvCell = value => `"${String(value).replace(/"/g, '""')}"`;
  const csv = [headings, ...rows].map(row => row.map(csvCell).join(",")).join("\n");

  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = "megamp-warranty-claims.csv";
  document.body.appendChild(link);
  link.click();
  link.remove();

  URL.revokeObjectURL(url);
});

/* Start the application */

loadSettings();
renderAll();
showView("dashboard");
