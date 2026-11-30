// PATIENT PROFILE

if (checkPatientLogin() === true) {
    updatePatientName();
    loadProfile();
}

function loadProfile() {
    var patient = MedCarePortal.getCurrentPatient();

    document.getElementById("profile-name").value = patient.name;
    document.getElementById("profile-email").value = patient.email;
    document.getElementById("profile-phone").value = patient.phone;
    document.getElementById("profile-age").value = patient.age;
    document.getElementById("profile-blood").value = patient.bloodGroup;

    document.getElementById("profile-heading-name").innerText = patient.name;
    document.getElementById("profile-patient-id").innerText = patient.id;
    document.getElementById("profile-avatar").innerText = patient.name.charAt(0).toUpperCase();
}

document.getElementById("profileForm").addEventListener("submit", function (event) {
    event.preventDefault();

    var patient = MedCarePortal.getCurrentPatient();
    var patients = MedCarePortal.getPatients();
    var newEmail = document.getElementById("profile-email").value.trim().toLowerCase();
    var message = document.getElementById("profile-message");

    for (var i = 0; i < patients.length; i++) {
        if (patients[i].email.toLowerCase() === newEmail && patients[i].id !== patient.id) {
            message.innerText = "This email is already used by another account.";
            message.className = "form-message error-message";
            return;
        }
    }

    patient.name = document.getElementById("profile-name").value.trim();
    patient.email = newEmail;
    patient.phone = document.getElementById("profile-phone").value.trim();
    patient.age = document.getElementById("profile-age").value;
    patient.bloodGroup = document.getElementById("profile-blood").value;

    MedCarePortal.savePatients(patients);
    updatePatientName();
    loadProfile();

    message.innerText = "Profile updated successfully.";
    message.className = "form-message success-message";
});

document.getElementById("passwordForm").addEventListener("submit", function (event) {
    event.preventDefault();

    var patient = MedCarePortal.getCurrentPatient();
    var patients = MedCarePortal.getPatients();
    var oldPassword = document.getElementById("old-password").value;
    var newPassword = document.getElementById("new-password").value;
    var confirmPassword = document.getElementById("confirm-new-password").value;
    var message = document.getElementById("password-message");

    if (oldPassword !== patient.password) {
        message.innerText = "Your current password is incorrect.";
        message.className = "form-message error-message";
        return;
    }

    if (newPassword !== confirmPassword) {
        message.innerText = "New passwords do not match.";
        message.className = "form-message error-message";
        return;
    }

    patient.password = newPassword;
    MedCarePortal.savePatients(patients);
    document.getElementById("passwordForm").reset();

    message.innerText = "Password updated successfully.";
    message.className = "form-message success-message";
});
