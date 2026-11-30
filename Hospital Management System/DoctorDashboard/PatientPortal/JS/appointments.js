// PATIENT APPOINTMENTS

if (checkPatientLogin() === true) {
    updatePatientName();
    setupSearch();
    renderAppointments();
}

function showAppointmentDate(dateValue) {
    var parts = dateValue.split("-");
    return parts[2] + "/" + parts[1] + "/" + parts[0];
}

function renderAppointments() {
    var patient = MedCarePortal.getCurrentPatient();
    var appointments = MedCarePortal.getAppointments();
    var list = document.getElementById("appointments-list");
    var output = "";
    var count = 0;

    for (var i = 0; i < appointments.length; i++) {
        if (appointments[i].patientId === patient.id) {
            count++;
            var statusClass = appointments[i].status.toLowerCase();

            output += '<div class="card appointment-card searchable-card">';
            output += '<div class="appointment-heading">';
            output += '<h3>' + escapeHTML(appointments[i].doctorName) + '</h3>';
            output += '<span class="status status-' + statusClass + '">' + escapeHTML(appointments[i].status) + '</span>';
            output += '</div>';
            output += '<p class="small-text">' + escapeHTML(appointments[i].specialty) + '</p>';
            output += '<div class="appointment-details">';
            output += '<div><b>Institute</b>' + escapeHTML(appointments[i].institute) + '</div>';
            output += '<div><b>Appointment Date</b>' + showAppointmentDate(appointments[i].date) + '</div>';
            output += '<div><b>Appointment Time</b>' + escapeHTML(appointments[i].time) + '</div>';
            output += '<div><b>Reason</b>' + escapeHTML(appointments[i].reason) + '</div>';
            output += '</div>';

            if (appointments[i].status !== "Cancelled" && appointments[i].status !== "Completed") {
                output += '<button type="button" class="danger-button" data-cancel-id="' + escapeHTML(appointments[i].id) + '">Cancel Appointment</button>';
            }

            output += '</div>';
        }
    }

    if (count === 0) {
        output = '<p class="empty-message">You have no appointments yet. Visit the Dashboard to find a doctor.</p>';
    }

    list.innerHTML = output;
}

document.getElementById("appointments-list").addEventListener("click", function (event) {
    var button = event.target;

    if (button.tagName !== "BUTTON") {
        return;
    }

    var appointmentId = button.getAttribute("data-cancel-id");

    if (appointmentId === null) {
        return;
    }

    if (confirm("Are you sure you want to cancel this appointment?")) {
        var appointments = MedCarePortal.getAppointments();

        for (var i = 0; i < appointments.length; i++) {
            if (appointments[i].id === appointmentId) {
                appointments[i].status = "Cancelled";
                break;
            }
        }

        MedCarePortal.saveAppointments(appointments);
        renderAppointments();
        alert("Appointment cancelled.");
    }
});
