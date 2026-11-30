// MEDICAL HISTORY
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

    var section = document.getElementById("history-section");

    if (section === null) {
        return;
    }

    // SHOW MEDICAL HISTORY FORM

    section.innerHTML =
        "<h2>Patient Medical Records</h2>" +

        '<div class="section-toolbar">' +
            '<label for="history-patient">Select Patient</label>' +
            '<select id="history-patient"></select>' +
        "</div>" +

        '<form id="history-form" class="data-form">' +
            "<h3>Add Medical Record</h3>" +

            '<label for="history-date">Date</label>' +
            '<input type="date" id="history-date" required>' +

            '<label for="history-diagnosis">Diagnosis</label>' +
            '<input type="text" id="history-diagnosis" required>' +

            '<label for="history-medication">Medication / Treatment</label>' +
            '<input type="text" id="history-medication">' +

            '<label for="history-notes">Clinical Notes</label>' +
            '<textarea id="history-notes" rows="4"></textarea>' +

            '<button type="submit">Save Medical Record</button>' +
        "</form>" +

        '<div id="history-list"></div>';


    var patientSelect = document.getElementById("history-patient");
    var historyForm = document.getElementById("history-form");
    historyForm.noValidate = true;


    // ADD PATIENTS TO SELECT BOX

    function populatePatients() {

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
    }


    // SHOW SELECTED PATIENT'S HISTORY

    function renderHistory() {

        var patientId = patientSelect.value;
        var patients = MedCare.getPatients();
        var histories = MedCare.getHistories();

        var patientName = "No patient selected";
        var cards = "";

        for (var i = 0; i < patients.length; i++) {
            if (patients[i].id === patientId) {
                patientName = patients[i].name;
            }
        }

        for (var j = 0; j < histories.length; j++) {

            if (histories[j].patientId === patientId) {

                cards +=
                    '<div class="details-card">' +
                        "<h3>" + MedCare.escapeHTML(histories[j].diagnosis) + "</h3>" +
                        "<p><strong>Date:</strong> " + MedCare.escapeHTML(histories[j].date) + "</p>" +
                        "<p><strong>Medication / Treatment:</strong> " +
                            MedCare.escapeHTML(histories[j].medication || "Not recorded") + "</p>" +
                        "<p><strong>Notes:</strong> " +
                            MedCare.escapeHTML(histories[j].notes || "No notes") + "</p>" +
                    "</div>";
            }
        }

        if (cards === "") {
            cards = "<p>No medical history records found for this patient.</p>";
        }

        document.getElementById("history-list").innerHTML =
            "<h3>Medical History: " + MedCare.escapeHTML(patientName) + "</h3>" +
            cards;
    }


    // CHANGE PATIENT

    patientSelect.addEventListener("change", renderHistory);


    // SET TODAY'S DATE

    document.getElementById("history-date").value = MedCare.todayISO();


    // SAVE MEDICAL RECORD

    historyForm.addEventListener("submit", function (event) {

        event.preventDefault();

        var patientId = patientSelect.value;
        var date = document.getElementById("history-date").value;
        var diagnosis = document.getElementById("history-diagnosis").value.trim();
        var medication = document.getElementById("history-medication").value.trim();
        var notes = document.getElementById("history-notes").value.trim();

        if (patientId === "") {
            alert("Please add and select a patient first.");
            return;
        }

        if (date === "" || diagnosis === "") {
            alert("Please enter the date and diagnosis.");
            return;
        }

        var histories = MedCare.getHistories();

        var newHistory = {
            id: "H-" + Date.now(),
            patientId: patientId,
            date: date,
            diagnosis: diagnosis,
            medication: medication,
            notes: notes
        };

        histories.push(newHistory);

        MedCare.saveHistories(histories);

        historyForm.reset();
        document.getElementById("history-date").value = MedCare.todayISO();

        renderHistory();

        alert("Medical record saved.");
    });


    populatePatients();
    renderHistory();

});
