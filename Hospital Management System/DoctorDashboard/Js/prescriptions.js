// PRESCRIPTION MANAGEMENT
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

    var section = document.getElementById("prescription-section");

    if (section === null) {
        return;
    }

    // SHOW PRESCRIPTION FORM

    section.innerHTML =
        "<h2>Create Prescription</h2>" +

        '<form id="prescription-form" class="data-form">' +

            '<label for="prescription-patient">Select Patient</label>' +
            '<select id="prescription-patient" required></select>' +

            '<label for="prescription-diagnosis">Diagnosis</label>' +
            '<input type="text" id="prescription-diagnosis" required>' +

            '<label for="prescription-medicine">Medicine Name</label>' +
            '<input type="text" id="prescription-medicine" required>' +

            '<label for="prescription-dosage">Dosage</label>' +
            '<input type="text" id="prescription-dosage" placeholder="As prescribed" required>' +

            '<label for="prescription-frequency">Frequency</label>' +
            '<input type="text" id="prescription-frequency" placeholder="As prescribed" required>' +

            '<label for="prescription-duration">Duration</label>' +
            '<input type="text" id="prescription-duration" placeholder="e.g. 5 days" required>' +

            '<label for="prescription-instructions">Additional Instructions</label>' +
            '<textarea id="prescription-instructions" rows="3"></textarea>' +

            '<button type="submit">Save Prescription</button>' +
        "</form>" +

        '<div id="prescription-list"></div>';


    var patientSelect = document.getElementById("prescription-patient");
    var prescriptionForm = document.getElementById("prescription-form");
    prescriptionForm.noValidate = true;


    // ADD PATIENTS TO SELECT BOX

    var patients = MedCare.getPatients();
    var options = "";

    for (var i = 0; i < patients.length; i++) {

        options +=
            '<option value="' + MedCare.escapeHTML(patients[i].id) + '">' +
            MedCare.escapeHTML(patients[i].name) +
            " (" + MedCare.escapeHTML(patients[i].id) + ")" +
            "</option>";
    }

    patientSelect.innerHTML = options;


    // SHOW SAVED PRESCRIPTIONS

    function renderPrescriptions() {

        var prescriptions = MedCare.getPrescriptions();
        var cards = "";

        for (var i = 0; i < prescriptions.length; i++) {

            cards +=
                '<div class="details-card">' +
                    "<h3>Prescription – " + MedCare.escapeHTML(prescriptions[i].patientName) + "</h3>" +
                    "<p><strong>Date:</strong> " + MedCare.escapeHTML(prescriptions[i].date) + "</p>" +
                    "<p><strong>Diagnosis:</strong> " + MedCare.escapeHTML(prescriptions[i].diagnosis) + "</p>" +
                    "<p><strong>Medicine:</strong> " + MedCare.escapeHTML(prescriptions[i].medicine) + "</p>" +
                    "<p><strong>Dosage:</strong> " + MedCare.escapeHTML(prescriptions[i].dosage) + "</p>" +
                    "<p><strong>Frequency:</strong> " + MedCare.escapeHTML(prescriptions[i].frequency) + "</p>" +
                    "<p><strong>Duration:</strong> " + MedCare.escapeHTML(prescriptions[i].duration) + "</p>" +
                    "<p><strong>Instructions:</strong> " +
                        MedCare.escapeHTML(prescriptions[i].instructions || "None") + "</p>" +
                    '<button type="button" data-print-prescription="' +
                        MedCare.escapeHTML(prescriptions[i].id) + '">Print</button>' +
                "</div>";
        }

        if (cards === "") {
            cards = "<p>No prescriptions created yet.</p>";
        }

        document.getElementById("prescription-list").innerHTML =
            "<h2>Saved Prescriptions</h2>" + cards;
    }


    // SAVE PRESCRIPTION

    prescriptionForm.addEventListener("submit", function (event) {

        event.preventDefault();

        var patientId = patientSelect.value;
        var patients = MedCare.getPatients();
        var selectedPatient = null;

        for (var i = 0; i < patients.length; i++) {
            if (patients[i].id === patientId) {
                selectedPatient = patients[i];
            }
        }

        if (selectedPatient === null) {
            alert("Please add and select a patient first.");
            return;
        }

        var diagnosis = document.getElementById("prescription-diagnosis").value.trim();
        var medicine = document.getElementById("prescription-medicine").value.trim();
        var dosage = document.getElementById("prescription-dosage").value.trim();
        var frequency = document.getElementById("prescription-frequency").value.trim();
        var duration = document.getElementById("prescription-duration").value.trim();
        var instructions = document.getElementById("prescription-instructions").value.trim();

        if (diagnosis === "" || medicine === "" || dosage === "" ||
            frequency === "" || duration === "") {

            alert("Please fill in all required prescription fields.");
            return;
        }

        var prescriptions = MedCare.getPrescriptions();

        var newPrescription = {
            id: "RX-" + Date.now(),
            patientId: selectedPatient.id,
            patientName: selectedPatient.name,
            date: MedCare.todayISO(),
            diagnosis: diagnosis,
            medicine: medicine,
            dosage: dosage,
            frequency: frequency,
            duration: duration,
            instructions: instructions
        };

        prescriptions.push(newPrescription);

        MedCare.savePrescriptions(prescriptions);

        prescriptionForm.reset();
        renderPrescriptions();

        alert("Prescription saved.");
    });


    // PRINT PRESCRIPTION

    section.addEventListener("click", function (event) {

        var button = event.target;

        if (button.tagName !== "BUTTON") {
            return;
        }

        var prescriptionId = button.getAttribute("data-print-prescription");

        if (prescriptionId === null) {
            return;
        }

        var prescriptions = MedCare.getPrescriptions();
        var selectedPrescription = null;

        for (var i = 0; i < prescriptions.length; i++) {
            if (prescriptions[i].id === prescriptionId) {
                selectedPrescription = prescriptions[i];
            }
        }

        if (selectedPrescription === null) {
            return;
        }

        var printWindow = window.open("", "_blank", "width=750,height=650");

        if (printWindow === null) {
            alert("Please allow pop-ups to print the prescription.");
            return;
        }

        var safe = MedCare.escapeHTML;

        var printContent =
            "<html>" +
            "<head>" +
                "<title>Prescription</title>" +
                "<style>" +
                    "body { font-family: Arial, sans-serif; padding: 35px; color: #222; }" +
                    "h1 { color: #172b4d; }" +
                    ".line { border-bottom: 1px solid #bbb; margin: 15px 0; }" +
                    "p { line-height: 1.7; }" +
                "</style>" +
            "</head>" +
            "<body>" +
                "<h1>MEDCARE HOSPITAL</h1>" +
                "<h2>Doctor's Prescription</h2>" +
                '<div class="line"></div>' +
                "<p><strong>Patient:</strong> " + safe(selectedPrescription.patientName) + "</p>" +
                "<p><strong>Date:</strong> " + safe(selectedPrescription.date) + "</p>" +
                "<p><strong>Diagnosis:</strong> " + safe(selectedPrescription.diagnosis) + "</p>" +
                '<div class="line"></div>' +
                "<h3>Medication</h3>" +
                "<p><strong>Medicine:</strong> " + safe(selectedPrescription.medicine) + "</p>" +
                "<p><strong>Dosage:</strong> " + safe(selectedPrescription.dosage) + "</p>" +
                "<p><strong>Frequency:</strong> " + safe(selectedPrescription.frequency) + "</p>" +
                "<p><strong>Duration:</strong> " + safe(selectedPrescription.duration) + "</p>" +
                "<p><strong>Instructions:</strong> " + safe(selectedPrescription.instructions || "None") + "</p>" +
                "<br><br>" +
                "<p>Doctor's Signature: ____________________</p>" +
                "<script>window.onload = function() { window.print(); };<\/script>" +
            "</body>" +
            "</html>";

        printWindow.document.write(printContent);
        printWindow.document.close();
    });


    renderPrescriptions();

});
