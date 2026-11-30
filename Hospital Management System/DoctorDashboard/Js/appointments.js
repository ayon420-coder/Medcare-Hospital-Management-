// APPOINTMENT MANAGEMENT
// GENERATE APPOINTMENT ID

function generateAppointmentId() {

    var appointments = MedCare.getAppointments();

    var highestNumber = 2000;

    for (var i = 0; i < appointments.length; i++) {

        var idNumber = Number(appointments[i].id.substring(2));

        // Ignore old timestamp-based IDs
        if (idNumber > highestNumber && idNumber < 100000) {
            highestNumber = idNumber;
        }
    }

    return "A-" + (highestNumber + 1);
}
// LOGOUT FUNCTION

function logout() {

    var answer = confirm("Are you sure you want to logout?");

    if (answer === true) {

        localStorage.removeItem("medcare_login");
        localStorage.removeItem("medcare_role");

        alert("Logout successful!");

        window.location.href = "Login.html";

    }

    return false;
}
document.addEventListener("DOMContentLoaded", function () {

    var section = document.getElementById("appointment-section");

    if (section === null) {
        return;
    }

    // SHOW APPOINTMENT FORM AND TABLE

    section.innerHTML =
        "<h2>All Appointments</h2>" +

        '<form id="appointment-form" class="data-form">' +
            "<h3>Add New Appointment</h3>" +

            '<label for="appointment-patient">Patient</label>' +
            '<select id="appointment-patient" required></select>' +

            '<label for="appointment-date">Date</label>' +
            '<input type="date" id="appointment-date" required>' +

            '<label for="appointment-time">Time</label>' +
            '<input type="time" id="appointment-time" required>' +

            '<label for="appointment-reason">Reason</label>' +
            '<input type="text" id="appointment-reason" placeholder="Reason for visit" required>' +

            '<button type="submit">Add Appointment</button>' +
        "</form>" +

        '<div class="section-toolbar">' +
            '<input type="search" id="appointment-search" placeholder="Search by patient name or ID">' +
            '<select id="appointment-filter">' +
                '<option value="All">All statuses</option>' +
                '<option value="Pending">Pending</option>' +
                '<option value="Confirmed">Confirmed</option>' +
                '<option value="Completed">Completed</option>' +
                '<option value="Cancelled">Cancelled</option>' +
            "</select>" +
        "</div>" +

        '<div id="appointment-table"></div>';


    var patientSelect = document.getElementById("appointment-patient");
    var dateInput = document.getElementById("appointment-date");
    var appointmentForm = document.getElementById("appointment-form");
    appointmentForm.noValidate = true;

    // ADD PATIENTS TO THE SELECT BOX

    var patients = MedCare.getPatients();
    var patientOptions = "";

    for (var i = 0; i < patients.length; i++) {

        patientOptions +=
            '<option value="' + MedCare.escapeHTML(patients[i].id) + '">' +
            MedCare.escapeHTML(patients[i].name) +
            " (" + MedCare.escapeHTML(patients[i].id) + ")" +
            "</option>";
    }

    patientSelect.innerHTML = patientOptions;
    dateInput.value = MedCare.todayISO();


    // SHOW APPOINTMENTS IN TABLE

    function renderAppointments() {

        var search = document.getElementById("appointment-search").value.toLowerCase();
        var status = document.getElementById("appointment-filter").value;

        var appointments = MedCare.getAppointments();
        var rows = "";

        for (var i = 0; i < appointments.length; i++) {

            var name = appointments[i].patientName.toLowerCase();
            var id = appointments[i].patientId.toLowerCase();

            var searchMatch = name.indexOf(search) !== -1 || id.indexOf(search) !== -1;
            var statusMatch = status === "All" || appointments[i].status === status;

            if (searchMatch && statusMatch) {

                var actions = "";

                if (appointments[i].status === "Pending") {
                    actions += '<button type="button" data-action="confirm" data-id="' +
                        MedCare.escapeHTML(appointments[i].id) + '">Confirm</button>';
                }

                if (appointments[i].status === "Confirmed") {
                    actions += '<button type="button" data-action="complete" data-id="' +
                        MedCare.escapeHTML(appointments[i].id) + '">Complete</button>';
                }

                if (appointments[i].status !== "Completed" &&
                    appointments[i].status !== "Cancelled") {

                    actions += '<button type="button" data-action="cancel" data-id="' +
                        MedCare.escapeHTML(appointments[i].id) + '">Cancel</button>';
                }

                rows += "<tr>";
                rows += "<td>" + MedCare.escapeHTML(appointments[i].id) + "</td>";
                rows += "<td>" + MedCare.escapeHTML(appointments[i].patientName) + "</td>";
                rows += "<td>" + MedCare.escapeHTML(appointments[i].date) + "</td>";
                rows += "<td>" + MedCare.escapeHTML(appointments[i].time) + "</td>";
                rows += "<td>" + MedCare.escapeHTML(appointments[i].reason) + "</td>";
                rows += "<td>" + MedCare.escapeHTML(appointments[i].status) + "</td>";
                rows += "<td>" + actions + "</td>";
                rows += "</tr>";
            }
        }

        if (rows === "") {
            rows = '<tr><td colspan="7">No appointments found.</td></tr>';
        }

        document.getElementById("appointment-table").innerHTML =
            '<div class="table-container">' +
                "<table>" +
                    "<thead><tr>" +
                        "<th>Appointment ID</th>" +
                        "<th>Patient</th>" +
                        "<th>Date</th>" +
                        "<th>Time</th>" +
                        "<th>Reason</th>" +
                        "<th>Status</th>" +
                        "<th>Actions</th>" +
                    "</tr></thead>" +
                    "<tbody>" + rows + "</tbody>" +
                "</table>" +
            "</div>";
    }


    // SEARCH AND FILTER

    document.getElementById("appointment-search").addEventListener("input", renderAppointments);
    document.getElementById("appointment-filter").addEventListener("change", renderAppointments);


    // ADD NEW APPOINTMENT

    appointmentForm.addEventListener("submit", function (event) {

        event.preventDefault();

        var patientId = patientSelect.value;
        var date = dateInput.value;
        var time = document.getElementById("appointment-time").value;
        var reason = document.getElementById("appointment-reason").value.trim();

        if (patientId === "" || date === "" || time === "" || reason === "") {
            alert("Please select a patient and fill in all appointment fields.");
            return;
        }

        if (date < MedCare.todayISO()) {
            alert("Appointment date cannot be in the past.");
            return;
        }

        var patients = MedCare.getPatients();
        var selectedPatient = null;

        for (var i = 0; i < patients.length; i++) {
            if (patients[i].id === patientId) {
                selectedPatient = patients[i];
            }
        }

        if (selectedPatient === null) {
            alert("Please add or select a valid patient.");
            return;
        }

        var appointments = MedCare.getAppointments();

        var newAppointment = {
            id: generateAppointmentId(),
            patientId: selectedPatient.id,
            patientName: selectedPatient.name,
            date: date,
            time: time,
            reason: reason,
            status: "Pending"
        };

        appointments.push(newAppointment);

        MedCare.saveAppointments(appointments);

        appointmentForm.reset();
        dateInput.value = MedCare.todayISO();

        renderAppointments();

        alert("Appointment added successfully.");
    });


    // CONFIRM, COMPLETE OR CANCEL APPOINTMENT

    section.addEventListener("click", function (event) {

        var button = event.target;

        if (button.tagName !== "BUTTON") {
            return;
        }

        var action = button.getAttribute("data-action");
        var appointmentId = button.getAttribute("data-id");

        if (action === null) {
            return;
        }

        var appointments = MedCare.getAppointments();

        for (var i = 0; i < appointments.length; i++) {

            if (appointments[i].id === appointmentId) {

                if (action === "confirm") {
                    appointments[i].status = "Confirmed";
                }

                if (action === "complete") {
                    appointments[i].status = "Completed";
                }

                if (action === "cancel") {
                    appointments[i].status = "Cancelled";
                }
            }
        }

        MedCare.saveAppointments(appointments);
        renderAppointments();
    });


    renderAppointments();

});
