
// MEDCARE LOGIN

function loginUser() {

    // Get user information

    var role = document.getElementById("user-role").value;

    var email = document.getElementById("doctor-email").value;

    var password = document.getElementById("doctor-password").value;

    var message = document.getElementById("login-message");


    // Doctor Login

    if (role === "doctor" &&
        email === "doctor@medcare.example" &&
        password === "12345") {

        localStorage.setItem("medcare_login", "true");
        localStorage.setItem("medcare_role", "doctor");

        alert("Doctor login successful!");

        window.location.href = "Dashboard.html";

    }


    // Receptionist Login

    else if (role === "receptionist" &&
         email === "reception@medcare.example" &&
         password === "12345") {

    localStorage.setItem("medcare_login", "true");
    localStorage.setItem("medcare_role", "receptionist");

    alert("Receptionist login successful!");

    window.location.href = "../Receptionist/HTML_CSS/dashboard.html";

  }


    // Patient Login

    // PATIENT LOGIN

else if (role === "patient") {

    var patients = JSON.parse(
        localStorage.getItem("medcare_portal_patients")
    ) || [];

    var patientFound = false;

    for (var i = 0; i < patients.length; i++) {

        if (patients[i].email.toLowerCase() === email.toLowerCase()
            && patients[i].password === password) {

            localStorage.setItem("medcare_patient_email", email);

            patientFound = true;
            break;
        }
    }

    // Demo account for first-time login

    if (patientFound === true ||
        (email === "patient@medcare.example" && password === "12345")) {

        localStorage.setItem("medcare_login", "true");
        localStorage.setItem("medcare_role", "patient");

        alert("Patient login successful!");

        window.location.href = "../PatientPortal/Pages/dashboard.html";

    }

    else {
        message.innerText = "Invalid email or password!";
    }
}


    // Invalid Login

    else {

        message.innerText = "Invalid role, email or password!";

    }

    return false;

}
