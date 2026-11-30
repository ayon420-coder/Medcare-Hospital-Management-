// PATIENT REGISTRATION

document.getElementById("registerForm").addEventListener("submit", function (event) {
    event.preventDefault();

    var name = document.getElementById("patient-name").value.trim();
    var email = document.getElementById("patient-email").value.trim().toLowerCase();
    var phone = document.getElementById("patient-phone").value.trim();
    var age = document.getElementById("patient-age").value;
    var bloodGroup = document.getElementById("patient-blood").value;
    var password = document.getElementById("patient-password").value;
    var confirmPassword = document.getElementById("confirm-password").value;
    var message = document.getElementById("register-message");

    if (password !== confirmPassword) {
        message.innerText = "Passwords do not match.";
        message.className = "form-message error-message";
        return;
    }

    var patients = MedCarePortal.getPatients();

    for (var i = 0; i < patients.length; i++) {
        if (patients[i].email.toLowerCase() === email) {
            message.innerText = "This email is already registered. Please login.";
            message.className = "form-message error-message";
            return;
        }
    }

    var newPatient = {
        id: MedCarePortal.generateId(patients, "P-", 1000),
        name: name,
        email: email,
        phone: phone,
        age: age,
        bloodGroup: bloodGroup,
        password: password
    };

    patients.push(newPatient);
    MedCarePortal.savePatients(patients);

    alert("Registration successful. Please login with your new account.");
    window.location.href = "login.html";
});
