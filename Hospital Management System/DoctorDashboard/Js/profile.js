// DOCTOR PROFILE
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

    var section = document.getElementById("profile-section");

    if (section === null) {
        return;
    }


    // SHOW DOCTOR INFORMATION

    function renderProfile() {

        var profile = MedCare.getProfile();

        section.innerHTML =
            "<h2>Doctor Information</h2>" +

            '<form id="profile-form" class="data-form">' +

                '<label for="doctor-name">Doctor Name</label>' +
                '<input type="text" id="doctor-name" value="' + MedCare.escapeHTML(profile.name) + '" required>' +

                '<label for="doctor-id">Doctor ID</label>' +
                '<input type="text" id="doctor-id" value="' + MedCare.escapeHTML(profile.doctorId) + '" readonly>' +

                '<label for="doctor-specialization">Specialization</label>' +
                '<input type="text" id="doctor-specialization" value="' + MedCare.escapeHTML(profile.specialization) + '" required>' +

                '<label for="doctor-qualification">Qualification</label>' +
                '<input type="text" id="doctor-qualification" value="' + MedCare.escapeHTML(profile.qualification) + '">' +

                '<label for="doctor-experience">Experience (years)</label>' +
                '<input type="number" id="doctor-experience" min="0" value="' + MedCare.escapeHTML(profile.experience) + '">' +

                '<label for="doctor-hospital">Hospital</label>' +
                '<input type="text" id="doctor-hospital" value="' + MedCare.escapeHTML(profile.hospital) + '">' +

                '<label for="doctor-phone">Phone</label>' +
                '<input type="tel" id="doctor-phone" value="' + MedCare.escapeHTML(profile.phone) + '">' +

                '<label for="doctor-email">Email</label>' +
                '<input type="email" id="doctor-email" value="' + MedCare.escapeHTML(profile.email) + '">' +

                '<button type="submit">Save Profile</button>' +
                '<p id="profile-message" role="status"></p>' +

            "</form>";


        // SAVE PROFILE INFORMATION

        document.getElementById("profile-form").noValidate = true;

        document.getElementById("profile-form").addEventListener("submit", function (event) {

            event.preventDefault();

            var name = document.getElementById("doctor-name").value.trim();
            var doctorId = document.getElementById("doctor-id").value;
            var specialization = document.getElementById("doctor-specialization").value.trim();
            var qualification = document.getElementById("doctor-qualification").value.trim();
            var experience = document.getElementById("doctor-experience").value;
            var hospital = document.getElementById("doctor-hospital").value.trim();
            var phone = document.getElementById("doctor-phone").value.trim();
            var email = document.getElementById("doctor-email").value.trim();

            if (name === "" || specialization === "") {
                alert("Please enter the doctor name and specialization.");
                return;
            }

            if (experience !== "" && Number(experience) < 0) {
                alert("Experience cannot be negative.");
                return;
            }

            var phoneDigits = phone.replace(/[^0-9]/g, "");

            if (phone !== "" && (phoneDigits.length < 7 || phoneDigits.length > 15)) {
                alert("Please enter a valid phone number.");
                return;
            }

            if (email !== "" && (email.indexOf("@") === -1 || email.indexOf(".") === -1)) {
                alert("Please enter a valid email address.");
                return;
            }

            var updatedProfile = {
                name: name,
                doctorId: doctorId,
                specialization: specialization,
                qualification: qualification,
                experience: experience,
                hospital: hospital,
                phone: phone,
                email: email
            };

            MedCare.saveProfile(updatedProfile);

            document.getElementById("profile-message").innerText =
                "Profile updated successfully.";
        });
    }


    renderProfile();

});
