// MEDCARE PATIENT PORTAL - SHARED DATA AND FUNCTIONS

var patientStorageKey = "medcare_portal_patients";
var appointmentStorageKey = "medcare_portal_appointments";
var reportStorageKey = "medcare_portal_reports";
var currentPatientKey = "medcare_portal_current_patient";
var loginStatusKey = "medcare_portal_login";

function getData(key) {
    var savedData = localStorage.getItem(key);

    if (savedData === null) {
        return [];
    }

    try {
        return JSON.parse(savedData);
    } catch (error) {
        return [];
    }
}

function saveData(key, data) {
    localStorage.setItem(key, JSON.stringify(data));
}

function getPatients() {
    return getData(patientStorageKey);
}

function savePatients(patients) {
    saveData(patientStorageKey, patients);
}

function getAppointments() {
    return getData(appointmentStorageKey);
}

function saveAppointments(appointments) {
    saveData(appointmentStorageKey, appointments);
}

function getReports() {
    return getData(reportStorageKey);
}

function saveReports(reports) {
    saveData(reportStorageKey, reports);
}

function getTodayISO() {
    var today = new Date();
    var year = today.getFullYear();
    var month = String(today.getMonth() + 1).padStart(2, "0");
    var day = String(today.getDate()).padStart(2, "0");

    return year + "-" + month + "-" + day;
}

function generateId(records, prefix, startingNumber) {
    var highestNumber = startingNumber;

    for (var i = 0; i < records.length; i++) {
        var number = Number(records[i].id.substring(prefix.length));

        if (number > highestNumber) {
            highestNumber = number;
        }
    }

    return prefix + (highestNumber + 1);
}

function escapeHTML(value) {
    return String(value === undefined || value === null ? "" : value)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
}

function getCurrentPatient() {
    var patientId = localStorage.getItem(currentPatientKey);
    var patients = getPatients();

    for (var i = 0; i < patients.length; i++) {
        if (patients[i].id === patientId) {
            return patients[i];
        }
    }

    return null;
}

// CHECK PATIENT LOGIN

function checkPatientLogin() {

    if (localStorage.getItem("medcare_login") !== "true" ||
        localStorage.getItem("medcare_role") !== "patient") {

        window.location.href = "../../Pages/Login.html";

        return false;
    }

    var email = localStorage.getItem("medcare_patient_email");
    var patients = getPatients();

    for (var i = 0; i < patients.length; i++) {

        if (patients[i].email.toLowerCase() === email.toLowerCase()) {

            localStorage.setItem(currentPatientKey, patients[i].id);
            localStorage.setItem(loginStatusKey, "true");

            return true;
        }
    }

    window.location.href = "../../Pages/Login.html";

    return false;
}

function logoutPatient() {

    localStorage.removeItem("medcare_login");
    localStorage.removeItem("medcare_role");
    localStorage.removeItem("medcare_patient_email");

    localStorage.removeItem(loginStatusKey);
    localStorage.removeItem(currentPatientKey);

    alert("You have logged out successfully.");

    window.location.href = "../../Pages/Login.html";

    return false;
}

function updatePatientName() {
    var patient = getCurrentPatient();
    var nameArea = document.getElementById("patient-name-display");

    if (patient !== null && nameArea !== null) {
        nameArea.innerText = patient.name;
    }
}

function setupSearch() {
    var search = document.getElementById("globalSearch");

    if (search !== null) {
        search.addEventListener("input", function () {
            var searchText = search.value.toLowerCase();
            var cards = document.getElementsByClassName("searchable-card");

            for (var i = 0; i < cards.length; i++) {
                if (cards[i].innerText.toLowerCase().includes(searchText)) {
                    cards[i].style.display = "";
                } else {
                    cards[i].style.display = "none";
                }
            }
        });
    }
}

// Add a demo patient and sample records on the first visit.
function createDemoData() {
    var patients = getPatients();
    var demoPatient = null;

    for (var i = 0; i < patients.length; i++) {
        if (patients[i].email === "patient@medcare.example") {
            demoPatient = patients[i];
            break;
        }
    }

    if (demoPatient === null) {
        demoPatient = {
            id: generateId(patients, "P-", 1000),
            name: "Ayon Saha",
            email: "patient@medcare.example",
            phone: "+8801700000000",
            age: "21",
            bloodGroup: "O+",
            password: "12345"
        };

        patients.push(demoPatient);
        savePatients(patients);
    }

    var appointments = getAppointments();
    var hasDemoAppointment = false;

    for (var j = 0; j < appointments.length; j++) {
        if (appointments[j].patientId === demoPatient.id) {
            hasDemoAppointment = true;
            break;
        }
    }

    if (!hasDemoAppointment) {
        appointments.push({
            id: generateId(appointments, "AP-", 2000),
            patientId: demoPatient.id,
            patientName: demoPatient.name,
            doctorName: "Prof. Dr. A. B. M. Abdullah",
            specialty: "Medicine Specialist",
            institute: "Bangabandhu Sheikh Mujib Medical University",
            date: "2026-12-02",
            time: "17:00",
            reason: "General consultation",
            fee: "1000",
            status: "Confirmed"
        });

        appointments.push({
            id: generateId(appointments, "AP-", 2000),
            patientId: demoPatient.id,
            patientName: demoPatient.name,
            doctorName: "Dr. Jannatul Morshed",
            specialty: "Women's Health Specialist",
            institute: "Popular Medical College Hospital",
            date: "2026-12-05",
            time: "18:00",
            reason: "Follow-up consultation",
            fee: "800",
            status: "Pending"
        });

        saveAppointments(appointments);
    }

    var reports = getReports();
    var hasDemoReport = false;

    for (var k = 0; k < reports.length; k++) {
        if (reports[k].patientId === demoPatient.id) {
            hasDemoReport = true;
            break;
        }
    }

    if (!hasDemoReport) {
        reports.push({
            id: "MR-3001",
            patientId: demoPatient.id,
            patientName: demoPatient.name,
            patientAge: demoPatient.age,
            doctorName: "Prof. Dr. A. B. M. Abdullah",
            specialty: "Medicine Specialist",
            date: "2026-11-20",
            complaints: "Fever, body ache and headache",
            tests: "CBC Test, Glucose Test",
            diagnosis: "Seasonal viral fever (demo record)",
            instructions: "Follow the doctor's advice, take adequate rest and attend the follow-up consultation.",
            followUp: "After 1 week"
        });

        saveReports(reports);
    }
}

var MedCarePortal = {
    getPatients: getPatients,
    savePatients: savePatients,
    getAppointments: getAppointments,
    saveAppointments: saveAppointments,
    getReports: getReports,
    saveReports: saveReports,
    getCurrentPatient: getCurrentPatient,
    generateId: generateId,
    escapeHTML: escapeHTML,
    getTodayISO: getTodayISO
};

createDemoData();
