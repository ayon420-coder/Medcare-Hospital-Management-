// MEDCARE DATA

var KEYS = {
    patients: "medcare_patients",
    appointments: "medcare_appointments",
    histories: "medcare_medical_histories",
    prescriptions: "medcare_prescriptions",
    profile: "medcare_doctor_profile"
};


// GET TODAY'S DATE

function todayISO() {

    var date = new Date();

    var year = date.getFullYear();
    var month = date.getMonth() + 1;
    var day = date.getDate();

    if (month < 10) {
        month = "0" + month;
    }

    if (day < 10) {
        day = "0" + day;
    }

    return year + "-" + month + "-" + day;
}


// LOAD DATA

function loadData(key, defaultValue) {

    var savedData = localStorage.getItem(key);

    if (savedData !== null) {

        try {
            return JSON.parse(savedData);
        } catch (error) {
            console.log("Could not load saved data.");
        }
    }

    localStorage.setItem(key, JSON.stringify(defaultValue));

    return defaultValue;
}


// SAVE DATA

function saveData(key, value) {

    localStorage.setItem(key, JSON.stringify(value));

}


// MAKE TEXT SAFE FOR HTML

function escapeHTML(value) {

    if (value === null || value === undefined) {
        value = "";
    }

    return String(value)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
}


// DEFAULT PATIENTS

var defaultPatients = [

    {
        id: "P-1001",
        name: "Rahim Ahmed",
        age: 35,
        gender: "Male",
        phone: "01700000001",
        bloodGroup: "B+",
        allergies: "Penicillin"
    },

    {
        id: "P-1002",
        name: "Nusrat Jahan",
        age: 28,
        gender: "Female",
        phone: "01700000002",
        bloodGroup: "A+",
        allergies: "None reported"
    },

    {
        id: "P-1003",
        name: "Karim Uddin",
        age: 52,
        gender: "Male",
        phone: "01700000003",
        bloodGroup: "O+",
        allergies: "None reported"
    }

];


// DEFAULT APPOINTMENTS

var defaultAppointments = [

    {
        id: "A-2001",
        patientId: "P-1001",
        patientName: "Rahim Ahmed",
        date: todayISO(),
        time: "09:30",
        reason: "Follow-up consultation",
        status: "Confirmed"
    },

    {
        id: "A-2002",
        patientId: "P-1002",
        patientName: "Nusrat Jahan",
        date: todayISO(),
        time: "10:30",
        reason: "General check-up",
        status: "Pending"
    },

    {
        id: "A-2003",
        patientId: "P-1003",
        patientName: "Karim Uddin",
        date: todayISO(),
        time: "11:30",
        reason: "Routine consultation",
        status: "Completed"
    }

];


// DEFAULT MEDICAL HISTORY

var defaultHistories = [

    {
        id: "H-3001",
        patientId: "P-1001",
        date: todayISO(),
        diagnosis: "Seasonal allergy",
        medication: "As recorded by the treating doctor",
        notes: "Demo record for dashboard testing."
    },

    {
        id: "H-3002",
        patientId: "P-1002",
        date: todayISO(),
        diagnosis: "Routine check-up",
        medication: "No medication recorded",
        notes: "Demo record for dashboard testing."
    }

];


// DEFAULT DOCTOR PROFILE

var defaultProfile = {

    name: "Dr. Alex Morgan",
    doctorId: "DOC-001",
    specialization: "General Medicine",
    qualification: "MBBS",
    experience: "5",
    hospital: "MEDCARE Hospital",
    phone: "01700000000",
    email: "doctor@medcare.example"

};


// ADD DEFAULT DATA TO BROWSER STORAGE

loadData(KEYS.patients, defaultPatients);
loadData(KEYS.appointments, defaultAppointments);
loadData(KEYS.histories, defaultHistories);
loadData(KEYS.prescriptions, []);
loadData(KEYS.profile, defaultProfile);


// SHARE FUNCTIONS WITH OTHER JS FILES

window.MedCare = {

    todayISO: todayISO,
    escapeHTML: escapeHTML,

    getPatients: function () {
        return loadData(KEYS.patients, defaultPatients);
    },

    savePatients: function (value) {
        saveData(KEYS.patients, value);
    },

    getAppointments: function () {
        return loadData(KEYS.appointments, defaultAppointments);
    },

    saveAppointments: function (value) {
        saveData(KEYS.appointments, value);
    },

    getHistories: function () {
        return loadData(KEYS.histories, defaultHistories);
    },

    saveHistories: function (value) {
        saveData(KEYS.histories, value);
    },

    getPrescriptions: function () {
        return loadData(KEYS.prescriptions, []);
    },

    savePrescriptions: function (value) {
        saveData(KEYS.prescriptions, value);
    },

    getProfile: function () {
        return loadData(KEYS.profile, defaultProfile);
    },

    saveProfile: function (value) {
        saveData(KEYS.profile, value);
    }

};
