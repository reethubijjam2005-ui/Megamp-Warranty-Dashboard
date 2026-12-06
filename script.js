
/* ==========================================
   MEGAMP BATTERY WARRANTY DASHBOARD
   STEP 4: SAMPLE CLAIM DATA
========================================== */

// Store 15 sample warranty claims

const claims = [

    {
        claimNo: "WC-1001",
        serial: "MB12-240518-0042",
        model: "MB-12V-100Ah",
        city: "Mysuru",
        date: "2026-11-28",
        status: "New"
    },

    {
        claimNo: "WC-1002",
        serial: "MB24-240520-0043",
        model: "MB-24V-150Ah",
        city: "Bengaluru",
        date: "2026-11-27",
        status: "Inspection"
    },

    {
        claimNo: "WC-1003",
        serial: "MB12-240521-0044",
        model: "MB-12V-120Ah",
        city: "Mandya",
        date: "2026-11-26",
        status: "Approved"
    },

    {
        claimNo: "WC-1004",
        serial: "MB48-240522-0045",
        model: "MB-48V-200Ah",
        city: "Hassan",
        date: "2026-11-25",
        status: "Rejected"
    },

    {
        claimNo: "WC-1005",
        serial: "MB12-240523-0046",
        model: "MB-12V-100Ah",
        city: "Mangaluru",
        date: "2026-11-24",
        status: "New"
    },

    {
        claimNo: "WC-1006",
        serial: "MB24-240524-0047",
        model: "MB-24V-150Ah",
        city: "Hubballi",
        date: "2026-11-23",
        status: "Inspection"
    },

    {
        claimNo: "WC-1007",
        serial: "MB12-240525-0048",
        model: "MB-12V-120Ah",
        city: "Belagavi",
        date: "2026-11-22",
        status: "Approved"
    },

    {
        claimNo: "WC-1008",
        serial: "MB48-240526-0049",
        model: "MB-48V-200Ah",
        city: "Tumakuru",
        date: "2026-11-21",
        status: "Rejected"
    },

    {
        claimNo: "WC-1009",
        serial: "MB12-240527-0050",
        model: "MB-12V-100Ah",
        city: "Chikkamagaluru",
        date: "2026-11-20",
        status: "New"
    },

    {
        claimNo: "WC-1010",
        serial: "MB24-240528-0051",
        model: "MB-24V-150Ah",
        city: "Udupi",
        date: "2026-11-19",
        status: "Inspection"
    },

    {
        claimNo: "WC-1011",
        serial: "MB12-240529-0052",
        model: "MB-12V-120Ah",
        city: "Davanagere",
        date: "2026-11-18",
        status: "Approved"
    },

    {
        claimNo: "WC-1012",
        serial: "MB48-240530-0053",
        model: "MB-48V-200Ah",
        city: "Shivamogga",
        date: "2026-11-17",
        status: "Rejected"
    },

    {
        claimNo: "WC-1013",
        serial: "MB12-240531-0054",
        model: "MB-12V-100Ah",
        city: "Chamarajanagar",
        date: "2026-11-16",
        status: "New"
    },

    {
        claimNo: "WC-1014",
        serial: "MB24-240601-0055",
        model: "MB-24V-150Ah",
        city: "Kolar",
        date: "2026-11-15",
        status: "Inspection"
    },

    {
        claimNo: "WC-1015",
        serial: "MB12-240602-0056",
        model: "MB-12V-120Ah",
        city: "Hassan",
        date: "2026-11-14",
        status: "Approved"
    }

];


// Display all claims in the HTML table


/* ==========================================
   STEP 5: DASHBOARD FUNCTIONALITY
========================================== */

// 1. Display claims in the table

function displayClaims(data) {

    const table = document.getElementById("claimsTable");

    table.innerHTML = "";

    // Show message if no claims are found

    if (data.length === 0) {
        table.innerHTML = `
            <tr>
                <td colspan="7" class="empty-message">
                    No warranty claims found.
                </td>
            </tr>
        `;
        return;
    }

    // Display each claim

    data.forEach(function(claim) {

        const row = document.createElement("tr");

        const statusClass = "status-" +
            claim.status.toLowerCase();

        // Decide which action buttons to display

        let actionButtons = "";

        if (claim.status === "New") {

            actionButtons = `
                <button class="action-btn"
                    data-claim="${claim.claimNo}"
                    data-action="inspect">
                    Start Inspection
                </button>
            `;

        } else if (claim.status === "Inspection") {

            actionButtons = `
                <div class="action-group">
                    <button class="action-btn approve-btn"
                        data-claim="${claim.claimNo}"
                        data-action="approve">
                        Approve
                    </button>

                    <button class="action-btn reject-btn"
                        data-claim="${claim.claimNo}"
                        data-action="reject">
                        Reject
                    </button>
                </div>
            `;

        } else {

            actionButtons = `
                <span class="completed-text">
                    Completed
                </span>
            `;
        }

        row.innerHTML = `
            <td>${claim.claimNo}</td>
            <td>${claim.serial}</td>
            <td>${claim.model}</td>
            <td>${claim.city}</td>
            <td>${claim.date}</td>

            <td>
                <span class="status-badge ${statusClass}">
                    ${claim.status}
                </span>
            </td>

            <td>${actionButtons}</td>
        `;

        table.appendChild(row);

    });

}


// 2. Update summary cards

function updateSummary() {

    document.getElementById("totalClaims").textContent =
        claims.length;

    document.getElementById("newClaims").textContent =
        claims.filter(c => c.status === "New").length;

    document.getElementById("inspectionClaims").textContent =
        claims.filter(c => c.status === "Inspection").length;

    document.getElementById("approvedClaims").textContent =
        claims.filter(c => c.status === "Approved").length;

    document.getElementById("rejectedClaims").textContent =
        claims.filter(c => c.status === "Rejected").length;

}


// 3. Search and filter claims

function renderDashboard() {

    const searchTerm = document
        .getElementById("searchInput")
        .value
        .trim()
        .toLowerCase();

    const selectedStatus = document
        .getElementById("statusFilter")
        .value;

    const filteredClaims = claims.filter(function(claim) {

        const matchesSearch =
            claim.claimNo.toLowerCase().includes(searchTerm) ||
            claim.serial.toLowerCase().includes(searchTerm);

        const matchesStatus =
            selectedStatus === "All" ||
            claim.status === selectedStatus;

        return matchesSearch && matchesStatus;

    });

    displayClaims(filteredClaims);

    updateSummary();

}


// 4. Handle claim status updates

const claimsTable = document.getElementById("claimsTable");

claimsTable.addEventListener("click", function(event) {

    const button = event.target.closest("button[data-action]");

    if (!button) {
        return;
    }

    const claimNo = button.dataset.claim;

    const action = button.dataset.action;

    // Find the selected claim

    const claim = claims.find(function(item) {
        return item.claimNo === claimNo;
    });

    if (!claim) {
        return;
    }

    // Move New claim to Inspection

    if (action === "inspect" && claim.status === "New") {

        claim.status = "Inspection";

    }

    // Approve an inspected claim

    else if (action === "approve" &&
             claim.status === "Inspection") {

        claim.status = "Approved";

    }

    // Reject an inspected claim

    else if (action === "reject" &&
             claim.status === "Inspection") {

        claim.status = "Rejected";

    }

    // Refresh the complete dashboard

    renderDashboard();

});


// 5. Listen for search input

document.getElementById("searchInput")
    .addEventListener("input", renderDashboard);


// 6. Listen for status filter changes

document.getElementById("statusFilter")
    .addEventListener("change", renderDashboard);


// 7. Load dashboard when page opens

renderDashboard();
