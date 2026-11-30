// PATIENT MANAGEMENT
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
function generatePatientId() {

    var patients = MedCare.getPatients();

    var highestNumber = 1000;

    for (var i = 0; i < patients.length; i++) {

        var idNumber = Number(patients[i].id.substring(2));

        // Ignore old timestamp-based IDs
        if (idNumber > highestNumber && idNumber < 100000) {
            highestNumber = idNumber;
        }
    }

    return "P-" + (highestNumber + 1);
}
document.addEventListener("DOMContentLoaded", function () {

    var section = document.getElementById("patient-section");

    if (section === null) {
        return;
    }

    // SHOW PATIENT FORM AND TABLE

    section.innerHTML =
        "<h2>All Patients</h2>" +

        '<form id="patient-form" class="data-form">' +
            "<h3>Add New Patient</h3>" +

            '<label for="patient-name">Full Name</label>' +
            '<input type="text" id="patient-name" required>' +

            '<label for="patient-age">Age</label>' +
            '<input type="number" id="patient-age" min="0" max="120" required>' +

            '<label for="patient-gender">Gender</label>' +
            '<select id="patient-gender" required>' +
                '<option value="">Select gender</option>' +
                "<option>Male</option>" +
                "<option>Female</option>" +
                "<option>Other</option>" +
            "</select>" +

            '<label for="patient-phone">Phone</label>' +
            '<input type="tel" id="patient-phone" required>' +

            '<label for="patient-blood">Blood Group</label>' +
            '<select id="patient-blood">' +
                '<option value="">Select blood group</option>' +
                "<option>A+</option><option>A-</option>" +
                "<option>B+</option><option>B-</option>" +
                "<option>AB+</option><option>AB-</option>" +
                "<option>O+</option><option>O-</option>" +
                "<option>Unknown</option>" +
            "</select>" +

            '<label for="patient-allergies">Allergies</label>' +
            '<input type="text" id="patient-allergies" placeholder="Enter known allergies or None reported">' +

            '<button type="submit">Add Patient</button>' +
        "</form>" +

        '<div class="section-toolbar">' +
            '<input type="search" id="patient-search" placeholder="Search by patient name or ID">' +
        "</div>" +

        '<div id="patient-table"></div>' +
        '<div id="patient-details"></div>';


    var patientForm = document.getElementById("patient-form");
    patientForm.noValidate = true;


    // SHOW PATIENTS IN TABLE

    function renderPatients() {

        var search = document.getElementById("patient-search").value.toLowerCase();
        var patients = MedCare.getPatients();
        var rows = "";

        for (var i = 0; i < patients.length; i++) {

            var name = patients[i].name.toLowerCase();
            var id = patients[i].id.toLowerCase();

            if (name.indexOf(search) !== -1 || id.indexOf(search) !== -1) {

                rows += "<tr>";
                rows += "<td>" + MedCare.escapeHTML(patients[i].id) + "</td>";
                rows += "<td>" + MedCare.escapeHTML(patients[i].name) + "</td>";
                rows += "<td>" + MedCare.escapeHTML(patients[i].age) + "</td>";
                rows += "<td>" + MedCare.escapeHTML(patients[i].gender) + "</td>";
                rows += "<td>" + MedCare.escapeHTML(patients[i].phone) + "</td>";

                rows += '<td><button type="button" data-view-patient="' +
                    MedCare.escapeHTML(patients[i].id) + '">View</button></td>';

                rows += "</tr>";
            }
        }

        if (rows === "") {
            rows = '<tr><td colspan="6">No patients found.</td></tr>';
        }

        document.getElementById("patient-table").innerHTML =
            '<div class="table-container">' +
                "<table>" +
                    "<thead><tr>" +
                        "<th>Patient ID</th>" +
                        "<th>Name</th>" +
                        "<th>Age</th>" +
                        "<th>Gender</th>" +
                        "<th>Phone</th>" +
                        "<th>Details</th>" +
                    "</tr></thead>" +
                    "<tbody>" + rows + "</tbody>" +
                "</table>" +
            "</div>";
    }


    // SEARCH PATIENT

    document.getElementById("patient-search").addEventListener("input", renderPatients);


    // ADD NEW PATIENT

    patientForm.addEventListener("submit", function (event) {

        event.preventDefault();

        var name = document.getElementById("patient-name").value.trim();
        var age = document.getElementById("patient-age").value;
        var gender = document.getElementById("patient-gender").value;
        var phone = document.getElementById("patient-phone").value.trim();
        var blood = document.getElementById("patient-blood").value;
        var allergies = document.getElementById("patient-allergies").value.trim();

        if (name === "" || age === "" || gender === "" || phone === "") {
            alert("Please fill in all required patient fields.");
            return;
        }

        if (isNaN(age) || Number(age) < 0 || Number(age) > 120 || Number(age) % 1 !== 0) {
            alert("Please enter a valid age between 0 and 120.");
            return;
        }

        var phoneDigits = phone.replace(/[^0-9]/g, "");

        if (phoneDigits.length < 7 || phoneDigits.length > 15) {
            alert("Please enter a valid phone number.");
            return;
        }

        var patients = MedCare.getPatients();

        var newPatient = {
            id: generatePatientId(),
            name: name,
            age: age,
            gender: gender,
            phone: phone,
            bloodGroup: blood || "Unknown",
            allergies: allergies || "Not recorded"
        };

        patients.push(newPatient);

        MedCare.savePatients(patients);

        patientForm.reset();
        renderPatients();

        alert("Patient added successfully.");
    });


    // VIEW PATIENT DETAILS

    section.addEventListener("click", function (event) {

        var button = event.target;

        if (button.tagName !== "BUTTON") {
            return;
        }

        var patientId = button.getAttribute("data-view-patient");

        if (patientId === null) {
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
            return;
        }

        document.getElementById("patient-details").innerHTML =
            '<div class="details-card">' +
                "<h3>Patient Details</h3>" +
                "<p><strong>Patient ID:</strong> " + MedCare.escapeHTML(selectedPatient.id) + "</p>" +
                "<p><strong>Name:</strong> " + MedCare.escapeHTML(selectedPatient.name) + "</p>" +
                "<p><strong>Age:</strong> " + MedCare.escapeHTML(selectedPatient.age) + "</p>" +
                "<p><strong>Gender:</strong> " + MedCare.escapeHTML(selectedPatient.gender) + "</p>" +
                "<p><strong>Phone:</strong> " + MedCare.escapeHTML(selectedPatient.phone) + "</p>" +
                "<p><strong>Blood Group:</strong> " + MedCare.escapeHTML(selectedPatient.bloodGroup) + "</p>" +
                "<p><strong>Allergies:</strong> " + MedCare.escapeHTML(selectedPatient.allergies) + "</p>" +
            "</div>";
    });


    renderPatients();

});
