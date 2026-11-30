// PATIENT MEDICAL REPORTS

if (checkPatientLogin() === true) {
    updatePatientName();
    setupSearch();
    renderReports();
}

function renderReports() {
    var patient = MedCarePortal.getCurrentPatient();
    var reports = MedCarePortal.getReports();
    var list = document.getElementById("report-list");
    var output = "";
    var count = 0;

    for (var i = 0; i < reports.length; i++) {
        if (reports[i].patientId === patient.id) {
            count++;

            output += '<div class="card report-card searchable-card">';
            output += '<h3>Medical Report</h3>';
            output += '<p class="small-text">Report ID: ' + escapeHTML(reports[i].id) + '</p>';
            output += '<div class="report-meta">';
            output += '<div><b>Patient Name</b><br>' + escapeHTML(reports[i].patientName) + '</div>';
            output += '<div><b>Patient ID</b><br>' + escapeHTML(reports[i].patientId) + '</div>';
            output += '<div><b>Age</b><br>' + escapeHTML(reports[i].patientAge) + '</div>';
            output += '<div><b>Report Date</b><br>' + escapeHTML(reports[i].date) + '</div>';
            output += '</div>';
            output += '<div class="report-section"><h4>Consulting Doctor</h4><p>' + escapeHTML(reports[i].doctorName) + ' - ' + escapeHTML(reports[i].specialty) + '</p></div>';
            output += '<div class="report-section"><h4>Complaints</h4><p>' + escapeHTML(reports[i].complaints) + '</p></div>';
            output += '<div class="report-section"><h4>Tests</h4><p>' + escapeHTML(reports[i].tests) + '</p></div>';
            output += '<div class="report-section"><h4>Diagnosis</h4><p>' + escapeHTML(reports[i].diagnosis) + '</p></div>';
            output += '<div class="report-section"><h4>Instructions</h4><p>' + escapeHTML(reports[i].instructions) + '</p></div>';
            output += '<div class="report-section"><h4>Next Consultation</h4><p>' + escapeHTML(reports[i].followUp) + '</p></div>';
            output += '<button type="button" class="no-print" onclick="window.print()">Print Report</button>';
            output += '</div>';
        }
    }

    if (count === 0) {
        output = '<p class="empty-message">No medical reports are available for your account yet.</p>';
    }

    list.innerHTML = output;
}
