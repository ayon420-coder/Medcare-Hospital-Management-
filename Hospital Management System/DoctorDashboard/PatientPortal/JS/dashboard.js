// PATIENT DASHBOARD

if (checkPatientLogin() === true) {
    updatePatientName();
    setupSearch();
    renderDashboard();
}

function renderDashboard() {
    var patient = MedCarePortal.getCurrentPatient();
    var appointments = MedCarePortal.getAppointments();
    var reports = MedCarePortal.getReports();
    var upcoming = 0;
    var completed = 0;
    var reportCount = 0;
    var nextAppointment = null;
    var today = MedCarePortal.getTodayISO();

    for (var i = 0; i < appointments.length; i++) {
        if (appointments[i].patientId === patient.id) {
            if (appointments[i].status === "Completed") {
                completed++;
            }

            if (appointments[i].date >= today && appointments[i].status !== "Cancelled" && appointments[i].status !== "Completed") {
                upcoming++;

                if (nextAppointment === null || appointments[i].date < nextAppointment.date) {
                    nextAppointment = appointments[i];
                }
            }
        }
    }

    for (var j = 0; j < reports.length; j++) {
        if (reports[j].patientId === patient.id) {
            reportCount++;
        }
    }

    document.getElementById("upcoming-count").innerText = upcoming;
    document.getElementById("completed-count").innerText = completed;
    document.getElementById("report-count").innerText = reportCount;

    var nextArea = document.getElementById("next-appointment");

    if (nextAppointment === null) {
        nextArea.innerHTML = '<p class="empty-message">You do not have an upcoming appointment.</p>';
    } else {
        nextArea.innerHTML =
            '<p><b>' + escapeHTML(nextAppointment.doctorName) + '</b></p>' +
            '<p class="small-text">' + escapeHTML(nextAppointment.specialty) + '</p>' +
            '<p class="small-text">Date: ' + escapeHTML(nextAppointment.date) + ' | Time: ' + escapeHTML(nextAppointment.time) + '</p>' +
            '<p><span class="status status-' + nextAppointment.status.toLowerCase() + '">' + escapeHTML(nextAppointment.status) + '</span></p>';
    }
}

function openBookingForm(doctorName, specialty, institute, fee) {
    document.getElementById("selected-doctor").value = doctorName;
    document.getElementById("selected-specialty").value = specialty;
    document.getElementById("selected-institute").value = institute;
    document.getElementById("selected-fee").value = fee;
    document.getElementById("selected-doctor-name").innerText = doctorName;

    var dateInput = document.getElementById("appointment-date");
    dateInput.min = MedCarePortal.getTodayISO();

    document.getElementById("booking-form-card").hidden = false;
    document.getElementById("booking-form-card").scrollIntoView({ behavior: "smooth" });
}

function closeBookingForm() {
    document.getElementById("booking-form-card").hidden = true;
    document.getElementById("booking-form").reset();
}

document.getElementById("booking-form").addEventListener("submit", function (event) {
    event.preventDefault();

    var patient = MedCarePortal.getCurrentPatient();
    var appointments = MedCarePortal.getAppointments();

    var newAppointment = {
        id: MedCarePortal.generateId(appointments, "AP-", 2000),
        patientId: patient.id,
        patientName: patient.name,
        doctorName: document.getElementById("selected-doctor").value,
        specialty: document.getElementById("selected-specialty").value,
        institute: document.getElementById("selected-institute").value,
        fee: document.getElementById("selected-fee").value,
        date: document.getElementById("appointment-date").value,
        time: document.getElementById("appointment-time").value,
        reason: document.getElementById("appointment-reason").value.trim(),
        status: "Pending"
    };

    appointments.push(newAppointment);
    MedCarePortal.saveAppointments(appointments);

    alert("Your appointment request has been saved.");
    window.location.href = "appointments.html";
});
