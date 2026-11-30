// DASHBOARD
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

    var overview = document.getElementById("dashboard-overview");

    if (overview === null) {
        return;
    }

    var patients = MedCare.getPatients();
    var appointments = MedCare.getAppointments();
    var today = MedCare.todayISO();

    var todayAppointments = [];
    var completed = 0;
    var pending = 0;

    // GET TODAY'S APPOINTMENTS

    for (var i = 0; i < appointments.length; i++) {

        if (appointments[i].date === today &&
            appointments[i].status !== "Cancelled") {

            todayAppointments.push(appointments[i]);

            if (appointments[i].status === "Completed") {
                completed++;
            }

            if (appointments[i].status === "Pending") {
                pending++;
            }
        }
    }


    // UPDATE DASHBOARD CARDS

    function updateCard(id, value) {

        var card = document.getElementById(id);

        if (card !== null) {
            card.querySelector("p").innerText = value;
        }
    }

    updateCard("total-patients", patients.length);
    updateCard("today-appointments", todayAppointments.length);
    updateCard("completed-appointments", completed);
    updateCard("pending-appointments", pending);


    // SHOW TODAY'S APPOINTMENTS

    var section = document.getElementById("recent-appointments");

    if (section !== null) {

        var rows = "";

        for (var j = 0; j < todayAppointments.length; j++) {

            rows += "<tr>";
            rows += "<td>" + MedCare.escapeHTML(todayAppointments[j].patientName) + "</td>";
            rows += "<td>" + MedCare.escapeHTML(todayAppointments[j].time) + "</td>";
            rows += "<td>" + MedCare.escapeHTML(todayAppointments[j].reason) + "</td>";
            rows += "<td>" + MedCare.escapeHTML(todayAppointments[j].status) + "</td>";
            rows += "</tr>";
        }

        if (rows === "") {
            rows = '<tr><td colspan="4">No appointments scheduled for today.</td></tr>';
        }

        section.innerHTML =
            "<h2>Today's Appointments</h2>" +
            '<div class="table-container">' +
                "<table>" +
                    "<thead>" +
                        "<tr>" +
                            "<th>Patient Name</th>" +
                            "<th>Time</th>" +
                            "<th>Reason</th>" +
                            "<th>Status</th>" +
                        "</tr>" +
                    "</thead>" +
                    "<tbody>" + rows + "</tbody>" +
                "</table>" +
            "</div>";
    }

});
